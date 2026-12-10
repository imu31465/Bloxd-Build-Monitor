# Changed — Bundle Modifications Report (Part 156 / 168)

- **Updated at**: `2026-12-10T21:20 JST`
- **Part**: `156 / 168` (**413** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 155](part-155.md) · [Part 157 →](part-157.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (hvkwon.28d2233f → usu52f.2792ba6c · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (920 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 798. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7886` → after: `L7886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7886) · [Before (L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7886)

```diff
-         return 0 !== (this.word & jt.cb.Defaulted)
+         return 0 !== (this.word & xu.eb.Defaulted)
```

#### 799. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7898-L7904` → after: `L7898-L7904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7898-L7904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7898-L7904) · [Before (L7898-L7904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7898-L7904)

```diff
-     var OF = eN(5407),
-       VF = eN(37330),
-       uF = eN(5421),
-       KF = eN(45465),
-       HF = eN(37328),
-       FF = eN(5332),
-       fF = eN(5425);
+     var Ej = Gs(5271),
+       Jj = Gs(37220),
+       Kj = Gs(5290),
+       jj = Gs(45195),
+       bj = Gs(37211),
+       oj = Gs(5207),
+       Zj = Gs(5299);
```

#### 800. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7937)

```diff
-         this.shell = NN, this.tracker = new vH.c, this.gpu = new AH, this.pacing = new tF, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpan … [truncated]
+         this.shell = ss, this.tracker = new RK.e, this.gpu = new wj, this.pacing = new cj, this.timers = [], this.inGameAtLastFlush = !1, this.hasFlushedSinceConnect = !1, this.sendsDropped = 0, this.pendingLightFailures = 0, this.unsentPage = null, this.game = null, this.fpsSpan … [truncated]
```

#### 801. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7939` → after: `L7939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7939) · [Before (L7939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7939)

```diff
-         }), (NN => this.shell.Vk(NN))), this.onVisibility = () => {
+         }), (ss => this.shell.cV(ss))), this.onVisibility = () => {
```

#### 802. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7943` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7943) · [Before (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7943)

```diff
-         }, (0, VF.e)(NN.backend, NN.canvas, NN.adapterVendor), this.tracker.start((() => !NN.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, FF.e)("wasm", (() => {
+         }, (0, Jj.b)(ss.backend, ss.canvas, ss.adapterVendor), this.tracker.start((() => !ss.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.onVisibility), window.addEventListener("beforeunload", this.onBeforeUnload), (0, oj.e)("wasm", (() => {
```

#### 803. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7947-L7948` → after: `L7947-L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7947-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7947-L7948) · [Before (L7947-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7947-L7948)

```diff
-           } = (0, KF.h)();
-           return `${NN.backend}, quality steps aim at up to ${fF.b.target.maxFps} fps, pixel n ${nN}, msaa ${eN}`
+           } = (0, jj.g)();
+           return `${ss.backend}, quality steps aim at up to ${Zj.d.target.maxFps} fps, pixel n ${ws}, msaa ${Gs}`
```

#### 804. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7962` → after: `L7962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7962) · [Before (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7962)

```diff
-         this.ping.onFrame(NN.headerWord(jt.F.PingSent), nN), this.sendsStartMs = nN, this.sendsEndMs = eN
+         this.ping.onFrame(ss.headerWord(xu.L.PingSent), ws), this.sendsStartMs = ws, this.sendsEndMs = Gs
```

#### 805. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7966` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7966) · [Before (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7966)

```diff
-         this.ping.onFrame(NN.headerWord(jt.F.PingSent), eN);
+         this.ping.onFrame(ss.headerWord(xu.L.PingSent), Gs);
```

#### 806. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7969` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7969) · [Before (L7969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7969)

```diff
-         const uN = NN.headerWord(jt.F.TickUs) / 1e3 + (0, Zt.O)();
+         const Es = ss.headerWord(xu.L.TickUs) / 1e3 + (0, Du.P)();
```

#### 807. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7971` → after: `L7971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7971) · [Before (L7971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7971)

```diff
-         (VN.pY(uN), null === (ON = this.frameDebug) || void 0 === ON || ON.wasmFrame(NN, nN, eN, tN, VN.isSampling(), uN), null !== this.game) && (null === (KN = this.frameDebug) || void 0 === KN || KN.inGame());
+         (cs.mC(Es), null === (ns = this.frameDebug) || void 0 === ns || ns.wasmFrame(ss, ws, Gs, us, cs.isSampling(), Es), null !== this.game) && (null === (Ks = this.frameDebug) || void 0 === Ks || Ks.inGame());
```

#### 808. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L7976` → after: `L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR7976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7976) · [Before (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L7976)

```diff
-         this.gpu.onFrame(NN.headerWord(jt.F.GpuSampled), NN.headerWord(jt.F.GpuTimed), NN.headerWord(jt.F.GpuFrameUs), VN.isSampling()) && VN.onGpuSampleStarted(), VN.onFrameCpu(FN + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(nN)
+         this.gpu.onFrame(ss.headerWord(xu.L.GpuSampled), ss.headerWord(xu.L.GpuTimed), ss.headerWord(xu.L.GpuFrameUs), cs.isSampling()) && cs.onGpuSampleStarted(), cs.onFrameCpu(os + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(ws)
```

#### 809. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8006` → after: `L8006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8006) · [Before (L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8006)

```diff
-             this.firstSpanFps ??= eN, this.initialFps = this.firstSpanFps, this.fpsOverTime = eN, (0, zH.g)(eN, NN)
+             this.firstSpanFps ??= Gs, this.initialFps = this.firstSpanFps, this.fpsOverTime = Gs, (0, iK.e)(Gs, ss)
```

#### 810. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8022` → after: `L8022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8022) · [Before (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8022)

```diff
-           FN = HN ? uN : (0, pH.f)(uN),
+           os = bs ? Es : (0, tK.i)(Es),
```

#### 811. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8026` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8026) · [Before (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8026)

```diff
-           LN = (0, UH.x)((0, UH.u)(rN), this.unsentPage),
+           xs = (0, pK.q)((0, pK.o)(Us), this.unsentPage),
```

#### 812. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8033` → after: `L8033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8033) · [Before (L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8033)

```diff
-               TN = (0, kH.j)({
+               Qs = (0, LK.f)({
```

#### 813. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8036` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8036) · [Before (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8036)

```diff
-                 autoMsaaOff: (0, HF.b)()
+                 autoMsaaOff: (0, bj.e)()
```

#### 814. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8038` → after: `L8038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8038) · [Before (L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8038)

```diff
-             for (const hN of (0, CH.e)()) {
+             for (const Ms of (0, TK.f)()) {
```

#### 815. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8041` → after: `L8041-L8042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8041-L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8041-L8042) · [Before (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8041)

```diff
-               if ((0, MH.ab)(RN)) XN = (0, UH.b)(RN);
+               if ((0, hK.db)(ls)) Cs = (0, pK.b)(ls);
+               else if ((0, pK.h)(ls)) Cs = bs[ls];
```

#### 816. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8048` → after: `L8048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8048) · [Before (L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8048)

```diff
-                 case "lu":
+                 case "fE":
```

#### 817. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8051-L8052` → after: `L8051-L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8051-L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8051-L8052) · [Before (L8051-L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8051-L8052)

```diff
-                 case "mu":
-                   XN = (0, uF.w)((0, KF.h)().n);
+                 case "iE":
+                   Cs = (0, Kj.E)((0, jj.g)().n);
```

#### 818. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8054` → after: `L8054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8054) · [Before (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8054)

```diff
-                 case "Wu":
+                 case "sJ":
```

#### 819. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8057` → after: `L8057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8057) · [Before (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8057)

```diff
-                 case "zu":
+                 case "wJ":
```

#### 820. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8060` → after: `L8060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8060) · [Before (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8060)

```diff
-                 case "qu":
+                 case "GJ":
```

#### 821. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8063` → after: `L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8063) · [Before (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8063)

```diff
-                 case "Au":
+                 case "uJ":
```

#### 822. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8066` → after: `L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8066) · [Before (L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8066)

```diff
-                 case "NK":
+                 case "nJ":
```

#### 823. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8069` → after: `L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8069) · [Before (L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8069)

```diff
-                 case "nK":
+                 case "cJ":
```

#### 824. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8072` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8072) · [Before (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8072)

```diff
-                 case "eK":
+                 case "EJ":
```

#### 825. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8075` → after: `L8075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8075) · [Before (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8075)

```diff
-                 case "tK":
+                 case "JJ":
```

#### 826. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8078` → after: `L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8078) · [Before (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8078)

```diff
-                 case "VK":
+                 case "KJ":
```

#### 827. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8081` → after: `L8081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8081) · [Before (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8081)

```diff
-                 case "uK":
+                 case "jJ":
```

#### 828. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8084` → after: `L8084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8084) · [Before (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8084)

```diff
-                 case "KK":
+                 case "bJ":
```

#### 829. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8087` → after: `L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8087) · [Before (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8087)

```diff
-                 case "LK":
+                 case "qJ":
```

#### 830. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8090` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8090) · [Before (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8090)

```diff
-                 case "BK":
+                 case "kJ":
```

#### 831. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8093` → after: `L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8093) · [Before (L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8093)

```diff
-                 case "HK":
+                 case "oJ":
```

#### 832. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8096` → after: `L8096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8096) · [Before (L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8096)

```diff
-                 case "FK":
+                 case "ZJ":
```

#### 833. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8099` → after: `L8099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8099) · [Before (L8099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8099)

```diff
-                 case "fK":
+                 case "UJ":
```

#### 834. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8102` → after: `L8102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8102) · [Before (L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8102)

```diff
-                 case "rK":
+                 case "PJ":
```

#### 835. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8105` → after: `L8105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8105) · [Before (L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8105)

```diff
-                 case "dK":
+                 case "xJ":
```

#### 836. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8108` → after: `L8108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8108) · [Before (L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8108)

```diff
-                 case "jK":
+                 case "QJ":
```

#### 837. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8111` → after: `L8111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8111) · [Before (L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8111)

```diff
-                 case "TK":
+                 case "MJ":
```

#### 838. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8114` → after: `L8114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8114) · [Before (L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8114)

```diff
-                 case "hK":
+                 case "lJ":
```

#### 839. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8117` → after: `L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8117) · [Before (L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8117)

```diff
-                 case "RK":
+                 case "CJ":
```

#### 840. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8120` → after: `L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8120) · [Before (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8120)

```diff
-                 case "XK":
+                 case "mJ":
```

#### 841. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8123-L8124` → after: `L8123-L8124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8123-L8124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8123-L8124) · [Before (L8123-L8124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8123-L8124)

```diff
-                 case "yK":
-                   XN = (0, yH.h)(uN);
+                 case "TJ":
+                   Cs = (0, HK.g)(Es);
```

#### 842. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8126` → after: `L8126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8126) · [Before (L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8126)

```diff
-                 case "Eu":
+                 case "dE":
```

#### 843. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8129-L8143` → after: `L8129-L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8129-L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8129-L8143) · [Before (L8129-L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8129-L8143)

```diff
-                 case "YK":
-                 case "gK":
-                 case "JK":
-                 case "iK":
-                 case "wK":
-                 case "ZK":
-                 case "bK":
-                 case "GK":
-                 case "sK":
-                 case "cK":
-                 case "oK":
-                 case "CK":
-                 case "MK":
-                 case "DK":
-                 case "pK":
+                 case "gJ":
+                 case "rJ":
+                 case "DJ":
+                 case "yJ":
+                 case "FJ":
+                 case "zJ":
+                 case "OJ":
+                 case "IJ":
+                 case "eJ":
+                 case "BJ":
+                 case "HJ":
+                 case "hJ":
+                 case "SJ":
+                 case "tJ":
+                 case "RJ":
```

#### 844. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8146` → after: `L8146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8146) · [Before (L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8146)

```diff
-                 case "zK":
+                 case "sK":
```

#### 845. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8149` → after: `L8149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8149) · [Before (L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8149)

```diff
-                 case "qK":
+                 case "wK":
```

#### 846. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8152` → after: `L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8152) · [Before (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8152)

```diff
-                 case "AK":
+                 case "GK":
```

#### 847. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8155` → after: `L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8155) · [Before (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8155)

```diff
-                 case "NH":
+                 case "uK":
```

#### 848. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8158` → after: `L8158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8158) · [Before (L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8158)

```diff
-                 case "nH":
+                 case "nK":
```

#### 849. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8161` → after: `L8161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8161) · [Before (L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8161)

```diff
-                 case "eH":
+                 case "cK":
```

#### 850. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8164-L8165` → after: `L8164-L8165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8164-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8164-L8165) · [Before (L8164-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8164-L8165)

```diff
-                 case "tH":
-                   XN = null !== (FN = tN.d.get("gameEntrySource")) && void 0 !== FN ? FN : DH.j;
+                 case "EK":
+                   Cs = null !== (os = us.e.get("gameEntrySource")) && void 0 !== os ? os : SK.k;
```

#### 851. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8167-L8168` → after: `L8167-L8168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8167-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8167-L8168) · [Before (L8167-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8167-L8168)

```diff
-                 case "OH":
-                   XN = null !== (fN = nN.frameLimiter) && void 0 !== fN ? fN : DH.j;
+                 case "JK":
+                   Cs = null !== (Zs = ws.frameLimiter) && void 0 !== Zs ? Zs : SK.k;
```

#### 852. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8170` → after: `L8170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8170) · [Before (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8170)

```diff
-                 case "VH":
+                 case "KK":
```

#### 853. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8173-L8174` → after: `L8173-L8174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8173-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8173-L8174) · [Before (L8173-L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8173-L8174)

```diff
-                 case "uH":
-                   XN = null !== (rN = (0, SH.h)()) && void 0 !== rN ? rN : DH.j;
+                 case "jK":
+                   Cs = null !== (Us = (0, VK.f)()) && void 0 !== Us ? Us : SK.k;
```

#### 854. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8176-L8177` → after: `L8176-L8177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8176-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8176-L8177) · [Before (L8176-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8176-L8177)

```diff
-                 case "KH":
-                   XN = (0, IH.c)(jN.width, jN.height);
+                 case "bK":
+                   Cs = (0, WK.b)(ks.width, ks.height);
```

#### 855. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8179-L8180` → after: `L8179-L8180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8179-L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8179-L8180) · [Before (L8179-L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8179-L8180)

```diff
-                 case "HH":
-                   XN = (0, CH.g)(-(new Date).getTimezoneOffset());
+                 case "oK":
+                   Cs = (0, TK.h)(-(new Date).getTimezoneOffset());
```

#### 856. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8182-L8183` → after: `L8182-L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8182-L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8182-L8183) · [Before (L8182-L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8182-L8183)

```diff
-                 case "TH":
-                   XN = null !== (dN = NN.fallbackReason) && void 0 !== dN ? dN : DH.j;
+                 case "QK":
+                   Cs = null !== (Ps = ss.fallbackReason) && void 0 !== Ps ? Ps : SK.k;
```

#### 857. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8185` → after: `L8185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8185) · [Before (L8185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8185)

```diff
-                 case "XH":
+                 case "CK":
```

#### 858. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8188` → after: `L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8188) · [Before (L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8188)

```diff
-                 case "YH":
+                 case "mK":
```

#### 859. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8191-L8192` → after: `L8191-L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8191-L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8191-L8192) · [Before (L8191-L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8191-L8192)

```diff
-                 case "fH":
-                   XN = (0, aH.b)();
+                 case "UK":
+                   Cs = (0, fK.d)();
```

#### 860. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8194-L8195` → after: `L8194-L8195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8194-L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8194-L8195) · [Before (L8194-L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8194-L8195)

```diff
-                 case "rH":
-                   XN = (0, PH.h)().replayState;
+                 case "PK":
+                   Cs = (0, NK.c)().replayState;
```

#### 861. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8197-L8198` → after: `L8197-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8197-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8197-L8198) · [Before (L8197-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8197-L8198)

```diff
-                 case "dH":
-                   XN = (0, PH.h)().replaySelection;
+                 case "xK":
+                   Cs = (0, NK.c)().replaySelection;
```

#### 862. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8200` → after: `L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8200) · [Before (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8200)

```diff
-                 case "BH":
+                 case "qK":
```

#### 863. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8203` → after: `L8203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8203) · [Before (L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8203)

```diff
-                 case "jH":
+                 case "kK":
```

#### 864. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8206` → after: `L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8206) · [Before (L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8206)

```diff
-                 case "gH":
+                 case "gK":
```

#### 865. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8209` → after: `L8209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8209) · [Before (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8209)

```diff
-                 case "JH": {
+                 case "rK": {
```

#### 866. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8214-L8215` → after: `L8214-L8215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8214-L8215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8214-L8215) · [Before (L8214-L8215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8214-L8215)

```diff
-                 case "iH":
-                   XN = EH.E;
+                 case "DK":
+                   Cs = XK.B;
```

#### 867. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8217-L8218` → after: `L8217-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8217-L8218) · [Before (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8217-L8218)

```diff
-                 case "oH":
-                   XN = (0, UH.k)();
+                 case "HK":
+                   Cs = (0, pK.i)();
```

#### 868. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8220-L8221` → after: `L8220-L8221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8220-L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8220-L8221) · [Before (L8220-L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8220-L8221)

```diff
-                 case "yH":
-                   XN = lH.e;
+                 case "TK":
+                   Cs = YK.d;
```

#### 869. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8223-L8225` → after: `L8223-L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8223-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8223-L8225) · [Before (L8223-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8223-L8225)

```diff
-                 case "FH": {
-                   const nN = NN.NT();
-                   XN = null === nN ? DH.j : String(nN);
+                 case "ZK": {
+                   const ws = ss.Jq();
+                   Cs = null === ws ? SK.k : String(ws);
```

#### 870. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8228-L8230` → after: `L8228-L8230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8228-L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8228-L8230) · [Before (L8228-L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8228-L8230)

```diff
-                 case "hH":
-                 case "RH":
-                   XN = DH.j;
+                 case "MK":
+                 case "lK":
+                   Cs = SK.k;
```

#### 871. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8233` → after: `L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8233) · [Before (L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8233)

```diff
-                   throw new Error(`Unhandled field name: ${RN}`)
+                   throw new Error(`Unhandled field name: ${ls}`)
```

#### 872. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8235` → after: `L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8235) · [Before (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8235)

```diff
-               if (void 0 === XN) throw new Error(`Metric ${RN} has no value`);
+               if (void 0 === Cs) throw new Error(`Metric ${ls} has no value`);
```

#### 873. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8246` → after: `L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8246) · [Before (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8246)

```diff
-         if (TN = this.shell.writeCmd, hN = dN.zd, RN = function(NN) {
+         if (Qs = this.shell.writeCmd, Ms = Ps.yd, ls = function(ss) {
```

#### 874. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8248-L8250` → after: `L8248-L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8248-L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8248-L8250) · [Before (L8248-L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8248-L8250)

```diff
-               eN = new Uint8Array(BN.he.BYTES + nN.length);
-             return new DataView(eN.buffer).setUint16(0, je.c.AnalyticsUpdate, !0), eN.set(nN, BN.he.BYTES), eN
-           }(jN), (0, Le.b)(), !TN(BN.m.Send, hN, RN)) return this.unsentPage = LN, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
+               Gs = new Uint8Array(qs.Yd.BYTES + ws.length);
+             return new DataView(Gs.buffer).setUint16(0, xG.c.AnalyticsUpdate, !0), Gs.set(ws, qs.Yd.BYTES), Gs
+           }(ks), (0, UG.d)(), !Qs(qs.n.Send, Ms, ls)) return this.unsentPage = xs, void(0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped"));
```

#### 875. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8252` → after: `L8252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8252) · [Before (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8252)

```diff
-         this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, yH.g), (0, UH.r)(jN, "wasm", rN)
+         this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, HK.e), (0, pK.m)(ks, "wasm", Us)
```

#### 876. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8255` → after: `L8255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8255) · [Before (L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8255)

```diff
-     var BF = eN(44172);
+     var qj = Gs(43886);
```

#### 877. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8259-L8260` → after: `L8259-L8260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8259-L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8259-L8260) · [Before (L8259-L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8259-L8260)

```diff
-       return (0, BF.c)(((NN, eN, tN) => nN.zf(NN, eN, tN)), ((nN, eN, ON) => {
-         const VN = `${nN},${eN},${ON}`;
+       return (0, qj.d)(((ss, Gs, us) => ws.fb(ss, Gs, us)), ((ws, Gs, ns) => {
+         const cs = `${ws},${Gs},${ns}`;
```

#### 878. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8264-L8265` → after: `L8264-L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8264-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8264-L8265) · [Before (L8264-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8264-L8265)

```diff
-     var TF = eN(44180),
-       hF = eN(45463);
+     var Qj = Gs(43889),
+       Mj = Gs(45193);
```

#### 879. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8268-L8269` → after: `L8268-L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8268-L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8268-L8269) · [Before (L8268-L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8268-L8269)

```diff
-       const nN = null !== NN && 0 !== (BN.v.playerFlags(NN.api.apiView, 0) & BN.Td.CursorAim);
-       nN !== (0, hF.k)() && (0, hF.I)(nN, null !== NN)
+       const ws = null !== ss && 0 !== (qs.v.playerFlags(ss.api.apiView, 0) & qs.Dd.CursorAim);
+       ws !== (0, Mj.o)() && (0, Mj.L)(ws, null !== ss)
```

#### 880. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8273` → after: `L8273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8273) · [Before (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8273)

```diff
-       return (0, kt.b)(Ut.D, NN)
+       return (0, Wu.b)(Vu.E, ss)
```

#### 881. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8275-L8276` → after: `L8275-L8276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8275-L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8275-L8276) · [Before (L8275-L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8275-L8276)

```diff
-     var YF = eN(45607);
-     const gF = new VN.g((NN => eN(55342)(`./${NN}/${NN}Client`)));
+     var mj = Gs(45324);
+     const gj = new cs.e((ss => Gs(54996)(`./${ss}/${ss}Client`)));
```

#### 882. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8280` → after: `L8280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8280) · [Before (L8280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8280)

```diff
-       JF ??= eN.e(36).then((() => eN(43503))).then((NN => {
+       rj ??= Gs.e(36).then((() => Gs(43211))).then((ss => {
```

#### 883. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8313-L8314` → after: `L8313-L8314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8313-L8314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8313-L8314) · [Before (L8313-L8314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8313-L8314)

```diff
-         return NN.crash(PO.K, dN), null
-       }(0, HN.f)(aO(eN, VN));
+         return ss.crash(fn.B, Ps), null
+       }(0, bs.i)(an(Gs, cs));
```

#### 884. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8326` → after: `L8326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8326) · [Before (L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8326)

```diff
-       (0, Zt.A)();
+       (0, Du.C)();
```

#### 885. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8345-L8346` → after: `L8345-L8346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8345-L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8345-L8346) · [Before (L8345-L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8345-L8346)

```diff
-           sF(ON.r), sF(cO), sF((() => {
-             tN.d.set({
+           Ij(ns.p), Ij(In), Ij((() => {
+             us.e.set({
```

#### 886. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8359` → after: `L8359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8359) · [Before (L8359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8359)

```diff
-         screenBandY: KN.j,
+         screenBandY: Ks.l,
```

#### 887. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8370-L8372` → after: `L8370-L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8370-L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8370-L8372) · [Before (L8370-L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8370-L8372)

```diff
-           (0, uN.l)("userContextUpdated", nN)
-         }(rN), bF || (bF = !0, (0, uN.l)("appManagerUpdated|openInGameMenuName", (NN => {
-           !NN && (0, FN.v)().includes(FN.d) && (0, FN.y)(FN.d)
+           (0, Es.n)("userContextUpdated", ws)
+         }(Us), zj || (zj = !0, (0, Es.n)("appManagerUpdated|openInGameMenuName", (ss => {
+           !ss && (0, os.p)().includes(os.e) && (0, os.t)(os.e)
```

#### 888. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8385` → after: `L8385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8385) · [Before (L8385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8385)

```diff
-   45465: (NN, nN, eN) => {
+   45195: (ss, ws, Gs) => {
```

#### 889. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8387` → after: `L8387-L8388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8387-L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8387-L8388) · [Before (L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8387)

```diff
-       e: () => JN,
+       d: () => rs,
+       g: () => Ps,
```

#### 890. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8389-L8392` → after: `L8390-L8392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8390-L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8390-L8392) · [Before (L8389-L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8389-L8392)

```diff
-       k: () => XN,
-       l: () => gN,
-       p: () => YN,
-       t: () => iN
+       j: () => gs,
+       m: () => ms,
+       n: () => Ds
```

#### 891. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8394-L8402` → after: `L8394-L8402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8394-L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8394-L8402) · [Before (L8394-L8402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8394-L8402)

```diff
-     var tN = eN(874),
-       ON = eN(21),
-       VN = eN(27),
-       uN = eN(5421),
-       KN = eN(1542),
-       HN = eN(37328),
-       FN = eN(963),
-       fN = eN(125),
-       rN = eN(867);
+     var us = Gs(806),
+       ns = Gs(22),
+       cs = Gs(25),
+       Es = Gs(5290),
+       Ks = Gs(1505),
+       bs = Gs(37211),
+       os = Gs(908),
+       Zs = Gs(100),
+       Us = Gs(802);
```

#### 892. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8406` → after: `L8406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8406) · [Before (L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8406)

```diff
-       const nN = (0, uN.F)(),
+       const ws = (0, Es.O)(),
```

#### 893. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8410-L8411` → after: `L8410-L8411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8410-L8411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8410-L8411) · [Before (L8410-L8411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8410-L8411)

```diff
-             n: (0, uN.v)(NN.pixelScale, nN),
-             pixelated: (0, uN.t)(NN.pixelSmoothing)
+             n: (0, Es.B)(ss.pixelScale, ws),
+             pixelated: (0, Es.x)(ss.pixelSmoothing)
```

#### 894. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8413-L8414` → after: `L8413-L8414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8413-L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8413-L8414) · [Before (L8413-L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8413-L8414)

```diff
-         }(ON.d.get("clientEscMenuOptions"), nN);
-       return eN.sampleCount > 1 && (0, HN.b)() && (eN.sampleCount = 1), eN.n = null !== (NN = (0, HN.q)()) && void 0 !== NN ? NN : eN.n, tN.g.includes((0, fN.getSoftwareRenderer)()) && (eN.sampleCount = 1, eN.n = Math.max(eN.n, (0, uN.v)(rN.u.pixelScale, nN))), eN
+         }(ns.e.get("clientEscMenuOptions"), ws);
+       return Gs.sampleCount > 1 && (0, bs.e)() && (Gs.sampleCount = 1), Gs.n = null !== (ss = (0, bs.t)()) && void 0 !== ss ? ss : Gs.n, us.i.includes((0, Zs.getSoftwareRenderer)()) && (Gs.sampleCount = 1, Gs.n = Math.max(Gs.n, (0, Es.B)(Us.u.pixelScale, ws))), Gs
```

#### 895. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8428` → after: `L8428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8428) · [Before (L8428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8428)

```diff
-         NN.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", NN.setAttribute("aria-hidden", "true"), document.body.append(NN), BN = NN, LN = new uN.d(NN, hN)
+         ss.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ss.setAttribute("aria-hidden", "true"), document.body.append(ss), qs = ss, xs = new Es.e(ss, Ms)
```

#### 896. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8434` → after: `L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8434) · [Before (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8434)

```diff
-       const nN = (0, uN.o)(),
+       const ws = (0, Es.l)(),
```

#### 897. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8436) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8436)

```diff
-       return (0, uN.j)(eN, tN, nN, NN.n)
+       return (0, Es.i)(Gs, us, ws, ss.n)
```

#### 898. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8441` → after: `L8441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8441) · [Before (L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8441)

```diff
-       const VN = (0, uN.o)(),
+       const cs = (0, Es.l)(),
```

#### 899. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8444-L8445` → after: `L8444-L8445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8444-L8445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8444-L8445) · [Before (L8444-L8445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8444-L8445)

```diff
-       const fN = (0, uN.j)(HN, FN, VN, dN().n);
-       return (0, uN.h)(NN, fN), NN.style.left = `${null!==(nN=null===(eN=TN)||void 0===eN?void 0:eN.rect.left)&&void 0!==nN?nN:0}px`, NN.style.top = `${null!==(tN=null===(ON=TN)||void 0===ON?void 0:ON.rect.top)&&void 0!==tN?tN:0}px`, (0, KN.fb)(NN.style, TN), fN
+       const Zs = (0, Es.i)(bs, os, cs, Ps().n);
+       return (0, Es.f)(ss, Zs), ss.style.left = `${null!==(ws=null===(Gs=Qs)||void 0===Gs?void 0:Gs.rect.left)&&void 0!==ws?ws:0}px`, ss.style.top = `${null!==(us=null===(ns=Qs)||void 0===ns?void 0:ns.rect.top)&&void 0!==us?us:0}px`, (0, Ks.pb)(ss.style, Qs), Zs
```

#### 900. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8449` → after: `L8449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8449) · [Before (L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8449)

```diff
-       TN = NN, RN(), (0, KN.Y)(BN.style, NN, ""), hN()
+       Qs = ss, ls(), (0, Ks.fb)(qs.style, ss, ""), Ms()
```

#### 901. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8453` → after: `L8453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8453) · [Before (L8453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8453)

```diff
-       NN.style.imageRendering = (0, uN.J)(nN.pixelated)
+       ss.style.imageRendering = (0, Es.R)(ws.pixelated)
```

#### 902. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8457` → after: `L8457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8457) · [Before (L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8457)

```diff
-       const eN = (0, VN.l)("appManagerUpdated|clientEscMenuOptions", (() => {
+       const Gs = (0, cs.n)("appManagerUpdated|clientEscMenuOptions", (() => {
```

#### 903. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8460` → after: `L8460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8460) · [Before (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8460)

```diff
-         tN = (0, HN.E)(nN),
+         us = (0, bs.I)(ws),
```

#### 904. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8467` → after: `L8467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8467) · [Before (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8467)

```diff
-   45532: (NN, nN, eN) => {
+   45249: (ss, ws, Gs) => {
```

#### 905. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8469` → after: `L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8469) · [Before (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8469)

```diff
-       c: () => KN,
+       d: () => Ks,
```

#### 906. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8471-L8474` → after: `L8471-L8473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8471-L8473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8471-L8473) · [Before (L8471-L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8471-L8474)

```diff
-       h: () => HN,
-       l: () => ZN,
-       m: () => rN,
-       n: () => wN,
+       k: () => bs,
+       o: () => Fs,
+       q: () => Us,
```

#### 907. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8476` → after: `L8475-L8476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8475-L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8475-L8476) · [Before (L8476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8476)

```diff
-       t: () => sN
+       t: () => Os,
+       x: () => Is
```

#### 908. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8478` → after: `L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8478) · [Before (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8478)

```diff
-     var tN = eN(3145);
+     var us = Gs(3021);
```

#### 909. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8484` → after: `L8484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8484) · [Before (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8484)

```diff
-         super(`${"fetch"===NN?"fetching":"decoding"} ${nN} failed`, eN), this.stage = NN, this.source = nN, this.name = "ShellImageError"
+         super(`${"fetch"===ss?"fetching":"decoding"} ${ws} failed`, Gs), this.stage = ss, this.source = ws, this.name = "ShellImageError"
```

#### 910. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8488` → after: `L8488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8488) · [Before (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8488)

```diff
-       let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tN.L,
+       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.D,
```

#### 911. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8490` → after: `L8490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8490) · [Before (L8490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8490)

```diff
-       return dN(await FN(NN, nN), "string" === typeof NN ? NN : null, eN)
+       return Ps(await os(ss, ws), "string" === typeof ss ? ss : null, Gs)
```

#### 912. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8522` → after: `L8522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8522) · [Before (L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8522)

```diff
-         throw new KN("decode", null !== nN && void 0 !== nN ? nN : `${NN.byteLength} bytes`, {
+         throw new Ks("decode", null !== ws && void 0 !== ws ? ws : `${ss.byteLength} bytes`, {
```

#### 913. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8552` → after: `L8552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8552) · [Before (L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8552)

```diff
-         null === (nN = NN.quN) || void 0 === nN || nN.call(NN, iN);
+         null === (ws = ss.mJs) || void 0 === ws || ws.call(ss, Ds);
```

#### 914. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8559` → after: `L8559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8559) · [Before (L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8559)

```diff
-       TN.has(nN) && void 0 !== NN.nKN ? NN.nKN(nN, eN) : NN.AuN(nN, eN)
+       Qs.has(ws) && void 0 !== ss.DJs ? ss.DJs(ws, Gs) : ss.gJs(ws, Gs)
```

#### 915. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8571` → after: `L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8571) · [Before (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8571)

```diff
-         nN.decoding = !1, nN.failures++, 1 === nN.failures && console.warn(`shellImages: decoding image ${NN} again failed; trying again until it decodes`, eN), setTimeout((() => {
+         ws.decoding = !1, ws.failures++, 1 === ws.failures && console.warn(`shellImages: decoding image ${ss} again failed; trying again until it decodes`, Gs), setTimeout((() => {
```

#### 916. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8582` → after: `L8582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8582) · [Before (L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8582)

```diff
-       let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tN.L,
+       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : us.D,
```

#### 917. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8597` → after: `L8597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8597) · [Before (L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8597)

```diff
-           const ON = `${eN} ${NN}`,
+           const ns = `${Gs} ${ss}`,
```

#### 918. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8619` → after: `L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8619) · [Before (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8619)

```diff
-       const VN = "string" === typeof NN ? NN : null,
+       const cs = "string" === typeof ss ? ss : null,
```

#### 919. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8647` → after: `L8647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8647) · [Before (L8647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8647)

```diff
-       void 0 !== nN && nN.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${NN} is shared: releaseHeldImage releases it once its last holder does`) : cN(NN)
+       void 0 !== ws && ws.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ss} is shared: releaseHeldImage releases it once its last holder does`) : es(ss)
```

#### 920. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L8656` → after: `L8656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8656) · [Before (L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8656)

```diff
-       null === (nN = LN) || void 0 === nN || nN.eKN(NN)
+       null === (ws = xs) || void 0 === ws || ws.yJs(ss)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (hvkwon.28d2233f → usu52f.2792ba6c)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L4)

```diff
-   45371: (NN, nN, eN) => {
+   45114: (ss, ws, Gs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L14)

```diff
-       if (nN.at !== NN.length) throw new Error(`msgpack: ${NN.length-nN.at} bytes after the value`);
+       if (ws.at !== ss.length) throw new Error(`msgpack: ${ss.length-ws.at} bytes after the value`);
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L92)

```diff
-             throw new Error(`msgpack: unknown byte 0x${NN.toString(16)} at ${this.at-1}`)
+             throw new Error(`msgpack: unknown byte 0x${ss.toString(16)} at ${this.at-1}`)
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L97)

```diff
-         if (nN + NN > this.bytes.length) throw new Error(`msgpack: ${NN} bytes past the end at ${nN}`);
+         if (ws + ss > this.bytes.length) throw new Error(`msgpack: ${ss} bytes past the end at ${ws}`);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L169)

```diff
-           throw new Error(`msgpack: ext type ${nN} of ${NN} bytes`)
+           throw new Error(`msgpack: ext type ${ws} of ${ss} bytes`)
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L210)

