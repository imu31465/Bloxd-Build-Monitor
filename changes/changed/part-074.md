# Changed — Bundle Modifications Report (Part 074 / 088)

- **Updated at**: `2026-12-23T00:39 JST`
- **Part**: `74 / 88` (**416** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 073](part-073.md) · [Part 075 →](part-075.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1295 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 629. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6559` → after: `L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6886) · [Before (L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6559)

```diff
-         this.options = EE, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
+         this.options = kk, this.renderFrame = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.entityInfo = void 0, this.entityInfoWatch = void 0, this.particles = void 0, this.clientApi = void 0, this.scriptedCamera = void 0, this.owners = [], this.tic … [truncated]
```

#### 630. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6562` → after: `L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6889) · [Before (L6562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6562)

```diff
-         }, this.api = EE.api, this.tables = EE.tables, this.onError = null !== (mE = EE.onError) && void 0 !== mE ? mE : EE => {
+         }, this.api = kk.api, this.tables = kk.tables, this.onError = null !== (mk = kk.onError) && void 0 !== mk ? mk : kk => {
```

#### 631. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6568` → after: `L6895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6895) · [Before (L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6568)

```diff
-             joins: EE => "message" === EE.type && EE.iD === El.Fc.NewClientOptions,
+             joins: kk => "message" === kk.type && kk.ej === cx.rc.NewClientOptions,
```

#### 632. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6636` → after: `L6963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6963) · [Before (L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6636)

```diff
-             this.AI(mE), null === (XE = EE.reportCameraFault) || void 0 === XE || XE.call(EE, mE)
+             this.Ej(mk), null === (Gk = kk.reportCameraFault) || void 0 === Gk || Gk.call(kk, mk)
```

#### 633. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6652` → after: `L6979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6979) · [Before (L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6652)

```diff
-         return this.itemSources ??= Jl(this.items, this.tables, (() => this.localPlayerAlive()), this.AI), this.itemSources
+         return this.itemSources ??= Px(this.items, this.tables, (() => this.localPlayerAlive()), this.Ej), this.itemSources
```

#### 634. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6668` → after: `L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6995) · [Before (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6668)

```diff
-         return null !== mE && (XE = mE, uE = 0, OE = EE[0], pE = EE[1], lE = EE[2], (0, dO.c)(), (0, oE.ye)(XE, uE, OE, pE, lE));
+         return null !== mk && (Gk = mk, Qk = 0, hk = kk[0], ck = kk[1], xk = kk[2], (0, Qc.c)(), (0, lk.je)(Gk, Qk, hk, ck, xk));
```

#### 635. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6676` → after: `L7003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7003) · [Before (L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6676)

```diff
-         return null === mE ? (this.pendingZoom = EE, !1) : (this.pendingZoom = null, (0, oE.Ag)(mE, 0, EE, 1))
+         return null === mk ? (this.pendingZoom = kk, !1) : (this.pendingZoom = null, (0, lk.lg)(mk, 0, kk, 1))
```

#### 636. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6680` → after: `L7007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7007) · [Before (L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6680)

```diff
-         return null !== mE && (0, oE.xg)(mE, 0, EE ? 1 : 0)
+         return null !== mk && (0, lk.eg)(mk, 0, kk ? 1 : 0)
```

#### 637. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6684` → after: `L7011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7011) · [Before (L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6684)

```diff
-         return null !== EE && (mE = EE, XE = 0, (0, dO.c)(), (0, oE.$f)(mE, XE));
+         return null !== kk && (mk = kk, Gk = 0, (0, Qc.c)(), (0, lk.Ff)(mk, Gk));
```

#### 638. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6699` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7026) · [Before (L6699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6699)

```diff
-         return null !== lE && (0, oE.nf)(lE, 0, EE, mE, XE, uE, OE, pE)
+         return null !== xk && (0, lk.Xe)(xk, 0, kk, mk, Gk, Qk, hk, ck)
```

#### 639. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6703` → after: `L7030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7030) · [Before (L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6703)

```diff
-         return null !== mE && (0, oE.Cg)(mE, 0, null !== EE && void 0 !== EE ? EE : 1 / 0)
+         return null !== mk && (0, lk.ng)(mk, 0, null !== kk && void 0 !== kk ? kk : 1 / 0)
```

#### 640. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6707` → after: `L7034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7034) · [Before (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6707)

```diff
-         return null !== XE && (0, oE.Jf)(XE, 0, EE, mE, 0)
+         return null !== Gk && (0, lk.of)(Gk, 0, kk, mk, 0)
```

#### 641. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6711` → after: `L7038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7038) · [Before (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6711)

```diff
-         return null !== EE && (0, oE.Jf)(EE, 0, 0, 0, 1)
+         return null !== kk && (0, lk.of)(kk, 0, 0, 0, 1)
```

#### 642. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6716` → after: `L7043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7043) · [Before (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6716)

```diff
-         return null !== uE && aO(uE, XE ? AE.Ed : 0, EE, (0, jX.f)(mE))
+         return null !== Qk && hc(Qk, Gk ? Uk.Jd : 0, kk, (0, iG.h)(mk))
```

#### 643. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6737` → after: `L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7064) · [Before (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6737)

```diff
-         this.overflowGen = oE.s.eventOverflowGen(XE, 0), this.resyncOwed = 0 !== oE.s.eventOverflowMask(XE, 0), EE.setGameHost(this), EE.setEventWalker((EE => {
+         this.overflowGen = lk.r.eventOverflowGen(Gk, 0), this.resyncOwed = 0 !== lk.r.eventOverflowMask(Gk, 0), kk.setGameHost(this), kk.setEventWalker((kk => {
```

#### 644. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6745` → after: `L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7072) · [Before (L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6745)

```diff
-         return "off" === this.promptWatch || this.stopped() ? null : rl(oE.s.promptEntity(this.api.apiView, 0))
+         return "off" === this.promptWatch || this.stopped() ? null : kH(lk.r.promptEntity(this.api.apiView, 0))
```

#### 645. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6748` → after: `L7075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7075) · [Before (L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6748)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? oE.yc.None : oE.s.interactLabel(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? lk.yc.None : lk.r.interactLabel(this.api.apiView, 0)
```

#### 646. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6751` → after: `L7078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7078) · [Before (L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6751)

```diff
-         return "touch" !== this.promptWatch || this.stopped() ? 0 : oE.s.interactIcon(this.api.apiView, 0)
+         return "touch" !== this.promptWatch || this.stopped() ? 0 : lk.r.interactIcon(this.api.apiView, 0)
```

#### 647. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6761` → after: `L7088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7088) · [Before (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6761)

```diff
-         "connection" === EE.type ? EE.phase === AE.R.Activated && EE.conn !== this.activeConn && EE.conn > this.closedThrough ? (this.endSession(), this.activeConn = EE.conn, this.endGameGrants(), this.dropGameCamera()) : EE.phase !== AE.R.Left && EE.phase !== AE.R.Closed || EE.c … [truncated]
+         "connection" === kk.type ? kk.phase === Uk.X.Activated && kk.conn !== this.activeConn && kk.conn > this.closedThrough ? (this.endSession(), this.activeConn = kk.conn, this.endGameGrants(), this.dropGameCamera()) : kk.phase !== Uk.X.Left && kk.phase !== Uk.X.Closed || kk.c … [truncated]
```

#### 648. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6782` → after: `L7109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7109) · [Before (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6782)

```diff
-             if ("message" !== EE.type || EE.iD !== El.Fc.GameCodeMessage || EE.payloadKind !== AE.xc.Msgpack) return null;
+             if ("message" !== kk.type || kk.ej !== cx.rc.GameCodeMessage || kk.payloadKind !== Uk.Dc.Msgpack) return null;
```

#### 649. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6796` → after: `L7123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7123) · [Before (L6796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6796)

```diff
-             (0, fE.e)(EE, XE)
+             (0, wk.c)(kk, Gk)
```

#### 650. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6830` → after: `L7157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7157) · [Before (L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6830)

```diff
-         this.highlightOwed = null === mE ? !(0, oE.Te)(EE, 0, Vl, Vl, 0) : !(0, oE.Te)(EE, 0, mE.pos, mE.normal, 1)
+         this.highlightOwed = null === mk ? !(0, lk.Ae)(kk, 0, fx, fx, 0) : !(0, lk.Ae)(kk, 0, mk.pos, mk.normal, 1)
```

#### 651. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6843` → after: `L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7170) · [Before (L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6843)

```diff
-           OE = EE.gameNameWithVariation, pE = null !== (qE = (0, lE.ub)(OE)) && void 0 !== qE ? qE : void 0, UE = (0, RE.m)(EE.lobbyName), DE = (0, RE.y)(EE.lobbyName)
+           hk = kk.gameNameWithVariation, ck = null !== (dk = (0, xk.wb)(hk)) && void 0 !== dk ? dk : void 0, Hk = (0, Dk.h)(kk.lobbyName), Jk = (0, Dk.t)(kk.lobbyName)
```

#### 652. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6854` → after: `L7181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7181) · [Before (L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6854)

```diff
-           IE = null !== (LE = null === (ME = this.options.gameFactory((0, lE.Ab)(OE))) || void 0 === ME ? void 0 : ME(DE, UE, pE, CE)) && void 0 !== LE ? LE : {}
+           jk = null !== (nk = null === (ek = this.options.gameFactory((0, xk.Cb)(hk))) || void 0 === ek ? void 0 : ek(Jk, Hk, ck, Zk)) && void 0 !== nk ? nk : {}
```

#### 653. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6856` → after: `L7183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7183) · [Before (L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6856)

```diff
-           this.AI(JE)
+           this.Ej(pk)
```

#### 654. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6867` → after: `L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7194) · [Before (L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6867)

```diff
-           this.AI(JE)
+           this.Ej(pk)
```

#### 655. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6870` → after: `L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7197) · [Before (L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6870)

```diff
-         this.owners = PE, this.tickers = PE.filter((EE => void 0 !== EE.KI)), this.renderers = PE.filter((EE => void 0 !== EE.onAfterRender)), this.receivers = PE.filter((EE => void 0 !== EE.onReceivedMessageFromServer)), this.writeAltVeto(PE), this.writeHooks(PE), this.writePubl … [truncated]
+         this.owners = gk, this.tickers = gk.filter((kk => void 0 !== kk.kM)), this.renderers = gk.filter((kk => void 0 !== kk.onAfterRender)), this.receivers = gk.filter((kk => void 0 !== kk.onReceivedMessageFromServer)), this.writeAltVeto(gk), this.writeHooks(gk), this.writePubl … [truncated]
```

#### 656. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6881` → after: `L7208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7208) · [Before (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6881)

```diff
-         "arrived" === lE ? (0, BE.f)() : "reset" === lE && (0, BE.d)()
+         "arrived" === xk ? (0, ak.d)() : "reset" === xk && (0, ak.b)()
```

#### 657. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6907-L6909` → after: `L7234-L7236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7234-L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7234-L7236) · [Before (L6907-L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6907-L6909)

```diff
-           uE = oE.s.frameMs(XE, 0);
-         Sl.i.frame(uE, oE.s.heading(XE, 0), oE.s.pitch(XE, 0), Sl.d[EE]);
-         const OE = (0, Cl.k)(EE, uE);
+           Qk = lk.r.frameMs(Gk, 0);
+         ax.n.frame(Qk, lk.r.heading(Gk, 0), lk.r.pitch(Gk, 0), ax.i[kk]);
+         const hk = (0, Xx.j)(kk, Qk);
```

#### 658. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6913` → after: `L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7240) · [Before (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6913)

```diff
-             (0, ul.c)().turnDamageIndicators(EE.cameraHeading), (0, ul.c)().turnSoundCues(EE.cameraHeading)
+             (0, Jx.b)().turnDamageIndicators(kk.cameraHeading), (0, Jx.b)().turnSoundCues(kk.cameraHeading)
```

#### 659. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6924` → after: `L7251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7251) · [Before (L6924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6924)

```diff
-           this.AI(lE)
+           this.Ej(xk)
```

#### 660. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6926` → after: `L7253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7253) · [Before (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6926)

```diff
-         this.showZoom(), this.items.flush(this.AI), this.writePromptWatch(), this.writeCustomButtons();
+         this.showZoom(), this.items.flush(this.Ej), this.writePromptWatch(), this.writeCustomButtons();
```

#### 661. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6928` → after: `L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7255) · [Before (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6928)

```diff
-         this.ticks = 0, (0, Cl.h)(pE, EE, OE, this.AI)
+         this.ticks = 0, (0, Xx.f)(ck, kk, hk, this.Ej)
```

#### 662. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6935` → after: `L7262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7262) · [Before (L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6935)

```diff
-           mE = oE.s.eventOverflowGen(EE, 0),
+           mk = lk.r.eventOverflowGen(kk, 0),
```

#### 663. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6939` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7266) · [Before (L6939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6939)

```diff
-         const uE = oE.s.eventOverflowMask(EE, 0),
+         const Qk = lk.r.eventOverflowMask(kk, 0),
```

#### 664. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6941` → after: `L7268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7268) · [Before (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6941)

```diff
-         0 === uE || null === OE || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, oE.Ae)(OE, 0, uE);
+         0 === Qk || null === hk || this.stopped() ? this.resyncOwed = !1 : this.resyncOwed = !(0, lk.pe)(hk, 0, Qk);
```

#### 665. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6948` → after: `L7275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7275) · [Before (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6948)

```diff
-         if (EE === oE.kc.Director) try {
+         if (kk === lk.ic.Director) try {
```

#### 666. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6951` → after: `L7278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7278) · [Before (L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6951)

```diff
-           return this.AI(qE), oE.lb.None
+           return this.Ej(dk), lk.qb.None
```

#### 667. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6953` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7280) · [Before (L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6953)

```diff
-         if (!this.sessionLive || void 0 !== this.fault) return EE === oE.kc.AltVeto ? oE.h.Allow : 0;
+         if (!this.sessionLive || void 0 !== this.fault) return kk === lk.ic.AltVeto ? lk.i.Allow : 0;
```

#### 668. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6970-L6971` → after: `L7297-L7298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7297-L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7297-L7298) · [Before (L6970-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6970-L6971)

```diff
-           case oE.kc.AltVeto:
-           case oE.kc.AltAction: {
+           case lk.ic.AltVeto:
+           case lk.ic.AltAction: {
```

#### 669. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6976` → after: `L7303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7303) · [Before (L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6976)

```diff
-             if (EE === oE.kc.AltAction) return this.first((EE => {
+             if (kk === lk.ic.AltAction) return this.first((kk => {
```

#### 670. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6984` → after: `L7311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7311) · [Before (L6984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6984)

```diff
-             return "preventAction" === eE ? oE.h.Prevent : "preventPlacement" === eE ? oE.h.PreventPlacement : oE.h.Allow
+             return "preventAction" === Xk ? lk.i.Prevent : "preventPlacement" === Xk ? lk.i.PreventPlacement : lk.i.Allow
```

#### 671. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6986` → after: `L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7313) · [Before (L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6986)

```diff
-           case oE.kc.Click: {
+           case lk.ic.Click: {
```

#### 672. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6988-L6989` → after: `L7315-L7316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7315-L7316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7315-L7316) · [Before (L6988-L6989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6988-L6989)

```diff
-               CE = 0 !== (EE & oE.U.Alt),
-               IE = 0 !== (EE & oE.U.HasPos),
+               Zk = 0 !== (kk & lk.W.Alt),
+               jk = 0 !== (kk & lk.W.HasPos),
```

#### 673. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6993` → after: `L7320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7320) · [Before (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6993)

```diff
-               PE = 0 !== (EE & oE.U.Up),
+               gk = 0 !== (kk & lk.W.Up),
```

#### 674. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6995` → after: `L7322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7322) · [Before (L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6995)

```diff
-             if (0 === (EE & oE.U.AttackOnly) && this.first((EE => {
+             if (0 === (kk & lk.W.AttackOnly) && this.first((kk => {
```

#### 675. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7008` → after: `L7335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7335) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7008)

```diff
-           case oE.kc.ChangeBlock: {
+           case lk.ic.ChangeBlock: {
```

#### 676. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7016` → after: `L7343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7343) · [Before (L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7016)

```diff
-           case oE.kc.DropItem: {
+           case lk.ic.DropItem: {
```

#### 677. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7024` → after: `L7351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7351) · [Before (L7024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7024)

```diff
-             return this.onError(new Error(`Unknown game call kind ${EE}`)), 0
+             return this.onError(new Error(`Unknown game call kind ${kk}`)), 0
```

#### 678. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7028` → after: `L7355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7355) · [Before (L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7028)

```diff
-         const UE = OE === oE.Zc ? null : Gl.decode(this.api.eventBytes(pE, Math.min(OE, lE)));
+         const Hk = hk === lk.Tc ? null : Ax.decode(this.api.eventBytes(ck, Math.min(hk, xk)));
```

#### 679. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7030-L7032` → after: `L7357-L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7357-L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7357-L7359) · [Before (L7030-L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7030-L7032)

```diff
-           PO: [EE, mE, XE],
-           oO: uE,
-           JO: UE
+           rk: [kk, mk, Gk],
+           sk: Qk,
+           km: Hk
```

#### 680. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7040` → after: `L7367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7367) · [Before (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7040)

```diff
-         })), this.DI("blockChangeRefused", null), this.DI("EditBoard", {
+         })), this.Ij("blockChangeRefused", null), this.Ij("EditBoard", {
```

#### 681. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7042` → after: `L7369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7369) · [Before (L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7042)

```diff
-         }), this.DI("EditCodeBlock", {
+         }), this.Ij("EditCodeBlock", {
```

#### 682. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7048` → after: `L7375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7375) · [Before (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7048)

```diff
-         EE === oE.Fc.ChestOpened ? this.items.chestOpened(XE, uE, OE) : EE !== oE.Fc.Synced && EE !== oE.Fc.ChestClosed && EE !== oE.Fc.ChestRefreshed || this.items.touch(), this.guard((() => {
+         kk === lk.Cc.ChestOpened ? this.items.chestOpened(Gk, Qk, hk) : kk !== lk.Cc.Synced && kk !== lk.Cc.ChestClosed && kk !== lk.Cc.ChestRefreshed || this.items.touch(), this.guard((() => {
```

#### 683. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7051-L7052` → after: `L7378-L7379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7378-L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7378-L7379) · [Before (L7051-L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7051-L7052)

```diff
-               case oE.Fc.Synced:
-                 DE.n.DI("syncedInvenFromServer");
+               case lk.Cc.Synced:
+                 Jk.l.Ij("syncedInvenFromServer");
```

#### 684. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7054-L7056` → after: `L7381-L7383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7381-L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7381-L7383) · [Before (L7054-L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7054-L7056)

```diff
-               case oE.Fc.ChestOpened:
-               case oE.Fc.ChestClosed:
-                 DE.n.DI("chestToggleFromServer", EE === oE.Fc.ChestOpened, !0);
+               case lk.Cc.ChestOpened:
+               case lk.Cc.ChestClosed:
+                 Jk.l.Ij("chestToggleFromServer", kk === lk.Cc.ChestOpened, !0);
```

#### 685. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7058-L7059` → after: `L7385-L7386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7385-L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7385-L7386) · [Before (L7058-L7059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7058-L7059)

```diff
-               case oE.Fc.ChestRefreshed:
-                 DE.n.DI("chestRefreshedFromServer");
+               case lk.Cc.ChestRefreshed:
+                 Jk.l.Ij("chestRefreshedFromServer");
```

#### 686. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7061-L7063` → after: `L7388-L7390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7388-L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7388-L7390) · [Before (L7061-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7061-L7063)

```diff
-               case oE.Fc.EnchantingTable:
-                 DE.n.DI("enchantingTable", {
-                   TD: uE,
+               case lk.Cc.EnchantingTable:
+                 Jk.l.Ij("enchantingTable", {
+                   vH: Qk,
```

#### 687. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7067-L7068` → after: `L7394-L7395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7394-L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7394-L7395) · [Before (L7067-L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7067-L7068)

```diff
-               case oE.Fc.HotbarRequest:
-                 DE.n.DI("setSelectedInventorySlotI", mE, !0);
+               case lk.Cc.HotbarRequest:
+                 Jk.l.Ij("setSelectedInventorySlotI", mk, !0);
```

#### 688. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7070-L7071` → after: `L7397-L7398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7397-L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7397-L7398) · [Before (L7070-L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7070-L7071)

```diff
-               case oE.Fc.Scrolled:
-                 DE.n.DI("ScrollInventorySlot", mE);
+               case lk.Cc.Scrolled:
+                 Jk.l.Ij("ScrollInventorySlot", mk);
```

#### 689. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7073-L7074` → after: `L7400-L7401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7400-L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7400-L7401) · [Before (L7073-L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7073-L7074)

```diff
-               case oE.Fc.NumberKey:
-                 DE.n.DI("numkeyPressed", mE + 1);
+               case lk.Cc.NumberKey:
+                 Jk.l.Ij("numkeyPressed", mk + 1);
```

#### 690. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7076-L7077` → after: `L7403-L7404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7403-L7404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7403-L7404) · [Before (L7076-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7076-L7077)

```diff
-               case oE.Fc.DropRequested:
-                 DE.n.DI("DropInvenItem", 0 !== mE);
+               case lk.Cc.DropRequested:
+                 Jk.l.Ij("DropInvenItem", 0 !== mk);
```

#### 691. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7080` → after: `L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7407) · [Before (L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7080)

```diff
-                 throw new PE.c(`InventoryEvent of no kind: what ${EE}`)
+                 throw new gk.e(`InventoryEvent of no kind: what ${kk}`)
```

#### 692. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7089` → after: `L7416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7416) · [Before (L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7089)

```diff
-         this.DI("shotPlayer", {
+         this.Ij("shotPlayer", {
```

#### 693. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7097-L7098` → after: `L7424-L7425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7424-L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7424-L7425) · [Before (L7097-L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7097-L7098)

```diff
-         if (0 === (XE & AE._b.Watched)) this.DI("closeShopOnDamaged", null);
-         else if (!(0, gE.d)()) return;
+         if (0 === (Gk & Uk.ac.Watched)) this.Ij("closeShopOnDamaged", null);
+         else if (!(0, Yk.g)()) return;
```

#### 694. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7100-L7101` → after: `L7427-L7428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7427-L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7427-L7428) · [Before (L7100-L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7100-L7101)

```diff
-           DE.n.DI("damagedByOtherPlayer", {
-             RE: null,
+           Jk.l.Ij("damagedByOtherPlayer", {
+             lc: null,
```

#### 695. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7103` → after: `L7430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7430) · [Before (L7103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7103)

```diff
-             yp: EE
+             wQ: kk
```

#### 696. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7109-L7110` → after: `L7436-L7437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7436-L7437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7436-L7437) · [Before (L7109-L7110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7109-L7110)

```diff
-           DE.n.DI("yourAttackHit", {
-             Lp: uE,
+           Jk.l.Ij("yourAttackHit", {
+             Im: Qk,
```

#### 697. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7117` → after: `L7444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7444) · [Before (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7117)

```diff
-         this.localPhysicsType = EE, this.DI("PlayerPhysicsTypeUpdate", EE)
+         this.localPhysicsType = kk, this.Ij("PlayerPhysicsTypeUpdate", kk)
```

#### 698. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7121` → after: `L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7448) · [Before (L7121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7121)

```diff
-           EE === AE.Rd.UPDATE ? (0, WE.h)(mE, {
+           kk === Uk.Yd.UPDATE ? (0, Ok.j)(mk, {
```

#### 699. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7126` → after: `L7453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7453) · [Before (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7126)

```diff
-           }) : KE.d.remove(mE)
+           }) : Ek.e.remove(mk)
```

#### 700. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7133` → after: `L7460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7460) · [Before (L7133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7133)

```diff
-         this.DI("showBottomMessage", {
+         this.Ij("showBottomMessage", {
```

#### 701. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7140` → after: `L7467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7467) · [Before (L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7140)

```diff
-         this.DI("showBottomMessage", wl)
+         this.Ij("showBottomMessage", zx)
```

#### 702. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7144` → after: `L7471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7471) · [Before (L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7144)

```diff
-         !this.zoomUnshown || EE && this.zoomHeld || (this.zoomUnshown = !1, this.DI("cameraZoomSet", this.zoom)), this.zoomHeld = EE
+         !this.zoomUnshown || kk && this.zoomHeld || (this.zoomUnshown = !1, this.Ij("cameraZoomSet", this.zoom)), this.zoomHeld = kk
```

#### 703. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7149-L7153` → after: `L7476-L7480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7476-L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7476-L7480) · [Before (L7149-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7149-L7153)

```diff
-             RE: mE,
-             fE: XE
-           } = (0, zl.e)(Ql.v, EE);
-           DE.n.DI("damagedByOtherPlayer", {
-             RE: mE,
+             lc: mk,
+             qc: Gk
+           } = (0, ux.c)(Dx.r, kk);
+           Jk.l.Ij("damagedByOtherPlayer", {
+             lc: mk,
```

#### 704. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7174` → after: `L7501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7501) · [Before (L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7174)

```diff
-                   mode: oE.le.All,
+                   mode: lk.Xd.All,
```

#### 705. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7178-L7179` → after: `L7505-L7506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7505-L7506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7505-L7506) · [Before (L7178-L7179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7178-L7179)

```diff
-               } return uE ? XE.size > oE.Qc ? {
-               mode: oE.le.All,
+               } return Qk ? Gk.size > lk.Jc ? {
+               mode: lk.Xd.All,
```

#### 706. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7182` → after: `L7509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7509) · [Before (L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7182)

```diff
-               mode: oE.le.Filter,
+               mode: lk.Xd.Filter,
```

#### 707. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7185` → after: `L7512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7512) · [Before (L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7185)

```diff
-               mode: oE.le.Off,
+               mode: lk.Xd.Off,
```

#### 708. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7191` → after: `L7518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7518) · [Before (L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7191)

```diff
-             mode: oE.le.All,
+             mode: lk.Xd.All,
```

#### 709. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7195` → after: `L7522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7522) · [Before (L7195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7195)

```diff
-         if (XE.mode === oE.le.Off && !this.vetoSet) return;
+         if (Gk.mode === lk.Xd.Off && !this.vetoSet) return;
```

#### 710. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7197` → after: `L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7524) · [Before (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7197)

```diff
-         (0, oE.gg)(mE, 0, XE.mode, XE.roots.length, uE) ? this.vetoSet = XE.mode !== oE.le.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
+         (0, lk.Mf)(mk, 0, Gk.mode, Gk.roots.length, Qk) ? this.vetoSet = Gk.mode !== lk.Xd.Off: this.onError(new Error("SetAltVeto didn't fit the command ring"))
```

#### 711. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7210` → after: `L7537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7537) · [Before (L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7210)

```diff
-           for (const XE of EE) XE.onPlayerAltAction && (mE |= 1 << oE.kc.AltAction), (XE.onPlayerClick || XE.onPlayerClickUp || XE.onPlayerAttackEntity) && (mE |= 1 << oE.kc.Click), XE.onPlayerChangeBlock && (mE |= 1 << oE.kc.ChangeBlock), XE.onPlayerDropItem && (mE |= 1 << oE.kc … [truncated]
+           for (const Gk of kk) Gk.onPlayerAltAction && (mk |= 1 << lk.ic.AltAction), (Gk.onPlayerClick || Gk.onPlayerClickUp || Gk.onPlayerAttackEntity) && (mk |= 1 << lk.ic.Click), Gk.onPlayerChangeBlock && (mk |= 1 << lk.ic.ChangeBlock), Gk.onPlayerDropItem && (mk |= 1 << lk.ic … [truncated]
```

#### 712. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7213` → after: `L7540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7540) · [Before (L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7213)

```diff
-         (0 !== XE || this.hooksSet) && ((0, oE.mg)(mE, 0, XE) ? this.hooksSet = 0 !== XE : this.onError(new Error("SetHooks didn't fit the command ring")))
+         (0 !== Gk || this.hooksSet) && ((0, lk.Tf)(mk, 0, Gk) ? this.hooksSet = 0 !== Gk : this.onError(new Error("SetHooks didn't fit the command ring")))
```

#### 713. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7222` → after: `L7549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7549) · [Before (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7222)

```diff
-         mE !== this.promptWatchSent && EE && !this.stopped() && (0, oE.Kg)(EE, 0, Yl[mE]) && (this.promptWatchSent = mE)
+         mk !== this.promptWatchSent && kk && !this.stopped() && (0, lk.vg)(kk, 0, rx[mk]) && (this.promptWatchSent = mk)
```

#### 714. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7226` → after: `L7553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7553) · [Before (L7226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7226)

```diff
-         mE && EE !== this.writtenPublicLobby && ((0, oE.yg)(mE, 0, EE ? 1 : 0) ? this.writtenPublicLobby = EE : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
+         mk && kk !== this.writtenPublicLobby && ((0, lk.ig)(mk, 0, kk ? 1 : 0) ? this.writtenPublicLobby = kk : this.onError(new Error("SetPublicLobby didn't fit the command ring")))
```

#### 715. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7230` → after: `L7557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7557) · [Before (L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7230)

```diff
-         mE && ((0, oE.sg)(mE, 0, null === EE ? 0 : 1, null === EE ? nl : vl.encode(EE)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
+         mk && ((0, lk.Zf)(mk, 0, null === kk ? 0 : 1, null === kk ? Fx : yx.encode(kk)) || this.onError(new Error("SetLocalDbId didn't fit the command ring")))
```

#### 716. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7240` → after: `L7567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7567) · [Before (L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7240)

```diff
-             this.AI(XE)
+             this.Ej(Gk)
```

#### 717. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7246` → after: `L7573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7573) · [Before (L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7246)

```diff
-           DE.n.DI(EE, mE)
+           Jk.l.Ij(kk, mk)
```

#### 718. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7253` → after: `L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7580) · [Before (L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7253)

```diff
-           this.AI(EE)
+           this.Ej(kk)
```

#### 719. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7260` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7587) · [Before (L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7260)

```diff
-           this.AI(EE)
+           this.Ej(kk)
```

#### 720. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7265` → after: `L7592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7592) · [Before (L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7265)

```diff
-         this.sessionLive = !1, this.localPhysicsType = sE.q.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
+         this.sessionLive = !1, this.localPhysicsType = uk.o.DEFAULT, this.thirdPersonWanted = !1, this.thirdPersonHeld = !1;
```

#### 721. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7295` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7622) · [Before (L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7295)

```diff
-         void 0 !== mE && this.AI(mE)
+         void 0 !== mk && this.Ej(mk)
```

#### 722. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7305` → after: `L7632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7632) · [Before (L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7305)

```diff
-             XE ? this.onError(OE) : this.AI(OE)
+             Gk ? this.onError(hk) : this.Ej(hk)
```

#### 723. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7313` → after: `L7640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7640) · [Before (L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7313)

```diff
-           this.AI(mE)
+           this.Ej(mk)
```

#### 724. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7319` → after: `L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7646) · [Before (L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7319)

```diff
-       return EE === oE.bd ? null : String(EE)
+       return kk === lk.Xc ? null : String(kk)
```

#### 725. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7323` → after: `L7650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7650) · [Before (L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7323)

```diff
-       EE.KI(AE.Jd)
+       kk.kM(Uk.Od)
```

#### 726. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7352-L7356` → after: `L7679-L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7679-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7679-L7682) · [Before (L7352-L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7352-L7356)

```diff
-     var OU = XE(38422),
-       pU = XE(38398),
-       lU = XE(7917),
-       UU = XE(13259),
-       DU = XE(38427);
+     var dH = Gk(38849),
+       ZH = Gk(38839),
+       jH = Gk(13480),
+       MH = Gk(38858);
```

#### 727. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7360` → after: `L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7686) · [Before (L7360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7360)

```diff
-           src: [...(0, UU.k)(EE).src],
+           src: [...(0, jH.q)(kk).src],
```

#### 728. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7365` → after: `L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7691) · [Before (L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7365)

```diff
-       return mE.load = () => (mE._preload = !0, (0, DU.d)(EE), XE()), mE
+       return mk.load = () => (mk._preload = !0, (0, MH.e)(kk), Gk()), mk
```

#### 729. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7393` → after: `L7719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7719) · [Before (L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7393)

```diff
-         (0, XO.g)(EE)
+         (0, Jh.l)(kk)
```

#### 730. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7396` → after: `L7722-L7748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7722-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7722-L7748) · [Before (L7396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7396)

```diff
-         (0, mO.c)(EE, mE, XE)
+         ! function(kk, mk, Gk) {
+           var Qk;
+           const hk = kk,
+             ck = hk._webAudio ? null === (Qk = hk._soundById(mk)) || void 0 === Qk ? void 0 : Qk._node : void 0,
+             {
+               ctx: xk,
+               masterGain: Hk
+             } = mh.howlerOutput;
+           if (!ck || !xk || !Hk) return;
+           const Jk = ch.get(ck);
+           if ((null === Jk || void 0 === Jk ? void 0 : Jk.id) === mk && Jk.muffle === Gk) return;
+           if (Jk && xh(ck, Jk), null === Gk) return;
+           const dk = Hh(xk, Hk, Gk);
+           ck.disconnect(Hk), ck.connect(dk);
+           const Zk = () => {
+             const kk = ch.get(ck);
+ ... (11 more added lines; see GitHub link above)
```

#### 731. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7399` → after: `L7751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7751) · [Before (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7399)

```diff
-     var LU = XE(41791);
+     var gH = Gk(42195);
```

#### 732. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7411` → after: `L7763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7763) · [Before (L7411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7411)

```diff
-         this.hidesHud !== EE && (this.hidesHud = EE, Gu.e.set({
+         this.hidesHud !== kk && (this.hidesHud = kk, BQ.b.set({
```

#### 733. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7433` → after: `L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7785) · [Before (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7433)

```diff
-       Gu.e.get("scriptedCameraFacing") !== EE && Gu.e.set({
+       BQ.b.get("scriptedCameraFacing") !== kk && BQ.b.set({
```

#### 734. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7437-L7442` → after: `L7789-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7789-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7789-L7794) · [Before (L7437-L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7437-L7442)

```diff
-     var yU = XE(9813),
-       bU = XE(9741),
-       HU = XE(43598),
-       hU = XE(43914),
-       jU = XE(6334);
-     const zU = Object.entries(oE.ic).reduce(((EE, mE) => {
+     var LH = Gk(9886),
+       iH = Gk(9799),
+       IH = Gk(44042),
+       TH = Gk(44355),
+       vH = Gk(6291);
+     const SH = Object.entries(lk.gc).reduce(((kk, mk) => {
```

#### 735. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7449` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7801) · [Before (L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7449)

```diff
-       return 0 !== ((null !== (XE = EE.itemFlags[mE]) && void 0 !== XE ? XE : 0) & oE.Gc.Stackable)
+       return 0 !== ((null !== (Gk = kk.itemFlags[mk]) && void 0 !== Gk ? Gk : 0) & lk.Dc.Stackable)
```

#### 736. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7464` → after: `L7816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7816) · [Before (L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7464)

```diff
-           return XE === oE.Lc ? void 0 : XE
+           return Gk === lk.Fc ? void 0 : Gk
```

#### 737. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7468` → after: `L7820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7820) · [Before (L7468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7468)

```diff
-           const uE = null !== (XE = EE.itemHarvests[mE]) && void 0 !== XE ? XE : 0;
+           const Qk = null !== (Gk = kk.itemHarvests[mk]) && void 0 !== Gk ? Gk : 0;
```

#### 738. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7473-L7474` → after: `L7825-L7826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7825-L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7825-L7826) · [Before (L7473-L7474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7473-L7474)

```diff
-           const OE = null !== (XE = EE.itemLevels[mE]) && void 0 !== XE ? XE : oE.Lc;
-           return OE !== oE.Lc ? OE : null !== (uE = (0, ql.harvestsNullLevelOf)(mE)) && void 0 !== uE ? uE : void 0
+           const hk = null !== (Gk = kk.itemLevels[mk]) && void 0 !== Gk ? Gk : lk.Fc;
+           return hk !== lk.Fc ? hk : null !== (Qk = (0, ex.harvestsNullLevelOf)(mk)) && void 0 !== Qk ? Qk : void 0
```

#### 739. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7495` → after: `L7847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7847) · [Before (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7495)

```diff
-           if (void 0 === mE) throw new Error(`No item is named ${EE}, an item's root`);
+           if (void 0 === mk) throw new Error(`No item is named ${kk}, an item's root`);
```

#### 740. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7506-L7513` → after: `L7858-L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7858-L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7858-L7865) · [Before (L7506-L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7506-L7513)

```diff
-           blockFlags: sU(OE, oE.B.BYTES, oE.B.flags),
-           blockHarvestTypes: sU(OE, oE.B.BYTES, oE.B.harvestType),
-           blockHarvestLevels: sU(OE, oE.B.BYTES, oE.B.harvestLevel),
-           blockAttachedTops: RU(OE, oE.B.BYTES, oE.B.attachedTop),
-           itemFlags: sU(pE, oE.Kc.BYTES, oE.Kc.flags),
-           itemHarvests: sU(pE, oE.Kc.BYTES, oE.Kc.harvests),
-           itemLevels: sU(pE, oE.Kc.BYTES, oE.Kc.level)
-         }, (0, jU.h)(Object.freeze(uE)), (0, hU.g)()
+           blockFlags: wH(hk, lk.A.BYTES, lk.A.flags),
+           blockHarvestTypes: wH(hk, lk.A.BYTES, lk.A.harvestType),
+           blockHarvestLevels: wH(hk, lk.A.BYTES, lk.A.harvestLevel),
+           blockAttachedTops: EH(hk, lk.A.BYTES, lk.A.attachedTop),
+           itemFlags: wH(ck, lk.Ec.BYTES, lk.Ec.flags),
+           itemHarvests: wH(ck, lk.Ec.BYTES, lk.Ec.harvests),
+           itemLevels: wH(ck, lk.Ec.BYTES, lk.Ec.level)
+         }, (0, vH.n)(Object.freeze(Qk)), (0, TH.g)()
```

#### 741. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7516-L7518` → after: `L7868-L7870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7868-L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7868-L7870) · [Before (L7516-L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7516-L7518)

```diff
-         if ("number" === typeof EE) return void 0 === (0, jU.d)(EE) ? void 0 : EE;
-         const mE = (0, jU.c)(EE);
-         return void 0 === mE && SU.test(EE) ? void 0 === (0, jU.d)(+EE) ? void 0 : +EE : mE
+         if ("number" === typeof kk) return void 0 === (0, vH.f)(kk) ? void 0 : kk;
+         const mk = (0, vH.e)(kk);
+         return void 0 === mk && DH.test(kk) ? void 0 === (0, vH.f)(+kk) ? void 0 : +kk : mk
```

#### 742. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7521` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7873) · [Before (L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7521)

```diff
-         if (!EE || EE === yU.d) return yU.g;
+         if (!kk || kk === LH.b) return LH.d;
```

#### 743. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7523` → after: `L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7875) · [Before (L7523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7523)

```diff
-         if (void 0 === mE) throw new Error(`Item ${EE} not found in registry`);
+         if (void 0 === mk) throw new Error(`Item ${kk} not found in registry`);
```

#### 744. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7527` → after: `L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7879) · [Before (L7527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7527)

```diff
-         return 0 !== EE && void 0 !== (0, jU.d)(EE) ? this.metaOf(EE).rootId : EE
+         return 0 !== kk && void 0 !== (0, vH.f)(kk) ? this.metaOf(kk).rootId : kk
```

#### 745. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7530` → after: `L7882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7882) · [Before (L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7530)

```diff
-         return this.metas[EE] ??= (0, bU.o)((0, jU.d)(EE), EE, this.rootIdOf, (0, ql.rootMetaDescOf)(EE))
+         return this.metas[kk] ??= (0, iH.j)((0, vH.f)(kk), kk, this.rootIdOf, (0, ex.rootMetaDescOf)(kk))
```

#### 746. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7533` → after: `L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7885) · [Before (L7533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7533)

```diff
-         if (!EE || EE === yU.d) return 0;
+         if (!kk || kk === LH.b) return 0;
```

#### 747. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7535` → after: `L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7887) · [Before (L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7535)

```diff
-         if (void 0 === mE) throw new Error(`Invalid block name. You sent ${EE}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
+         if (void 0 === mk) throw new Error(`Invalid block name. You sent ${kk}. The only valid item names are 'Air' and those contained within the blockMetadata/itemMetadata files`);
```

#### 748. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7539` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7891) · [Before (L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7539)

```diff
-         if (!EE || EE === yU.d) return yU.d;
+         if (!kk || kk === LH.b) return LH.b;
```

#### 749. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7541-L7542` → after: `L7893-L7894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7893-L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7893-L7894) · [Before (L7541-L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7541-L7542)

```diff
-         if (void 0 === mE) throw new Error(`Item ${EE} not found in registry`);
-         return (0, jU.d)(mE)
+         if (void 0 === mk) throw new Error(`Item ${kk} not found in registry`);
+         return (0, vH.f)(mk)
```

#### 750. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7546` → after: `L7898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7898) · [Before (L7546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7546)

```diff
-         if (EE === yU.d) return 0;
+         if (kk === LH.b) return 0;
```

#### 751. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7550-L7551` → after: `L7902-L7903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7902-L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7902-L7903) · [Before (L7550-L7551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7550-L7551)

```diff
-             uE = mE > 0 ? (0, jU.c)(EE.slice(0, mE)) : void 0;
-           XE = void 0 !== uE && this.isBlockId(uE) && (0, ql.rootMetaDescOf)(uE) === EE ? uE : void 0
+             Qk = mk > 0 ? (0, vH.e)(kk.slice(0, mk)) : void 0;
+           Gk = void 0 !== Qk && this.isBlockId(Qk) && (0, ex.rootMetaDescOf)(Qk) === kk ? Qk : void 0
```

#### 752. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7554` → after: `L7906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7906) · [Before (L7554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7554)

```diff
-         if (!mE) throw new Error(`Invalid block name. You sent ${EE}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
+         if (!mk) throw new Error(`Invalid block name. You sent ${kk}. The only valid block names are 'Air' and those contained within the blockMetadata.ts file`);
```

#### 753. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7561` → after: `L7913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7913) · [Before (L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7561)

```diff
-         return 0 !== EE && (0, jU.d)(EE) || yU.d
+         return 0 !== kk && (0, vH.f)(kk) || LH.b
```

#### 754. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7569` → after: `L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7921) · [Before (L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7569)

```diff
-           name: (0, jU.d)(mE),
+           name: (0, vH.f)(mk),
```

#### 755. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7579` → after: `L7931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7931) · [Before (L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7579)

```diff
-         if (HU.d.has(mE)) {
+         if (IH.e.has(mk)) {
```

#### 756. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7581` → after: `L7933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7933) · [Before (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7581)

```diff
-             uE = this.options.get((0, HU.h)(XE, mE));
+             Qk = this.options.get((0, IH.f)(Gk, mk));
```

#### 757. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7595-L7596` → after: `L7947-L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7947-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7947-L7948) · [Before (L7595-L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7595-L7596)

```diff
-           throw new Error(`ClientApi.${EE} is not available yet in the wasm client (${mE})`)
-         }(`getItemStat("${EE}")`, `a table of the stat: the wasm client answers ${Object.keys(iU).join(", ")}`), mE
+           throw new Error(`ClientApi.${kk} is not available yet in the wasm client (${mk})`)
+         }(`getItemStat("${kk}")`, `a table of the stat: the wasm client answers ${Object.keys(aH).join(", ")}`), mk
```

#### 758. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7601` → after: `L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7953) · [Before (L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7601)

```diff
-         return null !== OE && void 0 !== OE || "displayName" !== mE ? OE : this.getItemName(EE)
+         return null !== hk && void 0 !== hk || "displayName" !== mk ? hk : this.getItemName(kk)
```

#### 759. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7607` → after: `L7959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7959) · [Before (L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7607)

```diff
-         return this.getClientOption(`${EE}GunStats`)
+         return this.getClientOption(`${kk}GunStats`)
```

#### 760. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7614` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7966) · [Before (L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7614)

```diff
-         return 0 !== ((null !== (mE = this.props.blockFlags[EE]) && void 0 !== mE ? mE : 0) & oE.y.Solid)
+         return 0 !== ((null !== (mk = this.props.blockFlags[kk]) && void 0 !== mk ? mk : 0) & lk.z.Solid)
```

#### 761. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7621` → after: `L7973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7973) · [Before (L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7621)

```diff
-         return 0 !== ((null !== (mE = this.props.blockFlags[EE]) && void 0 !== mE ? mE : 0) & oE.y.Fluid)
+         return 0 !== ((null !== (mk = this.props.blockFlags[kk]) && void 0 !== mk ? mk : 0) & lk.z.Fluid)
```

#### 762. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7625` → after: `L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7977) · [Before (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7625)

```diff
-         return 0 !== ((null !== (mE = this.props.blockFlags[EE]) && void 0 !== mE ? mE : 0) & oE.y.PlaceOver)
+         return 0 !== ((null !== (mk = this.props.blockFlags[kk]) && void 0 !== mk ? mk : 0) & lk.z.PlaceOver)
```

#### 763. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7629` → after: `L7981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7981) · [Before (L7629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7629)

```diff
-         return null !== (mE = this.props.blockAttachedTops[EE]) && void 0 !== mE ? mE : 0
+         return null !== (mk = this.props.blockAttachedTops[kk]) && void 0 !== mk ? mk : 0
```

#### 764. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7646-L7648` → after: `L7998-L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7998-L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7998-L8000) · [Before (L7646-L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7646-L7648)

```diff
-               for (let EE = 0; EE + oE.$d.BYTES <= pE; EE += oE.$d.BYTES) UE.push(Object.freeze({
-                 item: mE.nameOfId(oE.$d.item(lE, EE)),
-                 amt: oE.$d.amount(lE, EE)
+               for (let kk = 0; kk + lk.Pd.BYTES <= ck; kk += lk.Pd.BYTES) Hk.push(Object.freeze({
+                 item: mk.nameOfId(lk.Pd.item(xk, kk)),
+                 amt: lk.Pd.amount(xk, kk)
```

#### 765. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7668-L7677` → after: `L8020-L8029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8020-L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8020-L8029) · [Before (L7668-L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7668-L7677)

```diff
-     var gU = XE(41383),
-       WU = XE(1661),
-       xU = XE(38801),
-       NU = XE(39050),
-       FU = XE(12875),
-       wU = XE(41715),
-       GU = XE(1244),
-       vU = XE(6049),
-       nU = XE(42423),
-       VU = XE(53596);
+     var bH = Gk(41740),
+       tH = Gk(1553),
+       BH = Gk(39098),
+       NH = Gk(10185),
+       WH = Gk(10170),
+       VH = Gk(42099),
+       zH = Gk(1155),
+       AH = Gk(6025),
+       yH = Gk(42860),
+       FH = Gk(54213);
```

#### 766. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7685` → after: `L8037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8037) · [Before (L7685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7685)

```diff
-       return mE.byteLength < AE.Oc ? mE : mE.subarray(0, AE.Oc - 1)
+       return mk.byteLength < Uk.Zc ? mk : mk.subarray(0, Uk.Zc - 1)
```

#### 767. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7693` → after: `L8045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8045) · [Before (L7693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7693)

```diff
-         this.keyframesVersion = YU, this.reloadFrom = null !== (EE = null === (mE = this.view()) || void 0 === mE ? void 0 : mE.version) && void 0 !== EE ? EE : YU
+         this.keyframesVersion = fH, this.reloadFrom = null !== (kk = null === (mk = this.view()) || void 0 === mk ? void 0 : mk.version) && void 0 !== kk ? kk : fH
```

#### 768. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7696` → after: `L8048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8048) · [Before (L7696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7696)

```diff
-         const mE = 1 === this.deps.core.wEE(EE);
+         const mk = 1 === this.deps.core.Jkk(kk);
```

#### 769. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7718` → after: `L8070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8070) · [Before (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7718)

```diff
-         this.deps.replay.setCameraMode(VU.b.indexOf(EE))
+         this.deps.replay.setCameraMode(FH.c.indexOf(kk))
```

#### 770. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7722` → after: `L8074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8074) · [Before (L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7722)

```diff
-         const mE = oE.s.replayViewPtr(this.deps.apiView(), 0);
+         const mk = lk.r.replayViewPtr(this.deps.apiView(), 0);
```

#### 771. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7724-L7725` → after: `L8076-L8077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8076-L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8076-L8077) · [Before (L7724-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7724-L7725)

```diff
-         const XE = new DataView(this.deps.buffer(), mE, oE.Xd.BYTES),
-           uE = oE.Xd.version(XE, 0),
+         const Gk = new DataView(this.deps.buffer(), mk, lk.Jd.BYTES),
+           Qk = lk.Jd.version(Gk, 0),
```

#### 772. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7728` → after: `L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8080) · [Before (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7728)

```diff
-         const pE = oE.Xd.markIn(XE, 0),
+         const ck = lk.Jd.markIn(Gk, 0),
```

#### 773. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7731-L7736` → after: `L8083-L8088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8083-L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8083-L8088) · [Before (L7731-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7731-L7736)

```diff
-             state: oE.Xd.state(XE, 0),
-             cameraMode: null !== (EE = VU.b[oE.Xd.cameraMode(XE, 0)]) && void 0 !== EE ? EE : "recording",
-             KI: oE.Xd.KI(XE, 0),
-             totalTicks: oE.Xd.totalTicks(XE, 0),
-             speed: oE.Xd.speed(XE, 0),
-             mark: pE === oE.Vd ? null : {
+             state: lk.Jd.state(Gk, 0),
+             cameraMode: null !== (kk = FH.c[lk.Jd.cameraMode(Gk, 0)]) && void 0 !== kk ? kk : "recording",
+             kM: lk.Jd.kM(Gk, 0),
+             totalTicks: lk.Jd.totalTicks(Gk, 0),
+             speed: lk.Jd.speed(Gk, 0),
+             mark: ck === lk.Id ? null : {
```

#### 774. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7738` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8090) · [Before (L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7738)

```diff
-               outTick: oE.Xd.markOut(XE, 0)
+               outTick: lk.Jd.markOut(Gk, 0)
```

#### 775. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7740` → after: `L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8092) · [Before (L7740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7740)

```diff
-             editVersion: oE.Xd.editVersion(XE, 0)
+             editVersion: lk.Jd.editVersion(Gk, 0)
```

#### 776. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7748` → after: `L8100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8100) · [Before (L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7748)

```diff
-         const mE = this.reloadFrom === YU && EE.state !== AE.Ad.Cropping && EE.state !== AE.Ad.None,
+         const mk = this.reloadFrom === fH && kk.state !== Uk.Gd.Cropping && kk.state !== Uk.Gd.None,
```

#### 777. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7753` → after: `L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8105) · [Before (L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7753)

```diff
-         } = this.deps, OE = uE.bEE(), pE = uE.oL(), lE = [];
+         } = this.deps, hk = Qk.N_(), ck = Qk.Ge(), xk = [];
```

#### 778. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7755` → after: `L8107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8107) · [Before (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7755)

```diff
-           const EE = new DataView(this.deps.buffer(), pE, OE * AE.Fc);
+           const kk = new DataView(this.deps.buffer(), ck, hk * Uk.Nc);
```

#### 779. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7757` → after: `L8109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8109) · [Before (L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7757)

```diff
-             const XE = mE * AE.Fc,
+             const Gk = mk * Uk.Nc,
```

#### 780. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7760-L7763` → after: `L8112-L8115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8112-L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8112-L8115) · [Before (L7760-L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7760-L7763)

```diff
-               KI: EE.getUint32(XE + AE.Lc, !0),
-               position: [uE(AE.Jc), uE(AE.Jc + 8), uE(AE.Jc + 16)],
-               direction: [uE(AE.Gc), uE(AE.Gc + 8), uE(AE.Gc + 16)],
-               easing: [uE(AE.Hc), uE(AE.Hc + 8), uE(AE.Hc + 16), uE(AE.Hc + 24)]
+               kM: kk.getUint32(Gk + Uk.Yc, !0),
+               position: [Qk(Uk.Wc), Qk(Uk.Wc + 8), Qk(Uk.Wc + 16)],
+               direction: [Qk(Uk.Rc), Qk(Uk.Rc + 8), Qk(Uk.Rc + 16)],
+               easing: [Qk(Uk.Vc), Qk(Uk.Vc + 8), Qk(Uk.Vc + 16), Qk(Uk.Vc + 24)]
```

#### 781. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7771` → after: `L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8123) · [Before (L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7771)

```diff
-           mE = [oE.s.eye(EE, 0, 0), oE.s.eye(EE, 0, 1), oE.s.eye(EE, 0, 2)];
+           mk = [lk.r.eye(kk, 0, 0), lk.r.eye(kk, 0, 1), lk.r.eye(kk, 0, 2)];
```

#### 782. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7775` → after: `L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8127) · [Before (L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7775)

```diff
-         }(oE.s.heading(EE, 0), oE.s.pitch(EE, 0)))
+         }(lk.r.heading(kk, 0), lk.r.pitch(kk, 0)))
```

#### 783. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7778` → after: `L8130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8130) · [Before (L7778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7778)

```diff
-         return this.deps.replay.setKeyframe(EE.KI, Float64Array.from([...EE.position, ...EE.direction, ...EE.easing]))
+         return this.deps.replay.setKeyframe(kk.kM, Float64Array.from([...kk.position, ...kk.direction, ...kk.easing]))
```

#### 784. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7788` → after: `L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8140) · [Before (L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7788)

```diff
-         return this.deps.replay.setMark(null !== (mE = null === EE || void 0 === EE ? void 0 : EE.inTick) && void 0 !== mE ? mE : -1, null !== (XE = null === EE || void 0 === EE ? void 0 : EE.outTick) && void 0 !== XE ? XE : -1)
+         return this.deps.replay.setMark(null !== (mk = null === kk || void 0 === kk ? void 0 : kk.inTick) && void 0 !== mk ? mk : -1, null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.outTick) && void 0 !== Gk ? Gk : -1)
```

#### 785. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7805` → after: `L8157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8157) · [Before (L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7805)

```diff
-         return null !== XE && (0, oE.Xf)(XE, 0, EE, null === mE ? kU : rU.encode(mE))
+         return null !== Gk && (0, lk.Af)(Gk, 0, kk, null === mk ? rH : sH.encode(mk))
```

#### 786. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7810` → after: `L8162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8162) · [Before (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7810)

```diff
-         return null !== OE && (0, oE.Qf)(OE, 0, mE, XE, pE, rU.encode(EE))
+         return null !== hk && (0, lk.uf)(hk, 0, mk, Gk, ck, sH.encode(kk))
```

#### 787. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7814` → after: `L8166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8166) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7814)

```diff
-         return null !== OE && (0, oE.Yf)(OE, 0, EE, mE, Math.max(0, XE), rU.encode(uE))
+         return null !== hk && (0, lk.Ef)(hk, 0, kk, mk, Math.max(0, Gk), sH.encode(Qk))
```

#### 788. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7822` → after: `L8174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8174) · [Before (L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7822)

```diff
-                 return EE + El.Kb + (null !== (XE = null === mE || void 0 === mE ? void 0 : mE.byteLength) && void 0 !== XE ? XE : 0)
+                 return kk + cx.Cb + (null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.byteLength) && void 0 !== Gk ? Gk : 0)
```

#### 789. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7829` → after: `L8181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8181) · [Before (L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7829)

```diff
-               uE.setUint16(OE, null !== (pE = null === lE || void 0 === lE ? void 0 : lE.byteLength) && void 0 !== pE ? pE : AE.Oc, !0), OE += El.Kb, null !== lE && (XE.set(lE, OE), OE += lE.byteLength)
+               Qk.setUint16(hk, null !== (ck = null === xk || void 0 === xk ? void 0 : xk.byteLength) && void 0 !== ck ? ck : Uk.Zc, !0), hk += cx.Cb, null !== xk && (Gk.set(xk, hk), hk += xk.byteLength)
```

#### 790. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7833` → after: `L8185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8185) · [Before (L7833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7833)

```diff
-         return null !== pE && (0, oE.Uf)(pE, 0, null !== (uE = EE.id) && void 0 !== uE ? uE : oE.fd, null !== (OE = mE.id) && void 0 !== OE ? OE : oE.fd, lE)
+         return null !== ck && (0, lk.yf)(ck, 0, null !== (Qk = kk.id) && void 0 !== Qk ? Qk : lk._c, null !== (hk = mk.id) && void 0 !== hk ? hk : lk._c, xk)
```

#### 791. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7844` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8196) · [Before (L7844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7844)

```diff
-         this.deps.core.oEE()
+         this.deps.core.E_()
```

#### 792. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7857` → after: `L8209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8209) · [Before (L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7857)

```diff
-         this.deps = EE, this.state = Dl.b, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (mE = EE.now) && void 0 !== mE ? mE : () => performance.now()
+         this.deps = kk, this.state = nx.c, this.recordingSince = null, this.clipTickPending = !1, this.now = void 0, this.heldOptions = new Map, this.now = null !== (mk = kk.now) && void 0 !== mk ? mk : () => performance.now()
```

#### 793. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7868` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8220) · [Before (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7868)

```diff
-         this.live && (this.viewerShown(!0 === (null === (mE = (XE = this.deps).viewerOpen) || void 0 === mE ? void 0 : mE.call(XE))), this.deps.client.recorderSession(EE, (0, VU.e)()))
+         this.live && (this.viewerShown(!0 === (null === (mk = (Gk = this.deps).viewerOpen) || void 0 === mk ? void 0 : mk.call(Gk))), this.deps.client.recorderSession(kk, (0, FH.f)()))
```

#### 794. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7875` → after: `L8227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8227) · [Before (L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7875)

```diff
-         this.live && (this.state.recording || !0 !== (null === (EE = (mE = this.deps).viewerOpen) || void 0 === EE ? void 0 : EE.call(mE))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(AE.hd.ToggleRecording)) : this. … [truncated]
+         this.live && (this.state.recording || !0 !== (null === (kk = (mk = this.deps).viewerOpen) || void 0 === kk ? void 0 : kk.call(mk))) ? this.state.recording || this.deps.canDownload() ? (this.releaseOptions(), this.deps.client.recorderControl(Uk.ld.ToggleRecording)) : this. … [truncated]
```

#### 795. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7878` → after: `L8230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8230) · [Before (L7878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7878)

```diff
-         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(AE.hd.SaveClip) : this.deps.notify(FU.c.appCantSave) : this.deps.notify(FU.c.clippingNotOn)
+         this.live ? this.deps.canDownload() ? this.deps.client.recorderControl(Uk.ld.SaveClip) : this.deps.notify(WH.c.appCantSave) : this.deps.notify(WH.c.clippingNotOn)
```

#### 796. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7881` → after: `L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8233) · [Before (L7881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7881)

```diff
-         this.live && this.deps.client.recorderControl(EE ? AE.hd.ViewerOpened : AE.hd.ViewerClosed)
+         this.live && this.deps.client.recorderControl(kk ? Uk.ld.ViewerOpened : Uk.ld.ViewerClosed)
```

#### 797. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7907` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8259) · [Before (L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7907)

```diff
-         this.deps.client.recorderOption(EE, void 0 === mE || null === mE ? null : null !== (XE = JSON.stringify(mE)) && void 0 !== XE ? XE : null)
+         this.deps.client.recorderOption(kk, void 0 === mk || null === mk ? null : null !== (Gk = JSON.stringify(mk)) && void 0 !== Gk ? Gk : null)
```

#### 798. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7938` → after: `L8290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8290) · [Before (L7938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7938)

```diff
-           case AE.ed.RecordingStarted:
+           case Uk.hd.RecordingStarted:
```

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7945-L7946` → after: `L8297-L8298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8297-L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8297-L8298) · [Before (L7945-L7946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7945-L7946)

```diff
-           case AE.ed.RecordingStopped:
-             this.stopRecording(), this.deps.canDownload() && uE(OE.recordingStopped), this.saveState(AE.td.Recording, "saving");
+           case Uk.hd.RecordingStopped:
+             this.stopRecording(), this.deps.canDownload() && Qk(hk.recordingStopped), this.saveState(Uk.yd.Recording, "saving");
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7948` → after: `L8300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8300) · [Before (L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7948)

```diff
-           case AE.ed.RecordingDiscarded:
+           case Uk.hd.RecordingDiscarded:
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7951` → after: `L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8303) · [Before (L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7951)

```diff
-           case AE.ed.RecordingTurnedOff:
+           case Uk.hd.RecordingTurnedOff:
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7954` → after: `L8306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8306) · [Before (L7954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7954)

```diff
-           case AE.ed.LimitReached:
+           case Uk.hd.LimitReached:
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7957-L7958` → after: `L8309-L8310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8309-L8310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8309-L8310) · [Before (L7957-L7958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7957-L7958)

```diff
-           case AE.ed.ClipSaved:
-             this.saveState(AE.td.Clip, "saving");
+           case Uk.hd.ClipSaved:
+             this.saveState(Uk.yd.Clip, "saving");
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7960` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8312) · [Before (L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7960)

```diff
-           case AE.ed.ClipEmpty:
+           case Uk.hd.ClipEmpty:
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7963` → after: `L8315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8315) · [Before (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7963)

```diff
-           case AE.ed.ClippingNotOn:
+           case Uk.hd.ClippingNotOn:
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7966` → after: `L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8318) · [Before (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7966)

```diff
-           case AE.ed.Disallowed:
+           case Uk.hd.Disallowed:
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7969` → after: `L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8321) · [Before (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7969)

```diff
-           case AE.ed.ClippingOn:
+           case Uk.hd.ClippingOn:
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7976` → after: `L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8328) · [Before (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7976)

```diff
-           case AE.ed.ClippingOff:
+           case Uk.hd.ClippingOff:
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7983` → after: `L8335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8335) · [Before (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7983)

```diff
-           case AE.ed.ClipSettingsChanged:
+           case Uk.hd.ClipSettingsChanged:
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7989` → after: `L8341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8341) · [Before (L7989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7989)

```diff
-           case AE.ed.SaveBusy:
+           case Uk.hd.SaveBusy:
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7992` → after: `L8344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8344) · [Before (L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7992)

```diff
-           case AE.ed.CloseViewerFirst:
+           case Uk.hd.CloseViewerFirst:
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7998` → after: `L8350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8350) · [Before (L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7998)

```diff
-         this.deps.download(mE), this.saveState(EE, "done"), this.deps.notify(EE === AE.td.Clip ? FU.c.clipSaved : FU.c.recordingSaved)
+         this.deps.download(mk), this.saveState(kk, "done"), this.deps.notify(kk === Uk.yd.Clip ? WH.c.clipSaved : WH.c.recordingSaved)
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8001` → after: `L8353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8353) · [Before (L8001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8001)

```diff
-         this.saveState(EE, "failed"), this.deps.notify(EE === AE.td.Clip ? FU.c.clipFailed : FU.c.recordingFailed)
+         this.saveState(kk, "failed"), this.deps.notify(kk === Uk.yd.Clip ? WH.c.clipFailed : WH.c.recordingFailed)
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8004` → after: `L8356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8356) · [Before (L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8004)

```diff
-         this.recordingSince = null, this.clipTickPending = !1, this.set(Dl.b)
+         this.recordingSince = null, this.clipTickPending = !1, this.set(nx.c)
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8026` → after: `L8378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8378) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8026)

```diff
-         if (mE + El.Kb > XE) return null;
+         if (mk + cx.Cb > Gk) return null;
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8028` → after: `L8380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8380) · [Before (L8028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8028)

```diff
-         if (mE += El.Kb, uE !== AE.Oc) {
+         if (mk += cx.Cb, Qk !== Uk.Zc) {
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8033` → after: `L8385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8385) · [Before (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8033)

```diff
-       return mE === XE ? OE : null
+       return mk === Gk ? hk : null
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8050` → after: `L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8402) · [Before (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8050)

```diff
-               case AE.vd.Cleared:
+               case Uk.Cd.Cleared:
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8052` → after: `L8404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8404) · [Before (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8052)

```diff
-               case AE.vd.Text:
+               case Uk.Cd.Text:
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8054` → after: `L8406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8406) · [Before (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8054)

```diff
-               case AE.vd.Int:
+               case Uk.Cd.Int:
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8056` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8408) · [Before (L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8056)

```diff
-               case AE.vd.Double:
+               case Uk.Cd.Double:
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8071` → after: `L8423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8423) · [Before (L8071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8071)

```diff
-               case AE.xd.FlyingText: {
+               case Uk.Ed.FlyingText: {
```

#### 823. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8075-L8076` → after: `L8427-L8428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8427-L8428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8427-L8428) · [Before (L8075-L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8075-L8076)

```diff
-                   wE: XE,
-                   FE: uE,
+                   Rc: Gk,
+                   oc: Qk,
```

#### 824. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8081` → after: `L8433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8433) · [Before (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8081)

```diff
-               case AE.xd.PlayerKilled: {
+               case Uk.Ed.PlayerKilled: {
```

#### 825. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8091` → after: `L8443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8443) · [Before (L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8091)

```diff
-               case AE.xd.Killfeed: {
+               case Uk.Ed.Killfeed: {
```

#### 826. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8133` → after: `L8485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8485) · [Before (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8133)

```diff
-       return (EE, mE, pE, lE) => !(EE < AE.eb.ReplayFailed || EE > AE.eb.RecorderEvent) && (XE = mE, uE = !0, (0, oE.ne)(EE, mE, pE, lE, OE) && uE)
+       return (kk, mk, ck, xk) => !(kk < Uk.ob.ReplayFailed || kk > Uk.ob.RecorderEvent) && (Gk = mk, Qk = !0, (0, lk.ae)(kk, mk, ck, xk, hk) && Qk)
```

#### 827. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8149` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8501) · [Before (L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8149)

```diff
-               if (OE + AE.db > XE.byteLength) throw new Error(`the recorder module's events end mid-head at ${OE}`);
+               if (hk + Uk.kb > Gk.byteLength) throw new Error(`the recorder module's events end mid-head at ${hk}`);
```

#### 828. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8153-L8155` → after: `L8505-L8507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8505-L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8505-L8507) · [Before (L8153-L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8153-L8155)

```diff
-                 UE = OE + AE.db;
-               if (UE + lE > XE.byteLength || !mE(pE, uE, UE, lE)) throw new Error(`the recorder module wrote a malformed event ${pE} (${lE} bytes) at ${OE}`);
-               OE = UE + (0, AE.Ce)(lE)
+                 Hk = hk + Uk.kb;
+               if (Hk + xk > Gk.byteLength || !mk(ck, Qk, Hk, xk)) throw new Error(`the recorder module wrote a malformed event ${ck} (${xk} bytes) at ${hk}`);
+               hk = Hk + (0, Uk.Le)(xk)
```

#### 829. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8173` → after: `L8525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8525) · [Before (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8173)

```diff
-         const XE = null !== (mE = this.parts.get(EE.save)) && void 0 !== mE ? mE : [];
+         const Gk = null !== (mk = this.parts.get(kk.save)) && void 0 !== mk ? mk : [];
```

#### 830. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8197` → after: `L8549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8549) · [Before (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8197)

```diff
-       return XE.e(84).then((() => XE(64353)))
+       return Gk.e(84).then((() => Gk(65264)))
```

#### 831. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8218` → after: `L8570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8570) · [Before (L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8218)

```diff
-           canDownload: null !== (mE = EE.canDownload) && void 0 !== mE ? mE : () => !0,
+           canDownload: null !== (mk = kk.canDownload) && void 0 !== mk ? mk : () => !0,
```

#### 832. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8224` → after: `L8576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8576) · [Before (L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8224)

```diff
-             mE === AE.td.Edited ? null === (uE = this.viewer) || void 0 === uE || uE.saveDone(XE) : this.recorder.fileReady(mE, XE)
+             mk === Uk.yd.Edited ? null === (Qk = this.viewer) || void 0 === Qk || Qk.saveDone(Gk) : this.recorder.fileReady(mk, Gk)
```

#### 833. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8256` → after: `L8608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8608) · [Before (L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8256)

```diff
-               case AE.ed.FileDiscarded:
+               case Uk.hd.FileDiscarded:
```

#### 834. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8259` → after: `L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8611) · [Before (L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8259)

```diff
-               case AE.ed.SaveFailed:
+               case Uk.hd.SaveFailed:
```

#### 835. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8262` → after: `L8614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8614) · [Before (L8262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8262)

```diff
-               case AE.ed.SaveBusy:
+               case Uk.hd.SaveBusy:
```

#### 836. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8285` → after: `L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8637) · [Before (L8285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8285)

```diff
-         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (EE = this.deps.loadViewer) && void 0 !== EE ? EE : pD)().catch((EE => {
+         return this.viewer ? Promise.resolve(this.viewer) : (this.viewerChunk ??= (null !== (kk = this.deps.loadViewer) && void 0 !== kk ? kk : dJ)().catch((kk => {
```

#### 837. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8303` → after: `L8655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8655) · [Before (L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8303)

```diff
-           EE > 0 && this.recorder.KI()
+           kk > 0 && this.recorder.kM()
```

#### 838. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8315` → after: `L8667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8667) · [Before (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8315)

```diff
-         EE === AE.td.Edited ? null === (mE = this.viewer) || void 0 === mE || mE.saveFailed(!1) : this.recorder.failed(EE)
+         kk === Uk.yd.Edited ? null === (mk = this.viewer) || void 0 === mk || mk.saveFailed(!1) : this.recorder.failed(kk)
```

#### 839. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8318-L8321` → after: `L8670-L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8670-L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8670-L8673) · [Before (L8318-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8318-L8321)

```diff
-     var UD = XE(43553),
-       DD = XE(43571),
-       qD = XE(7858),
-       CD = XE(43759);
+     var jJ = Gk(44002),
+       MJ = Gk(44010),
+       nJ = Gk(7799),
+       eJ = Gk(44199);
```

#### 840. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8328` → after: `L8680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8680) · [Before (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8328)

```diff
-         const XE = (0, zX.j)(0, performance.now()),
+         const Gk = (0, IG.g)(0, performance.now()),
```

#### 841. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8330-L8331` → after: `L8682-L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8682-L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8682-L8683) · [Before (L8330-L8331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8330-L8331)

```diff
-         (0, CD.f)((() => {
-           (0, zX.n)(AE.Cb.MouseDown, 0, 0, 0, XE), (0, zX.n)(AE.Cb.MouseMove, 0, EE * uE, mE * uE, 0), (0, zX.n)(AE.Cb.MouseUp, 0, 0, 0, XE)
+         (0, eJ.k)((() => {
+           (0, IG.l)(Uk.Mb.MouseDown, 0, 0, 0, Gk), (0, IG.l)(Uk.Mb.MouseMove, 0, kk * Qk, mk * Qk, 0), (0, IG.l)(Uk.Mb.MouseUp, 0, 0, 0, Gk)
```

#### 842. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8336` → after: `L8688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8688) · [Before (L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8336)

```diff
-         this.analogue[0] = null !== (mE = null === EE || void 0 === EE ? void 0 : EE.x) && void 0 !== mE ? mE : 0, this.analogue[1] = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.y) && void 0 !== XE ? XE : 0, this.send()
+         this.analogue[0] = null !== (mk = null === kk || void 0 === kk ? void 0 : kk.x) && void 0 !== mk ? mk : 0, this.analogue[1] = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.y) && void 0 !== Gk ? Gk : 0, this.send()
```

#### 843. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8339-L8340` → after: `L8691-L8692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8691-L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8691-L8692) · [Before (L8339-L8340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8339-L8340)

```diff
-         const XE = "freeCamUp" === EE ? oE.Wb.Up : oE.Wb.Down;
-         this.keys = mE ? this.keys | XE : this.keys & ~XE, this.send()
+         const Gk = "freeCamUp" === kk ? lk.Zb.Up : lk.Zb.Down;
+         this.keys = mk ? this.keys | Gk : this.keys & ~Gk, this.send()
```

#### 844. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8347` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8699) · [Before (L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8347)

```diff
-         this.unsent = null !== EE && !(0, oE.Fe)(EE, 0, this.analogue, this.keys)
+         this.unsent = null !== kk && !(0, lk.re)(kk, 0, this.analogue, this.keys)
```

#### 845. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8350-L8356` → after: `L8702-L8708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8702-L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8702-L8708) · [Before (L8350-L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8350-L8356)

```diff
-     var cD = XE(6586),
-       LD = XE(1182),
-       MD = XE(129),
-       eD = XE(12921),
-       AD = XE(38747),
-       PD = XE(12766),
-       oD = XE(5828);
+     var UJ = Gk(6534),
+       gJ = Gk(1109),
+       lJ = Gk(110),
+       pJ = Gk(13151),
+       qJ = Gk(39041),
+       CJ = Gk(12995),
+       oJ = Gk(5919);
```

#### 846. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8359-L8360` → after: `L8711-L8712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8711-L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8711-L8712) · [Before (L8359-L8360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8359-L8360)

```diff
-       const EE = Gu.e.get("clientEscMenuOptions"),
-         mE = (0, LD.q)(EE);
+       const kk = BQ.b.get("clientEscMenuOptions"),
+         mk = (0, gJ.s)(kk);
```

#### 847. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8362` → after: `L8714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8714) · [Before (L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8362)

```diff
-         mouse: (0, MD.isMobile)() ? mE : EE.mouseSensitivity,
+         mouse: (0, lJ.isMobile)() ? mk : kk.mouseSensitivity,
```

#### 848. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8364` → after: `L8716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8716) · [Before (L8364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8364)

```diff
-         fovPercent: (0, LD.i)(EE)
+         fovPercent: (0, gJ.j)(kk)
```

#### 849. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8369` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8721) · [Before (L8369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8369)

```diff
-       const EE = (0, eD.c)(),
+       const kk = (0, pJ.b)(),
```

#### 850. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8371` → after: `L8723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8723) · [Before (L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8371)

```diff
-       return mE > 0 ? EE / mE : 1
+       return mk > 0 ? kk / mk : 1
```

#### 851. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8376` → after: `L8728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8728) · [Before (L8376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8376)

```diff
-         EE.setSoundPrefs(Gu.e.get("soundVolume"), Gu.e.get("soundOnFromAd"))
+         kk.setSoundPrefs(BQ.b.get("soundVolume"), BQ.b.get("soundOnFromAd"))
```

#### 852. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8385` → after: `L8737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8737) · [Before (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8385)

```diff
-         } = Gu.e.get("clientEscMenuOptions"), lE = {
+         } = BQ.b.get("clientEscMenuOptions"), xk = {
```

#### 853. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8390` → after: `L8742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8742) · [Before (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8390)

```diff
-           cellLight: (0, cD.i)("cellLight") ? (0, cD.i)("cellLightUnlit") ? "all" : "lit" : "off"
+           cellLight: (0, UJ.l)("cellLight") ? (0, UJ.l)("cellLightUnlit") ? "all" : "lit" : "off"
```

#### 854. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8392` → after: `L8744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8744) · [Before (L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8392)

```diff
-         XE && (0, AE.pe)(XE) === (0, AE.pe)(lE) && XE.fogChunks === OE || (XE = lE, EE.setEnvPrefs(XE))
+         Gk && (0, Uk.te)(Gk) === (0, Uk.te)(xk) && Gk.fogChunks === hk || (Gk = xk, kk.setEnvPrefs(Gk))
```

#### 855. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8397` → after: `L8749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8749) · [Before (L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8397)

```diff
-           const EE = Gu.e.get("clientEscMenuOptions");
+           const kk = BQ.b.get("clientEscMenuOptions");
```

#### 856. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8399` → after: `L8751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8751) · [Before (L8399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8399)

```diff
-             nametagsHidden: Gu.e.get("areNametagsHidden"),
+             nametagsHidden: BQ.b.get("areNametagsHidden"),
```

#### 857. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8406` → after: `L8758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8758) · [Before (L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8406)

```diff
-             touchWalk: !(0, PD.f)(),
+             touchWalk: !(0, CJ.h)(),
```

#### 858. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8408-L8409` → after: `L8760-L8761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8760-L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8760-L8761) · [Before (L8408-L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8408-L8409)

```diff
-             nametagCutDistance: (0, AD.f)(),
-             plainOthers: (0, oD.j)()
+             nametagCutDistance: (0, qJ.d)(),
+             plainOthers: (0, oJ.l)()
```

#### 859. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8412` → after: `L8764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8764) · [Before (L8412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8412)

```diff
-         (0, lE.ad)(OE, mE) || (OE = mE, EE.setUiPrefs(mE))
+         (0, xk.Xc)(hk, mk) || (hk = mk, kk.setUiPrefs(mk))
```

#### 860. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8417` → after: `L8769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8769) · [Before (L8417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8417)

```diff
-         (0, lE.ad)(UE, mE) || (UE = mE, EE.setLookPrefs(mE))
+         (0, xk.Xc)(Hk, mk) || (Hk = mk, kk.setLookPrefs(mk))
```

#### 861. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8420` → after: `L8772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8772) · [Before (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8420)

```diff
-       const CE = [(0, DE.q)("appManagerUpdated|soundVolume", mE), (0, DE.q)("appManagerUpdated|soundOnFromAd", mE), (0, DE.q)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const Zk = [(0, Jk.n)("appManagerUpdated|soundVolume", mk), (0, Jk.n)("appManagerUpdated|soundOnFromAd", mk), (0, Jk.n)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 862. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8422` → after: `L8774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8774) · [Before (L8422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8422)

```diff
-       })), (0, DE.q)(PD.d, pE), (0, DE.q)("appManagerUpdated|enabledDebugFeatures", uE), (0, DE.q)("appManagerUpdated|areNametagsHidden", pE), (0, DE.q)("appManagerUpdated|showDistantNametags", pE), (0, LD.t)(qE)];
+       })), (0, Jk.n)(CJ.d, ck), (0, Jk.n)("appManagerUpdated|enabledDebugFeatures", Qk), (0, Jk.n)("appManagerUpdated|areNametagsHidden", ck), (0, Jk.n)("appManagerUpdated|showDistantNametags", ck), (0, gJ.t)(dk)];
```

#### 863. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8427-L8432` → after: `L8779-L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8779-L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8779-L8784) · [Before (L8427-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8427-L8432)

```diff
-     var bD = XE(43723),
-       HD = XE(43730);
-     var hD = (0, HD.c)("lend"),
-       jD = (0, HD.c)("starting"),
-       zD = (0, HD.c)("generation"),
-       QD = (0, HD.c)("end");
+     var iJ = Gk(44174),
+       IJ = Gk(44176);
+     var TJ = (0, IJ.e)("lend"),
+       vJ = (0, IJ.e)("starting"),
+       SJ = (0, IJ.e)("generation"),
+       uJ = (0, IJ.e)("end");
```

#### 864. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8469` → after: `L8821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8821) · [Before (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8469)

```diff
-           0 !== UE ? (new Uint8Array(mE.buffer, UE, lE.length).set(lE), EE.nmE(XE.headLen, uE, OE) && (pE = "sealing")) : pE = "tooLarge"
+           0 !== Hk ? (new Uint8Array(mk.buffer, Hk, xk.length).set(xk), kk.lmk(Gk.headLen, Qk, hk) && (ck = "sealing")) : ck = "tooLarge"
```

#### 865. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8478` → after: `L8830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8830) · [Before (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8478)

```diff
-             mE = EE.VmE(), mE > 0 && (XE = EE.YmE())
+             mk = kk.pmk(), mk > 0 && (Gk = kk.qmk())
```

#### 866. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8490` → after: `L8842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8842) · [Before (L8490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8490)

```diff
-           EE.kmE()
+           kk.Cmk()
```

#### 867. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8499` → after: `L8851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8851) · [Before (L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8499)

```diff
-           EE.kmE()
+           kk.Cmk()
```

#### 868. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8526` → after: `L8878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8878) · [Before (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8526)

```diff
-         if (EE.busy() || !RD(EE.memoryBytes(), EE.clipSeconds())) return "II";
+         if (kk.busy() || !EJ(kk.memoryBytes(), kk.clipSeconds())) return "Sj";
```

#### 869. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8534` → after: `L8886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8886) · [Before (L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8534)

```diff
-         if (!XE) return EE.trapped() ? "trapped" : EE.KL() ? "KL" : "failed";
+         if (!Gk) return kk.trapped() ? "trapped" : kk.Xe() ? "Xe" : "failed";
```

#### 870. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8542` → after: `L8894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8894) · [Before (L8542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8542)

```diff
-       WD = new Set([AE.hd.ToggleRecording, AE.hd.SaveClip]);
+       tJ = new Set([Uk.ld.ToggleRecording, Uk.ld.SaveClip]);
```

#### 871. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8545-L8593` → after: `L8897-L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8897-L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8897-L8945) · [Before (L8545-L8593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8545-L8593)

```diff
-     var FD = (0, HD.c)("bindings"),
-       wD = (0, HD.c)("module"),
-       GD = (0, HD.c)("memory"),
-       vD = (0, HD.c)("trapped"),
-       nD = (0, HD.c)("busyAtStep"),
-       VD = (0, HD.c)("KL"),
-       YD = (0, HD.c)("recycleDue"),
-       kD = (0, HD.c)("loading"),
-       rD = (0, HD.c)("generation"),
-       ZD = (0, HD.c)("viewDrawn"),
-       dD = (0, HD.c)("refusedByGame"),
-       aD = (0, HD.c)("loadedAhead"),
-       tD = (0, HD.c)("clip"),
-       Eq = (0, HD.c)("session"),
-       mq = (0, HD.c)("control"),
-       Xq = (0, HD.c)("deferred"),
- ... (33 more removed lines; see GitHub link above)
+     var WJ = (0, IJ.e)("bindings"),
+       VJ = (0, IJ.e)("module"),
+       zJ = (0, IJ.e)("memory"),
+       AJ = (0, IJ.e)("trapped"),
+       yJ = (0, IJ.e)("busyAtStep"),
+       FJ = (0, IJ.e)("Xe"),
+       fJ = (0, IJ.e)("recycleDue"),
+       rJ = (0, IJ.e)("loading"),
+       sJ = (0, IJ.e)("generation"),
+       kd = (0, IJ.e)("viewDrawn"),
+       md = (0, IJ.e)("refusedByGame"),
+       Gd = (0, IJ.e)("loadedAhead"),
+       Qd = (0, IJ.e)("clip"),
+       hd = (0, IJ.e)("session"),
+       cd = (0, IJ.e)("control"),
+       xd = (0, IJ.e)("deferred"),
+ ... (33 more added lines; see GitHub link above)
```

#### 872. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8753` → after: `L9105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9105) · [Before (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8753)

```diff
-         }, (0, bD.d)(this, jq)[jq](AE.ad.Prefs, sD(EE, mE)), EE || (0, bD.d)(this, eq)[eq](), (0, bD.d)(this, Iq)[Iq]("clip")
+         }, (0, iJ.d)(this, Sd)[Sd](Uk.fd.Prefs, wJ(kk, mk)), kk || (0, iJ.d)(this, pd)[pd](), (0, iJ.d)(this, Xd)[Xd]("clip")
```

#### 873. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8760` → after: `L9112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9112) · [Before (L8760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8760)

```diff
-           if (!(0, bD.d)(this, vD)[vD]) return (0, bD.d)(this, wD)[wD] ? void(0, bD.d)(this, jq)[jq](AE.ad.Control, mE) : ((0, bD.d)(this, mq)[mq] = mE, void(0, bD.d)(this, Aq)[Aq]("press"));
+           if (!(0, iJ.d)(this, AJ)[AJ]) return (0, iJ.d)(this, VJ)[VJ] ? void(0, iJ.d)(this, Sd)[Sd](Uk.fd.Control, mk) : ((0, iJ.d)(this, cd)[cd] = mk, void(0, iJ.d)(this, qd)[qd]("press"));
```

#### 874. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8762` → after: `L9114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9114) · [Before (L8762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8762)

```diff
-         } else(0, bD.d)(this, VD)[VD] || this.deps.coreCommand(AE.ad.Control, mE)
+         } else(0, iJ.d)(this, FJ)[FJ] || this.deps.coreCommand(Uk.fd.Control, mk)
```

#### 875. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8768` → after: `L9120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9120) · [Before (L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8768)

```diff
-         (0, bD.d)(this, jq)[jq](AE.ad.FilePartDone, function(EE, mE) {
+         (0, iJ.d)(this, Sd)[Sd](Uk.fd.FilePartDone, function(kk, mk) {
```

#### 876. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8775` → after: `L9127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9127) · [Before (L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8775)

```diff
-         return (0, bD.d)(this, jq)[jq](AE.ad.FileDone, function(EE) {
+         return (0, iJ.d)(this, Sd)[Sd](Uk.fd.FileDone, function(kk) {
```

#### 877. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8790` → after: `L9142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9142) · [Before (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8790)

```diff
-         if (!mE || !XE) return void(null === EE || void 0 === EE || EE.resolve((0, bD.d)(this, vD)[vD] ? "trapped" : "II"));
+         if (!mk || !Gk) return void(null === kk || void 0 === kk || kk.resolve((0, iJ.d)(this, AJ)[AJ] ? "trapped" : "Sj"));
```

#### 878. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8793` → after: `L9145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9145) · [Before (L8793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8793)

```diff
-         } = this.deps, OE = uE.AEE(2);
+         } = this.deps, hk = Qk.T_(2);
```

#### 879. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8799` → after: `L9151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9151) · [Before (L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8799)

```diff
-           qE = null !== (IE = EE[OE >>> 2]) && void 0 !== IE ? IE : 0, CE = null !== (cE = EE[1 + (OE >>> 2)]) && void 0 !== cE ? cE : 0
+           dk = null !== (jk = kk[hk >>> 2]) && void 0 !== jk ? jk : 0, Zk = null !== (Mk = kk[1 + (hk >>> 2)]) && void 0 !== Mk ? Mk : 0
```

#### 880. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8806` → after: `L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9158) · [Before (L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8806)

```diff
-           pE = mE.step(), lE = mE.amE(), UE = mE.tmE(), DE = mE.EXE()
+           ck = mk.step(), xk = mk.Lmk(), Hk = mk.imk(), Jk = mk.Imk()
```

#### 881. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8808` → after: `L9160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9160) · [Before (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8808)

```diff
-           if (!(0, bD.d)(this, gq)[gq](ME)) throw null === EE || void 0 === EE || EE.resolve("II"), ME;
+           if (!(0, iJ.d)(this, Bd)[Bd](ek)) throw null === kk || void 0 === kk || kk.resolve("Sj"), ek;
```

#### 882. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8812` → after: `L9164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9164) · [Before (L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8812)

```diff
-           const EE = uE.MEE(2, pE);
+           const kk = Qk.L_(2, ck);
```

#### 883. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8820` → after: `L9172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9172) · [Before (L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8820)

```diff
-             throw null === EE || void 0 === EE || EE.resolve("II"), ME
+             throw null === kk || void 0 === kk || kk.resolve("Sj"), ek
```

#### 884. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8828` → after: `L9180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9180) · [Before (L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8828)

```diff
-         if (!(0, bD.d)(this, qq)[qq]() && !LE) return (0, bD.d)(this, zq)[zq](), void(null === EE || void 0 === EE || EE.resolve("II"));
+         if (!(0, iJ.d)(this, nd)[nd]() && !nk) return (0, iJ.d)(this, ud)[ud](), void(null === kk || void 0 === kk || kk.resolve("Sj"));
```

#### 885. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8837` → after: `L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9189) · [Before (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8837)

```diff
-       (0, bD.d)(this, jq)[jq](AE.ad.Session, function(EE) {
+       (0, iJ.d)(this, Sd)[Sd](Uk.fd.Session, function(kk) {
```

#### 886. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8892` → after: `L9244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9244) · [Before (L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8892)

```diff
-         const OE = EE.rmE();
+         const hk = kk.omk();
```

#### 887. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8925` → after: `L9277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9277) · [Before (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8925)

```diff
-       if (!(0, bD.d)(this, wD)[wD]) return Promise.resolve((0, bD.d)(this, vD)[vD] ? "trapped" : "II");
+       if (!(0, iJ.d)(this, VJ)[VJ]) return Promise.resolve((0, iJ.d)(this, AJ)[AJ] ? "trapped" : "Sj");
```

#### 888. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8957` → after: `L9309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9309) · [Before (L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8957)

```diff
-           DE = (0, bD.d)(this, Kq)[Kq]((() => UE.HEE()));
+           Jk = (0, iJ.d)(this, td)[td]((() => Hk.A_()));
```

#### 889. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8959-L8960` → after: `L9311-L9312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9311-L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9311-L9312) · [Before (L8959-L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8959-L8960)

```diff
-         const qE = this.deps.core.hEE();
-         if (DE !== qE) return await (0, bD.d)(this, Bq)[Bq](new Error(`recorder port version ${DE}, the core's ${qE}`)), !1;
+         const dk = this.deps.core.y_();
+         if (Jk !== dk) return await (0, iJ.d)(this, Kd)[Kd](new Error(`recorder port version ${Jk}, the core's ${dk}`)), !1;
```

#### 890. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8965` → after: `L9317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9317) · [Before (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8965)

```diff
-         if (!(0, bD.d)(this, Kq)[Kq]((() => ((0, bD.d)(this, wD)[wD] = new XE.dmE, (0, bD.d)(this, GD)[GD] = XE.rmE(), !0)))) return !1;
+         if (!(0, iJ.d)(this, td)[td]((() => ((0, iJ.d)(this, VJ)[VJ] = new Gk.Pmk, (0, iJ.d)(this, zJ)[zJ] = Gk.omk(), !0)))) return !1;
```

#### 891. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8968` → after: `L9320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9320) · [Before (L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8968)

```diff
-         return (0, bD.d)(this, mq)[mq] = null, EE && (0, bD.d)(this, jq)[jq](AE.ad.Control, EE), (0, bD.d)(this, bq)[bq]()
+         return (0, iJ.d)(this, cd)[cd] = null, kk && (0, iJ.d)(this, Sd)[Sd](Uk.fd.Control, kk), (0, iJ.d)(this, Id)[Id]()
```

#### 892. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8975` → after: `L9327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9327) · [Before (L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8975)

```diff
-       return this.deps.core.eEE(0), 1 === this.deps.core.eEE(1) || ((0, bD.d)(this, zq)[zq](), this.deps.failed(KD), !1)
+       return this.deps.core.i_(0), 1 === this.deps.core.i_(1) || ((0, iJ.d)(this, ud)[ud](), this.deps.failed(KJ), !1)
```

#### 893. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8979` → after: `L9331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9331) · [Before (L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8979)

```diff
-       (0, bD.d)(this, tD)[tD] && (0, bD.d)(this, jq)[jq](AE.ad.Prefs, sD((0, bD.d)(this, tD)[tD].on, (0, bD.d)(this, tD)[tD].seconds)), (0, bD.d)(this, Eq)[Eq] && (0, bD.d)(this, Uq)[Uq]((0, bD.d)(this, Eq)[Eq])
+       (0, iJ.d)(this, Qd)[Qd] && (0, iJ.d)(this, Sd)[Sd](Uk.fd.Prefs, wJ((0, iJ.d)(this, Qd)[Qd].on, (0, iJ.d)(this, Qd)[Qd].seconds)), (0, iJ.d)(this, hd)[hd] && (0, iJ.d)(this, jd)[jd]((0, iJ.d)(this, hd)[hd])
```

#### 894. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8987` → after: `L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9339) · [Before (L8987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8987)

```diff
-           return null !== (EE = null === (mE = (0, bD.d)(this, tD)[tD]) || void 0 === mE ? void 0 : mE.seconds) && void 0 !== EE ? EE : 0
+           return null !== (kk = null === (mk = (0, iJ.d)(this, Qd)[Qd]) || void 0 === mk ? void 0 : mk.seconds) && void 0 !== kk ? kk : 0
```

#### 895. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8992` → after: `L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9344) · [Before (L8992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8992)

```diff
-         KL: () => (0, bD.d)(this, VD)[VD],
+         Xe: () => (0, iJ.d)(this, FJ)[FJ],
```

#### 896. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9002` → after: `L9354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9354) · [Before (L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9002)

```diff
-         const OE = XE.ZmE(mE.length);
+         const hk = Gk.Rmk(mk.length);
```

#### 897. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9008` → after: `L9360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9360) · [Before (L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9008)

```diff
-       (0, bD.d)(this, rD)[rD]++, (0, bD.d)(this, aD)[aD] = !1, (0, bD.d)(this, Tq)[Tq]("II"), (0, bD.d)(this, lq)[lq].stop(), this.deps.core.eEE(0), (0, bD.d)(this, Sq)[Sq](), (0, bD.d)(this, vD)[vD] || ((0, bD.d)(this, FD)[FD] = null, this.deps.unload()), (0, bD.d)(this, Qq)[Qq] … [truncated]
+       (0, iJ.d)(this, sJ)[sJ]++, (0, iJ.d)(this, Gd)[Gd] = !1, (0, iJ.d)(this, Pd)[Pd]("Sj"), (0, iJ.d)(this, Zd)[Zd].stop(), this.deps.core.i_(0), (0, iJ.d)(this, wd)[wd](), (0, iJ.d)(this, AJ)[AJ] || ((0, iJ.d)(this, WJ)[WJ] = null, this.deps.unload()), (0, iJ.d)(this, Dd)[Dd]( … [truncated]
```

#### 898. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9060` → after: `L9412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9412) · [Before (L9060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9060)

```diff
-       return EE instanceof WebAssembly.RuntimeError && ((0, bD.d)(this, vD)[vD] = !0, (0, bD.d)(this, wD)[wD] = null, (0, bD.d)(this, GD)[GD] = null, (0, bD.d)(this, pq)[pq] = null, (0, bD.d)(this, FD)[FD] = null, (0, bD.d)(this, mq)[mq] = null, (0, bD.d)(this, Qq)[Qq](), (0, bD. … [truncated]
+       return kk instanceof WebAssembly.RuntimeError && ((0, iJ.d)(this, AJ)[AJ] = !0, (0, iJ.d)(this, VJ)[VJ] = null, (0, iJ.d)(this, zJ)[zJ] = null, (0, iJ.d)(this, dd)[dd] = null, (0, iJ.d)(this, WJ)[WJ] = null, (0, iJ.d)(this, cd)[cd] = null, (0, iJ.d)(this, Dd)[Dd](), (0, iJ. … [truncated]
```

#### 899. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9062` → after: `L9414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9414) · [Before (L9062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9062)

```diff
-     var MC = XE(53603);
+     var qZ = Gk(54215);
```

#### 900. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9064` → after: `L9416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9416) · [Before (L9064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9064)

```diff
-       ["skyblock", () => XE.e(68).then((() => XE(64451)))]
+       ["skyblock", () => Gk.e(68).then((() => Gk(65348)))]
```

#### 901. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9070-L9071` → after: `L9422-L9423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9422-L9423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9422-L9423) · [Before (L9070-L9071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9070-L9071)

```diff
-         const mE = (0, MC.e)(EE);
-         if (!mE) throw new Error(`${EE}'s replay hook module registered no hook`);
+         const mk = (0, qZ.c)(kk);
+         if (!mk) throw new Error(`${kk}'s replay hook module registered no hook`);
```

#### 902. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9151-L9169` → after: `L9503-L9521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9503-L9521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9503-L9521) · [Before (L9151-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9151-L9169)

```diff
-     var oC = (0, HD.c)("bindings"),
-       JC = (0, HD.c)("module"),
-       TC = (0, HD.c)("memory"),
-       yC = (0, HD.c)("trapped"),
-       bC = (0, HD.c)("generation"),
-       HC = (0, HD.c)("loading"),
-       hC = (0, HD.c)("lend"),
-       jC = (0, HD.c)("givenUp"),
-       zC = (0, HD.c)("afterSave"),
-       QC = (0, HD.c)("opens"),
-       SC = (0, HD.c)("saveAskedAt"),
-       iC = (0, HD.c)("unload"),
-       sC = (0, HD.c)("dropModule"),
-       RC = (0, HD.c)("loadFailed"),
-       BC = (0, HD.c)("saveReadsBody"),
-       fC = (0, HD.c)("command"),
- ... (3 more removed lines; see GitHub link above)
+     var PZ = (0, IJ.e)("bindings"),
+       LZ = (0, IJ.e)("module"),
+       iZ = (0, IJ.e)("memory"),
+       IZ = (0, IJ.e)("trapped"),
+       TZ = (0, IJ.e)("generation"),
+       vZ = (0, IJ.e)("loading"),
+       SZ = (0, IJ.e)("lend"),
+       uZ = (0, IJ.e)("givenUp"),
+       DZ = (0, IJ.e)("afterSave"),
+       aZ = (0, IJ.e)("opens"),
+       wZ = (0, IJ.e)("saveAskedAt"),
+       EZ = (0, IJ.e)("unload"),
+       YZ = (0, IJ.e)("dropModule"),
+       OZ = (0, IJ.e)("loadFailed"),
+       KZ = (0, IJ.e)("saveReadsBody"),
+       bZ = (0, IJ.e)("command"),
+ ... (3 more added lines; see GitHub link above)
```

#### 903. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9229` → after: `L9581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9581) · [Before (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9229)

```diff
-         if ((0, bD.d)(this, yC)[yC]) return AE.pd.ModuleTrap;
+         if ((0, iJ.d)(this, IZ)[IZ]) return Uk.ud.ModuleTrap;
```

#### 904. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9240-L9243` → after: `L9592-L9595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9592-L9595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9592-L9595) · [Before (L9240-L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9240-L9243)

```diff
-           if ((0, bD.d)(this, yC)[yC]) return AE.pd.ModuleTrap;
-           const XE = uE.HEE(),
-             OE = this.deps.core.hEE();
-           if (XE !== OE) return (0, bD.d)(this, RC)[RC](new Error(`replay port version ${XE}, the core's ${OE}`), mE);
+           if ((0, iJ.d)(this, IZ)[IZ]) return Uk.ud.ModuleTrap;
+           const Gk = Qk.A_(),
+             hk = this.deps.core.y_();
+           if (Gk !== hk) return (0, iJ.d)(this, OZ)[OZ](new Error(`replay port version ${Gk}, the core's ${hk}`), mk);
```

#### 905. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9249-L9250` → after: `L9601-L9602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9601-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9601-L9602) · [Before (L9249-L9250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9249-L9250)

```diff
-               (0, bD.d)(this, JC)[JC] = new EE.mXE, (0, bD.d)(this, TC)[TC] = EE.XXE()
-             }))) return AE.pd.ModuleTrap
+               (0, iJ.d)(this, LZ)[LZ] = new kk.Tmk, (0, iJ.d)(this, iZ)[iZ] = kk.vmk()
+             }))) return Uk.ud.ModuleTrap
```

#### 906. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9256-L9257` → after: `L9608-L9609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9608-L9609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9608-L9609) · [Before (L9256-L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9256-L9257)

```diff
-           0 !== pE && (new Uint8Array(uE.buffer, pE, EE.length).set(EE), mE.open(), null !== XE && mE.uXE(XE), (0, bD.d)(this, jC)[jC] = (0, bD.d)(this, hC)[hC], (0, bD.d)(this, zC)[zC] = null, (0, bD.d)(this, QC)[QC]++, OE = !0)
-         })) ? OE ? "opening" : AE.pd.TooLarge : AE.pd.ModuleTrap
+           0 !== ck && (new Uint8Array(Qk.buffer, ck, kk.length).set(kk), mk.open(), null !== Gk && mk.Smk(Gk), (0, iJ.d)(this, uZ)[uZ] = (0, iJ.d)(this, SZ)[SZ], (0, iJ.d)(this, DZ)[DZ] = null, (0, iJ.d)(this, aZ)[aZ]++, hk = !0)
+         })) ? hk ? "opening" : Uk.ud.TooLarge : Uk.ud.ModuleTrap
```

#### 907. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9265` → after: `L9617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9617) · [Before (L9265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9265)

```diff
-         } = this.deps, OE = uE.yEE(EE);
+         } = this.deps, hk = Qk.B_(kk);
```

#### 908. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9270` → after: `L9622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9622) · [Before (L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9270)

```diff
-           lE = mE.step(pE, OE - pE), UE = mE.amE()
+           xk = mk.step(ck, hk - ck), Hk = mk.Lmk()
```

#### 909. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9274` → after: `L9626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9626) · [Before (L9274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9274)

```diff
-         const DE = uE.MEE(1, lE);
+         const Jk = Qk.L_(1, xk);
```

#### 910. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9280` → after: `L9632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9632) · [Before (L9280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9280)

```diff
-           return (0, bD.d)(this, BC)[BC] ? (0, bD.d)(this, zC)[zC] = "drop" : (0, bD.d)(this, sC)[sC](), void uE.TEE(AE.pd.Port)
+           return (0, iJ.d)(this, KZ)[KZ] ? (0, iJ.d)(this, DZ)[DZ] = "drop" : (0, iJ.d)(this, YZ)[YZ](), void Qk.b_(Uk.ud.Port)
```

#### 911. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9302` → after: `L9654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9654) · [Before (L9302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9302)

```diff
-           XE.OXE(EE, mE)
+           Gk.umk(kk, mk)
```

#### 912. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9307` → after: `L9659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9659) · [Before (L9307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9307)

```diff
-           XE.pXE(EE[0], EE[1], EE[2], mE[0], mE[1], mE[2])
+           Gk.Dmk(kk[0], kk[1], kk[2], mk[0], mk[1], mk[2])
```

#### 913. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9312` → after: `L9664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9664) · [Before (L9312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9312)

```diff
-           XE.lXE(EE, mE)
+           Gk.amk(kk, mk)
```

#### 914. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9317` → after: `L9669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9669) · [Before (L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9317)

```diff
-           XE.UXE(EE, mE)
+           Gk.wmk(kk, mk)
```

#### 915. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9322` → after: `L9674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9674) · [Before (L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9322)

```diff
-           XE.DXE(EE, mE)
+           Gk.Emk(kk, mk)
```

#### 916. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9336` → after: `L9688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9688) · [Before (L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9336)

```diff
-             mE = EE.save(), 0 !== mE && (XE = new Uint8Array(uE.buffer, EE.qXE(), EE.CXE()).slice())
+             mk = kk.save(), 0 !== mk && (Gk = new Uint8Array(Qk.buffer, kk.Ymk(), kk.Omk()).slice())
```

#### 917. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9346-L9347` → after: `L9698-L9699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9698-L9699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9698-L9699) · [Before (L9346-L9347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9346-L9347)

```diff
-               const pE = uE.IXE();
-               0 !== pE && EE >= 0 && mE >= 0 && EE + mE <= pE && (XE = new Uint8Array(OE.buffer, uE.cXE() + EE, mE))
+               const ck = Qk.Kmk();
+               0 !== ck && kk >= 0 && mk >= 0 && kk + mk <= ck && (Gk = new Uint8Array(hk.buffer, Qk.bmk() + kk, mk))
```

#### 918. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9353` → after: `L9705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9705) · [Before (L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9353)

```diff
-               EE.LXE()
+               kk.tmk()
```

#### 919. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9366` → after: `L9718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9718) · [Before (L9366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9366)

```diff
-           mE.MXE(EE)
+           mk.Bmk(kk)
```

#### 920. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9371` → after: `L9723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9723) · [Before (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9371)

```diff
-           mE.eXE(EE)
+           mk.Nmk(kk)
```

#### 921. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9398` → after: `L9750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9750) · [Before (L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9398)

```diff
-       }) ? "reloading" : AE.pd.ModuleLoad
+       }) ? "reloading" : Uk.ud.ModuleLoad
```

#### 922. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9428` → after: `L9780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9780) · [Before (L9428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9428)

```diff
-       (0, bD.d)(this, yC)[yC] = !0, (0, bD.d)(this, JC)[JC] = null, (0, bD.d)(this, TC)[TC] = null, (0, bD.d)(this, oC)[oC] = null, this.deps.crash(this.deps.markTrapped(EE)), this.deps.core.TEE(AE.pd.ModuleTrap)
+       (0, iJ.d)(this, IZ)[IZ] = !0, (0, iJ.d)(this, LZ)[LZ] = null, (0, iJ.d)(this, iZ)[iZ] = null, (0, iJ.d)(this, PZ)[PZ] = null, this.deps.crash(this.deps.markTrapped(kk)), this.deps.core.b_(Uk.ud.ModuleTrap)
```

#### 923. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9430-L9431` → after: `L9782-L9783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9782-L9783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9782-L9783) · [Before (L9430-L9431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9430-L9431)

```diff
-     var kC = XE(9548),
-       rC = XE(43894);
+     var kj = Gk(9539),
+       mj = Gk(44346);
```

#### 924. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9442` → after: `L9794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9794) · [Before (L9442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9442)

```diff
-         case AE.xd.FlyingText: {
+         case Uk.Ed.FlyingText: {
```

#### 925. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9447` → after: `L9799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9799) · [Before (L9447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9447)

```diff
-             return void console.warn(`${ZC} a replay's flying text isn't JSON`, qE)
+             return void console.warn(`${Gj} a replay's flying text isn't JSON`, dk)
```

#### 926. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9449` → after: `L9801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9801) · [Before (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9449)

```diff
-           DE.n.DI("forceFlyingMiddleMessage", {
+           Jk.l.Ij("forceFlyingMiddleMessage", {
```

#### 927. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9451` → after: `L9803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9803) · [Before (L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9451)

```diff
-             FE: EE.FE,
+             oc: kk.oc,
```

#### 928. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9453` → after: `L9805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9805) · [Before (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9453)

```diff
-             wE: EE.wE
+             Rc: kk.Rc
```

#### 929. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9457-L9458` → after: `L9809-L9810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9809-L9810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9809-L9810) · [Before (L9457-L9458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9457-L9458)

```diff
-         case AE.xd.PlayerKilled:
-           (0, rC.h)({
+         case Uk.Ed.PlayerKilled:
+           (0, mj.f)({
```

#### 930. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9461` → after: `L9813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9813) · [Before (L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9461)

```diff
-               deadEId: null !== (mE = aC(EE.dead)) && void 0 !== mE ? mE : "",
+               deadEId: null !== (mk = hj(kk.dead)) && void 0 !== mk ? mk : "",
```

#### 931. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9463` → after: `L9815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9815) · [Before (L9463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9463)

```diff
-               withItem: null !== (XE = EE.withItem) && void 0 !== XE ? XE : "",
+               withItem: null !== (Gk = kk.withItem) && void 0 !== Gk ? Gk : "",
```

#### 932. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9468-L9469` → after: `L9820-L9821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9820-L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9820-L9821) · [Before (L9468-L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9468-L9469)

```diff
-         case AE.xd.Killfeed:
-           (0, rC.h)({
+         case Uk.Ed.Killfeed:
+           (0, mj.f)({
```

#### 933. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9474-L9475` → after: `L9826-L9827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9826-L9827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9826-L9827) · [Before (L9474-L9475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9474-L9475)

```diff
-                 name: null !== (uE = EE.killerName) && void 0 !== uE ? uE : void 0,
-                 colour: null !== (OE = EE.killerColour) && void 0 !== OE ? OE : void 0
+                 name: null !== (Qk = kk.killerName) && void 0 !== Qk ? Qk : void 0,
+                 colour: null !== (hk = kk.killerColour) && void 0 !== hk ? hk : void 0
```

#### 934. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9479-L9480` → after: `L9831-L9832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9831-L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9831-L9832) · [Before (L9479-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9479-L9480)

```diff
-                 name: null !== (pE = EE.victimName) && void 0 !== pE ? pE : void 0,
-                 colour: null !== (lE = EE.victimColour) && void 0 !== lE ? lE : void 0
+                 name: null !== (ck = kk.victimName) && void 0 !== ck ? ck : void 0,
+                 colour: null !== (xk = kk.victimColour) && void 0 !== xk ? xk : void 0
```

#### 935. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9482` → after: `L9834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9834) · [Before (L9482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9482)

```diff
-               withItem: null !== (UE = EE.withItem) && void 0 !== UE ? UE : ""
+               withItem: null !== (Hk = kk.withItem) && void 0 !== Hk ? Hk : ""
```

#### 936. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9492` → after: `L9844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9844) · [Before (L9492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9492)

```diff
-       return Number.isInteger(mE) && mE > aU && mE <= 2147483647 ? mE : null
+       return Number.isInteger(mk) && mk > GJ && mk <= 2147483647 ? mk : null
```

#### 937. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9504` → after: `L9856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9856) · [Before (L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9504)

```diff
-       const mE = (0, DD.o)(El.Fc.PlayerKilled, (mE => {
+       const mk = (0, MJ.p)(cx.rc.PlayerKilled, (mk => {
```

#### 938. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9506` → after: `L9858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9858) · [Before (L9506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9506)

```diff
-           const OE = (0, UD.g)(mE);
+           const hk = (0, jJ.h)(mk);
```

#### 939. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9514` → after: `L9866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9866) · [Before (L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9514)

```diff
-           EE.recordPlayerKilled(null !== (XE = mI(pE)) && void 0 !== XE ? XE : aU, null !== (uE = mI(lE)) && void 0 !== uE ? uE : aU, "number" === typeof DE ? DE : 0, "string" === typeof UE ? UE : "")
+           kk.recordPlayerKilled(null !== (Gk = Hj(ck)) && void 0 !== Gk ? Gk : GJ, null !== (Qk = Hj(xk)) && void 0 !== Qk ? Qk : GJ, "number" === typeof Jk ? Jk : 0, "string" === typeof Hk ? Hk : "")
```

#### 940. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9516-L9517` → after: `L9868-L9869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9868-L9869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9868-L9869) · [Before (L9516-L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9516-L9517)

```diff
-         XE = (0, DD.o)(El.Fc.CustomKillfeed, (mE => {
-           const XE = (0, UD.g)(mE);
+         Gk = (0, MJ.p)(cx.rc.CustomKillfeed, (mk => {
+           const Gk = (0, jJ.h)(mk);
```

#### 941. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9524` → after: `L9876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9876) · [Before (L9524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9524)

```diff
-           EE.recordKillfeed(XI(uE), XI(OE), "string" === typeof pE ? pE : null)
+           kk.recordKillfeed(Jj(Qk), Jj(hk), "string" === typeof ck ? ck : null)
```

#### 942. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9537` → after: `L9889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889) · [Before (L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9537)

```diff
-         } = Gu.e.get("clientEscMenuOptions"), OE = `${XE}:${uE}`;
+         } = BQ.b.get("clientEscMenuOptions"), hk = `${Gk}:${Qk}`;
```

#### 943. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9540` → after: `L9892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9892) · [Before (L9540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9540)

```diff
-       return XE(), (0, DE.q)("appManagerUpdated|clientEscMenuOptions", XE)
+       return Gk(), (0, Jk.n)("appManagerUpdated|clientEscMenuOptions", Gk)
```

#### 944. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9556` → after: `L9908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9908) · [Before (L9556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9556)

```diff
-         return EE.isStopped ? XE : mE(...arguments)
+         return kk.isStopped ? Gk : mk(...arguments)
```

#### 945. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9568` → after: `L9920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9920) · [Before (L9568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9568)

```diff
-       return XE.e(90).then((() => XE(64431)))
+       return Gk.e(90).then((() => Gk(65327)))
```

#### 946. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9572` → after: `L9924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9924) · [Before (L9572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9572)

```diff
-       (0, FU.h)({
+       (0, WH.k)({
```

#### 947. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9584` → after: `L9936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9936) · [Before (L9584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9584)

```diff
-         } = EE, pE = () => EE.memory().buffer, UE = () => mE.isStopped ? null : mE.rings.cmd, DE = CI(mE, ((EE, mE) => OE.MEE(EE, mE)), 0), qE = () => OE.hEE();
+         } = kk, ck = () => kk.memory().buffer, Hk = () => mk.isStopped ? null : mk.rings.cmd, Jk = Uj(mk, ((kk, mk) => hk.L_(kk, mk)), 0), dk = () => hk.y_();
```

#### 948. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9588-L9592` → after: `L9940-L9944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9940-L9944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9940-L9944) · [Before (L9588-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9588-L9592)

```diff
-             yEE: CI(mE, (EE => OE.yEE(EE)), -1),
-             MEE: DE,
-             hEE: qE,
-             TEE: CI(mE, (EE => {
-               OE.TEE(EE)
+             B_: Uj(mk, (kk => hk.B_(kk)), -1),
+             L_: Jk,
+             y_: dk,
+             b_: Uj(mk, (kk => {
+               hk.b_(kk)
```

#### 949. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9596` → after: `L9948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9948) · [Before (L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9596)

```diff
-           load: async () => (CE = await XE.e(91).then((() => XE(64440))), CE.loadReplayModule()),
+           load: async () => (Zk = await Gk.e(91).then((() => Gk(65338))), Zk.loadReplayModule()),
```

#### 950. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9610` → after: `L9962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9962) · [Before (L9610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9610)

```diff
-           return null !== (EE = null === (mE = IE) || void 0 === mE ? void 0 : mE.recorderMemoryBytes()) && void 0 !== EE ? EE : 0
+           return null !== (kk = null === (mk = jk) || void 0 === mk ? void 0 : mk.recorderMemoryBytes()) && void 0 !== kk ? kk : 0
```

#### 951. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9614-L9617` → after: `L9966-L9969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9966-L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9966-L9969) · [Before (L9614-L9617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9614-L9617)

```diff
-             eEE: CI(mE, (EE => OE.eEE(EE)), 0),
-             AEE: CI(mE, (EE => OE.AEE(EE)), 0),
-             MEE: DE,
-             hEE: qE
+             i_: Uj(mk, (kk => hk.i_(kk)), 0),
+             T_: Uj(mk, (kk => hk.T_(kk)), 0),
+             L_: Jk,
+             y_: dk
```

#### 952. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9627` → after: `L9979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9979) · [Before (L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9627)

```diff
-               console.warn(`${EI} the recorder module didn't prefetch, so a save loads it:`, EE)
+               console.warn(`${xj} the recorder module didn't prefetch, so a save loads it:`, kk)
```

#### 953. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9643` → after: `L9995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9995) · [Before (L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9643)

```diff
-             (0, WU.E)({
+             (0, tH.B)({
```

#### 954. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9664-L9666` → after: `L10016-L10018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10016-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10016-L10018) · [Before (L9664-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9664-L9666)

```diff
-             wEE: CI(mE, (EE => OE.wEE(EE)), 0),
-             oEE: CI(mE, (() => {
-               OE.oEE()
+             Jkk: Uj(mk, (kk => hk.Jkk(kk)), 0),
+             E_: Uj(mk, (() => {
+               hk.E_()
```

#### 955. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9668-L9669` → after: `L10020-L10021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10020-L10021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10020-L10021) · [Before (L9668-L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9668-L9669)

```diff
-             oL: CI(mE, (() => OE.oL()), 0),
-             bEE: CI(mE, (() => OE.bEE()), 0)
+             Ge: Uj(mk, (() => hk.Ge()), 0),
+             N_: Uj(mk, (() => hk.N_()), 0)
```

#### 956. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9682` → after: `L10034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10034) · [Before (L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9682)

```diff
-             console.warn(`${EI} the recorded game's replay hooks:`, EE)
+             console.warn(`${xj} the recorded game's replay hooks:`, kk)
```

#### 957. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9689-L9690` → after: `L10041-L10042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10041-L10042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10041-L10042) · [Before (L9689-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9689-L9690)

```diff
-               XE = null !== (EE = null === mE || void 0 === mE ? void 0 : mE.recState) && void 0 !== EE ? EE : null;
-             XE !== ME && (ME = XE, (0, GU.W)())
+               Gk = null !== (kk = null === mk || void 0 === mk ? void 0 : mk.recState) && void 0 !== kk ? kk : null;
+             Gk !== ek && (ek = Gk, (0, zH.V)())
```

#### 958. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9698` → after: `L10050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10050) · [Before (L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9698)

```diff
-             notify: FU.h,
+             notify: WH.k,
```

#### 959. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9701` → after: `L10053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10053) · [Before (L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9701)

```diff
-               null === (EE = (0, nU.f)()) || void 0 === EE || EE.recorderChanged(), eE()
+               null === (kk = (0, yH.g)()) || void 0 === kk || kk.recorderChanged(), Xk()
```

#### 960. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9705` → after: `L10057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10057) · [Before (L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9705)

```diff
-               null === (EE = (0, nU.f)()) || void 0 === EE || EE.viewerChanged()
+               null === (kk = (0, yH.g)()) || void 0 === kk || kk.viewerChanged()
```

#### 961. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9710` → after: `L10062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10062) · [Before (L9710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9710)

```diff
-                 const OE = El.Gb[mE.key];
+                 const hk = cx.zb[mk.key];
```

#### 962. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9712-L9713` → after: `L10064-L10065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10064-L10065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10064-L10065) · [Before (L9712-L9713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9712-L9713)

```diff
-                 let pE = null !== (XE = mE.value) && void 0 !== XE ? XE : JSON.parse(JSON.stringify(null !== (uE = kC.c[OE]) && void 0 !== uE ? uE : null));
-                 if (null !== mE.value && mE.key < El.jc.Environment && "string" === typeof pE) try {
+                 let ck = null !== (Gk = mk.value) && void 0 !== Gk ? Gk : JSON.parse(JSON.stringify(null !== (Qk = kj.c[hk]) && void 0 !== Qk ? Qk : null));
+                 if (null !== mk.value && mk.key < cx._b.Environment && "string" === typeof ck) try {
```

#### 963. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9716` → after: `L10068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10068) · [Before (L9716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9716)

```diff
-                   return void console.warn(`${ZC} a replay's ${OE} isn't JSON`, lE)
+                   return void console.warn(`${Gj} a replay's ${hk} isn't JSON`, xk)
```

#### 964. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9725` → after: `L10077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10077) · [Before (L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9725)

```diff
-               this.entityHooks.opened((0, lE.Ab)(mE)), EE.replayShaderPack(mE)
+               this.entityHooks.opened((0, xk.Cb)(mk)), kk.replayShaderPack(mk)
```

#### 965. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9729` → after: `L10081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10081) · [Before (L9729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9729)

```diff
-               return null !== (EE = null === (XE = mE.lastHeader) || void 0 === XE ? void 0 : XE.renderPending) && void 0 !== EE ? EE : 0
+               return null !== (kk = null === (Gk = mk.lastHeader) || void 0 === Gk ? void 0 : Gk.renderPending) && void 0 !== kk ? kk : 0
```

#### 966. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9731` → after: `L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10083) · [Before (L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9731)

```diff
-             viewerOpen: wU.e,
+             viewerOpen: VH.d,
```

#### 967. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9733` → after: `L10085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10085) · [Before (L9733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9733)

```diff
-               (0, xU.f)(EE)
+               (0, BH.j)(kk)
```

#### 968. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9735` → after: `L10087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10087) · [Before (L9735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9735)

```diff
-             canDownload: xU.e
+             canDownload: BH.f
```

#### 969. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9737` → after: `L10089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10089) · [Before (L9737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9737)

```diff
-         this.runtime = AE, uE.replay = AE.sink, (0, nU.r)(AE, {
+         this.runtime = Uk, Qk.replay = Uk.sink, (0, yH.s)(Uk, {
```

#### 970. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9750-L9751` → after: `L10102-L10103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10102-L10103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10102-L10103) · [Before (L9750-L9751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9750-L9751)

```diff
-         this.freecam = PE, (0, nU.p)(PE), this.recordedOptions = function(EE, mE) {
-           const XE = El.Gb,
+         this.freecam = gk, (0, yH.o)(gk), this.recordedOptions = function(kk, mk) {
+           const Gk = cx.zb,
```

#### 971. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9770` → after: `L10122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10122) · [Before (L9770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9770)

```diff
-         })), (0, Cl.A)(((EE, mE) => {
+         })), (0, Xx.B)(((kk, mk) => {
```

#### 972. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9789` → after: `L10141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10141) · [Before (L9789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9789)

```diff
-         }, uI(AE.recorder), (0, qD.i)((EE => {
+         }, dj(Uk.recorder), (0, nJ.h)((kk => {
```

#### 973. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9795` → after: `L10147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10147) · [Before (L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9795)

```diff
-           XE && (null === (uE = (0, nU.f)()) || void 0 === uE || uE.keyDown(mE))
+           Gk && (null === (Qk = (0, yH.g)()) || void 0 === Qk || Qk.keyDown(mk))
```

#### 974. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9799` → after: `L10151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10151) · [Before (L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9799)

```diff
-           return !0 === (null === EE || void 0 === EE ? void 0 : EE.isOpen) ? EE : null
+           return !0 === (null === kk || void 0 === kk ? void 0 : kk.isOpen) ? kk : null
```

#### 975. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9801` → after: `L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10153) · [Before (L9801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9801)

```diff
-         (0, NU.g)({
+         (0, NH.i)({
```

#### 976. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9805` → after: `L10157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10157) · [Before (L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9805)

```diff
-             return null !== (EE = null === (mE = yE()) || void 0 === mE ? void 0 : mE.id) && void 0 !== EE ? EE : null
+             return null !== (kk = null === (mk = Ck()) || void 0 === mk ? void 0 : mk.id) && void 0 !== kk ? kk : null
```

#### 977. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9810` → after: `L10162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10162) · [Before (L9810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9810)

```diff
-             return null !== (EE = null === (mE = yE()) || void 0 === mE ? void 0 : mE.saveRefusal) && void 0 !== EE ? EE : null
+             return null !== (kk = null === (mk = Ck()) || void 0 === mk ? void 0 : mk.saveRefusal) && void 0 !== kk ? kk : null
```

#### 978. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9814` → after: `L10166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10166) · [Before (L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9814)

```diff
-             return null !== (EE = null === (mE = yE()) || void 0 === mE ? void 0 : mE.save()) && void 0 !== EE ? EE : Promise.resolve(null)
+             return null !== (kk = null === (mk = Ck()) || void 0 === mk ? void 0 : mk.save()) && void 0 !== kk ? kk : Promise.resolve(null)
```

#### 979. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9818` → after: `L10170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10170) · [Before (L9818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9818)

```diff
-             return null !== (EE = null === (mE = AE.currentViewer) || void 0 === mE ? void 0 : mE.fileHandle) && void 0 !== EE ? EE : null
+             return null !== (kk = null === (mk = Uk.currentViewer) || void 0 === mk ? void 0 : mk.fileHandle) && void 0 !== kk ? kk : null
```

#### 980. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9828` → after: `L10180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10180) · [Before (L9828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9828)

```diff
-           if (EE.phase === AE.R.Activated) {
+           if (kk.phase === Uk.X.Activated) {
```

#### 981. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9832` → after: `L10184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10184) · [Before (L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9832)

```diff
-               lobbyType: (0, RE.m)(mE.lobbyName),
+               lobbyType: (0, Dk.h)(mk.lobbyName),
```

#### 982. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9836` → after: `L10188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10188) · [Before (L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9836)

```diff
-           } else EE.phase !== AE.R.Left && EE.phase !== AE.R.Closed || EE.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
+           } else kk.phase !== Uk.X.Left && kk.phase !== Uk.X.Closed || kk.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
```

#### 983. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9842` → after: `L10194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10194) · [Before (L9842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9842)

```diff
-           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, nU.m)() === this.runtime && (0, nU.r)(null), (0, nU.i)() === this.freecam && (0, nU.p)(null), (0, NU.g)(II), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
+           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, yH.k)() === this.runtime && (0, yH.s)(null), (0, yH.h)() === this.freecam && (0, yH.o)(null), (0, NH.i)(gj), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
```

#### 984. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9856` → after: `L10208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10208) · [Before (L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9856)

```diff
-             return mE.inPlayback || (0, Cl.H)().leaveGame(null), mE
+             return mk.inPlayback || (0, Xx.O)().leaveGame(null), mk
```

#### 985. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9859` → after: `L10211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10211) · [Before (L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9859)

```diff
-           throw console.warn(`${EI} the replay viewer didn't load`, pE), new Error(FU.c.viewerLoadFailed.text)
+           throw console.warn(`${xj} the replay viewer didn't load`, ck), new Error(WH.c.viewerLoadFailed.text)
```

#### 986. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9862` → after: `L10214-L10230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10214-L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10214-L10230) · [Before (L9862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9862)

```diff
-         await OE.open(EE, mE), (0, WU.G)(performance.now() - uE)
+         await hk.open(kk, mk), (0, tH.E)(performance.now() - Qk)
+       }
+     }
+     var Cj = Gk(41495),
+       oj = Gk(41578),
+       Rj = Gk(44224),
+       Pj = Gk(44298),
+       Lj = Gk(3363),
+       ij = Gk(44231);
+     class Ij extends Error {
+       constructor() {
+         super("a newer request for this sky image took its place"), this.name = "SkyDecodeSuperseded"
+       }
+     }
+     class Tj extends Error {
+       constructor() {
+ ... (1 more added lines; see GitHub link above)
```

#### 987. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9899` → after: `L10262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10262) · [Before (L9899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9899)

```diff
-               OE = null !== (pE = this.running) && void 0 !== pE ? pE : this.started()
+               hk = null !== (ck = this.running) && void 0 !== ck ? ck : this.started()
```

#### 988. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9929` → after: `L10292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10292) · [Before (L9929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9929)

```diff
-           const mE = null !== EE && void 0 !== EE ? EE : {},
+           const mk = null !== kk && void 0 !== kk ? kk : {},
```

#### 989. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9949` → after: `L10312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10312) · [Before (L9949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9949)

```diff
-           for (const uE of XE) uE.reject(null !== EE && void 0 !== EE ? EE : new Error("the R8 texels worker stopped"));
+           for (const Qk of Gk) Qk.reject(null !== kk && void 0 !== kk ? kk : new Error("the R8 texels worker stopped"));
```

#### 990. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9954` → after: `L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10317) · [Before (L9954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9954)

```diff
-         takes: PI.w,
+         takes: Rj.z,
```

#### 991. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9969` → after: `L10332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10332) · [Before (L9969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9969)

```diff
-       !HI.has(XE) && HI.size < 4 && (HI.add(XE), console.warn(`skyTexels: ${EE} didn't decode to R8 texels; the stars load as bitmaps`, mE))
+       !Dj.has(Gk) && Dj.size < 4 && (Dj.add(Gk), console.warn(`skyTexels: ${kk} didn't decode to R8 texels; the stars load as bitmaps`, mk))
```

#### 992. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9971-L9972` → after: `L10334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10334) · [Before (L9971-L9972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9971-L9972)

```diff
-     const jI = [1e3, 3e3, 9e3],
-       zI = 1024;
+     const wj = [1e3, 3e3, 9e3];
```

#### 993. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9975` → after: `L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10337) · [Before (L9975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9975)

```diff
-         this.host = EE, this.sets = new Map, this.table = [], this.generation = 0, this.KL = !1
+         this.host = kk, this.sets = new Map, this.table = [], this.generation = 0, this.Xe = !1
```

#### 994. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9979` → after: `L10341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10341) · [Before (L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9979)

```diff
-           if (EE.byteLength !== AE.Gd) return null;
+           if (kk.byteLength !== Uk.Kd) return null;
```

#### 995. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9986` → after: `L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10348) · [Before (L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9986)

```diff
-         mE && !this.KL && (mE.release !== AE.Hd && this.release(mE.release), mE.want !== AE.Hd && this.want(mE.want))
+         mk && !this.Xe && (mk.release !== Uk.Md && this.release(mk.release), mk.want !== Uk.Md && this.want(mk.want))
```

#### 996. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9989` → after: `L10351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10351) · [Before (L9989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9989)

```diff
-         if (!this.KL) {
+         if (!this.Xe) {
```

#### 997. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9995-L9996` → after: `L10357-L10358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10357-L10358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10357-L10358) · [Before (L9995-L9996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9995-L9996)

```diff
-         if (this.KL) return;
-         this.KL = !0, this.generation++, this.table = [];
+         if (this.Xe) return;
+         this.Xe = !0, this.generation++, this.table = [];
```

#### 998. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10002` → after: `L10364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10364) · [Before (L10002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10002)

```diff
-             this.host.J_(EE)
+             this.host.tV(kk)
```

#### 999. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10019` → after: `L10381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10381) · [Before (L10019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10019)

```diff
-         if (!XE || 1 !== XE.urls.length && XE.urls.length !== El.Cc.CubeFaces) return this.host.sendReady(sI(EE)), void this.host.onLoadFailed(EE, "", new Error(`no image set ${EE}`));
+         if (!Gk || 1 !== Gk.urls.length && Gk.urls.length !== cx.mc.CubeFaces) return this.host.sendReady(Kj(kk)), void this.host.onLoadFailed(kk, "", new Error(`no image set ${kk}`));
```

#### 1000. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10037` → after: `L10399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10399) · [Before (L10037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10037)

```diff
-           if (!DE || !XE.wanted) return this.KL ? void this.releaseAfterDispose(UE.map(SI)) : (this.releaseAll(UE.map(SI)), void(DE && this.sets.delete(EE)));
+           if (!Jk || !Gk.wanted) return this.Xe ? void this.releaseAfterDispose(Hk.map(Yj)) : (this.releaseAll(Hk.map(Yj)), void(Jk && this.sets.delete(kk)));
```

#### 1001. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10044` → after: `L10406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10406) · [Before (L10044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10044)

```diff
-         const [OE] = uE, pE = [OE.width, OE.height], lE = uE.every((EE => EE.width === pE[0] && EE.height === pE[1])), UE = mE.urls.length === El.Cc.CubeFaces;
+         const [hk] = Qk, ck = [hk.width, hk.height], xk = Qk.every((kk => kk.width === ck[0] && kk.height === ck[1])), Hk = mk.urls.length === cx.mc.CubeFaces;
```

#### 1002. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10047-L10048` → after: `L10409-L10410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10409-L10410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10409-L10410) · [Before (L10047-L10048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10047-L10048)

```diff
-           const XE = uE.map((EE => `${EE.width}x${EE.height}`));
-           return void this.host.onLoadFailed(EE, mE.urls[0], new Error(`set ${EE}'s images can't make its texture: ${XE.join(", ")}`))
+           const Gk = Qk.map((kk => `${kk.width}x${kk.height}`));
+           return void this.host.onLoadFailed(kk, mk.urls[0], new Error(`set ${kk}'s images can't make its texture: ${Gk.join(", ")}`))
```

#### 1003. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10064` → after: `L10426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10426) · [Before (L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10064)

```diff
-         for (const mE of EE) this.host.J_(mE)
+         for (const mk of kk) this.host.tV(mk)
```

#### 1004. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10068` → after: `L10430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10430) · [Before (L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10068)

```diff
-           this.host.J_(mE)
+           this.host.tV(mk)
```

#### 1005. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10078` → after: `L10440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10440) · [Before (L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10078)

```diff
-       const uE = new Uint8Array(El.Cc.SkyImagesReadyBytes),
+       const Qk = new Uint8Array(cx.mc.SkyImagesReadyBytes),
```

#### 1006. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10080` → after: `L10442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10442) · [Before (L10080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10080)

```diff
-       return OE.setUint16(0, EE, !0), OE.setUint16(2, mE.length, !0), OE.setUint16(4, XE[0], !0), OE.setUint16(6, XE[1], !0), mE.slice(0, El.Cc.CubeFaces).forEach(((EE, mE) => {
+       return hk.setUint16(0, kk, !0), hk.setUint16(2, mk.length, !0), hk.setUint16(4, Gk[0], !0), hk.setUint16(6, Gk[1], !0), mk.slice(0, cx.mc.CubeFaces).forEach(((kk, mk) => {
```

#### 1007. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10086` → after: `L10448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10448) · [Before (L10086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10086)

```diff
-       const mE = new Uint8Array(El.Cc.SkyImagesReadyBytes),
+       const mk = new Uint8Array(cx.mc.SkyImagesReadyBytes),
```

#### 1008. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10088` → after: `L10450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10450) · [Before (L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10088)

```diff
-       return XE.setUint16(0, EE, !0), XE.setUint16(2, El.Cc.Failed, !0), mE
+       return Gk.setUint16(0, kk, !0), Gk.setUint16(2, cx.mc.Failed, !0), mk
```

#### 1009. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10090` → after: `L10452-L10544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10452-L10544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10452-L10544) · [Before (L10090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10090)

```diff
-     let RI = Promise.resolve();
+     const bj = new class {
+       constructor() {
+         this.waiting = [], this.inSlots = new Set, this.byKey = new Map, this.hung = 0, this.olderByKey = new Map
+       }
+       counts() {
+         return {
+           running: this.inSlots.size,
+           hung: this.hung,
+           waiting: this.waiting.length
+         }
+       }
+       request(kk, mk) {
+         let {
+           downloads: Gk = !1
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         return new Promise(((Qk, hk) => {
+ ... (77 more added lines; see GitHub link above)
```

#### 1010. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10096` → after: `L10550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10550) · [Before (L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10096)

```diff
-       let OE;
+       let hk, ck;
```

#### 1011. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10098` → after: `L10552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10552) · [Before (L10098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10098)

```diff
-         OE = await (0, JI.F)(EE)
+         hk = await (0, Lj.H)(kk)
```

#### 1012. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10100` → after: `L10554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10554) · [Before (L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10100)

```diff
-         throw new PI.d("fetch", EE, {
+         throw new Rj.f("fetch", kk, {
```

#### 1013. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10148` → after: `L10576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10576) · [Before (L10148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10148)

```diff
-         lE = await pE
+         ck = await bj.request({}, (() => Nj(hk, Qk)))
```

#### 1014. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10150` → after: `L10578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10578) · [Before (L10150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10150)

```diff
-         throw new PI.d("decode", EE, {
+         throw new Rj.f("decode", kk, {
```

#### 1015. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10155` → after: `L10584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10584) · [Before (L10155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10155)

```diff
-         id: (0, PI.n)(lE),
+         id: (0, Rj.p)(ck, null !== xk && void 0 !== xk ? xk : new Uint8Array(0), Bj(xk, kk, Qk), kk),
```

#### 1016. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10160-L10162` → after: `L10589-L10622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10589-L10622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10589-L10622) · [Before (L10160-L10162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10160-L10162)

```diff
-     var fI = XE(3007),
-       KI = XE(38293),
-       gI = (XE(1001), XE(5862));
+ 
+     function Bj(kk, mk, Gk) {
+       const Qk = {};
+       return () => bj.request(Qk, (async () => Nj(null !== kk && void 0 !== kk ? kk : await (0, Lj.H)(mk), Gk)), {
+         downloads: null === kk
+       })
+     }
+     async function Nj(kk, mk) {
+       const Gk = new Blob([kk.slice()]);
+       let Qk = await createImageBitmap(Gk, {
+         premultiplyAlpha: "none",
+         colorSpaceConversion: "none",
+         imageOrientation: mk
+       });
+       const hk = 1024 / Math.max(Qk.width, Qk.height);
+       if (hk < 1) {
+ ... (18 more added lines; see GitHub link above)
```

#### 1017. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10168-L10169` → after: `L10628-L10629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10628-L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10628-L10629) · [Before (L10168-L10169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10168-L10169)

```diff
-     const NI = fI.g.length,
-       FI = new Set([...fI.g, "earth"]);
+     const Fj = Wj.d.length,
+       fj = new Set([...Wj.d, "earth"]);
```

#### 1018. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10178` → after: `L10638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10638) · [Before (L10178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10178)

```diff
-               kind: El.Cc.KindCustom,
+               kind: cx.mc.KindCustom,
```

#### 1019. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10189` → after: `L10649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10649) · [Before (L10189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10189)

```diff
-             kind: El.Cc.KindEarth,
+             kind: cx.mc.KindEarth,
```

#### 1020. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10194` → after: `L10654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10654) · [Before (L10194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10194)

```diff
-       fI.g.forEach(((mE, XE) => {
+       Wj.d.forEach(((mk, Gk) => {
```

#### 1021. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10196` → after: `L10656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10656) · [Before (L10196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10196)

```diff
-         uE(XE, null !== (OE = GI(EE[mE])) && void 0 !== OE ? OE : KI.k[mE])
+         Qk(Gk, null !== (hk = sj(kk[mk])) && void 0 !== hk ? hk : Vj.j[mk])
```

#### 1022. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10207` → after: `L10667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10667) · [Before (L10207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10207)

```diff
-         mE.length > 255 ? UE.push(`Ignoring texture pack skybox ${LE}, whose name is over 255 bytes`) : lE.length === El.Cc.MaxAdded ? UE.push(`Ignoring texture pack skybox ${LE}, past the ${El.Cc.MaxAdded} skies a pack can add`) : (lE.push(mE), uE(El.Cc.AddedId, EE))
+         mk.length > 255 ? Hk.push(`Ignoring texture pack skybox ${nk}, whose name is over 255 bytes`) : xk.length === cx.mc.MaxAdded ? Hk.push(`Ignoring texture pack skybox ${nk}, past the ${cx.mc.MaxAdded} skies a pack can add`) : (xk.push(mk), Qk(cx.mc.AddedId, kk))
```

#### 1023. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10211` → after: `L10671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10671) · [Before (L10211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10211)

```diff
-         urls: KI.d.map((EE => KI.e + EE)),
+         urls: Vj.f.map((kk => Vj.h + kk)),
```

#### 1024. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10218` → after: `L10678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10678) · [Before (L10218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10218)

```diff
-         urls: [KI.c],
+         urls: [Vj.b],
```

#### 1025. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10221` → after: `L10681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10681) · [Before (L10221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10221)

```diff
-       const qE = El.Cc.SkyTableHeaderBytes + XE.length * El.Cc.SkyTableEntryBytes,
+       const dk = cx.mc.SkyTableHeaderBytes + Gk.length * cx.mc.SkyTableEntryBytes,
```

#### 1026. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10225` → after: `L10685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10685) · [Before (L10225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10225)

```diff
-         const XE = El.Cc.SkyTableHeaderBytes + mE * El.Cc.SkyTableEntryBytes;
+         const Gk = cx.mc.SkyTableHeaderBytes + mk * cx.mc.SkyTableEntryBytes;
```

#### 1027. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10245` → after: `L10705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10705) · [Before (L10245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10245)

```diff
-             "number" === typeof DE && Number.isFinite(DE) && (mE.setFloat32(XE + El.I.CameraOffsetAt + 4 * pE, DE, !0), OE |= UE)
+             "number" === typeof Jk && Number.isFinite(Jk) && (mk.setFloat32(Gk + cx.E.CameraOffsetAt + 4 * ck, Jk, !0), hk |= Hk)
```

#### 1028. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10251` → after: `L10711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10711) · [Before (L10251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10251)

```diff
-           mE.setUint32(XE + El.I.PresentAt, OE, !0), mE.setUint8(XE + El.I.FlagsAt, pE)
+           mk.setUint32(Gk + cx.E.PresentAt, hk, !0), mk.setUint8(Gk + cx.E.FlagsAt, ck)
```

#### 1029. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10270` → after: `L10730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10730) · [Before (L10270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10270)

```diff
-       })) ? EE : null
+       })) ? kk : null
```

#### 1030. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10273-L10280` → after: `L10733-L10740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10733-L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10733-L10740) · [Before (L10273-L10280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10273-L10280)

```diff
-         ["inclination", El.I.Inclination],
-         ["turbidity", El.I.Turbidity],
-         ["luminance", El.I.Luminance],
-         ["rayleigh", El.I.Rayleigh],
-         ["mieCoefficient", El.I.MieCoefficient],
-         ["mieDirectionalG", El.I.MieDirectionalG],
-         ["distance", El.I.Distance],
-         ["azimuth", El.I.Azimuth]
+         ["inclination", cx.E.Inclination],
+         ["turbidity", cx.E.Turbidity],
+         ["luminance", cx.E.Luminance],
+         ["rayleigh", cx.E.Rayleigh],
+         ["mieCoefficient", cx.E.MieCoefficient],
+         ["mieDirectionalG", cx.E.MieDirectionalG],
+         ["distance", cx.E.Distance],
+         ["azimuth", cx.E.Azimuth]
```

#### 1031. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10283-L10285` → after: `L10743-L10745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10743-L10745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10743-L10745) · [Before (L10283-L10285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10283-L10285)

```diff
-         ["sunPosition", El.I.SunPosition, El.I.SunPositionAt],
-         ["up", El.I.Up, El.I.UpAt],
-         ["vertexTint", El.I.VertexTint, El.I.VertexTintAt]
+         ["sunPosition", cx.E.SunPosition, cx.E.SunPositionAt],
+         ["up", cx.E.Up, cx.E.UpAt],
+         ["vertexTint", cx.E.VertexTint, cx.E.VertexTintAt]
```

#### 1032. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10288-L10290` → after: `L10748-L10750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10748-L10750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10748-L10750) · [Before (L10288-L10290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10288-L10290)

```diff
-         ["xCameraOffset", El.I.CameraOffsetX],
-         ["yCameraOffset", El.I.CameraOffsetY],
-         ["zCameraOffset", El.I.CameraOffsetZ]
+         ["xCameraOffset", cx.E.CameraOffsetX],
+         ["yCameraOffset", cx.E.CameraOffsetY],
+         ["zCameraOffset", cx.E.CameraOffsetZ]
```

#### 1033. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10293-L10295` → after: `L10753-L10755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10753-L10755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10753-L10755) · [Before (L10293-L10295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10293-L10295)

```diff
-         ["useSunPosition", El.I.UseSunPosition],
-         ["dithering", El.I.Dithering],
-         ["infiniteDistance", El.I.InfiniteDistance]
+         ["useSunPosition", cx.E.UseSunPosition],
+         ["dithering", cx.E.Dithering],
+         ["infiniteDistance", cx.E.InfiniteDistance]
```

#### 1034. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10325` → after: `L10785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10785) · [Before (L10325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10325)

```diff
-                       return "string" !== typeof EE ? null : null !== (mE = null === (XE = dI.exec(EE)) || void 0 === XE || null === (uE = XE.groups) || void 0 === uE ? void 0 : uE.base64) && void 0 !== mE ? mE : null
+                       return "string" !== typeof kk ? null : null !== (mk = null === (Gk = HM.exec(kk)) || void 0 === Gk || null === (Qk = Gk.groups) || void 0 === Qk ? void 0 : Qk.base64) && void 0 !== mk ? mk : null
```

#### 1035. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10329` → after: `L10789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10789) · [Before (L10329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10329)

```diff
-                 }(uE) || (XE(`Ignoring texture pack skybox ${mE}, whose faces are not all data URLs`, null), !1)
+                 }(Qk) || (Gk(`Ignoring texture pack skybox ${mk}, whose faces are not all data URLs`, null), !1)
```

#### 1036. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10342` → after: `L10802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10802) · [Before (L10342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10342)

```diff
-         this.host = EE, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.KL = !1, this.wait = null !== (mE = EE.wait) && void 0 !== mE ? mE : (EE, mE) => {
+         this.host = kk, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.Xe = !1, this.wait = null !== (mk = kk.wait) && void 0 !== mk ? mk : (kk, mk) => {
```

#### 1037. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10345-L10346` → after: `L10805-L10806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10805-L10806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10805-L10806) · [Before (L10345-L10346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10345-L10346)

```diff
-           loadImage: null !== (XE = EE.loadImage) && void 0 !== XE ? XE : BI,
-           J_: null !== (uE = EE.J_) && void 0 !== uE ? uE : PI.s,
+           loadImage: null !== (Gk = kk.loadImage) && void 0 !== Gk ? Gk : tj,
+           tV: null !== (Qk = kk.tV) && void 0 !== Qk ? Qk : Rj.y,
```

#### 1038. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10349` → after: `L10809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10809) · [Before (L10349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10349)

```diff
-               kind: El.Cc.SkyImagesReady,
+               kind: cx.mc.SkyImagesReady,
```

#### 1039. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10354` → after: `L10814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10814) · [Before (L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10354)

```diff
-             EE.warn(`sky image set ${mE} (${XE}) didn't load: the last sky stays`, uE)
+             kk.warn(`sky image set ${mk} (${Gk}) didn't load: the last sky stays`, Qk)
```

#### 1040. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10363` → after: `L10823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10823) · [Before (L10363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10363)

```diff
-           this.write(null !== EE && void 0 !== EE ? EE : {})
+           this.write(null !== kk && void 0 !== kk ? kk : {})
```

#### 1041. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10376` → after: `L10836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10836) · [Before (L10376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10376)

```diff
-         this.KL = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.Xe = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 1042. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10379` → after: `L10839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10839) · [Before (L10379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10379)

```diff
-         if (this.KL) return;
+         if (this.Xe) return;
```

#### 1043. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10387-L10388` → after: `L10847-L10848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10847-L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10847-L10848) · [Before (L10387-L10388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10387-L10388)

```diff
-           this.written = mE, this.loader.reset(mE.sets), this.queue = this.queue.filter((EE => EE.kind !== El.Cc.SkyImagesReady)), this.queue.push({
-             kind: El.Cc.SkyTable,
+           this.written = mk, this.loader.reset(mk.sets), this.queue = this.queue.filter((kk => kk.kind !== cx.mc.SkyImagesReady)), this.queue.push({
+             kind: cx.mc.SkyTable,
```

#### 1044. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10395-L10400` → after: `L10855-L11054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10855-L11054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10855-L11054) · [Before (L10395-L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10395-L10400)

```diff
-     var aI = XE(3901),
-       tI = XE(5822),
-       Ec = XE(5835),
-       mc = XE(5883),
-       Xc = XE(5901),
-       uc = XE(1824);
+     var JM = Gk(3881);
+ 
+     function dM(kk, mk) {
+       return 1e3 / kk >= .85 * mk
+     }
+ 
+     function ZM(kk) {
+       return null !== kk && kk >= 48
+     }
+ 
+     function jM(kk) {
+       return 1e3 / (ZM(kk) ? kk : 60)
+     }
+     const MM = {
+       main_saturated: "high_refresh_main_saturated",
+       main_partial: "high_refresh_main_partial",
+ ... (184 more added lines; see GitHub link above)
```