```diff
-               if (Object.getPrototypeOf(NN) !== Object.prototype && null !== Object.getPrototypeOf(NN)) throw new Error(`msgpack: can't encode a ${null!==(eN=null===(tN=NN.constructor)||void 0===tN?void 0:tN.name)&&void 0!==eN?eN:"object"}`);
+               if (Object.getPrototypeOf(ss) !== Object.prototype && null !== Object.getPrototypeOf(ss)) throw new Error(`msgpack: can't encode a ${null!==(Gs=null===(us=ss.constructor)||void 0===us?void 0:us.name)&&void 0!==Gs?Gs:"object"}`);
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L255)

```diff
-   58803: (NN, nN, eN) => {
+   58445: (ss, ws, Gs) => {
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L261-L267` → after: `L261-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L261-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L261-L267) · [Before (L261-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L261-L267)

```diff
-     var tN = eN(730),
-       ON = eN(1459),
-       VN = eN(8963),
-       uN = eN(45371),
-       KN = eN(7215),
-       HN = eN(40088),
-       FN = eN(45484);
+     var us = Gs(676),
+       ns = Gs(1412),
+       cs = Gs(8727),
+       Es = Gs(45114),
+       Ks = Gs(7073),
+       bs = Gs(39965),
+       os = Gs(45215);
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L290)

```diff
-       } = eN, uN = () => (0, FN.h)(nN.endpoint, nN.roomName, nN.joinOptions, eN), {
+       } = Gs, Es = () => (0, os.i)(ws.endpoint, ws.roomName, ws.joinOptions, Gs), {
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L292)

```diff
-       } = eN, HN = KN ? null !== (tN = await KN.take(VN)) && void 0 !== tN ? tN : await KN.reserveInstead(uN, VN) : await uN();
+       } = Gs, bs = Ks ? null !== (us = await Ks.take(cs)) && void 0 !== us ? us : await Ks.reserveInstead(Es, cs) : await Es();
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L297)

```diff
-       const uN = await (0, FN.g)(nN, eN, tN, VN);
+       const Es = await (0, os.e)(ws, Gs, us, cs);
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L309) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L309)

```diff
-       return (null !== (tN = NN.setTimer) && void 0 !== tN ? tN : (NN, nN) => {
+       return (null !== (us = ss.setTimer) && void 0 !== us ? us : (ss, ws) => {
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L329)

```diff
-         XN = !0, null === (nN = TN) || void 0 === nN || nN.reject(new HN.b("the room socket closed before the resume", "closed", NN.code))
+         Cs = !0, null === (ws = Qs) || void 0 === ws || ws.reject(new bs.e("the room socket closed before the resume", "closed", ss.code))
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L334-L336` → after: `L334-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L334-L336) · [Before (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L334-L336)

```diff
-           if (NN === (uN ? KN.B.Resumed : KN.B.Activated)) RN = !0, null === (eN = TN) || void 0 === eN || eN.resolve();
-           else if (!uN || NN !== KN.B.ResumeRefused && NN !== KN.B.Activated)
-             if (NN === KN.B.Error) {
+           if (ss === (Es ? Ks.G.Resumed : Ks.G.Activated)) ls = !0, null === (Gs = Qs) || void 0 === Gs || Gs.resolve();
+           else if (!Es || ss !== Ks.G.ResumeRefused && ss !== Ks.G.Activated)
+             if (ss === Ks.G.Error) {
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L338)

```diff
-               null === (tN = TN) || void 0 === tN || tN.reject(new HN.b(`the room refused the join (code ${nN})`, "roomError", nN))
+               null === (us = Qs) || void 0 === us || us.reject(new bs.e(`the room refused the join (code ${ws})`, "roomError", ws))
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L341)

```diff
-               null === (ON = TN) || void 0 === ON || ON.reject(new HN.b("the room socket closed before the join", "closed", nN, null, dN))
+               null === (ns = Qs) || void 0 === ns || ns.reject(new bs.e("the room socket closed before the join", "closed", ws, null, Ps))
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L345)

```diff
-             null === (VN = TN) || void 0 === VN || VN.reject(new HN.o("the core refused the resume: it held no game"))
+             null === (cs = Qs) || void 0 === cs || cs.reject(new bs.u("the core refused the resume: it held no game"))
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L352)

```diff
-       if (null === iN) throw JN(), new HN.b("the core could not take the room socket", "attach");
+       if (null === Ds) throw rs(), new bs.e("the core could not take the room socket", "attach");
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L355)

```diff
-       const ZN = uN ? null : new VN.e((() => {
+       const Fs = Es ? null : new cs.d((() => {
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L367-L368` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L367-L368) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L367-L368)

```diff
-         if (bN = !0, JN(), uN && (rN.removeEventListener("close", YN), !RN && !(null !== FN && void 0 !== FN && FN.aborted && (0, ON.f)(FN) instanceof HN.q))) return void(XN || NN.closeSocket(iN));
-         RN && NN.leaveRoom(iN) || NN.sendRaw(iN, HN.i) ? jN(tN, (() => {
+         if (zs = !0, rs(), Es && (Us.removeEventListener("close", ms), !ls && !(null !== os && void 0 !== os && os.aborted && (0, ns.g)(os) instanceof bs.w))) return void(Cs || ss.closeSocket(Ds));
+         ls && ss.leaveRoom(Ds) || ss.sendRaw(Ds, bs.o) ? ks(us, (() => {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L370)

```diff
-         }), HN.d) : NN.closeSocket(iN)
+         }), bs.h) : ss.closeSocket(Ds)
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L377)

```diff
-             eN((0, ON.f)(FN))
+             Gs((0, ns.g)(os))
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L410)

```diff
-         const ON = BN(NN, await (0, FN.g)(NN, nN, eN, tN), tN);
+         const ns = qs(ss, await (0, os.e)(ss, ws, Gs, us), us);
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L414` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L414) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L414)

```diff
-           }), HN.d);
+           }), bs.h);
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L416)

```diff
-             ON.send(HN.i)
+             ns.send(bs.o)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (hvkwon.28d2233f → usu52f.2792ba6c)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L4)

```diff
-   40363: (NN, nN, eN) => {
+   40228: (ss, ws, Gs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L9)

```diff
-       if (!nN.ok) throw new Error(`Fetching ${NN} failed: HTTP ${nN.status}`);
+       if (!ws.ok) throw new Error(`Fetching ${ss} failed: HTTP ${ws.status}`);
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L14)

```diff
-       d: () => tN
+       e: () => us
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L17)

```diff
-   45411: (NN, nN, eN) => {
+   45155: (ss, ws, Gs) => {
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L20)

```diff
-       probeWebgl2AheadOfJoin: () => rN.J,
+       probeWebgl2AheadOfJoin: () => Us.L,
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L24-L34` → after: `L24-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L24-L34) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L24-L34)

```diff
-     var tN = eN(3143),
-       ON = eN(39685),
-       VN = eN(45415),
-       uN = eN(1546),
-       KN = eN(39927),
-       HN = (eN(40041), eN(40363)),
-       FN = eN(2895),
-       fN = eN(2779),
-       rN = eN(39922),
-       dN = eN(45429),
-       LN = eN(39894);
+     var us = Gs(3018),
+       ns = Gs(39547),
+       cs = Gs(45159),
+       Es = Gs(1510),
+       Ks = Gs(39790),
+       bs = (Gs(39922), Gs(40228)),
+       os = Gs(2750),
+       Zs = Gs(2665),
+       Us = Gs(39781),
+       Ps = Gs(45173),
+       xs = Gs(39748);
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L45)

```diff
-         const NN = await (0, rN.I)();
+         const ss = await (0, Us.K)();
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L47-L48) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L47-L48)

```diff
-         if ((0, KN.l)(NN)) return (0, rN.L)("none"), void gN("none");
-         (0, rN.L)(NN.backend);
+         if ((0, Ks.q)(ss)) return (0, Us.N)("none"), void gs("none");
+         (0, Us.N)(ss.backend);
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L51-L52` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L51-L52) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L51-L52)

```diff
-         const eN = "unloaded" === (0, tN.t)();
-         if (eN && (0, rN.k)(), !await (0, dN.e)(nN)) return void console.warn(`${BN} the join's early wasm load failed: the boot loads the client itself`);
+         const Gs = "unloaded" === (0, us.u)();
+         if (Gs && (0, Us.l)(), !await (0, Ps.e)(ws)) return void console.warn(`${qs} the join's early wasm load failed: the boot loads the client itself`);
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L54)

```diff
-         const VN = (0, ON.h)(nN.name);
+         const cs = (0, ns.k)(ws.name);
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L60)

```diff
-         }) : console.warn(`${BN} the join's wasm load left no record of how it compiled ${nN.name}`)
+         }) : console.warn(`${qs} the join's wasm load left no record of how it compiled ${ws.name}`)
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L62)

```diff
-         console.warn(`${BN} the join's early wasm load did not start: the boot loads the client itself`, NN)
+         console.warn(`${qs} the join's early wasm load did not start: the boot loads the client itself`, ss)
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L79)

```diff
-         const eN = null !== (nN = NN.joinStarted) && void 0 !== nN ? nN : () => !1;
+         const Gs = null !== (ws = ss.joinStarted) && void 0 !== ws ? ws : () => !1;
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L87-L89` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L87-L89) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L87-L89)

```diff
-         if ("undefined" === typeof WebAssembly || (0, FN.d)()) return;
-         const nN = await (0, rN.g)();
-         null === nN || NN() || "unloaded" !== (0, tN.t)() || (XN = nN.name, await (0, ON.c)([nN, VN.e], "low"))
+         if ("undefined" === typeof WebAssembly || (0, os.e)()) return;
+         const ws = await (0, Us.f)();
+         null === ws || ss() || "unloaded" !== (0, us.u)() || (Cs = ws.name, await (0, ns.d)([ws, cs.c], "low"))
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L91)

```diff
-         console.warn(`${BN} the compile ahead of the join did not start: the join loads the client itself`, NN)
+         console.warn(`${qs} the compile ahead of the join did not start: the join loads the client itself`, ss)
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L106-L107` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L106-L107) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L106-L107)

```diff
-               const NN = await fetch((0, fN.g)("static/js/hvkwon.wasmJoinFiles.json"), {
-                 ...fN.c,
+               const ss = await fetch((0, Zs.i)("static/js/usu52f.wasmJoinFiles.json"), {
+                 ...Zs.e,
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L110-L111)

```diff
-               if (NN.ok && /\bno-store\b/.test(null !== (eN = NN.headers.get("Cache-Control")) && void 0 !== eN ? eN : "")) return !1;
-               nN = await (0, fN.k)(NN)
+               if (ss.ok && /\bno-store\b/.test(null !== (Gs = ss.headers.get("Cache-Control")) && void 0 !== Gs ? Gs : "")) return !1;
+               ws = await (0, Zs.j)(ss)
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L113)

```diff
-               return console.warn(`${BN} the join's chunk list did not load: the join downloads its chunks itself`, ON), !NN()
+               return console.warn(`${qs} the join's chunk list did not load: the join downloads its chunks itself`, ns), !ss()
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L118-L120` → after: `L118-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L118-L120) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L118-L120)

```diff
-               const NN = (0, fN.g)(VN);
-               tN ? ZN(NN) : (0, HN.d)(NN).catch((nN => {
-                 console.warn(`${BN} prefetching ${NN} failed`, nN)
+               const ss = (0, Zs.i)(cs);
+               us ? Fs(ss) : (0, bs.e)(ss).catch((ws => {
+                 console.warn(`${qs} prefetching ${ss} failed`, ws)
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L125-L126) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L125-L126)

```diff
-         const eN = [(0, HN.d)((0, LN.f)())];
-         (0, LN.b)(nN) && eN.push((0, HN.d)((0, LN.j)()));
+         const Gs = [(0, bs.e)((0, xs.f)())];
+         (0, xs.d)(ws) && Gs.push((0, bs.e)((0, xs.i)()));
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L129)

```diff
-         console.warn(`${BN} the prefetch failed: the join downloads the client itself`, NN)
+         console.warn(`${qs} the prefetch failed: the join downloads the client itself`, ss)
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L138)

```diff
-   45433: (NN, nN, eN) => {
+   45175: (ss, ws, Gs) => {
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L140)

```diff
-       b: () => VN
+       e: () => cs
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L142-L143` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L142-L143) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L142-L143)

```diff
-     var tN = eN(39662),
-       ON = eN(2895);
+     var us = Gs(39515),
+       ns = Gs(2750);
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L146)

```diff
-       (0, ON.d)() && (0, tN.k)()
+       (0, ns.e)() && (0, us.j)()
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L149)

```diff
-   45429: (NN, nN, eN) => {
+   45173: (ss, ws, Gs) => {
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L152)

```diff
-       i: () => fN
+       h: () => Zs
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L154-L159` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L154-L159) · [Before (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L154-L159)

```diff
-     var tN = eN(39685),
-       ON = eN(45415),
-       VN = eN(6327),
-       uN = eN(997),
-       KN = eN(39967),
-       HN = eN(45433);
+     var us = Gs(39547),
+       ns = Gs(45159),
+       cs = Gs(6156),
+       Es = Gs(943),
+       Ks = Gs(39848),
+       bs = Gs(45175);
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L161)

```diff
-       return await Promise.all([(0, VN.h)(void 0, !0), (0, uN.o)()]), (0, HN.b)(), (0, tN.j)(NN, ON.e, {
+       return await Promise.all([(0, cs.h)(void 0, !0), (0, Es.o)()]), (0, bs.e)(), (0, us.m)(ss, ns.c, {
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L163)

```diff
-         memoryMaximumBytes: (0, KN.m)()
+         memoryMaximumBytes: (0, Ks.l)()
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L167)

```diff
-       return await (0, VN.h)(void 0, !0), (0, tN.l)((0, KN.m)())
+       return await (0, cs.h)(void 0, !0), (0, us.q)((0, Ks.l)())
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L170-L171` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L170-L171) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L170-L171)

```diff
-   45424: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/bloxd_wasm_models_bg.305483d82c834c869c2c.wasm"
+   45164: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/bloxd_wasm_models_bg.b235ad12deb1c1aeb857.wasm"
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L173-L174` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L173-L174) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L173-L174)

```diff
-   45419: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/bloxd_wasm_workers_bg.8d33157de0e83fef31cd.wasm"
+   45162: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/bloxd_wasm_workers_bg.206bd311e243a6c84dbc.wasm"
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L176)

```diff
-   45415: (NN, nN, eN) => {
+   45159: (ss, ws, Gs) => {
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L178-L179` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L178-L179) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L178-L179)

```diff
-       d: () => ON,
-       e: () => tN
+       b: () => ns,
+       c: () => us
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L184) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L184)

```diff
-         return new eN.U(eN(45419))
+         return new Gs.U(Gs(45162))
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientLoad.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-cddcec2bafa41ebefc5f5115cc36b99608f22ed7e81b8282d2c0c351a930a933) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientLoad.js#L190)

```diff
-         return new eN.U(eN(45424))
+         return new Gs.U(Gs(45164))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (hvkwon.28d2233f → usu52f.2792ba6c)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (147 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L4)

```diff
-   43519: (NN, nN, eN) => {
+   43224: (ss, ws, Gs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L35)

```diff
-   41469: (NN, nN, eN) => {
+   41264: (ss, ws, Gs) => {
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L37-L40` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L37-L40) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L37-L40)

```diff
-       c: () => VN,
-       g: () => FN,
-       k: () => HN,
-       o: () => uN
+       e: () => cs,
+       i: () => os,
+       j: () => bs,
+       l: () => Es
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L42)

```diff
-     var tN = eN(145);
+     var us = Gs(129);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L51)

```diff
-       return null !== (nN = (0, tN.c)(uN, NN)) && void 0 !== nN ? nN : null
+       return null !== (ws = (0, us.b)(Es, ss)) && void 0 !== ws ? ws : null
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L56)

```diff
-       return null !== (nN = (0, tN.c)(KN, NN)) && void 0 !== nN ? nN : null
+       return null !== (ws = (0, us.b)(Ks, ss)) && void 0 !== ws ? ws : null
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L59)

```diff
-   40467: (NN, nN, eN) => {
+   40311: (ss, ws, Gs) => {
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L61-L62) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L61-L62)

```diff
-       d: () => ON,
-       h: () => VN
+       e: () => ns,
+       f: () => cs
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L72)

```diff
-       return null !== (nN = tN.get(NN)) && void 0 !== nN ? nN : null
+       return null !== (ws = us.get(ss)) && void 0 !== ws ? ws : null
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L75)

```diff
-   45908: (NN, nN, eN) => {
+   45627: (ss, ws, Gs) => {
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L95)

```diff
-       e: () => tN
+       b: () => us
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L98)

```diff
-   39734: (NN, nN, eN) => {
+   39592: (ss, ws, Gs) => {
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L100-L101) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L100-L101)

```diff
-       c: () => tN,
-       e: () => VN
+       d: () => us,
+       h: () => cs
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L107)

```diff
-       let [VN, uN] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [NN, nN], KN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tN, HN = Math.min(Number.isFinite(eN) && eN > 0 ? eN : 1, ON);
+       let [cs, Es] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ss, ws], Ks = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : us, bs = Math.min(Number.isFinite(Gs) && Gs > 0 ? Gs : 1, ns);
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L112)

```diff
-   57366: (NN, nN, eN) => {
+   57006: (ss, ws, Gs) => {
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L119-L120` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L119-L120) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L119-L120)

```diff
-     var tN = eN(3145),
-       ON = eN(748);
+     var us = Gs(3021),
+       ns = Gs(710);
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L126)

```diff
-         client: String(ON.b)
+         client: String(ns.e)
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L130)

```diff
-         nN.wasm = null !== (eN = null === NN || void 0 === NN ? void 0 : NN.Vd()) && void 0 !== eN ? eN : nN.wasm
+         ws.wasm = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.oZ()) && void 0 !== Gs ? Gs : ws.wasm
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L139)

```diff
-         } = await Promise.resolve().then((() => eN(5348)));
+         } = await Promise.resolve().then((() => Gs(5215)));
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L147)

```diff
-       Promise.resolve().then((() => eN(40010))).then((eN => {
+       Promise.resolve().then((() => Gs(39889))).then((Gs => {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L153)

```diff
-         console.warn(`${VN} ${NN} didn't load, and the report couldn't be sent`, tN.error, nN)
+         console.warn(`${cs} ${ss} didn't load, and the report couldn't be sent`, us.error, ws)
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L193)

```diff
-             const eN = NN.OKN(nN);
+             const Gs = ss.zJs(ws);
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L212)

```diff
-         fetch: async () => KN(await (0, tN.L)(LN(), {
+         fetch: async () => Ks(await (0, us.D)(xs(), {
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L225)

```diff
-       return eN(57373)
+       return Gs(57009)
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L227-L252` → after: `L227-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L227-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L227-L252) · [Before (L227-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L227-L252)

```diff
-     var BN = eN(3143),
-       jN = eN(1448),
-       TN = eN(1017),
-       hN = eN(1010),
-       RN = eN(1060),
-       XN = eN(7215),
-       YN = eN(39927),
-       gN = eN(39963),
-       JN = eN(45520),
-       iN = (eN(40041), eN(39726)),
-       wN = eN(40136),
-       ZN = eN(40143),
-       bN = eN(40150),
-       GN = eN(39941),
-       sN = eN(45538),
-       cN = eN(45546),
- ... (10 more removed lines; see GitHub link above)
+     var qs = Gs(3018),
+       ks = Gs(1396),
+       Qs = Gs(952),
+       Ms = Gs(950),
+       ls = Gs(987),
+       Cs = Gs(7073),
+       ms = Gs(39790),
+       gs = Gs(39839),
+       rs = Gs(45241),
+       Ds = (Gs(39922), Gs(39585)),
+       ys = Gs(40011),
+       Fs = Gs(40019),
+       zs = Gs(40022),
+       Os = Gs(39804),
+       Is = Gs(45257),
+       es = Gs(45264),
+ ... (10 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L256)

```diff
-       xN = 0,
+       as = 0,
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L269-L271` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L269-L271) · [Before (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L269-L271)

```diff
-         eN = (0, YN.S)(NN),
-         tN = (0, YN.j)(NN);
-       return null !== eN && null !== tN && "function" === typeof nN.zuN && "function" === typeof nN.NKN && "function" === typeof nN.tKN && "function" === typeof nN.ZuN ? nN : null
+         Gs = (0, ms.$)(ss),
+         us = (0, ms.n)(ss);
+       return null !== Gs && null !== us && "function" === typeof ws.CJs && "function" === typeof ws.rJs && "function" === typeof ws.FJs && "function" === typeof ws.AEs ? ws : null
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L275)

```diff
-       return eN(57381)
+       return Gs(57013)
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L280-L282` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L280-L282) · [Before (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L280-L282)

```diff
-       "lost" === NN && (0, oN.t)();
-       const KN = await (0, oN.I)();
-       if (null === KN || (0, YN.l)(KN) || (0, oN.b)()) return;
+       "lost" === ss && (0, Bs.v)();
+       const Ks = await (0, Bs.K)();
+       if (null === Ks || (0, ms.q)(Ks) || (0, Bs.b)()) return;
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L285-L287` → after: `L285-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L285-L287) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L285-L287)

```diff
-       const FN = HN && (0, hN.p)(KN.adapter, null !== tN && void 0 !== tN ? tN : null, "lost" === NN, VN),
-         fN = null !== (ON = "lost" === NN ? (0, gN.j)((0, BN.K)() ? (0, YN.S)((0, BN.x)()) : null) : void 0) && void 0 !== ON ? ON : nN,
-         rN = HN ? (0, YN.eb)(NN, void 0, (0, gN.d)(fN)) : (0, RN.i)() ? null : RN.g;
+       const os = bs && (0, Ms.n)(Ks.adapter, null !== us && void 0 !== us ? us : null, "lost" === ss, cs),
+         Zs = null !== (ns = "lost" === ss ? (0, gs.m)((0, qs.M)() ? (0, ms.$)((0, qs.y)()) : null) : void 0) && void 0 !== ns ? ns : ws,
+         Us = bs ? (0, ms.mb)(ss, void 0, (0, gs.c)(Zs)) : (0, ls.l)() ? null : ls.f;
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L289)

```diff
-         (0, oN.l)();
+         (0, Bs.p)();
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L296)

```diff
-             const FN = (0, BN.K)(),
+             const os = (0, qs.M)(),
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L300-L301) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L300-L301)

```diff
-               } = await Promise.resolve().then((() => eN(40010)));
-             rN(NN.backend, ON, uN(FN ? (0, BN.x)() : null), {
+               } = await Promise.resolve().then((() => Gs(39889)));
+             Us(ss.backend, ns, Es(os ? (0, qs.y)() : null), {
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L307-L308` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L307-L308) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L307-L308)

```diff
-             }), await fN(CN.b)
-           }(KN, NN, fN, null !== tN && void 0 !== tN ? tN : "start_failed" === NN ? 0 : 1, {
+             }), await Zs(Ts.c)
+           }(Ks, ss, Zs, null !== us && void 0 !== us ? us : "start_failed" === ss ? 0 : 1, {
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L313-L314` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L313-L314) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L313-L314)

```diff
-           console.warn(`${UN} ${KN.backend} failed at home (${NN}), and its report couldn't be sent`, LN)
-         }(0, CN.e)()
+           console.warn(`${ps} ${Ks.backend} failed at home (${ss}), and its report couldn't be sent`, xs)
+         }(0, Ts.i)()
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L318-L319` → after: `L318-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L318-L319) · [Before (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L318-L319)

```diff
-           tN = `${HN?"WebGPU":"WebGL"} failed at home (${NN}${void 0===nN.error?"":`: ${nN.error instanceof Error?nN.error.message:(0,IN.o)(nN.error)}`}) and ${rN}`;
-         console.warn(`${UN} ${tN}: the previews stop`, null !== (dN = nN.error) && void 0 !== dN ? dN : ""), (0, oN.o)({
+           us = `${bs?"WebGPU":"WebGL"} failed at home (${ss}${void 0===ws.error?"":`: ${ws.error instanceof Error?ws.error.message:(0,Ws.k)(ws.error)}`}) and ${Us}`;
+         console.warn(`${ps} ${us}: the previews stop`, null !== (Ps = ws.error) && void 0 !== Ps ? Ps : ""), (0, Bs.r)({
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L326)

```diff
-           } = await Promise.resolve().then((() => eN(40010)));
+           } = await Promise.resolve().then((() => Gs(39889)));
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L329)

```diff
-           console.warn(`${UN} ${KN.backend} failed at home (${NN}), and its count couldn't be sent`, jN)
+           console.warn(`${ps} ${Ks.backend} failed at home (${ss}), and its count couldn't be sent`, ks)
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L342-L344` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L342-L344) · [Before (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L342-L344)

```diff
-           boundAtMs: "start_failed" === nN ? null : (0, oN.F)(),
-           indirectHangs: (0, oN.v)(),
-           restoresSkipped: (0, oN.G)()
+           boundAtMs: "start_failed" === ws ? null : (0, Bs.H)(),
+           indirectHangs: (0, Bs.y)(),
+           restoresSkipped: (0, Bs.I)()
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L350)

```diff
-       if (!(0, BN.K)()) {
+       if (!(0, qs.M)()) {
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L354)

```diff
-         const nN = await (0, oN.I)();
+         const ws = await (0, Bs.K)();
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L356-L357` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L356-L357) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L356-L357)

```diff
-         if ((0, YN.l)(nN)) return Vn = function(NN) {
-           return (0, YN.o)(NN) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${NN.missing.join(", ")}`
+         if ((0, ms.q)(ws)) return Kw = function(ss) {
+           return (0, ms.u)(ss) ? "it has no WebGL context" : `it has no WebGPU or WebGL2, and WebGL1 lacks ${ss.missing.join(", ")}`
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L362)

```diff
-           })), await (0, yN.e)(eN), !(0, BN.K)()) return Vn = `its ${nN.backend} renderer build didn't load`, null
+           })), await (0, Hs.e)(Gs), !(0, qs.M)()) return Kw = `its ${ws.backend} renderer build didn't load`, null
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L364)

```diff
-       const nN = nn((0, BN.x)());
+       const ws = uw((0, qs.y)());
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L374)

```diff
-               return null !== (nN = this.models.drawnUrl(NN)) && void 0 !== nN ? nN : VN.images.glbUrl(NN)
+               return null !== (ws = this.models.drawnUrl(ss)) && void 0 !== ws ? ws : cs.images.glbUrl(ss)
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L378-L379` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L378-L379) · [Before (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L378-L379)

```diff
-         this.images = new JN.f(uN, (NN => {
-           console.warn(`${UN} image ${NN.key.kind}:${NN.key.index}:${NN.key.word} failed`, NN.error)
+         this.images = new rs.e(Es, (ss => {
+           console.warn(`${ps} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L383-L384` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L383-L384) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L383-L384)

```diff
-         }), NN.startModels(), this.models = new wN.l(VN.files, ((nN, eN) => NN.buildModel(nN, eN)), (NN => {
-           console.warn(`${UN} model file ${NN.file} (${NN.url}) failed`, NN.error)
+         }), ss.startModels(), this.models = new ys.g(cs.files, ((ws, Gs) => ss.buildModel(ws, Gs)), (ss => {
+           console.warn(`${ps} model file ${ss.file} (${ss.url}) failed`, ss.error)
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L395-L396` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L395-L396) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L395-L396)

```diff
-           if (NN === wN.e) {
-             const NN = new DataView(eN.buffer, eN.byteOffset, bN.c),
+           if (ss === ys.b) {
+             const ss = new DataView(Gs.buffer, Gs.byteOffset, zs.e),
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L398-L399` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L398-L399) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L398-L399)

```diff
-               ON = NN.getUint32(bN.e, !0),
-               VN = this.page.hostCall(Nn, (() => this.host.MHN(this.id, tN, nN, eN.subarray(bN.c))));
+               ns = ss.getUint32(zs.h, !0),
+               cs = this.page.hostCall(Gw, (() => this.host.jjs(this.id, us, ws, Gs.subarray(zs.e))));
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L402-L403` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L402-L403) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L402-L403)

```diff
-           return NN === JN.b && (this.page.hostCall(void 0, (() => {
-             this.host.pHN(this.id, eN)
+           return ss === rs.c && (this.page.hostCall(void 0, (() => {
+             this.host.ojs(this.id, Gs)
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L418)

```diff
-         const [ON, VN] = (0, kN.e)(NN, nN, this.page.dpr(), eN, tN);
+         const [ns, cs] = (0, Ls.h)(ss, ws, this.page.dpr(), Gs, us);
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L424) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L424)

```diff
-         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.QHN(this.id, NN, nN, eN, tN))))
+         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.kjs(this.id, ss, ws, Gs, us))))
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L427)

```diff
-         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.aHN(this.id, NN, nN, eN, tN))))
+         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.rjs(this.id, ss, ws, Gs, us))))
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L430)

```diff
-         return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.SHN(this.id, NN, nN, eN))))
+         return this.changedSinceFrame = !0, this.changed(), this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.Pjs(this.id, ss, ws, Gs))))
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L439)

```diff
-         const ON = null !== (nN = null === eN || void 0 === eN ? void 0 : eN.model) && void 0 !== nN ? nN : -1,
+         const ns = null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.model) && void 0 !== ws ? ws : -1,
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L444)

```diff
-           this.host.IHN(this.id, ON, VN, null !== (NN = null === eN || void 0 === eN ? void 0 : eN.flyClip) && void 0 !== NN ? NN : "", null !== (nN = null === tN || void 0 === tN ? void 0 : tN.opts) && void 0 !== nN ? nN : "", uN)
+           this.host.Ujs(this.id, ns, cs, null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.flyClip) && void 0 !== ss ? ss : "", null !== (ws = null === us || void 0 === us ? void 0 : us.opts) && void 0 !== ws ? ws : "", Es)
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L449)

```diff
-           this.host.lHN(this.id, NN, nN, eN)
+           this.host.ljs(this.id, ss, ws, Gs)
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L453)

```diff
-         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.kHN(this.id, NN, nN, eN, tN))))
+         return this.closed ? 0 : this.page.hostCall(0, (() => this.page.called(this.host.xjs(this.id, ss, ws, Gs, us))))
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L474)

```diff
-           this.host.xHN(this.id, nN, eN, tN)
+           this.host.gjs(this.id, ws, Gs, us)
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L507)

```diff
-         this.changed(), this.quiet = 0, this.models.refresh(), (0, sN.j)(this.images)
+         this.changed(), this.quiet = 0, this.models.refresh(), (0, Is.h)(this.images)
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L516)

```diff
-         this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, iN.m)(), this.page.wake()
+         this.restaging = !0, this.restageStart = performance.now(), this.restageHold ??= (0, Ds.n)(), this.page.wake()
```

#### 62. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L525) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L525)

```diff
-           const eN = nN === qN ? [] : [nN === AN ? NN : (NN | wN.h) >>> 0];
+           const Gs = ws === sw ? [] : [ws === ww ? ss : (ss | ys.f) >>> 0];
```

#### 63. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L533` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L533) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L533)

```diff
-           const NN = this.host.mHN(this.id);
+           const ss = this.host.Fjs(this.id);
```

#### 64. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L535)

```diff
-           const eN = this.host.EHN(this.id);
+           const Gs = this.host.yjs(this.id);
```

#### 65. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L551) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L551)

```diff
-           nN.length > 0 && this.images.onEvent(nN), this.page.isTrapped || NN.tKN(this.id)
+           ws.length > 0 && this.images.onEvent(ws), this.page.isTrapped || ss.FJs(this.id)
```

#### 66. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L567)

```diff
-             this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${UN} a model worker was lost: ${NN}`))
+             this.loggedErrors.has("modelWorker") || (this.loggedErrors.add("modelWorker"), console.warn(`${ps} a model worker was lost: ${ss}`))
```

#### 67. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L570)

```diff
-         }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.cB = {
+         }, this.modelsRestarted = !1, this.costs = [], this.models = null, this.unavailable = !1, this.animations = null, this.animationTable = null, this.moduleLoad = null, this.prefetched = !1, this.prefetchedFiles = new Map, this.shaderPackArgs = null, this.zP = {
```

#### 68. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L579-L580` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L579-L580) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L579-L580)

```diff
-               if (!this.stopIfTrapped(eN) && (this.stop(`their frame threw: ${(0,IN.o)(eN)}`), (0, YN.q)(eN))) return void this.deps.onRenderFailed("frames_refused", eN);
-               console.warn(`${UN} the previews stopped: their frame threw`, eN)
+               if (!this.stopIfTrapped(Gs) && (this.stop(`their frame threw: ${(0,Ws.k)(Gs)}`), (0, ms.w)(Gs))) return void this.deps.onRenderFailed("frames_refused", Gs);
+               console.warn(`${ps} the previews stopped: their frame threw`, Gs)
```

#### 69. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L615-L616` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L615-L616) · [Before (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L615-L616)

```diff
-           if (!VN.DHN()) {
-             const nN = (0, DN.h)().sampleCount,
+           if (!cs.bjs()) {
+             const ws = (0, Ss.g)().sampleCount,
```

#### 70. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L619-L620` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L619-L620) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L619-L620)

```diff
-             if (!VN.hHN(uN)) throw new Error("the page has a renderer already");
-             (0, oN.q)(performance.now()), this.samples = nN, (0, pN.g)((0, YN.j)(NN))
+             if (!cs.YKs(Es)) throw new Error("the page has a renderer already");
+             (0, Bs.t)(performance.now()), this.samples = ws, (0, ts.g)((0, ms.n)(ss))
```

#### 71. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L632-L633` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L632-L633) · [Before (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L632-L633)

```diff
-           console.warn(`${UN} an ended session's renderer didn't free`, VN)
-         } else nN.hHN(eN) && ((0, oN.q)(performance.now()), this.samples = tN, (0, pN.g)(this.registryOf(NN)))
+           console.warn(`${ps} an ended session's renderer didn't free`, cs)
+         } else ws.YKs(Gs) && ((0, Bs.t)(performance.now()), this.samples = us, (0, ts.g)(this.registryOf(ss)))
```

#### 72. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L655-L656` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L655-L656) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L655-L656)

```diff
-             return void console.warn(`${UN} the session's core kept the page's renderer`, ON)
-           }!0 === (null === (nN = this.host) || void 0 === nN ? void 0 : nN.attached()) && console.warn(`${UN} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (eN = this.host) || void 0 === eN ? void 0 : eN.DHN()) … [truncated]
+             return void console.warn(`${ps} the session's core kept the page's renderer`, ns)
+           }!0 === (null === (ws = this.host) || void 0 === ws ? void 0 : ws.attached()) && console.warn(`${ps} the session's core kept the page's renderer: it ended inside its frame`), null !== this.module && !0 === (null === (Gs = this.host) || void 0 === Gs ? void 0 : Gs.bjs()) … [truncated]
```

#### 73. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L673) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L673)

```diff
-           [HN, FN] = (0, kN.e)(nN, eN, this.deps.dpr(), tN);
+           [bs, os] = (0, Ls.h)(ws, Gs, this.deps.dpr(), us);
```

#### 74. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L675-L676` → after: `L675-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L675-L676) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L675-L676)

```diff
-         if (!this.guarded((() => (VN.NKN(uN, KN), ON.open(uN, HN, FN, NN))))) throw this.hostCall(void 0, (() => {
-           VN.tKN(uN)
+         if (!this.guarded((() => (cs.rJs(Es, Ks), ns.open(Es, bs, os, ss))))) throw this.hostCall(void 0, (() => {
+           cs.FJs(Es)
```

#### 75. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L693) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L693)

```diff
-         return this.prefetchedOr(NN, tN.L)
+         return this.prefetchedOr(ss, us.D)
```

#### 76. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L701` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L701) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L701)

```diff
-           nN = await Promise.all([NN, this.deps.images.lifeformAtlasUrl(sN.d)]).catch((() => null));
+           ws = await Promise.all([ss, this.deps.images.lifeformAtlasUrl(Is.b)]).catch((() => null));
```

#### 77. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L736` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L736) · [Before (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L736)

```diff
-         this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${UN} the model workers didn't start: models won't draw in the previews`, NN))
+         this.unavailable = !0, this.loggedErrors.has("models") || (this.loggedErrors.add("models"), console.warn(`${ps} the model workers didn't start: models won't draw in the previews`, ss))
```

#### 78. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L746) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L746)

```diff
-         return this.module = NN, null === this.host && (this.host = this.guarded((() => new NN.zuN)), this.tellInGame(), this.handOverShaderPack()), this.host
+         return this.module = ss, null === this.host && (this.host = this.guarded((() => new ss.CJs)), this.tellInGame(), this.handOverShaderPack()), this.host
```

#### 79. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L753) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L753)

```diff
-           NN.UHN(this.deps.game.inGame())
+           ss.qjs(this.deps.game.inGame())
```

#### 80. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L762` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L762) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L762)

```diff
-           NN.RHN(...nN) || console.warn(`${UN} the host refused the shader pack: previews draw without it at home`)
+           ss.aKs(...ws) || console.warn(`${ps} the host refused the shader pack: previews draw without it at home`)
```

#### 81. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L769)

```diff
-           this.stop(`${NN} threw: ${(0,IN.o)(eN)}`), console.warn(`${UN} the previews stopped: ${NN} threw`, eN)
+           this.stop(`${ss} threw: ${(0,Ws.k)(Gs)}`), console.warn(`${ps} the previews stopped: ${ss} threw`, Gs)
```

#### 82. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L776)

```diff
-           nN.wasm = null === eN ? nN.wasm : this.hostCall(nN.wasm, (() => eN.Vd()))
+           ws.wasm = null === Gs ? ws.wasm : this.hostCall(ws.wasm, (() => Gs.oZ()))
```

#### 83. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L789) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L789)

```diff
-             ON = NN.vHN(tN)
+             ns = ss.Zjs(us)
```

#### 84. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L806` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L806) · [Before (L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L806)

```diff
-         return null !== NN && this.guarded((() => NN.DHN())) ? NN : (this.opening ??= this.openAtHome().finally((() => {
+         return null !== ss && this.guarded((() => ss.bjs())) ? ss : (this.opening ??= this.openAtHome().finally((() => {
```

#### 85. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L812)

```diff
-         const nN = null !== (NN = this.module) && void 0 !== NN ? NN : await this.loadModule();
+         const ws = null !== (ss = this.module) && void 0 !== ss ? ss : await this.loadModule();
```

#### 86. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L815)

```diff
-           tN = () => this.guarded((() => eN.DHN()));
+           us = () => this.guarded((() => Gs.bjs()));
```

#### 87. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L817-L818` → after: `L817-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L817-L818) · [Before (L817-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L817-L818)

```diff
-         const ON = (0, oN.B)();
-         if (null !== ON || (0, oN.b)()) return this.noHostWhy = null !== ON ? `its renderer was lost at home: ${ON.why}` : "it is reloading", null;
+         const ns = (0, Bs.F)();
+         if (null !== ns || (0, Bs.b)()) return this.noHostWhy = null !== ns ? `its renderer was lost at home: ${ns.why}` : "it is reloading", null;
```

#### 88. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L823)

```diff
-         const KN = (0, DN.h)().sampleCount;
+         const Ks = (0, Ss.g)().sampleCount;
```

#### 89. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L826)

```diff
-           HN = await (0, YN.x)(nN, "previewRenderer", VN, KN, vN.c, uN)
+           bs = await (0, ms.C)(ws, "previewRenderer", cs, Ks, Rs.c, Es)
```

#### 90. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L828) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L828)

```diff
-           throw FN instanceof GN.e ? this.stopForTrap(FN) : (0, YN.u)(FN) && await this.deps.onRenderFailed("start_failed", FN), FN
+           throw os instanceof Os.e ? this.stopForTrap(os) : (0, ms.y)(os) && await this.deps.onRenderFailed("start_failed", os), os
```

#### 91. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L830)

```diff
-         return this.guarded((() => eN.hHN(HN))) ? ((0, oN.q)(performance.now()), this.samples = KN, this.pageCanvas = VN, (0, pN.g)(this.registryOf(nN)), eN) : tN() ? eN : (this.noHostWhy = "its host refused the renderer it opened", null)
+         return this.guarded((() => Gs.YKs(bs))) ? ((0, Bs.t)(performance.now()), this.samples = Ks, this.pageCanvas = cs, (0, ts.g)(this.registryOf(ws)), Gs) : us() ? Gs : (this.noHostWhy = "its host refused the renderer it opened", null)
```

#### 92. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L846)

```diff
-         this.module.ZuN(this.deps.heldLow());
+         this.module.AEs(this.deps.heldLow());
```

#### 93. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L859-L860` → after: `L859-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L859-L860) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L859-L860)

```diff
-             const nN = NN.PHN();
-             for (let NN = 0; NN + 1 < nN.length; NN += 2) nN[NN] === XN.H.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(nN[NN], nN[NN + 1])
+             const ws = ss.Djs();
+             for (let ss = 0; ss + 1 < ws.length; ss += 2) ws[ss] === Cs.M.RenderDeviceLost && (this.deps.onDeviceLost(), this.stirStill()), this.logError(ws[ss], ws[ss + 1])
```

#### 94. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L863-L865` → after: `L863-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L863-L865) · [Before (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L863-L865)

```diff
-             const nN = NN.CHN(),
-               eN = nN[2] === XN.fd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
-             return this.stop(`the renderer asked for a reload (${eN})`), void this.deps.onRenderFailed(eN, void 0, nN[1], nN[2] === XN.fd.RESTORE_LOST)
+             const ws = ss.Kjs(),
+               Gs = ws[2] === Cs.cd.PIPELINE_FAILED ? "pipeline_failed" : "lost";
+             return this.stop(`the renderer asked for a reload (${Gs})`), void this.deps.onRenderFailed(Gs, void 0, ws[1], ws[2] === Cs.cd.RESTORE_LOST)
```

#### 95. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L867-L869` → after: `L867-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L867-L869) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L867-L869)

```diff
-           if (VN === WN) return this.stop(`renderer error ${NN.oHN()} (detail ${NN.yHN()})`), void this.deps.onFatal(NN.oHN(), NN.yHN());
-           if (VN === zN) return this.stop("the page's renderer went with its session"), void console.warn(`${UN} the previews stopped: the page's renderer went with its session`);
-           (0, TN.e)(nN), this.startFrames()
+           if (cs === ds) return this.stop(`renderer error ${ss.Ejs()} (detail ${ss.Jjs()})`), void this.deps.onFatal(ss.Ejs(), ss.Jjs());
+           if (cs === is) return this.stop("the page's renderer went with its session"), void console.warn(`${ps} the previews stopped: the page's renderer went with its session`);
+           (0, Qs.b)(ws), this.startFrames()
```

#### 96. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L876)

```diff
-         return null !== this.stopCause ? this.stopCause : this.isTrapped ? QN : null
+         return null !== this.stopCause ? this.stopCause : this.isTrapped ? vs : null
```

#### 97. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L879` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L879) · [Before (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L879)

```diff
-         return !this.isStopped && !(0, oN.b)() && null === (0, oN.B)()
+         return !this.isStopped && !(0, Bs.b)() && null === (0, Bs.F)()
```

#### 98. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L882)

```diff
-         return null !== this.module && ((0, GN.h)(this.module) || "failed" === (0, BN.t)())
+         return null !== this.module && ((0, Os.m)(this.module) || "failed" === (0, qs.u)())
```

#### 99. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L903)

```diff
-           AuN: (nN, eN) => {
+           gJs: (ws, Gs) => {
```

#### 100. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L905)

```diff
-               NN.AuN(nN, eN)
+               ss.gJs(ws, Gs)
```

#### 101. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L908)

```diff
-           eKN: nN => {
+           yJs: ws => {
```

#### 102. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L910)

```diff
-               NN.eKN(nN)
+               ss.yJs(ws)
```

#### 103. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L913-L914` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L913-L914) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L913-L914)

```diff
-           ...void 0 === NN.nKN ? {} : {
-             nKN: (nN, eN) => {
+           ...void 0 === ss.DJs ? {} : {
+             DJs: (ws, Gs) => {
```

#### 104. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L917)

```diff
-                 null === (tN = NN.nKN) || void 0 === tN || tN.call(NN, nN, eN)
+                 null === (us = ss.DJs) || void 0 === us || us.call(ss, ws, Gs)
```

#### 105. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L921-L922` → after: `L921-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L921-L922) · [Before (L921-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L921-L922)

```diff
-           ...void 0 === NN.quN ? {} : {
-             quN: nN => {
+           ...void 0 === ss.mJs ? {} : {
+             mJs: ws => {
```

#### 106. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L925` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L925) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L925)

```diff
-                 null === (eN = NN.quN) || void 0 === eN || eN.call(NN, nN)
+                 null === (Gs = ss.mJs) || void 0 === Gs || Gs.call(ss, ws)
```

#### 107. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L935` → after: `L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L935) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L935)

```diff
-         return !(null === this.module || !(0, GN.l)(this.module, NN)) && (this.stopForTrap(NN), !0)
+         return !(null === this.module || !(0, Os.o)(this.module, ss)) && (this.stopForTrap(ss), !0)
```

#### 108. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L938` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L938) · [Before (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L938)

```diff
-         this.stop(`their module trapped: ${(0,IN.o)(NN)}`), (0, pN.g)(null), (0, SN.i)("previews", NN)
+         this.stop(`their module trapped: ${(0,Ws.k)(ss)}`), (0, ts.g)(null), (0, Vs.c)("previews", ss)
```

#### 109. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L945-L946` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L945-L946) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L945-L946)

```diff
-         const eN = `${NN}:${nN}`;
-         this.loggedErrors.has(eN) || (this.loggedErrors.add(eN), console.warn(`${UN} error ${NN} (detail ${nN})`))
+         const Gs = `${ss}:${ws}`;
+         this.loggedErrors.has(Gs) || (this.loggedErrors.add(Gs), console.warn(`${ps} error ${ss} (detail ${ws})`))
```

#### 110. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L953` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L953) · [Before (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L953)

```diff
-         const NN = (0, ZN.n)(jN.clientSideServerUrls.staticUrl, {
+         const ss = (0, Fs.i)(ks.clientSideServerUrls.staticUrl, {
```

#### 111. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L956) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L956)

```diff
-             return null !== (nN = null === (eN = sN.h.current) || void 0 === eN ? void 0 : eN.modelUrl(NN)) && void 0 !== nN ? nN : null
+             return null !== (ws = null === (Gs = Is.f.current) || void 0 === Gs ? void 0 : Gs.modelUrl(ss)) && void 0 !== ws ? ws : null
```

#### 112. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L964)

```diff
-             } = await eN.e(56).then((() => eN(58866))), {
+             } = await Gs.e(56).then((() => Gs(58509))), {
```

#### 113. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L969-L970` → after: `L969-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L969-L970) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L969-L970)

```diff
-           fetchAnimations: async () => KN(await (0, tN.L)(en())),
-           playerFile: async () => (await (0, ZN.m)()).PLAYER_FILE,
+           fetchAnimations: async () => Ks(await (0, us.D)(nw())),
+           playerFile: async () => (await (0, Fs.h)()).PLAYER_FILE,
```

#### 114. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L977` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L977) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L977)

```diff
-           openExtras: oN.y,
+           openExtras: Bs.B,
```

#### 115. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L979-L982` → after: `L979-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L979-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L979-L982) · [Before (L979-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L979-L982)

```diff
-           images: (0, sN.l)((0, JN.n)(NN.url), (() => sN.h.current)),
-           pack: sN.h,
-           game: cN.c,
-           fetchModel: NN => (0, ZN.i)(NN),
+           images: (0, Is.i)((0, rs.l)(ss.url), (() => Is.f.current)),
+           pack: Is.f,
+           game: es.d,
+           fetchModel: ss => (0, Fs.f)(ss),
```

#### 116. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L992) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L992)

```diff
-             console.error(`${UN} the previews stopped: renderer error ${NN} (detail ${nN})`)
+             console.error(`${ps} the previews stopped: renderer error ${ss} (detail ${ws})`)
```

#### 117. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L995` → after: `L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L995) · [Before (L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L995)

```diff
-             (0, oN.A)() === MN.e.webgpu && ((0, gN.f)((0, BN.K)() ? (0, YN.S)((0, BN.x)()) : null), hN.G.lost())
+             (0, Bs.D)() === hs.e.webgpu && ((0, gs.g)((0, qs.M)() ? (0, ms.$)((0, qs.y)()) : null), Ms.E.lost())
```

#### 118. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L998)

```diff
-             hN.G.drew(), (0, iN.n)()
+             Ms.E.drew(), (0, Ds.r)()
```

#### 119. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1000-L1001` → after: `L1000-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1000-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1000-L1001) · [Before (L1000-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1000-L1001)

```diff
-           frameDue: iN.q,
-           heldLow: iN.o
+           frameDue: Ds.u,
+           heldLow: Ds.s
```

#### 120. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1005-L1006` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1005-L1006) · [Before (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1005-L1006)

```diff
-     var rn = eN(738),
-       dn = eN(40467);
+     var Pw = Gs(683),
+       xw = Gs(40311);
```

#### 121. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1043` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1043) · [Before (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1043)

```diff
-       const nN = (0, dn.h)(NN),
+       const ws = (0, xw.f)(ss),
```

#### 122. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1045` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1045) · [Before (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1045)

```diff
-       return -1 !== eN ? eN : (hn.has(NN) || (hn.add(NN), console.warn(`${Bn} an animation the previews' table lacks: the mob idles instead`)), -1)
+       return -1 !== Gs ? Gs : (lw.has(ss) || (lw.add(ss), console.warn(`${kw} an animation the previews' table lacks: the mob idles instead`)), -1)
```

#### 123. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1050) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1050)

```diff
-       return null !== (nN = Ln[NN]) && void 0 !== nN ? nN : -1
+       return null !== (ws = qw[ss]) && void 0 !== ws ? ws : -1
```

#### 124. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1052-L1054` → after: `L1052-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1052-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1052-L1054) · [Before (L1052-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1052-L1054)

```diff
-     var Yn = eN(43519),
-       gn = eN(41469),
-       Jn = eN(46601);
+     var gw = Gs(43224),
+       rw = Gs(41264),
+       Dw = Gs(46322);
```

#### 125. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1063-L1064` → after: `L1063-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1063-L1064) · [Before (L1063-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1063-L1064)

```diff
-         const eN = void 0 === NN ? null : (0, gn.k)(NN),
-           tN = void 0 === nN ? null : (0, gn.g)(nN);
+         const Gs = void 0 === ss ? null : (0, rw.j)(ss),
+           us = void 0 === ws ? null : (0, rw.i)(ws);
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1075` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1075) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1075)

```diff
-       if (void 0 === eN) return console.warn(`[bloxd-previews] pet model ${NN.model} isn't a Player attachment model`), null;
+       if (void 0 === Gs) return console.warn(`[bloxd-previews] pet model ${ss.model} isn't a Player attachment model`), null;
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1091) · [Before (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1091)

```diff
-         flyClip: null !== (nN = null === HN || void 0 === HN ? void 0 : HN.fly) && void 0 !== nN ? nN : null
+         flyClip: null !== (ws = null === bs || void 0 === bs ? void 0 : bs.fly) && void 0 !== ws ? ws : null
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1106-L1109` → after: `L1106-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1106-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1106-L1109) · [Before (L1106-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1106-L1109)

```diff
-     var Gn = eN(5179),
-       sn = eN(39880),
-       cn = eN(45908),
-       yn = eN(5750);
+     var Ow = Gs(5054),
+       Iw = Gs(39735),
+       ew = Gs(45627),
+       Bw = Gs(5624);
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1127) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1127)

```diff
-           console.error(`${Bn} couldn't open a lineup figure`, NN)
+           console.error(`${kw} couldn't open a lineup figure`, ss)
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1151)

```diff
-           const NN = null === eN.YG ? 0 : null !== (ON = (0, yn.d)(eN.YG)) && void 0 !== ON ? ON : 0;
+           const ss = null === Gs.Sy ? 0 : null !== (ns = (0, Bw.c)(Gs.Sy)) && void 0 !== ns ? ns : 0;
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1166` → after: `L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1166) · [Before (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1166)

```diff
-         KN.top = -(null !== (NN = eN.lift) && void 0 !== NN ? NN : 0) * tN[1] + "px", KN.left = `${VN}px`, KN.width = `${uN}px`, KN.zIndex = this.order, KN.visibility = this.shown && this.loaded ? "visible" : "hidden"
+         Ks.top = -(null !== (ss = Gs.lift) && void 0 !== ss ? ss : 0) * us[1] + "px", Ks.left = `${cs}px`, Ks.width = `${Es}px`, Ks.zIndex = this.order, Ks.visibility = this.shown && this.loaded ? "visible" : "hidden"
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1218` → after: `L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1218) · [Before (L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1218)

```diff
-             return (Rn(nN) === Ln.gunAimed ? tN : ON) * eN
+             return (Cw(ws) === qw.gunAimed ? us : ns) * Gs
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1238) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1238)

```diff
-       return rn.l.indexOf(NN)
+       return Pw.h.indexOf(ss)
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1256` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1256) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1256)

```diff
-         this.preview = NN, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = pn, this.tunings = new wn, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.d … [truncated]
+         this.preview = ss, this.ready = void 0, this.dev = void 0, this.built = !1, this.cosmetics = {}, this.emote = null, this.armour = Sw, this.tunings = new yw, this.companions = null, this.nametag = null, this.stopRasteringNametag = null, this.detachControls = void 0, this.d … [truncated]
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1258` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1258) · [Before (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1258)

```diff
-           captureFrame: nN => (0, cn.e)((() => NN.isClosed ? null : NN.canvas), iN.b, nN),
+           captureFrame: ws => (0, ew.b)((() => ss.isClosed ? null : ss.canvas), Ds.c, ws),
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1260` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1260) · [Before (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1260)

```diff
-             console.warn(`${Bn} isolateHead: noa's character preview only`)
+             console.warn(`${kw} isolateHead: noa's character preview only`)
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1263` → after: `L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1263) · [Before (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1263)

```diff
-             console.warn(`${Bn} isolatePet: noa's character preview only`)
+             console.warn(`${kw} isolatePet: noa's character preview only`)
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1266` → after: `L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1266) · [Before (L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1266)

```diff
-             console.warn(`${Bn} fitOutfit: noa's character preview only`)
+             console.warn(`${kw} fitOutfit: noa's character preview only`)
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1269` → after: `L1269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1269) · [Before (L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1269)

```diff
-           if (NN.isStopped) throw new Error(`${Bn} the previews stopped before the character drew: ${NN.whyStopped}`);
+           if (ss.isStopped) throw new Error(`${kw} the previews stopped before the character drew: ${ss.whyStopped}`);
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1294-L1295` → after: `L1294-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1294-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1294-L1295) · [Before (L1294-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1294-L1295)

```diff
-         sn.m.untilLoadedFor(NN.name).then((() => {
-           this.nametag !== NN || this.preview.isClosed || (eN(), this.stopRasteringNametag = (0, sn.j)(eN))
+         Iw.n.untilLoadedFor(ss.name).then((() => {
+           this.nametag !== ss || this.preview.isClosed || (Gs(), this.stopRasteringNametag = (0, Iw.l)(Gs))
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1314` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1314) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1314)

```diff
-           radius: null !== tN && void 0 !== tN ? tN : ON.radius
+           radius: null !== us && void 0 !== us ? us : ns.radius
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1339` → after: `L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1339) · [Before (L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1339)

```diff
-       NN.setMob(vn(eN), null !== tN && void 0 !== tN ? tN : "", 1, Rn(ON))
+       ss.setMob(tw(Gs), null !== us && void 0 !== us ? us : "", 1, Cw(ns))
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1361` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1361) · [Before (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1361)

```diff
-         return new In(await this.open(NN, xN), kn)
+         return new Rw(await this.open(ss, as), Vw)
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1364` → after: `L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1364) · [Before (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1364)

```diff
-         return new In(await this.open(NN, xN), Un)
+         return new Rw(await this.open(ss, as), Lw)
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1367` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1367) · [Before (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1367)

```diff
-         return new Dn(NN, ((NN, nN, eN) => this.page.openPreview(xN, NN, nN, eN)))
+         return new hw(ss, ((ss, ws, Gs) => this.page.openPreview(as, ss, ws, Gs)))
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1378` → after: `L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1378) · [Before (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1378)

```diff
-   57373: (NN, nN, eN) => {
+   57009: (ss, ws, Gs) => {
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientPreviews.js` (Changed code · before: `L1381` → after: `L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5bR1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-7e5f403f0b9ecf8acc2a70d887fd9d7c3e5e653e9774a6d5ed9dbb7ef707bf5b) · [After (L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1381) · [Before (L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientPreviews.js#L1381)

```diff
-   57381: (NN, nN, eN) => {
+   57013: (ss, ws, Gs) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (hvkwon.28d2233f → usu52f.2792ba6c)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L4)

```diff
-   41135: (NN, nN, eN) => {
+   40969: (ss, ws, Gs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L6)

```diff
-       c: () => rN,
+       d: () => Us,
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L9-L11)

```diff
-     var tN = eN(742),
-       ON = eN(40),
-       VN = eN(11812);
+     var us = Gs(701),
+       ns = Gs(41),
+       cs = Gs(11531);
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L24)

```diff
-         FN = await Promise.race([(async () => await ON.e.setItem(KN, eN) && ON.e.setItem(uN, VN))(), (0, tN.P)(fN).then((() => !1))]);
+         os = await Promise.race([(async () => await ns.e.setItem(Ks, Gs) && ns.e.setItem(Es, cs))(), (0, us.R)(Zs).then((() => !1))]);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L28)

```diff
-         jr: FN
+         Uo: os
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L30)

```diff
-       ON.i.setItem(HN, rN)
+       ns.h.setItem(bs, Us)
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L34-L35)

```diff
-       const nN = ON.i.getItem(HN);
-       null !== nN && ON.i.removeItem(HN);
+       const ws = ns.h.getItem(bs);
+       null !== ws && ns.h.removeItem(bs);
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L41)

```diff
-       if (null !== tN && (rN || ("number" !== typeof tN || eN - tN > FN)) && (dN = fN && rN && nN.jr ? await ON.e.getItem(uN) : null, await Promise.all([ON.e.removeItem(KN), ON.e.removeItem(uN)])), !fN) return null;
+       if (null !== us && (Us || ("number" !== typeof us || Gs - us > os)) && (Ps = Zs && Us && ws.Uo ? await ns.e.getItem(Es) : null, await Promise.all([ns.e.removeItem(Ks), ns.e.removeItem(Es)])), !Zs) return null;
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L49)

```diff
-   41118: (NN, nN, eN) => {
+   40957: (ss, ws, Gs) => {
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L52-L53` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L52-L53) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L52-L53)

```diff
-       d: () => VN,
-       f: () => ON
+       g: () => cs,
+       k: () => ns
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L65)

```diff
-   41147: (NN, nN, eN) => {
+   40984: (ss, ws, Gs) => {
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L68)

```diff
-       g: () => ON
+       h: () => ns
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L121)

```diff
-   41151: (NN, nN, eN) => {
+   40988: (ss, ws, Gs) => {
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L123-L125` → after: `L123-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L123-L125) · [Before (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L123-L125)

```diff
-       b: () => FN,
-       f: () => rN,
-       g: () => fN
+       e: () => os,
+       h: () => Us,
+       k: () => Zs
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L127-L129` → after: `L127-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L127-L129) · [Before (L127-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L127-L129)

```diff
-     var tN = eN(21),
-       ON = eN(27),
-       VN = eN(41147);
+     var us = Gs(22),
+       ns = Gs(25),
+       cs = Gs(40984);
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L136)

```diff
-         of VN.g) NN[nN] = !0;
+         of cs.h) ss[ws] = !0;
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L142)

```diff
-       ON.k.dr("replayViewer|uiVisibilityChanged")
+       ns.j.bo("replayViewer|uiVisibilityChanged")
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L153)

```diff
-       }, "nametag" === NN && tN.d.set({
+       }, "nametag" === ss && us.e.set({
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L159)

```diff
-       KN = uN(), tN.d.set({
+       Ks = Es(), us.e.set({
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L164)

```diff
-   68482: (NN, nN, eN) => {
+   68191: (ss, ws, Gs) => {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L169-L174` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L169-L174) · [Before (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L169-L174)

```diff
-     var tN = eN(11812),
-       ON = eN(41135),
-       VN = eN(41118),
-       uN = eN(41151),
-       KN = eN(7215),
-       HN = eN(55336);
+     var us = Gs(11531),
+       ns = Gs(40969),
+       cs = Gs(40957),
+       Es = Gs(40988),
+       Ks = Gs(7073),
+       bs = Gs(54988);
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L176)

```diff
-       fN = new Set(["cB"]);
+       Zs = new Set(["zP"]);
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L180)

```diff
-         this.deps = NN, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
+         this.deps = ss, this.id = 0, this.fileName = null, this.fileHandle = null, this.unsavedChanges = !1, this.suggestSaveAs = !1, this.playback = !1, this.opening = !1, this.loadingOpens = 0, this.epoch = 0, this.holds = new Map, this.seekAsked = !1, this.cropAsked = !1, this … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L189) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L189)

```diff
-         return null !== this.lastView && this.lastView.state !== KN.vd.None
+         return null !== this.lastView && this.lastView.state !== Ks.td.None
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L219)

```diff
-           rN = await FN.open(NN, (() => (0, ON.c)(NN, nN)))
+           Us = await os.open(ss, (() => (0, ns.d)(ss, ws)))
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L231)

```diff
-               case KN.ld.ModuleTrap:
+               case Ks.id.ModuleTrap:
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L233)

```diff
-               case KN.ld.ModuleLoad:
+               case Ks.id.ModuleLoad:
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L235)

```diff
-               case KN.ld.TooLarge:
+               case Ks.id.TooLarge:
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L242)

```diff
-         return this.rejectSave(new Error(tN.e.saveClosed.text)), this.fileName = null !== (eN = null !== (VN = nN.fileName) && void 0 !== VN ? VN : null === (uN = nN.fileHandle) || void 0 === uN ? void 0 : uN.name) && void 0 !== eN ? eN : null, this.fileHandle = null !== (HN = nN … [truncated]
+         return this.rejectSave(new Error(us.e.saveClosed.text)), this.fileName = null !== (Gs = null !== (cs = ws.fileName) && void 0 !== cs ? cs : null === (Es = ws.fileHandle) || void 0 === Es ? void 0 : Es.name) && void 0 !== Gs ? Gs : null, this.fileHandle = null !== (bs = ws … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L250` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L250) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L250)

```diff
-         this.holds.has("cB") || this.deps.client.play()
+         this.holds.has("zP") || this.deps.client.play()
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L256)

```diff
-         this.isOpen && this.pause(), this.hold("cB")
+         this.isOpen && this.pause(), this.hold("zP")
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L261` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L261) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L261)

```diff
-         null !== eN && (nN || NN < eN.kr) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(NN, nN)
+         null !== Gs && (ws || ss < Gs.vo) && (this.seekAsked = !0, this.hold("seek")), this.deps.client.seek(ss, ws)
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L271)

```diff
-         null !== NN && NN.state !== KN.vd.None && this.setCameraMode(HN.d[(HN.d.indexOf(NN.cameraMode) + 1) % HN.d.length])
+         null !== ss && ss.state !== Ks.td.None && this.setCameraMode(bs.c[(bs.c.indexOf(ss.cameraMode) + 1) % bs.c.length])
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L297)

```diff
-           this.pendingSave = eN, this.editsAtSave = this.edits, this.deps.client.save((0, HN.e)()).then((NN => {
+           this.pendingSave = Gs, this.editsAtSave = this.edits, this.deps.client.save((0, bs.d)()).then((ss => {
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L300)

```diff
-             this.pendingSave === eN && this.rejectSave(NN instanceof Error ? NN : new Error(String(NN)))
+             this.pendingSave === Gs && this.rejectSave(ss instanceof Error ? ss : new Error(String(ss)))
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L318)

```diff
-         this.fileHandle = NN, this.fileName = null !== (eN = null !== (tN = null === NN || void 0 === NN ? void 0 : NN.name) && void 0 !== tN ? tN : nN) && void 0 !== eN ? eN : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
+         this.fileHandle = ss, this.fileName = null !== (Gs = null !== (us = null === ss || void 0 === ss ? void 0 : ss.name) && void 0 !== us ? us : ws) && void 0 !== Gs ? Gs : this.fileName, this.unsavedChanges = null !== this.editsAtSave && this.edits !== this.editsAtSave, this … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L327-L328` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L327-L328) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L327-L328)

```diff
-         this.lastView = tN, this.opening && null !== tN && tN.state !== KN.vd.None && tN.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, uN.f)()), this.cropAsked ? (this.cropAsked = !1, null !== tN && tN.state === KN.vd.Cropping ? this.crop … [truncated]
-         const VN = 0 === this.settleFrames && 0 === (null !== (NN = null === (nN = (eN = this.deps).meshPending) || void 0 === nN ? void 0 : nN.call(eN)) && void 0 !== NN ? NN : 0);
+         this.lastView = us, this.opening && null !== us && us.state !== Ks.td.None && us.totalTicks > 0 && (this.opening = !1, this.settleFrames = 2, this.settleOpen(null), (0, Es.h)()), this.cropAsked ? (this.cropAsked = !1, null !== us && us.state === Ks.td.Cropping ? this.crop … [truncated]
+         const cs = 0 === this.settleFrames && 0 === (null !== (ss = null === (ws = (Gs = this.deps).meshPending) || void 0 === ws ? void 0 : ws.call(Gs)) && void 0 !== ss ? ss : 0);
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L335) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L335)

```diff
-         (0, uN.f)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
+         (0, Es.h)(), this.id++, this.unsavedChanges = !0, this.suggestSaveAs = null !== this.fileHandle || null !== this.fileName, this.settleFrames = 2
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L339)

```diff
-           case KN.ld.TooLarge:
+           case Ks.id.TooLarge:
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L341-L342)

```diff
-           case KN.ld.Open:
-           case KN.ld.NothingStaged: {
+           case Ks.id.Open:
+           case Ks.id.NothingStaged: {
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L344)

```diff
-             const nN = (0, VN.d)(NN.version) ? tN.e.replayTooOld : tN.e.cantOpen;
+             const ws = (0, cs.g)(ss.version) ? us.e.replayTooOld : us.e.cantOpen;
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L348-L349` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L348-L349) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L348-L349)

```diff
-           case KN.ld.Crop:
-             if (NN.code === KN.jd.Busy) {
+           case Ks.id.Crop:
+             if (ss.code === Ks.gd.Busy) {
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L359-L362` → after: `L359-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L359-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L359-L362) · [Before (L359-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L359-L362)

```diff
-           case KN.ld.ModuleTrap:
-           case KN.ld.ModuleLoad:
-           case KN.ld.Port:
-             this.moduleEnded(NN.reason === KN.ld.ModuleTrap ? tN.e.coreStopped : tN.e.cantOpen);
+           case Ks.id.ModuleTrap:
+           case Ks.id.ModuleLoad:
+           case Ks.id.Port:
+             this.moduleEnded(ss.reason === Ks.id.ModuleTrap ? us.e.coreStopped : us.e.cantOpen);
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L364)

```diff
-           case KN.ld.NotLive:
+           case Ks.id.NotLive:
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js` (Changed code · before: `L368` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-aac2cac69f3b0321b0466aec6c2e42f30f3611b6227e8e851d709c92852173d7) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L368) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientReplayViewer.js#L368)

```diff
-             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${NN.reason})`), this.seekAsked = !1, this.release("seek")
+             console.warn(`[bloxd-wasm-client] the replay module refused a command (ReplayFailed ${ss.reason})`), this.seekAsked = !1, this.release("seek")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (hvkwon.28d2233f → usu52f.2792ba6c)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L4)

```diff
-   45927: (NN, nN, eN) => {
+   45642: (ss, ws, Gs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L6-L101` → after: `L6-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L6-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L6-L101) · [Before (L6-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L6-L101)

```diff
-       "./Air Walk.png": 45936,
-       "./Antlers Bonus.png": 45944,
-       "./Arrow Damage Enchantment.png": 45949,
-       "./Arrow Speed Enchantment.png": 45953,
-       "./Attack Speed Enchantment.png": 45958,
-       "./Blindness.png": 45964,
-       "./Boating.png": 45967,
-       "./Bounciness.png": 45970,
-       "./Brain Rot.png": 45979,
-       "./Break Speed Enchantment.png": 45985,
-       "./Bunny Hop.png": 45988,
-       "./Critical Damage Enchantment.png": 45994,
-       "./Cross.png": 46002,
-       "./Damage Enchantment.png": 46004,
-       "./Damage Reduction.png": 46010,
-       "./Damage.png": 46018,
- ... (80 more removed lines; see GitHub link above)
+       "./Air Walk.png": 45651,
+       "./Antlers Bonus.png": 45657,
+       "./Arrow Damage Enchantment.png": 45660,
+       "./Arrow Speed Enchantment.png": 45666,
+       "./Attack Speed Enchantment.png": 45669,
+       "./Blindness.png": 45672,
+       "./Boating.png": 45677,
+       "./Bounciness.png": 45682,
+       "./Brain Rot.png": 45689,
+       "./Break Speed Enchantment.png": 45694,
+       "./Bunny Hop.png": 45702,
+       "./Critical Damage Enchantment.png": 45708,
+       "./Cross.png": 45710,
+       "./Damage Enchantment.png": 45719,
+       "./Damage Reduction.png": 45724,
+       "./Damage.png": 45727,
+ ... (80 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L118-L120` → after: `L118-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L118-L120) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L118-L120)

```diff
-     }, ON.resolve = VN, NN.exports = ON, ON.id = 45927
-   },
-   46478: (NN, nN, eN) => {
+     }, ns.resolve = cs, ss.exports = ns, ns.id = 45642
+   },
+   46180: (ss, ws, Gs) => {
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L122-L136` → after: `L122-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L122-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L122-L136) · [Before (L122-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L122-L136)

```diff
-       "./arrow.png": 46480,
-       "./bubble.png": 46486,
-       "./critical_hit.png": 46488,
-       "./drift.png": 46497,
-       "./effect_5.png": 46503,
-       "./fishingFishSilhouette.png": 46508,
-       "./generic_2.png": 46517,
-       "./glint.png": 46522,
-       "./heart.png": 46525,
-       "./pixel_puff_6.png": 46531,
-       "./scary_face.png": 46533,
-       "./snowflake.png": 46537,
-       "./soul_0.png": 46540,
-       "./square_particle.png": 46544,
-       "./z-particle.png": 46552
+       "./arrow.png": 46184,
+       "./bubble.png": 46192,
+       "./critical_hit.png": 46201,
+       "./drift.png": 46204,
+       "./effect_5.png": 46210,
+       "./fishingFishSilhouette.png": 46218,
+       "./generic_2.png": 46227,
+       "./glint.png": 46235,
+       "./heart.png": 46237,
+       "./pixel_puff_6.png": 46242,
+       "./scary_face.png": 46247,
+       "./snowflake.png": 46251,
+       "./soul_0.png": 46259,
+       "./square_particle.png": 46261,
+       "./z-particle.png": 46265
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L153-L155` → after: `L153-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L153-L155) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L153-L155)

```diff
-     }, ON.resolve = VN, NN.exports = ON, ON.id = 46478
-   },
-   45918: (NN, nN, eN) => {
+     }, ns.resolve = cs, ss.exports = ns, ns.id = 46180
+   },
+   45640: (ss, ws, Gs) => {
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L164-L167` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L164-L167) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L164-L167)

```diff
-     var tN = eN(39918),
-       ON = eN(2442),
-       VN = eN(2768),
-       uN = eN(5645);
+     var us = Gs(39778),
+       ns = Gs(2319),
+       cs = Gs(2657),
+       Es = Gs(5513);
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L170)

```diff
-       (0, VN.n)((() => {
+       (0, cs.p)((() => {
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L176)

```diff
-       const eN = (0, VN.k)();
+       const Gs = (0, cs.l)();
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L186)

```diff
-       return `${eN.p}${NN}${encodeURIComponent(nN)}.png`
+       return `${Gs.p}${ss}${encodeURIComponent(ws)}.png`
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L192-L194` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L192-L194) · [Before (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L192-L194)

```diff
-       return (0, tN.b)(NN) ? null !== (nN = function(NN) {
-         return HN(NN, uN.d.ITEM)
-       }(NN)) && void 0 !== nN ? nN : FN(eN, NN) : null
+       return (0, us.c)(ss) ? null !== (ws = function(ss) {
+         return bs(ss, Es.f.ITEM)
+       }(ss)) && void 0 !== ws ? ws : os(Gs, ss) : null
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L199)

```diff
-         return eN(45927)(`./${NN}.png`)
+         return Gs(45642)(`./${ss}.png`)
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L206)

```diff
-       return eN(46469)
+       return Gs(46174)
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L213-L214` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L213-L214) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L213-L214)

```diff
-         return HN(NN, uN.d.BLOCK)
-       }(NN)) && void 0 !== nN ? nN : FN(eN, NN)
+         return bs(ss, Es.f.BLOCK)
+       }(ss)) && void 0 !== ws ? ws : os(Gs, ss)
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L219` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L219) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L219)

```diff
-         return eN(46478)(`./${NN}.png`)
+         return Gs(46180)(`./${ss}.png`)
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L225) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L225)

```diff
-   45936: (NN, nN, eN) => {
+   45651: (ss, ws, Gs) => {
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L228) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L228)

```diff
-   45944: (NN, nN, eN) => {
+   45657: (ss, ws, Gs) => {
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L231)

```diff
-   45949: (NN, nN, eN) => {
+   45660: (ss, ws, Gs) => {
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L234)

```diff
-   45953: (NN, nN, eN) => {
+   45666: (ss, ws, Gs) => {
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L237)

```diff
-   45958: (NN, nN, eN) => {
+   45669: (ss, ws, Gs) => {
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L240)

```diff
-   45964: (NN, nN, eN) => {
+   45672: (ss, ws, Gs) => {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L243)

```diff
-   45967: (NN, nN, eN) => {
+   45677: (ss, ws, Gs) => {
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L247` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L397) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L247)

```diff
-     NN.exports = eN.p + "static/media/Bounciness.5ed861e592682c9790c3.png"
+     ss.exports = Gs.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L250-L253` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L400) · [Before (L250-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L250-L253)

```diff
-     NN.exports = eN.p + "static/media/Brain Rot.e808bf985c93f347827b.png"
-   },
-   45985: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Break Speed Enchantment.0be5f4506d0e55985ff7.png"
+     ss.exports = Gs.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L256-L262` → after: `L403-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L403-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L403-L409) · [Before (L256-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L256-L262)

```diff
-     NN.exports = eN.p + "static/media/Bunny Hop.53fd14a37006962c7a02.png"
-   },
-   45994: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Critical Damage Enchantment.f4959f22b41d48786b52.png"
-   },
-   46002: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Cross.895f1f5171aa98ed7656.png"
+     ss.exports = Gs.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
+   },
+   45992: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Mob Yield.09a9dd5f676e7da4dc89.png"
+   },
+   45998: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Momentum Enchantment.31e6209b4886925f5037.png"
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L265-L271` → after: `L412-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L412-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L412-L418) · [Before (L265-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L265-L271)

```diff
-     NN.exports = eN.p + "static/media/Damage Enchantment.a997683423a180ae8dc5.png"
-   },
-   46010: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Damage Reduction.fdbbf84ca4b04f307011.png"
-   },
-   46018: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Damage.5edf768f57c9823c01b7.png"
+     ss.exports = Gs.p + "static/media/Mystery Fish.94e499ddfeed1d82b470.png"
+   },
+   46013: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Night Vision.87d04612426328963c01.png"
+   },
+   46015: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Obsidian Boating.1eaf502e4a8bd95edb7c.png"
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L274-L286` → after: `L421-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L421-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L421-L433) · [Before (L274-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L274-L286)

```diff
-     NN.exports = eN.p + "static/media/Digging Aura Enchantment.f2c32b1eea67ca29484a.png"
-   },
-   46024: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Dotted Friendship.70a85d66cd72a860aa11.png"
-   },
-   46033: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Double Jump.76e9fdd557728ed63fd9.png"
-   },
-   46036: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Double Poop.258b70e2a2b25de790aa.png"
-   },
-   46040: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Draugr Knight Head.2641191943e1366ee4e5.png"
+     ss.exports = Gs.p + "static/media/Pack Leader.cf0973d1d9a032cafca3.png"
+   },
+   46023: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Pickpocketer.33ad49b78ba0f52e6863.png"
+   },
+   46027: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Pixelated Heart.f8050bc55b1a60ff519e.png"
+   },
+   46031: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Poison Claws.5bcab630c82c57276c74.png"
+   },
+   46039: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Poisoned.99dd6b76273278f4f61e.png"
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L289` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L436) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L289)

```diff
-     NN.exports = eN.p + "static/media/Draugr Warper Head.1752981f98e52c3d6575.png"
+     ss.exports = Gs.p + "static/media/Poopy.4110620c7b5fcbeb321c.png"
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L292-L319` → after: `L439-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L439-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L439-L478) · [Before (L292-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L292-L319)

```diff
-     NN.exports = eN.p + "static/media/Empty Hunger.6214e340b2dcc2477290.png"
-   },
-   46061: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/FallDamage.955f91b22d5d0bb98f74.png"
-   },
-   46066: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Farming Aura Enchantment.ff9393e619e7aff7be5d.png"
-   },
-   46073: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Farming Yield Enchantment.6e5498b2f625c337751a.png"
-   },
-   46079: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Feather Falling.f111d0dd95648157d19c.png"
-   },
-   46085: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Feed Aura.b1729965a912206f1c9c.png"
- ... (12 more removed lines; see GitHub link above)
+     ss.exports = Gs.p + "static/media/Protection Enchantment.8fe12f5d7c6926a6a2df.png"
+   },
+   46056: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Question Mark.029fa6a29c3200287f61.png"
+   },
+   46060: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Quick Charge Enchantment.95a9a0260b2c8e5817df.png"
+   },
+   46067: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Rainbow Wool.d428fbfaaa4e4bc5270a.png"
+   },
+   46071: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Rested Aura.be920aee50ba66b6f61b.png"
+   },
+   46080: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Rested Damage.44a0d79b8f277cd5be20.png"
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L322-L358` → after: `L481-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L481-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L481-L511) · [Before (L322-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L322-L358)

```diff
-     NN.exports = eN.p + "static/media/Friendship.52c43bf51d729a07c65a.png"
-   },
-   46126: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Frozen.83e94281a770969902d6.png"
-   },
-   46132: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Gliding Speed Enchantment.1e0eb8fe31980d26b33a.png"
-   },
-   46135: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Gliding.4fd01858ea61b5229451.png"
-   },
-   46144: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Glowing.b7249a4b1bbc31a99a8c.png"
-   },
-   46147: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Haste.205c848b0798acf1b67b.png"
- ... (21 more removed lines; see GitHub link above)
+     ss.exports = Gs.p + "static/media/Stomp Damage Enchantment.a902b51f29b3383b6a3b.png"
+   },
+   46120: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Thief.c608f1b1a94e2bfe6026.png"
+   },
+   46129: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Thorns.95905a8c472f77dad6c9.png"
+   },
+   46131: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Trader Black.05eae9921339e319fe8c.png"
+   },
+   46137: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Trader Blue.fad0d45789e0f36926af.png"
+   },
+   46143: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/Trader Piggy.d2b90ae063e91d2f7649.png"
+ ... (15 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L361-L367` → after: `L514-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L514-L517) · [Before (L361-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L361-L367)

```diff
-     NN.exports = eN.p + "static/media/Horizontal Knockback Enchantment.cc7b6bf291e3785cd1ed.png"
-   },
-   46189: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Hunger.4cafabb66831618423a1.png"
-   },
-   46193: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Hydrated.3d7c4351a4ce829a6a4f.png"
+     ss.exports = Gs.p + "static/media/arrow.ffce0168131507e37783.png"
+   },
+   46192: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/bubble.a0edea14e8be26e3947a.png"
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L370-L379` → after: `L520-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L520-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L520-L529) · [Before (L370-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L370-L379)

```diff
-     NN.exports = eN.p + "static/media/Invisible.5ac436c34320f5cdf3c9.png"
-   },
-   46205: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Irradiated.730dcc3697877f63d0a3.png"
-   },
-   46214: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Jump Boost.cf4fa5b773fadddbd26f.png"
-   },
-   46219: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Knockback Resist Enchantment.ccb0ea3ed38c02c191f3.png"
+     ss.exports = Gs.p + "static/media/critical_hit.f394a2f1eaca8443c07b.png"
+   },
+   46204: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/drift.400e35d1039dd77946d5.png"
+   },
+   46210: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/effect_5.6b1b1cd3befeee44b56b.png"
+   },
+   46218: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/fishingFishSilhouette.3664653c612c6ec59331.png"
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L382-L385` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L532) · [Before (L382-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L382-L385)

```diff
-     NN.exports = eN.p + "static/media/Lifesteal.f4fd17f147ddc53867c1.png"
-   },
-   46229: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Lumber Aura Enchantment.6f7a9a2c2777625f6928.png"
+     ss.exports = Gs.p + "static/media/generic_2.af3899f6d4599c1123b1.png"
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L388` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L535) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L388)

```diff
-     NN.exports = eN.p + "static/media/Magma Golem Head.1734c2842e8cd4c6ee67.png"
+     ss.exports = Gs.p + "static/media/glint.2bf5fd952ada4f09d258.png"
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L391-L403` → after: `L538-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L538-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L538-L553) · [Before (L391-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L391-L403)

```diff
-     NN.exports = eN.p + "static/media/Max Health.ea03a9596b884a00e4bd.png"
-   },
-   46244: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Mining Aura Enchantment.bedc28cf636e6a310953.png"
-   },
-   46249: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Mining Yield Enchantment.bb1a5afdce1ff7e6651a.png"
-   },
-   46258: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Mining Yield.bb1a5afdce1ff7e6651a.png"
-   },
-   46260: (NN, nN, eN) => {
-     NN.exports = eN.p + "static/media/Mob Slayer.18771a2f81150e240788.png"
+     ss.exports = Gs.p + "static/media/heart.8bcd1acb52c8b040b6d7.png"
+   },
+   46242: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/pixel_puff_6.d3896722908e12e7b962.png"
+   },
+   46247: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/scary_face.da8edc3f0050e2ac9f24.png"
+   },
+   46251: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/snowflake.6d4bc536d69f3cda392a.png"
+   },
+   46259: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/soul_0.e9e43a364bd6cafde7a8.png"
+   },
+   46261: (ss, ws, Gs) => {
+     ss.exports = Gs.p + "static/media/square_particle.a87e53ddb61836a91c95.png"
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientTextIcons.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-81175a4d699b3d4b366f66cb64c980e6cef7b384fce12f6e3877f23fe2c29989) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmClientTextIcons.js#L558)

```diff
-   46469: (NN, nN, eN) => {
+   46174: (ss, ws, Gs) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmMatchmaking.js` (hvkwon.28d2233f → usu52f.2792ba6c)

- **File**: `bundles/bloxd.io/chunks/js/wasmMatchmaking.js` (197 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-787fe7d0f5e4635459abe693aae2740434b466e8ed172491002d4a75a95f81db)

#### 1. `bundles/bloxd.io/chunks/js/wasmMatchmaking.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-787fe7d0f5e4635459abe693aae2740434b466e8ed172491002d4a75a95f81dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-787fe7d0f5e4635459abe693aae2740434b466e8ed172491002d4a75a95f81db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmMatchmaking.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmMatchmaking.js#L4)

```diff
-   40798: (NN, nN, eN) => {
+   40631: (ss, ws, Gs) => {
```
