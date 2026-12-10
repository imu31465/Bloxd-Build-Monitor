# Changed — Bundle Modifications Report (Part 159 / 168)

- **Updated at**: `2026-12-10T21:20 JST`
- **Part**: `159 / 168` (**409** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 158](part-158.md) · [Part 160 →](part-160.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (hvkwon.28d2233f → usu52f.2792ba6c · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1039 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6598` → after: `L6258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6258) · [Before (L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6598)

```diff
-               FF = NN.rasterText, pH = NN.setTextLocalPlayer, NN.setTextLocalPlayer(null !== (nN = null === (eN = DH) || void 0 === eN ? void 0 : eN.info.playerDbId) && void 0 !== nN ? nN : null), fF = NN.drainTextRerasters, rF = NN.loadTextIcons, NN.warmText((() => wF)), NN.text … [truncated]
+               bj = ss.rasterText, SK = ss.setTextLocalPlayer, ss.setTextLocalPlayer(null !== (ws = null === (Gs = hK) || void 0 === Gs ? void 0 : Gs.info.playerDbId) && void 0 !== ws ? ws : null), oj = ss.drainTextRerasters, Zj = ss.loadTextIcons, ss.warmText((() => Dj)), ss.text … [truncated]
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6608-L6609` → after: `L6268-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6268-L6269) · [Before (L6608-L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6608-L6609)

```diff
-         })), (0, xN.n)(ZK).catch((NN => {
-           console.warn(`${Eu} the game code did not load: a join asks again`, NN)
+         })), (0, as.m)(yJ).catch((ss => {
+           console.warn(`${NE} the game code did not load: a join asks again`, ss)
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6611` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6271) · [Before (L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6611)

```diff
-         const RN = (0, aV.j)(LN);
+         const ls = (0, fc.h)(xs);
```

#### 625. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6614-L6615` → after: `L6274-L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6274-L6275) · [Before (L6614-L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6614-L6615)

```diff
-         const JN = (0, It.c)();
-         "loading" === (0, pn.t)() && (oN(), sN("load"));
+         const rs = (0, tu.e)();
+         "loading" === (0, Sw.u)() && (Bs(), Is("load"));
```

#### 626. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6619-L6623` → after: `L6279-L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6279-L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6279-L6283) · [Before (L6619-L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6619-L6623)

```diff
-               const nN = null !== NN && void 0 !== NN ? NN : document.createElement("canvas");
-               nN.id = "wasm-game-canvas", (0, tu.j)();
-               const eN = (0, se.h)(),
-                 tN = (0, se.k)(eN);
-               nN.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, eu.h)(nN, tN), (0, se.e)(nN, eN), nN.width = tN.bufferWidth, nN.height = tN.bufferHeight;
+               const ws = null !== ss && void 0 !== ss ? ss : document.createElement("canvas");
+               ws.id = "wasm-game-canvas", (0, cE.k)();
+               const Gs = (0, zG.g)(),
+                 us = (0, zG.h)(Gs);
+               ws.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, nE.f)(ws, us), (0, zG.d)(ws, Gs), ws.width = us.bufferWidth, ws.height = us.bufferHeight;
```

#### 627. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6626` → after: `L6286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6286) · [Before (L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6626)

```diff
-             }(NN), YN = TO(XN, JN, "webgl" === jN, null === NN && null === (0, aV.F)()), aF.watch(YN, ud), PF.watch(YN, ud),
+             }(ss), ms = qn(Cs, rs, "webgl" === ks, null === ss && null === (0, fc.H)()), aj.watch(ms, JZ), fj.watch(ms, JZ),
```

#### 628. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6635` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6295) · [Before (L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6635)

```diff
-                   null === (NN = XF) || void 0 === NN || NN.glContextLost(nN, eN, null !== (tN = null !== (ON = !1 === (null === (VN = gK) || void 0 === VN ? void 0 : VN.isStopped) ? gK.addDistanceInUse() : null) && void 0 !== ON ? ON : null === (uN = dd()) || void 0 === uN ? voi … [truncated]
+                   null === (ss = lj) || void 0 === ss || ss.glContextLost(ws, Gs, null !== (us = null !== (ns = !1 === (null === (cs = mJ) || void 0 === cs ? void 0 : cs.isStopped) ? mJ.addDistanceInUse() : null) && void 0 !== ns ? ns : null === (Es = UZ()) || void 0 === Es ? voi … [truncated]
```

#### 629. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6644` → after: `L6304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6304) · [Before (L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6644)

```diff
-             (0, Zt.showUnsupported)((0, wn.t)("fetch"), Yu.e.fetch, `the previews did not load: ${String(ON)}`)
+             (0, Du.showUnsupported)((0, yw.y)("fetch"), mE.c.fetch, `the previews did not load: ${String(ns)}`)
```

#### 630. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6648` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6308) · [Before (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6648)

```diff
-         oN(), sN("loading" === (0, pn.t)() ? "load" : "build");
+         Bs(), Is("loading" === (0, Sw.u)() ? "load" : "build");
```

#### 631. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6656` → after: `L6316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6316) · [Before (L6656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6656)

```diff
-             (0, Zt.showUnsupported)((0, wn.t)("fetch"), Yu.e.fetch, `the ${null!==jN&&void 0!==jN?jN:"client"} build did not load: ${String(ON)}`)
+             (0, Du.showUnsupported)((0, yw.y)("fetch"), mE.c.fetch, `the ${null!==ks&&void 0!==ks?ks:"client"} build did not load: ${String(ns)}`)
```

#### 632. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6659-L6661` → after: `L6319-L6321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6319-L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6319-L6321) · [Before (L6659-L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6659-L6661)

```diff
-         const wN = (0, aV.e)(),
-           ZN = !wN && !0 !== Te.i.getItem(mu),
-           bN = !wN && "loading" === (0, pn.t)();
+         const ys = (0, fc.c)(),
+           Fs = !ys && !0 !== qG.h.getItem(XE),
+           zs = !ys && "loading" === (0, Sw.u)();
```

#### 633. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6664` → after: `L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6324) · [Before (L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6664)

```diff
-         }), bN && !(0, pn.K)() && await (0, PV.e)(iN, {
+         }), zs && !(0, Sw.M)() && await (0, Nc.e)(Ds, {
```

#### 634. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6670-L6672` → after: `L6330-L6332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6330-L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6330-L6332) · [Before (L6670-L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6670-L6672)

```diff
-         if (!(0, pn.K)() && ("compile" === MN || "instantiate" === MN) && (0, pn.I)()) {
-           const NN = (0, pn.g)();
-           console.warn(`${Eu} the wasm client did not ${MN} here (${NN}): loading it again`);
+         if (!(0, Sw.M)() && ("compile" === hs || "instantiate" === hs) && (0, Sw.G)()) {
+           const ss = (0, Sw.h)();
+           console.warn(`${NE} the wasm client did not ${hs} here (${ss}): loading it again`);
```

#### 635. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6699-L6703` → after: `L6359-L6363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6359-L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6359-L6363) · [Before (L6699-L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6699-L6703)

```diff
-             sleep: NN => (0, ee.b)(NN),
-             outOfMemory: () => (0, xe.c)((0, pn.l)()),
-             retryable: pn.I,
-             stepDownMemory: () => "instantiate" !== (0, pn.m)() || !Br() || (0, gt.p)() ? "none" : "halve" === (0, gt.n)() ? "halved" : "spent",
-             retry: PV.i
+             sleep: ss => (0, GG.d)(ss),
+             outOfMemory: () => (0, vG.d)((0, Sw.l)()),
+             retryable: Sw.G,
+             stepDownMemory: () => "instantiate" !== (0, Sw.m)() || !Uo() || (0, Cu.q)() ? "none" : "halve" === (0, Cu.p)() ? "halved" : "spent",
+             retry: Nc.h
```

#### 636. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6709` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6369) · [Before (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6709)

```diff
-           } = nN, ON = tN ? NN : (0, pn.g)();
+           } = ws, ns = us ? ss : (0, Sw.h)();
```

#### 637. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6721-L6722` → after: `L6381-L6382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6381-L6382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6381-L6382) · [Before (L6721-L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6721-L6722)

```diff
-         if (!(0, pn.K)()) {
-           (0, pn.J)() && "compile" !== MN && "instantiate" !== MN && Te.i.setItem(mu, !0);
+         if (!(0, Sw.M)()) {
+           (0, Sw.I)() && "compile" !== hs && "instantiate" !== hs && qG.h.setItem(XE, !0);
```

#### 638. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6724-L6725` → after: `L6384-L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6384-L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6384-L6385) · [Before (L6724-L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6724-L6725)

```diff
-           if (yN("instantiate" === NN || null === NN ? `instantiate_${cN((0,pn.l)())}` : NN), "call" === NN) Hd({
-             site: Vt.F,
+           if (Hs("instantiate" === ss || null === ss ? `instantiate_${es((0,Sw.l)())}` : ss), "call" === ss) jZ({
+             site: cu.v,
```

#### 639. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6730` → after: `L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6390) · [Before (L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6730)

```diff
-             const nN = null !== NN && void 0 !== NN ? NN : "instantiate",
+             const ws = null !== ss && void 0 !== ss ? ss : "instantiate",
```

#### 640. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6732` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6392) · [Before (L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6732)

```diff
-                 (0, Zt.showUnsupported)((0, wn.t)(nN), Yu.e[nN], (0, pn.g)())
+                 (0, Du.showUnsupported)((0, yw.y)(ws), mE.c[ws], (0, Sw.h)())
```

#### 641. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6734` → after: `L6394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6394) · [Before (L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6734)

```diff
-               tN = "compile" === MN || "instantiate" === MN ? MN : NN;
+               us = "compile" === hs || "instantiate" === hs ? hs : ss;
```

#### 642. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6736-L6740` → after: `L6396-L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6396-L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6396-L6400) · [Before (L6736-L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6736-L6740)

```diff
-               const NN = GN || (0, xe.c)((0, pn.l)());
-               if (EF && (NN && Br() ? !CN && "spent" !== (0, gt.n)(Date.now(), !0) : (0, xn.i)())) {
-                 const nN = (0, pn.g)();
-                 return (0, Zt.reportLoadReload)((0, wn.t)(tN), Yu.e[tN], nN), Lr(`the wasm client ${NN?"ran out of memory to":"did not"} ${tN} here (${nN})`), null
-               }(0, Zt.showUnsupported)(NN ? "memory" : (0, wn.t)(tN), Yu.e[tN], (0, pn.g)())
+               const ss = Os || (0, vG.d)((0, Sw.l)());
+               if (Nj && (ss && Uo() ? !Ts && "spent" !== (0, Cu.p)(Date.now(), !0) : (0, vw.l)())) {
+                 const ws = (0, Sw.h)();
+                 return (0, Du.reportLoadReload)((0, yw.y)(us), mE.c[us], ws), Zo(`the wasm client ${ss?"ran out of memory to":"did not"} ${us} here (${ws})`), null
+               }(0, Du.showUnsupported)(ss ? "memory" : (0, yw.y)(us), mE.c[us], (0, Sw.h)())
```

#### 643. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6742` → after: `L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6402) · [Before (L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6742)

```diff
-               const NN = [iN.url().href, Un.e.url().href];
+               const ss = [Ds.url().href, Lw.c.url().href];
```

#### 644. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6745` → after: `L6405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6405) · [Before (L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6745)

```diff
-                 error: (0, pn.g)(),
+                 error: (0, Sw.h)(),
```

#### 645. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6753-L6754` → after: `L6413-L6414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6413-L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6413-L6414) · [Before (L6753-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6753-L6754)

```diff
-         }(0, In.V)(iN.url()) && (0, Zt.reportUnstreamedCoreLoad)();
-         const pN = (0, pn.x)();
+         }(0, Rw.N)(Ds.url()) && (0, Du.reportUnstreamedCoreLoad)();
+         const ts = (0, Sw.y)();
```

#### 646. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6760` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6420) · [Before (L6760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6760)

```diff
-             wasm: pN.Vd()
+             wasm: ts.oZ()
```

#### 647. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6763-L6767` → after: `L6423-L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6423-L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6423-L6427) · [Before (L6763-L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6763-L6767)

```diff
-             Kh: NN
-           } = iN.bindings, nN = NN.cuN();
-           if (nN !== Ue.x) return yN("core_other"), Hd({
-             site: Vt.c,
-             error: `core ABI ${nN}, page ABI ${Ue.x}`,
+             Qk: ss
+           } = Ds.bindings, ws = ss.sJs();
+           if (ws !== VG.A) return Hs("core_other"), jZ({
+             site: cu.d,
+             error: `core ABI ${ws}, page ABI ${VG.A}`,
```

#### 648. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6773-L6774` → after: `L6433-L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6433-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6433-L6434) · [Before (L6773-L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6773-L6774)

```diff
-           return yN(`core_${cN(ON)}`), Hd({
-             site: Vt.c,
+           return Hs(`core_${es(ns)}`), jZ({
+             site: cu.d,
```

#### 649. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6780` → after: `L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6440) · [Before (L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6780)

```diff
-         const SN = new Vt.k(vN, pn.p, {
+         const Vs = new cu.l(Rs, Sw.r, {
```

#### 650. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6787-L6788` → after: `L6447-L6448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6447-L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6447-L6448) · [Before (L6787-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6787-L6788)

```diff
-                   if (NN.site === Vt.g && (0, et.q)(NN.error)) return "frames_refused";
-                   return NN.site === Wu && (0, et.u)(NN.error) ? "start_failed" : null
+                   if (ss.site === cu.h && (0, Gu.w)(ss.error)) return "frames_refused";
+                   return ss.site === AE && (0, Gu.y)(ss.error) ? "start_failed" : null
```

#### 651. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6791-L6792` → after: `L6451-L6452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6451-L6452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6451-L6452) · [Before (L6791-L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6791-L6792)

```diff
-                 if (null !== (0, et.eb)(ON, tN, (0, Ot.d)(NN.error))) return (0, Zt.countRenderLost)(ON, NN.error, uF), !1;
-                 return Fe.G.reloaded(null, !1), (0, Zt.reportRenderReload)("webgpu", "start_failed" === ON ? 0 : 1, eN, {
+                 if (null !== (0, Gu.mb)(ns, us, (0, nu.c)(ss.error))) return (0, Du.countRenderLost)(ns, ss.error, Jj), !1;
+                 return jG.E.reloaded(null, !1), (0, Du.reportRenderReload)("webgpu", "start_failed" === ns ? 0 : 1, Gs, {
```

#### 652. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6809-L6810` → after: `L6469-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6469-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6469-L6470) · [Before (L6809-L6810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6809-L6810)

```diff
-               return nN === Ue.H.RenderDeviceLost
-             })) && ((0, aV.t)(), (0, fe.g)(), QF.deviceLost(), "webgpu" === jN && ((0, Ot.f)(KF), Fe.G.lost())), null === (eN = XF) || void 0 === eN || eN.coreErrors(NN);
+               return ws === VG.M.RenderDeviceLost
+             })) && ((0, fc.v)(), (0, bG.f)(), pj.deviceLost(), "webgpu" === ks && ((0, nu.g)(Kj), jG.E.lost())), null === (Gs = lj) || void 0 === Gs || Gs.coreErrors(ss);
```

#### 653. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6814` → after: `L6474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6474) · [Before (L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6814)

```diff
-                 return NN === Ue.H.EnvUnknownSky ? (0, Zt.unknownSkyWords)(En.e.get("skyBox")) : NN === Ue.H.RenderDeviceLost ? (0, Zt.deviceLossWords)(nN, uF.boundAtMs) : null === (eN = KF) || void 0 === eN ? void 0 : eN.ouN(NN, nN)
+                 return ss === VG.M.EnvUnknownSky ? (0, Du.unknownSkyWords)(fw.e.get("skyBox")) : ss === VG.M.RenderDeviceLost ? (0, Du.deviceLossWords)(ws, Jj.boundAtMs) : null === (Gs = Kj) || void 0 === Gs ? void 0 : Gs.wJs(ss, ws)
```

#### 654. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6821` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6481) · [Before (L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6821)

```diff
-               return nN === Ue.H.EnvUnknownSky
+               return ws === VG.M.EnvUnknownSky
```

#### 655. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6828-L6832` → after: `L6488-L6492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6488-L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6488-L6492) · [Before (L6828-L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6828-L6832)

```diff
-               const KN = nN === Ue.fd.WEBGPU,
-                 HN = tN === Ue.fd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-                 FN = tN === Ue.fd.RESTORE_LOST,
-                 fN = KN && (0, Fe.p)(uF.adapter, eN, "lost" === HN, FN),
-                 dN = (0, Ot.j)(KF);
+               const Ks = ws === VG.cd.WEBGPU,
+                 bs = us === VG.cd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
+                 os = us === VG.cd.RESTORE_LOST,
+                 Zs = Ks && (0, jG.n)(Jj.adapter, Gs, "lost" === bs, os),
+                 Ps = (0, nu.m)(Kj);
```

#### 656. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6834` → after: `L6494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6494) · [Before (L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6834)

```diff
-               const LN = KN ? (0, et.eb)(HN, ON, dN) : null;
+               const xs = Ks ? (0, Gu.mb)(bs, ns, Ps) : null;
```

#### 657. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6837-L6838` → after: `L6497-L6498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6497-L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6497-L6498) · [Before (L6837-L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6837-L6838)

```diff
-                 const nN = void 0 === dN ? "" : ` (${dN.message})`;
-                 return void NN.crash(Zt.RENDER_RELOAD_SITE, new Error(`${(0,Zt.renderReloadMessage)("webgpu",HN,eN)} and ${LN}${nN}`))
+                 const ws = void 0 === Ps ? "" : ` (${Ps.message})`;
+                 return void ss.crash(Du.RENDER_RELOAD_SITE, new Error(`${(0,Du.renderReloadMessage)("webgpu",bs,Gs)} and ${xs}${ws}`))
```

#### 658. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6841` → after: `L6501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6501) · [Before (L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6841)

```diff
-               "lost" === HN && (0, aV.t)();
+               "lost" === bs && (0, fc.v)();
```

#### 659. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6843` → after: `L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6503) · [Before (L6843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6843)

```diff
-                 if (aF.gaveUp(), !(0, xn.i)()) {
+                 if (aj.gaveUp(), !(0, vw.l)()) {
```

#### 660. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6845-L6846` → after: `L6505-L6506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6505-L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6505-L6506) · [Before (L6845-L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6845-L6846)

```diff
-                   const nN = void 0 === dN ? "" : ` (${dN.message})`;
-                   return void NN.crash(Zt.RENDER_RELOAD_SITE, new Zt.GraphicsLostError(`${(0,Zt.renderReloadMessage)(BN,HN,eN)} and ${xn.g}${nN}`))
+                   const ws = void 0 === Ps ? "" : ` (${Ps.message})`;
+                   return void ss.crash(Du.RENDER_RELOAD_SITE, new Du.GraphicsLostError(`${(0,Du.renderReloadMessage)(qs,bs,Gs)} and ${vw.f}${ws}`))
```

#### 661. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6848` → after: `L6508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6508) · [Before (L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6848)

```diff
-                 console.warn(`${Eu} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
+                 console.warn(`${NE} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
```

#### 662. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6857-L6858` → after: `L6517-L6518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6517-L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6517-L6518) · [Before (L6857-L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6857-L6858)

```diff
-               }), (0, aV.l)();
-               const jN = (0, rN.h)();
+               }), (0, fc.p)();
+               const ks = (0, Us.e)();
```

#### 663. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6864` → after: `L6524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6524) · [Before (L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6864)

```diff
-               const XN = (0, rN.q)((() => {
+               const Cs = (0, Us.r)((() => {
```

#### 664. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6874` → after: `L6534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6534) · [Before (L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6874)

```diff
-             NN.kind === Ue.U.SkyImages ? null === (nN = AK) || void 0 === nN || nN.onEvent(NN.payload) : NN.kind === Ue.U.EnvLighting && (NH = 1 === NN.payload[0])
+             ss.kind === VG.cb.SkyImages ? null === (ws = sK) || void 0 === ws || ws.onEvent(ss.payload) : ss.kind === VG.cb.EnvLighting && (wK = 1 === ss.payload[0])
```

#### 665. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6896` → after: `L6556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6556) · [Before (L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6896)

```diff
-                   !1 !== nN || NN.isStopped ? !0 === nN && console.info(`${Eu} terrain textures handed over again after the renderer lost them`) : console.warn(`${Eu} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== ws || ss.isStopped ? !0 === ws && console.info(`${NE} terrain textures handed over again after the renderer lost them`) : console.warn(`${NE} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 666. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6908` → after: `L6568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6568) · [Before (L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6908)

```diff
-               if (NN.forEachNetOut(Od), Nd(NN), (0, Vt.Y)(NN, {
+               if (ss.forEachNetOut(cZ), wZ(ss), (0, cu.L)(ss, {
```

#### 667. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6919-L6920` → after: `L6579-L6580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6579-L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6579-L6580) · [Before (L6919-L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6919-L6920)

```diff
-         if (gK = SN, null === (uN = Ge.c.wasmNetReady) || void 0 === uN || uN.call(Ge.c, (() => SN.isStopped ? 0 : SN.netKeptFrames)), null !== NN) {
-           SN.setAntiCheatProbes(Iu(pn.p, NN.checks)), NN.watchHeld(ku.CoreFrame, (() => SN.frame)), NN.watchHeld(ku.GlueFrame, (() => vN.frame));
+         if (mJ = Vs, null === (Es = FG.e.wasmNetReady) || void 0 === Es || Es.call(FG.e, (() => Vs.isStopped ? 0 : Vs.netKeptFrames)), null !== ss) {
+           Vs.setAntiCheatProbes(WE(Sw.r, ss.checks)), ss.watchHeld(LE.CoreFrame, (() => Vs.frame)), ss.watchHeld(LE.GlueFrame, (() => Rs.frame));
```

#### 668. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6924-L6926` → after: `L6584-L6586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6584-L6586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6584-L6586) · [Before (L6924-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6924-L6926)

```diff
-             eN.kr(NN.kr());
-             const ON = (0, uV.W)((() => {
-               eN.kr(NN.kr())
+             Gs.vo(ss.vo());
+             const ns = (0, Kc._)((() => {
+               Gs.vo(ss.vo())
```

#### 669. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6928` → after: `L6588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6588) · [Before (L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6928)

```diff
-             let VN = 6 * (0, uV.L)() | 0;
+             let cs = 6 * (0, Kc.O)() | 0;
```

#### 670. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6932` → after: `L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6592) · [Before (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6932)

```diff
-             (0, ou.d)(uN);
+             (0, BE.f)(Es);
```

#### 671. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6944` → after: `L6604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6604) · [Before (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6944)

```diff
-                 eN.value(Ue.i.ProbeUsedProp, NN.usedProp()), 0 !== tN && eN.setFlags(tN)
+                 Gs.value(VG.f.ProbeUsedProp, ss.usedProp()), 0 !== us && Gs.setFlags(us)
```

#### 672. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6947` → after: `L6607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6607) · [Before (L6947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6947)

```diff
-                 (0, uV.Z)(ON), (0, ou.c)(uN), (0, cu.g)(KN)
+                 (0, Kc.ab)(ns), (0, BE.e)(Es), (0, eE.h)(Ks)
```

#### 673. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6953` → after: `L6613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6613) · [Before (L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6953)

```diff
-               tN = SN.rings.input.writeRecord(Ue.ob.AntiCheat, NN, nN, eN, 0)
+               us = Vs.rings.input.writeRecord(VG.zb.AntiCheat, ss, ws, Gs, 0)
```

#### 674. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6958` → after: `L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6618) · [Before (L6958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6958)

```diff
-         LK = (NN, nN, eN) => SN.rings.cmd.writeCmd(NN, nN, eN), BK = NN => SN.rings.cmd.growForCmd(NN), gH = !1, Tr(), (0, xN.x)(SN, {
+         PJ = (ss, ws, Gs) => Vs.rings.cmd.writeCmd(ss, ws, Gs), xJ = ss => Vs.rings.cmd.growForCmd(ss), mK = !1, xo(), (0, as.y)(Vs, {
```

#### 675. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6960` → after: `L6620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6620) · [Before (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6960)

```diff
-           memory: pn.p,
+           memory: Sw.r,
```

#### 676. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6985` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6645) · [Before (L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6985)

```diff
-             return null !== (null !== (nN = null === (eN = hr()) || void 0 === eN ? void 0 : eN.modelUrl(NN)) && void 0 !== nN ? nN : null)
+             return null !== (null !== (ws = null === (Gs = qo()) || void 0 === Gs ? void 0 : Gs.modelUrl(ss)) && void 0 !== ws ? ws : null)
```

#### 677. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6993` → after: `L6653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6653) · [Before (L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L6993)

```diff
-         }), (0, lN.H)({
+         }), (0, Ys.K)({
```

#### 678. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7004` → after: `L6664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6664) · [Before (L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7004)

```diff
-             (0, Jn.b)()
+             (0, Dw.c)()
```

#### 679. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7010` → after: `L6670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6670) · [Before (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7010)

```diff
-         }), mK = (0, lN.u)((() => {
+         }), XJ = (0, Ys.x)((() => {
```

#### 680. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7012-L7013` → after: `L6672-L6673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6672-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6672-L6673) · [Before (L7012-L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7012-L7013)

```diff
-           const nN = (0, xN.i)();
-           null === (NN = (0, xN.s)()) || void 0 === NN || NN.followCursorAim(!0 === (null === nN || void 0 === nN ? void 0 : nN.isSessionLive) ? nN : null)
+           const ws = (0, as.h)();
+           null === (ss = (0, as.r)()) || void 0 === ss || ss.followCursorAim(!0 === (null === ws || void 0 === ws ? void 0 : ws.isSessionLive) ? ws : null)
```

#### 681. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7019-L7022` → after: `L6679-L6682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6679-L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6679-L6682) · [Before (L7019-L7022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7019-L7022)

```diff
-         const UN = (0, gt.i)(),
-           QN = (0, gt.g)(SN, UN);
-         aK = UN.basis, (0, St.q)((0, ot.e)(null === QN ? null : (0, Yt.l)(QN), (0, ot.g)())), xK = QN;
-         const aN = (0, Sn.c)();
+         const ps = (0, Cu.k)(),
+           vs = (0, Cu.d)(Vs, ps);
+         aJ = ps.basis, (0, Ru.n)((0, Iu.d)(null === vs ? null : (0, lu.h)(vs), (0, Iu.k)())), YJ = vs;
+         const fs = (0, Ww.e)();
```

#### 682. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7026-L7027` → after: `L6686-L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6686-L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6686-L6687) · [Before (L7026-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7026-L7027)

```diff
-         const WN = new JV.e(aN, (() => vN.Jh()), (NN => {
-           SN.crash(Vt.v, NN)
+         const ds = new rc.b(fs, (() => Rs.Tk()), (ss => {
+           Vs.crash(cu.p, ss)
```

#### 683. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7029` → after: `L6689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6689) · [Before (L7029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7029)

```diff
-         QK = WN, lK = WN, (0, Ct.k)(hd), null !== QN && WN.setCeiling(Math.min((0, JV.l)(QN), PN, (0, gt.m)()));
+         pJ = ds, vJ = ds, (0, Bu.o)(QZ), null !== vs && ds.setCeiling(Math.min((0, rc.n)(vs), Ns, (0, Cu.l)()));
```

#### 684. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7033` → after: `L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6693) · [Before (L7033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7033)

```diff
-             return null !== nN && (null === xK || nN < xK) && (xK = nN, (0, St.q)((0, ot.e)((0, Yt.l)(nN), (0, ot.g)()))), nN
+             return null !== ws && (null === YJ || ws < YJ) && (YJ = ws, (0, Ru.n)((0, Iu.d)((0, lu.h)(ws), (0, Iu.k)()))), ws
```

#### 685. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7035` → after: `L6695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6695) · [Before (L7035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7035)

```diff
-             1 === nN ? (0, Zt.reportMemoryShed)(NN, eN, bK) : console.warn(`${Eu} wasm memory: shed again (${NN}): shed ${nN}`, eN.wasmMemoryShed)
+             1 === ws ? (0, Du.reportMemoryShed)(ss, Gs, FJ) : console.warn(`${NE} wasm memory: shed again (${ss}): shed ${ws}`, Gs.wasmMemoryShed)
```

#### 686. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7037` → after: `L6697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6697) · [Before (L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7037)

```diff
-           const NN = (0, et.S)(pN);
+           const ss = (0, Gu.$)(ts);
```

#### 687. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7039` → after: `L6699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6699) · [Before (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7039)

```diff
-             storedChunks: () => vN.yuN(),
+             storedChunks: () => Rs.GJs(),
```

#### 688. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7042` → after: `L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6702) · [Before (L7042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7042)

```diff
-               return null !== (nN = null === NN || void 0 === NN ? void 0 : NN.CuN()) && void 0 !== nN ? nN : 0
+               return null !== (ws = null === ss || void 0 === ss ? void 0 : ss.uJs()) && void 0 !== ws ? ws : 0
```

#### 689. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7044-L7046` → after: `L6704-L6706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6704-L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6704-L6706) · [Before (L7044-L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7044-L7046)

```diff
-             jsHeapBytes: du.l,
-             jsHeapFloorBytes: (0, du.h)((0, pt.e)())
-           })), (0, vt.g)("wasm", WN, (() => {
+             jsHeapBytes: PE.i,
+             jsHeapFloorBytes: (0, PE.g)((0, hu.c)())
+           })), (0, Su.f)("wasm", ds, (() => {
```

#### 690. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7054-L7055` → after: `L6714-L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6714-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6714-L6715) · [Before (L7054-L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7054-L7055)

```diff
-         iF = (0, ot.h)((NN => {
-           const nN = (0, ot.n)(NN, (0, ot.g)());
+         rj = (0, Iu.m)((ss => {
+           const ws = (0, Iu.u)(ss, (0, Iu.k)());
```

#### 691. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7060-L7063` → after: `L6720-L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6720-L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6720-L6723) · [Before (L7060-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7060-L7063)

```diff
-         }), SN.setAmbientOcclusion(!0 !== Te.h.getItem("disableAmbientOcclusion")), SN.setPoseLod(!0 !== Te.h.getItem(Dn.U)), SN.setDebugLog(Ue.K.Look, !0), SN.setDebugLog(Ue.K.CameraSet, !0), (0, Bu.startLookDebug)("wasm", {
-           look: () => SN.takeDebugLog(Ue.K.Look),
-           cameraSets: () => SN.takeDebugLog(Ue.K.CameraSet)
-         }), (0, uO.n)("remesh") && (SN.setDebugLog(Ue.K.Remesh, !0), AN = () => SN.takeDebugLog(Ue.K.Remesh), Xu = new Ru((0, ju.m)(), AN));
+         }), Vs.setAmbientOcclusion(!0 !== qG.f.getItem("disableAmbientOcclusion")), Vs.setPoseLod(!0 !== qG.f.getItem(hw.X)), Vs.setDebugLog(VG.T.Look, !0), Vs.setDebugLog(VG.T.CameraSet, !0), (0, qE.startLookDebug)("wasm", {
+           look: () => Vs.takeDebugLog(VG.T.Look),
+           cameraSets: () => Vs.takeDebugLog(VG.T.CameraSet)
+         }), (0, cn.p)("remesh") && (Vs.setDebugLog(VG.T.Remesh, !0), ww = () => Vs.takeDebugLog(VG.T.Remesh), CE = new lE((0, kE.o)(), ww));
```

#### 692. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7067-L7069` → after: `L6727-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6727-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6727-L6729) · [Before (L7067-L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7067-L7069)

```diff
-             VN = NN => Te.h.getItem(NN);
-           ON.sync(VN, nN), (0, de.W)();
-           const uN = (0, HN.l)("customBindingsChanged", (() => {
+             cs = ss => qG.f.getItem(ss);
+           ns.sync(cs, ws), (0, ZG.V)();
+           const Es = (0, bs.n)("customBindingsChanged", (() => {
```

#### 693. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7072` → after: `L6732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6732) · [Before (L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7072)

```diff
-           (0, mt.s)(nN);
+           (0, fu.t)(ws);
```

#### 694. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7074` → after: `L6734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6734) · [Before (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7074)

```diff
-             FN = (0, lN.u)((() => {
+             os = (0, Ys.x)((() => {
```

#### 695. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7076` → after: `L6736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6736) · [Before (L7076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7076)

```diff
-               KN.size > 0 && EO() && !0 === (null === (NN = (0, xN.i)()) || void 0 === NN ? void 0 : NN.localPlayerAlive()) && HN.k.dr("usedKeyboard")
+               Ks.size > 0 && Nn() && !0 === (null === (ss = (0, as.h)()) || void 0 === ss ? void 0 : ss.localPlayerAlive()) && bs.j.bo("usedKeyboard")
```

#### 696. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7078` → after: `L6738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6738) · [Before (L7078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7078)

```diff
-             fN = MO.d.heldSizer((() => (0, se.p)(NN))),
+             Zs = Tn.d.heldSizer((() => (0, zG.m)(ss))),
```

#### 697. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7080` → after: `L6740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6740) · [Before (L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7080)

```diff
-               prevents: NN => ON.prevents(NN) && !(0, Wt.K)(),
+               prevents: ss => ns.prevents(ss) && !(0, Nu.C)(),
```

#### 698. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7082` → after: `L6742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6742) · [Before (L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7082)

```diff
-                 ON.moves(NN) && (KN.add(NN), EO() ? HN.k.dr("usedKeyboard") : Pt.m && (0, dn.k)(dn.d.get("gameState")) && !(0, Wt.v)() && HN.k.dr(BN.J))
+                 ns.moves(ss) && (Ks.add(ss), Nn() ? bs.j.bo("usedKeyboard") : Yu.f && (0, xw.l)(xw.e.get("gameState")) && !(0, Nu.m)() && bs.j.bo(qs.O))
```

#### 699. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7091` → after: `L6751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6751) · [Before (L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7091)

```diff
-                 aO.e.measure(NN.getBoundingClientRect()), (0, DO.m)()
+                 an.i.measure(ss.getBoundingClientRect()), (0, hn.r)()
```

#### 700. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7095` → after: `L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6755) · [Before (L7095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7095)

```diff
-                 const eN = (0, se.t)(NN, nN),
+                 const Gs = (0, zG.n)(ss, ws),
```

#### 701. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7104` → after: `L6764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6764) · [Before (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7104)

```diff
-                 aO.e.measure(NN.getBoundingClientRect())
+                 an.i.measure(ss.getBoundingClientRect())
```

#### 702. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7107` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6767) · [Before (L7107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7107)

```diff
-               touchUiShown: () => dn.d.get("isTouchScreen"),
+               touchUiShown: () => xw.e.get("isTouchScreen"),
```

#### 703. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7116` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6776) · [Before (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7116)

```diff
-             uN(), FN(), (0, mt.s)(null), dN(), rN()
+             Es(), os(), (0, fu.t)(null), Ps(), Us()
```

#### 704. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7121` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6781) · [Before (L7121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7121)

```diff
-           })), !hH && (0, AO.e)(NN, ON) && (0, AO.d)((() => {
+           })), !QK && (0, wc.f)(ss, ns) && (0, wc.e)((() => {
```

#### 705. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7132-L7133` → after: `L6792-L6793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6792-L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6792-L6793) · [Before (L7132-L7133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7132-L7133)

```diff
-         (0, pn.R)((() => {
-           "call" === (0, pn.m)() && SN.crash(Vt.F, (0, pn.l)())
+         (0, Sw.O)((() => {
+           "call" === (0, Sw.m)() && Vs.crash(cu.v, (0, Sw.l)())
```

#### 706. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7135` → after: `L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6795) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7135)

```diff
-         const en = (0, Vt.Z)(SN.rings.worker, (() => {
+         const nw = (0, cu.N)(Vs.rings.worker, (() => {
```

#### 707. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7145` → after: `L6805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6805) · [Before (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7145)

```diff
-             module: (0, pn.s)(),
+             module: (0, Sw.t)(),
```

#### 708. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7147` → after: `L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6807) · [Before (L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7147)

```diff
-               const nN = (0, xN.s)();
+               const ws = (0, as.r)();
```

#### 709. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7166` → after: `L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6826) · [Before (L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7166)

```diff
-                 if (!tN || nN) return void eN.Yr(tN);
+                 if (!us || ws) return void Gs.Qo(us);
```

#### 710. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7168` → after: `L6828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6828) · [Before (L7168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7168)

```diff
-                   eN.Yr(!0)
+                   Gs.Qo(!0)
```

#### 711. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7177-L7178` → after: `L6837-L6838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6837-L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6837-L6838) · [Before (L7177-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7177-L7178)

```diff
-                   site: Vt.P,
-                   error: new Error(`a world-gen worker's load failed (${NN}): ${VN}`),
+                   site: cu.G,
+                   error: new Error(`a world-gen worker's load failed (${ss}): ${cs}`),
```

#### 712. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7191` → after: `L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6851) · [Before (L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7191)

```diff
-                 Yr: nN => {
+                 Qo: ws => {
```

#### 713. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7194` → after: `L6854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6854) · [Before (L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7194)

```diff
-                     ageMs: (0, yt.y)()
+                     ageMs: (0, eu.E)()
```

#### 714. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7200` → after: `L6860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6860) · [Before (L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7200)

```diff
-               (0, Zt.reportWorkerStartTimeout)(Vt.P, NN, bK)
+               (0, Du.reportWorkerStartTimeout)(cu.G, ss, FJ)
```

#### 715. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7215` → after: `L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6875) · [Before (L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7215)

```diff
-                 NN.rings.worker.writeWorkerRecord(eN, tN, ON, 0, VN, uN) || NN.crash(Vt.P, `a world-gen record of kind ${tN} did not fit the worker-in ring`)
+                 ss.rings.worker.writeWorkerRecord(Gs, us, ns, 0, cs, Es) || ss.crash(cu.G, `a world-gen record of kind ${us} did not fit the worker-in ring`)
```

#### 716. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7221` → after: `L6881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6881) · [Before (L7221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7221)

```diff
-             module: (0, pn.s)(),
+             module: (0, Sw.t)(),
```

#### 717. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7225` → after: `L6885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6885) · [Before (L7225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7225)

```diff
-               }, nN] = await Promise.all([eN.e(54).then((() => eN(58861))), Promise.resolve().then((() => eN(125))).then((NN => {
+               }, ws] = await Promise.all([Gs.e(54).then((() => Gs(58500))), Promise.resolve().then((() => Gs(100))).then((ss => {
```

#### 718. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7233-L7234` → after: `L6893-L6894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6893-L6894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6893-L6894) · [Before (L7233-L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7233-L7234)

```diff
-                 count: (0, Oe.c)(nN),
-                 maxKeptLightStates: nN || (0, te.l)() ? 1 : void 0
+                 count: (0, nG.f)(ws),
+                 maxKeptLightStates: ws || (0, uG.i)() ? 1 : void 0
```

#### 719. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7238-L7239` → after: `L6898-L6899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6898-L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6898-L6899) · [Before (L7238-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7238-L7239)

```diff
-               (0, DO.j)(), Xd(NN, (() => {
-                 NN.rings.worker.writeWorkerRecord(eN, tN, ON, VN, uN, KN) || NN.crash(Vt.z, `a meshing record of kind ${tN} did not fit the worker-in ring`)
+               (0, hn.n)(), lZ(ss, (() => {
+                 ss.rings.worker.writeWorkerRecord(Gs, us, ns, cs, Es, Ks) || ss.crash(cu.r, `a meshing record of kind ${us} did not fit the worker-in ring`)
```

#### 720. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7243` → after: `L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6903) · [Before (L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7243)

```diff
-               (0, Zt.reportWorkerLost)(Vt.z, NN, bK)
+               (0, Du.reportWorkerLost)(cu.r, ss, FJ)
```

#### 721. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7249` → after: `L6909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6909) · [Before (L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7249)

```diff
-               (0, Zt.reportWorkerStartTimeout)(Vt.z, NN, bK)
+               (0, Du.reportWorkerStartTimeout)(cu.r, ss, FJ)
```

#### 722. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7261` → after: `L6921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6921) · [Before (L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7261)

```diff
-                 NN.crash(Vt.z, void 0 === eN ? nN : new Error(nN, {
+                 ss.crash(cu.r, void 0 === Gs ? ws : new Error(ws, {
```

#### 723. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7266` → after: `L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6926) · [Before (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7266)

```diff
-                 site: Vt.z,
+                 site: cu.r,
```

#### 724. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7272` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6932) · [Before (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7272)

```diff
-         const tn = (0, vV.n)(Ne.clientSideServerUrls.staticUrl, {
+         const Ew = (0, Rc.i)(sG.clientSideServerUrls.staticUrl, {
```

#### 725. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7283` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6943) · [Before (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7283)

```diff
-               return null !== (nN = null === (eN = hr()) || void 0 === eN ? void 0 : eN.modelUrl(NN)) && void 0 !== nN ? nN : null
+               return null !== (ws = null === (Gs = qo()) || void 0 === Gs ? void 0 : Gs.modelUrl(ss)) && void 0 !== ws ? ws : null
```

#### 726. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7289` → after: `L6949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6949) · [Before (L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7289)

```diff
-               return null !== (tN = null === (ON = nN()) || void 0 === ON ? void 0 : ON.drawnUrl(eN)) && void 0 !== tN ? tN : NN.url(eN)
+               return null !== (us = null === (ns = ws()) || void 0 === ns ? void 0 : ns.drawnUrl(Gs)) && void 0 !== us ? us : ss.url(Gs)
```

#### 727. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7291` → after: `L6951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6951) · [Before (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7291)

```diff
-             return (0, DV.l)((0, wV.n)(tN), eN)
+             return (0, Sc.i)((0, yc.l)(us), Gs)
```

#### 728. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7293-L7294` → after: `L6953-L6954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6953-L6954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6953-L6954) · [Before (L7293-L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7293-L7294)

```diff
-           Vn = new wV.f(On, (NN => {
-             console.warn(`${Eu} image ${NN.key.kind}:${NN.key.index}:${NN.key.word} failed`, NN.error)
+           Kw = new yc.e(Jw, (ss => {
+             console.warn(`${NE} image ${ss.key.kind}:${ss.key.index}:${ss.key.word} failed`, ss.error)
```

#### 729. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7297` → after: `L6957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6957) · [Before (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7297)

```diff
-           void 0 === nN ? console.warn(`${Eu} ${NN}`) : Xr(NN, nN)
+           void 0 === ws ? console.warn(`${NE} ${ss}`) : Qo(ss, ws)
```

#### 730. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7299` → after: `L6959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6959) · [Before (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7299)

```diff
-         const un = new MV.l(tn, function(NN, nN) {
+         const jw = new hc.g(Ew, function(ss, ws) {
```

#### 731. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7322` → after: `L6982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6982) · [Before (L7322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7322)

```diff
-             KN = eN.e(56).then((() => eN(58866))).then((NN => {
+             Ks = Gs.e(56).then((() => Gs(58509))).then((ss => {
```

#### 732. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7335-L7336` → after: `L6995-L6996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6995-L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L6995-L6996) · [Before (L7335-L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7335-L7336)

```diff
-             return null !== (tN = null === eN || void 0 === eN ? void 0 : eN.build(NN, nN)) && void 0 !== tN ? tN : (0, IV.m)(NN, "the model workers did not load")
-           })).then((NN => null !== VN && (0, IV.g)(NN) ? VN.then((() => NN)) : NN))
+             return null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs.build(ss, ws)) && void 0 !== us ? us : (0, Wc.n)(ss, "the model workers did not load")
+           })).then((ss => null !== cs && (0, Wc.i)(ss) ? cs.then((() => ss)) : ss))
```

#### 733. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7353` → after: `L7013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7013) · [Before (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7353)

```diff
-             console.warn(`${Eu} the texture pack's model file ${NN} failed: the shipped one loads`, nN)
+             console.warn(`${NE} the texture pack's model file ${ss} failed: the shipped one loads`, ws)
```

#### 734. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7357` → after: `L7017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7017) · [Before (L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7357)

```diff
-         const Kn = new sV.c(SN);
+         const bw = new Ic.f(Vs);
```

#### 735. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7366` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7026) · [Before (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7366)

```diff
-             site: Vt.N,
+             site: cu.D,
```

#### 736. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7373` → after: `L7033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7033) · [Before (L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7373)

```diff
-           null !== NN && (NN || SN.isStopped || console.warn(`${Eu} the core refused the terrain textures: terrain draws untextured`), HH(SN))
+           null !== ss && (ss || Vs.isStopped || console.warn(`${NE} the core refused the terrain textures: terrain draws untextured`), jK(Vs))
```

#### 737. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7376` → after: `L7036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7036) · [Before (L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7376)

```diff
-           console.warn(`${Eu} ${NN}`, ...void 0 === nN ? [] : [nN])
+           console.warn(`${NE} ${ss}`, ...void 0 === ws ? [] : [ws])
```

#### 738. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7386` → after: `L7046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7046) · [Before (L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7386)

```diff
-               fN = !0, null === (NN = FN) || void 0 === NN || NN(), null === (nN = KN) || void 0 === nN || nN(), pV.c.setSettled(null), null !== GK && Kf.clear(GK)
+               Zs = !0, null === (ss = os) || void 0 === ss || ss(), null === (ws = Ks) || void 0 === ws || ws(), tc.d.setSettled(null), null !== zJ && Kb.clear(zJ)
```

#### 739. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7390` → after: `L7050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7050) · [Before (L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7390)

```diff
-             null !== FN && Promise.all([eN.e(265), eN.e(59)]).then((() => eN(58830))).then((eN => {
+             null !== os && Promise.all([Gs.e(265), Gs.e(59)]).then((() => Gs(58476))).then((Gs => {
```

#### 740. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7404` → after: `L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7064) · [Before (L7404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7404)

```diff
-                   (0, DV.j)(ON), uN.feed((() => async function(NN) {
+                   (0, Sc.h)(ns), Es.feed((() => async function(ss) {
```

#### 741. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7407-L7408` → after: `L7067-L7068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7067-L7068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7067-L7068) · [Before (L7407-L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7407-L7408)

```diff
-                   }(LN.assets))), (0, CV.m)(LN.files()), VN.refresh().then((NN => {
-                     null !== NN && console.info(`${Eu} texture pack models: ${NN.resent} of ${NN.delivered} files written again, ${NN.refetched} refetched`)
+                   }(xs.assets))), (0, Tc.l)(xs.files()), cs.refresh().then((ss => {
+                     null !== ss && console.info(`${NE} texture pack models: ${ss.resent} of ${ss.delivered} files written again, ${ss.refetched} refetched`)
```

#### 742. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7413` → after: `L7073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7073) · [Before (L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7413)

```diff
-                   (pV.c.setSettled({
+                   (tc.d.setSettled({
```

#### 743. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7417` → after: `L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7077) · [Before (L7417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7417)

```diff
-                     const tN = null === NN.gameSource && (0, bt.d)(NN.pack);
+                     const us = null === ss.gameSource && (0, yu.i)(ss.pack);
```

#### 744. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7419` → after: `L7079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7079) · [Before (L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7419)

```diff
-                     const ON = (0, wt.g)(nN.error),
+                     const ns = (0, ru.j)(ws.error),
```

#### 745. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7421` → after: `L7081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7081) · [Before (L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7421)

```diff
-                     HN.k.dr(wt.b, {
+                     bs.j.bo(ru.c, {
```

#### 746. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7429` → after: `L7089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7089) · [Before (L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7429)

```diff
-                       nN && NN && console.info(`${Eu} the texture pack's animations are in (${Object.keys(NN).length} files)`)
+                       ws && ss && console.info(`${NE} the texture pack's animations are in (${Object.keys(ss).length} files)`)
```

#### 747. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7434` → after: `L7094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7094) · [Before (L7434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7434)

```diff
-                   pV.c.setSettled(null)
+                   tc.d.setSettled(null)
```

#### 748. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7437` → after: `L7097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7097) · [Before (L7437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7437)

```diff
-                 maxTextureSize: () => Promise.resolve((0, et.nb)(document.createElement("canvas")))
+                 maxTextureSize: () => Promise.resolve((0, Gu.wb)(document.createElement("canvas")))
```

#### 749. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7441` → after: `L7101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7101) · [Before (L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7441)

```diff
-               console.warn(`${Eu} the texture pack's terrain didn't load: the built atlas stays`, NN)
+               console.warn(`${NE} the texture pack's terrain didn't load: the built atlas stays`, ss)
```

#### 750. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7449` → after: `L7109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7109) · [Before (L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7449)

```diff
-             (An ??= eN.e(74).then((() => eN(58869))).then((NN => {
+             (iw ??= Gs.e(74).then((() => Gs(58511))).then((ss => {
```

#### 751. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7457` → after: `L7117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7117) · [Before (L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7457)

```diff
-               SN.setTextureLayers(NN) || SN.isStopped || (console.warn(`${Eu} the core refused the texture names: textured Boxes draw textureNotFound`), Fn())
+               Vs.setTextureLayers(ss) || Vs.isStopped || (console.warn(`${NE} the core refused the texture names: textured Boxes draw textureNotFound`), Zw())
```

#### 752. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7465` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7125) · [Before (L7465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7465)

```diff
-                 console.warn(`${Eu} the texture names didn't load, so textured Boxes draw textureNotFound`, nN), Fn()
+                 console.warn(`${NE} the texture names didn't load, so textured Boxes draw textureNotFound`, ws), Zw()
```

#### 753. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7475-L7476` → after: `L7135-L7136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7135-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7135-L7136) · [Before (L7475-L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7475-L7476)

```diff
-             const HN = (0, et.S)(eN);
-             if (null === HN) return NN.crash(Wu, new Error(`this ${tN} build has no openRenderer`)), !1;
+             const bs = (0, Gu.$)(Gs);
+             if (null === bs) return ss.crash(AE, new Error(`this ${us} build has no openRenderer`)), !1;
```

#### 754. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7481-L7482` → after: `L7141-L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7141-L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7141-L7142) · [Before (L7481-L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7481-L7482)

```diff
-               const ON = null !== (fN = null === (rN = XK) || void 0 === rN ? void 0 : rN.pagePreviews()) && void 0 !== fN ? fN : null,
-                 KN = null !== (dN = null === (LN = XK) || void 0 === LN ? void 0 : LN.previewModule(eN)) && void 0 !== dN ? dN : null;
+               const ns = null !== (Zs = null === (Us = lJ) || void 0 === Us ? void 0 : Us.pagePreviews()) && void 0 !== Zs ? Zs : null,
+                 Ks = null !== (Ps = null === (xs = lJ) || void 0 === xs ? void 0 : xs.previewModule(Gs)) && void 0 !== Ps ? Ps : null;
```

#### 755. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7484-L7486` → after: `L7144-L7146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7144-L7146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7144-L7146) · [Before (L7484-L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7484-L7486)

```diff
-                 null === ON || void 0 === ON || ON.endSession(!1), FN = (0, se.h)().sampleCount, await (0, et.e)(nN, HN, uN, jr, FN, await VN), He.e.noteOpened();
-                 const NN = (0, et.j)(eN);
-                 null === NN && console.warn(`${Eu} this ${tN} build has no image registry: sky and model images won't show`), (0, GV.g)(NN)
+                 null === ns || void 0 === ns || ns.endSession(!1), os = (0, zG.g)().sampleCount, await (0, Gu.h)(ws, bs, Es, Po, os, await cs), KG.d.noteOpened();
+                 const ss = (0, Gu.n)(Gs);
+                 null === ss && console.warn(`${NE} this ${us} build has no image registry: sky and model images won't show`), (0, Oc.g)(ss)
```

#### 756. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7488-L7489` → after: `L7148-L7149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7148-L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7148-L7149) · [Before (L7488-L7489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7488-L7489)

```diff
-                 (0, aV.b)() && await (0, rn.h)();
-                 const eN = (0, aV.B)();
+                 (0, fc.b)() && await (0, Pw.m)();
+                 const Gs = (0, fc.F)();
```

#### 757. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7491-L7492` → after: `L7151-L7152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7151-L7152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7151-L7152) · [Before (L7491-L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7491-L7492)

```diff
-                   const nN = (0, Ot.j)(HN),
-                     tN = `${eN.why}${void 0===nN?"":` (${nN.message})`}`;
+                   const ws = (0, nu.m)(bs),
+                     us = `${Gs.why}${void 0===ws?"":` (${ws.message})`}`;
```

#### 758. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7495` → after: `L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7155) · [Before (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7495)

```diff
-                 FN = await ON.bindSession(KN, nN, (async NN => (0, et.x)(HN, Wu, uN, NN, jr, await VN)))
+                 os = await ns.bindSession(Ks, ws, (async ss => (0, Gu.C)(bs, AE, Es, ss, Po, await cs)))
```

#### 759. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7499-L7501` → after: `L7159-L7161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7159-L7161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7159-L7161) · [Before (L7499-L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7499-L7501)

```diff
-                 if (!EF || !(0, tt.i)(NN) || (0, aV.b)()) return !1;
-                 if (!(0, xn.i)()) return xn.w && (NN.message += rr), !1;
-                 return (0, xn.C)(), (0, Zt.reportGlOpenReload)(NN.message), dr(), Lr(`the renderer couldn't open (${NN.message})`), !0
+                 if (!Nj || !(0, uu.l)(ss) || (0, fc.b)()) return !1;
+                 if (!(0, vw.l)()) return vw.u && (ss.message += bo), !1;
+                 return (0, vw.y)(), (0, Du.reportGlOpenReload)(ss.message), oo(), Zo(`the renderer couldn't open (${ss.message})`), !0
```

#### 760. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7516` → after: `L7176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7176) · [Before (L7516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7516)

```diff
-                   return null !== (NN = ON.call(eN)) && void 0 !== NN ? NN : null
+                   return null !== (ss = ns.call(Gs)) && void 0 !== ss ? ss : null
```

#### 761. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7522` → after: `L7182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7182) · [Before (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7522)

```diff
-             return uF.boundAtMs = null !== (KN = (0, aV.F)()) && void 0 !== KN ? KN : BN, uF.indirectHangs = (0, aV.v)(), uF.restoresSkipped = (0, aV.G)(), console.info(`${Eu} ${tN} renderer bound at ${Math.round(BN)} ms`), !NN.isStopped
+             return Jj.boundAtMs = null !== (Ks = (0, fc.H)()) && void 0 !== Ks ? Ks : qs, Jj.indirectHangs = (0, fc.y)(), Jj.restoresSkipped = (0, fc.I)(), console.info(`${NE} ${us} renderer bound at ${Math.round(qs)} ms`), !ss.isStopped
```

#### 762. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7525-L7526` → after: `L7185-L7186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7185-L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7185-L7186) · [Before (L7525-L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7525-L7526)

```diff
-           runMid: NN => qF || hH ? Ue.Ib.Refused : SN.renderMid(NN),
-           midRefusal: NN => qF || hH ? rH : SN.midRefusal(NN),
+           runMid: ss => ij || QK ? VG.Ub.Refused : Vs.renderMid(ss),
+           midRefusal: ss => ij || QK ? ZK : Vs.midRefusal(ss),
```

#### 763. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7531` → after: `L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7191) · [Before (L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7531)

```diff
-           (0, kn.F)(jN);
+           (0, Vw.O)(ks);
```

#### 764. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7536` → after: `L7196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7196) · [Before (L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7536)

```diff
-               Mr: eN,
+               Ho: Gs,
```

#### 765. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7538` → after: `L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7198) · [Before (L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7538)

```diff
-                 (0, mt.x)(Ue.ob.Resize, 0, NN / eN, nN / eN, (0, mt.l)(eN))
+                 (0, fu.A)(VG.zb.Resize, 0, ss / Gs, ws / Gs, (0, fu.l)(Gs))
```

#### 766. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7541-L7542` → after: `L7201-L7202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7201-L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7201-L7202) · [Before (L7541-L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7541-L7542)

```diff
-                 const nN = (0, se.p)(NN);
-                 null !== nN && (0, mt.x)(Ue.ob.Resize, 0, nN.cssWidth, nN.cssHeight, (0, mt.l)(nN.renderScale))
+                 const ws = (0, zG.m)(ss);
+                 null !== ws && (0, fu.A)(VG.zb.Resize, 0, ws.cssWidth, ws.cssHeight, (0, fu.l)(ws.renderScale))
```

#### 767. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7549` → after: `L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7209) · [Before (L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7549)

```diff
-           VF = NN, eN.e(247).then((() => eN(37270))).then((nN => {
+           Ej = ss, Gs.e(247).then((() => Gs(37145))).then((ws => {
```

#### 768. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7562` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7222) · [Before (L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7562)

```diff
-                   "screenshot" === nN && null === VN ? await (0, UV.h)(NN, tN, ON) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
+                   "screenshot" === ws && null === cs ? await (0, pc.g)(ss, us, ns) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
```

#### 769. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7570` → after: `L7230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7230) · [Before (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7570)

```diff
-             console.warn(`${Eu} the developer tools didn't load: no captures this session`, NN)
+             console.warn(`${NE} the developer tools didn't load: no captures this session`, ss)
```

#### 770. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7572` → after: `L7232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7232) · [Before (L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7572)

```diff
-           const nN = "webgpu" === jN && null !== (Bn = null === LN || void 0 === LN || null === (jn = LN.adapter) || void 0 === jn ? void 0 : jn.vendor) && void 0 !== Bn ? Bn : null;
+           const ws = "webgpu" === ks && null !== (kw = null === xs || void 0 === xs || null === (Qw = xs.adapter) || void 0 === Qw ? void 0 : Qw.vendor) && void 0 !== kw ? kw : null;
```

#### 771. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7577` → after: `L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7237) · [Before (L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7577)

```diff
-             fallbackReason: null !== (Tn = null === LN || void 0 === LN ? void 0 : LN.reason) && void 0 !== Tn ? Tn : null,
+             fallbackReason: null !== (Mw = null === xs || void 0 === xs ? void 0 : xs.reason) && void 0 !== Mw ? Mw : null,
```

#### 772. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7581` → after: `L7241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7241) · [Before (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7581)

```diff
-             (0, DO.x)(jN, YN, nN)
+             (0, hn.D)(ks, ms, ws)
```

#### 773. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7583` → after: `L7243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7243) · [Before (L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7583)

```diff
-             (0, DO.B)(), console.error(`${Eu} the quality steps didn't start`, ON)
+             (0, hn.F)(), console.error(`${NE} the quality steps didn't start`, ns)
```

#### 774. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7590` → after: `L7250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7250) · [Before (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7590)

```diff
-         Rn && console.warn(`${Eu} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
+         Cw && console.warn(`${NE} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
```

#### 775. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7593` → after: `L7253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7253) · [Before (L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7593)

```diff
-           const ON = null !== (tN = null === NN || void 0 === NN ? void 0 : NN.reason) && void 0 !== tN ? tN : "none";
+           const ns = null !== (us = null === ss || void 0 === ss ? void 0 : ss.reason) && void 0 !== us ? us : "none";
```

#### 776. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7604-L7605` → after: `L7264-L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7264-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7264-L7265) · [Before (L7604-L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7604-L7605)

```diff
-         }(LN, (0, Fe.k)(), (0, re.h)());
-         if ((0, uO.n)("webgpuloss")) {
+         }(xs, (0, jG.j)(), (0, oG.h)());
+         if ((0, cn.p)("webgpuloss")) {
```

#### 777. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7609-L7610` → after: `L7269-L7270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7269-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7269-L7270) · [Before (L7609-L7610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7609-L7610)

```diff
-             reason: null !== (Yn = null === LN || void 0 === LN ? void 0 : LN.reason) && void 0 !== Yn ? Yn : null,
-             source: null !== (gn = null === LN || void 0 === LN ? void 0 : LN.source) && void 0 !== gn ? gn : null,
+             reason: null !== (gw = null === xs || void 0 === xs ? void 0 : xs.reason) && void 0 !== gw ? gw : null,
+             source: null !== (rw = null === xs || void 0 === xs ? void 0 : xs.source) && void 0 !== rw ? rw : null,
```

#### 778. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7614` → after: `L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7274) · [Before (L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7614)

```diff
-           (0, Lu.e)((nN => {
+           (0, xE.c)((ws => {
```

#### 779. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7619-L7620` → after: `L7279-L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7279-L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7279-L7280) · [Before (L7619-L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7619-L7620)

```diff
-         if (OH = (0, fn.g)(Zn ? SN : null, Zn && null !== (KN = null === (FN = XK) || void 0 === FN ? void 0 : FN.pagePreviews().cB) && void 0 !== KN ? KN : null, Xn, Xr), qF) return null;
-         if (WN.reserveAtJoin((0, JV.k)(null !== QN && void 0 !== QN ? QN : Yt.f)), SN.isStopped) return null;
+         if (cK = (0, Uw.e)(Fw ? Vs : null, Fw && null !== (Ks = null === (os = lJ) || void 0 === os ? void 0 : os.pagePreviews().zP) && void 0 !== Ks ? Ks : null, mw, Qo), ij) return null;
+         if (ds.reserveAtJoin((0, rc.m)(null !== vs && void 0 !== vs ? vs : lu.e)), Vs.isStopped) return null;
```

#### 780. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7622` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7282) · [Before (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7622)

```diff
-             const NN = (0, Ou.k)();
+             const ss = (0, EE.j)();
```

#### 781. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7637` → after: `L7297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7297) · [Before (L7637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7637)

```diff
-               if (RH++, CF.animationFrame(LH, "paced", mF), SN.writePendingInput(), (0, lN.c)(NN, Ir), Gr(!1, NN), null !== hF) try {
+               if (MK++, Hj.animationFrame(PK, "paced", Xj), Vs.writePendingInput(), (0, Ys.g)(ss, to), Fo(!1, ss), null !== Qj) try {
```

#### 782. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7644` → after: `L7304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7304) · [Before (L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7644)

```diff
-             vr(SN, mF, "budget", !0, "animationFrame") && (CF.animationFrame(LH, SN.lastFrameKind, mF), (0, Le.h)(SN.lastFrameKind) && nd() && (0, lN.c)(NN, Ir), Gr(mF && UF, NN), QF.frame(SN.lastFrameKind, mF && nd(), NN), aF.frame(SN.lastFrameKind, mF && nd()), (0, Le.e)(SN.las … [truncated]
+             So(Vs, Xj, "budget", !0, "animationFrame") && (Hj.animationFrame(PK, Vs.lastFrameKind, Xj), (0, UG.l)(Vs.lastFrameKind) && GZ() && (0, Ys.g)(ss, to), Fo(Xj && Lj, ss), pj.frame(Vs.lastFrameKind, Xj && GZ(), ss), aj.frame(Vs.lastFrameKind, Xj && GZ()), (0, UG.d)(Vs.las … [truncated]
```

#### 783. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7647` → after: `L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7307) · [Before (L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7647)

```diff
-             requestAnimationFrame(Gn), SN.warmBeforeJoin((0, OV.b)(null), Vt.r.Home)
+             requestAnimationFrame(Ow), Vs.warmBeforeJoin((0, Ec.c)(null), cu.o.Home)
```

#### 784. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7652-L7653` → after: `L7312-L7313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7312-L7313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7312-L7313) · [Before (L7652-L7653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7652-L7653)

```diff
-           }(NN, nN, zn.c.wasm_boot_after_matchmake_v1)
-         }(EF, jN) ? cn(): (0, Wn.j)(dK).then((() => {
+           }(ss, ws, Aw.b.wasm_boot_after_matchmake_v1)
+         }(Nj, ks) ? ew(): (0, Xw.f)(UJ).then((() => {
```

#### 785. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7663` → after: `L7323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7323) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7663)

```diff
-               console.info(`${PO} input ${nN} ${eN?"down":"up"} press ${tN} at ${performance.now().toFixed(1)}`)
+               console.info(`${fn} input ${ws} ${Gs?"down":"up"} press ${us} at ${performance.now().toFixed(1)}`)
```

#### 786. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7704` → after: `L7364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7364) · [Before (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7704)

```diff
-         console.warn(`${Eu} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, NN)
+         console.warn(`${NE} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, ss)
```

#### 787. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7719` → after: `L7379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7379) · [Before (L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7719)

```diff
-         if ((null === (tN = this.held) || void 0 === tN ? void 0 : tN.module) === NN && (0, ze.Ye)(this.held.files, nN)) return !1;
+         if ((null === (us = this.held) || void 0 === us ? void 0 : us.module) === ss && (0, AG.te)(this.held.files, ws)) return !1;
```

#### 788. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7735` → after: `L7395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7395) · [Before (L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7735)

```diff
-                 ("error" === NN[nN] ? console.error : console.warn)(`Animation for the texture pack: ${NN[nN+1]}: ${NN[nN+2]}`)
+                 ("error" === ss[ws] ? console.error : console.warn)(`Animation for the texture pack: ${ss[ws+1]}: ${ss[ws+2]}`)
```

#### 789. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7742-L7743` → after: `L7402-L7403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7402-L7403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7402-L7403) · [Before (L7742-L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7742-L7743)

```diff
-           const tN = (null !== (uN = this.deps.retryAfterMs) && void 0 !== uN ? uN : Ae)[eN];
-           return void 0 === tN || KN instanceof Nt || (0, qe.h)(NN) || setTimeout((() => {
+           const us = (null !== (Es = this.deps.retryAfterMs) && void 0 !== Es ? Es : iG)[Gs];
+           return void 0 === us || Ks instanceof su || (0, dG.m)(ss) || setTimeout((() => {
```

#### 790. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7750` → after: `L7410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7410) · [Before (L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7750)

```diff
-           return NN.GuN(nN)
+           return ss.iEs(ws)
```

#### 791. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7752` → after: `L7412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7412) · [Before (L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7752)

```diff
-           throw (0, qe.l)(NN, eN), eN
+           throw (0, dG.o)(ss, Gs), Gs
```

#### 792. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7760` → after: `L7420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7420) · [Before (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7760)

```diff
-         if (this.held = null, (null === nN || void 0 === nN ? void 0 : nN.module) === NN && !(0, qe.h)(NN)) try {
+         if (this.held = null, (null === ws || void 0 === ws ? void 0 : ws.module) === ss && !(0, dG.m)(ss)) try {
```

#### 793. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7765` → after: `L7425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7425) · [Before (L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7765)

```diff
-       compiler: Pe.e,
+       compiler: aG.c,
```

#### 794. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7781` → after: `L7441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7441) · [Before (L7781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7781)

```diff
-           } = await eN.e(139).then((() => eN(58810)));
+           } = await Gs.e(139).then((() => Gs(58448)));
```

#### 795. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7802` → after: `L7462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7462) · [Before (L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7802)

```diff
-       const fN = pV.c.rejoinHold();
+       const Zs = tc.d.rejoinHold();
```

#### 796. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7804` → after: `L7464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7464) · [Before (L7804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7804)

```diff
-       const rN = (0, yt.X)("wasm", Td);
+       const Us = (0, eu.fb)("wasm", kZ);
```

#### 797. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7812` → after: `L7472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7472) · [Before (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7812)

```diff
-           kind: "HV"
+           kind: "Kc"
```

#### 798. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7817` → after: `L7477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7477) · [Before (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7817)

```diff
-         if (LN = performance.now(), !HN()) jd(null !== (jN = null === (TN = NN.target.session) || void 0 === TN ? void 0 : TN.gameNameWithVariation) && void 0 !== jN ? jN : null);
+         if (xs = performance.now(), !bs()) qZ(null !== (ks = null === (Qs = ss.target.session) || void 0 === Qs ? void 0 : Qs.gameNameWithVariation) && void 0 !== ks ? ks : null);
```

#### 799. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7826` → after: `L7486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7486) · [Before (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7826)

```diff
-           CN(), NN || bN || null !== ZN && "ok" !== ZN || (bN = !0, (0, BN.I)("wasm_boot_wait", performance.now(), `${wN}:${nN()}:${(0,hN.p)()}`)), GN++;
+           Ts(), ss || zs || null !== Fs && "ok" !== Fs || (zs = !0, (0, qs.N)("wasm_boot_wait", performance.now(), `${ys}:${ws()}:${(0,Ms.j)()}`)), Os++;
```

#### 800. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7831` → after: `L7491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7491) · [Before (L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7831)

```diff
-         }(sK, vn.g), null === KN || void 0 === KN || KN.addEventListener("abort", fN, {
+         }(OJ, tw.h), null === Ks || void 0 === Ks || Ks.addEventListener("abort", Zs, {
```

#### 801. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7841` → after: `L7501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7501) · [Before (L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7841)

```diff
-             if (RN.d.markGameEngineConstructed(), iN) return;
+             if (ls.b.markGameEngineConstructed(), Ds) return;
```

#### 802. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7843-L7845` → after: `L7503-L7505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7503-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7503-L7505) · [Before (L7843-L7845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7843-L7845)

```diff
-             const tN = Math.max(NN, null !== (nN = YN) && void 0 !== nN ? nN : NN);
-             (0, XN.i)("ready", Math.max(0, (null !== (eN = gN) && void 0 !== eN ? eN : tN) - tN) / 1e3)
-           }(VN), HN() || (null !== gN && null !== JN ? (0, BN.I)("wasm_core_ready", JN) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), NN.target.session && kK(NN.target.session.gameNameWithVariation)), await tN, !eN() && !HN()) null ===  … [truncated]
+             const us = Math.max(ss, null !== (ws = ms) && void 0 !== ws ? ws : ss);
+             (0, Cs.h)("ready", Math.max(0, (null !== (Gs = gs) && void 0 !== Gs ? Gs : us) - us) / 1e3)
+           }(cs), bs() || (null !== gs && null !== rs ? (0, qs.N)("wasm_core_ready", rs) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), ss.target.session && VJ(ss.target.session.gameNameWithVariation)), await us, !Gs() && !bs()) null ===  … [truncated]
```

#### 803. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7847` → after: `L7507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7507) · [Before (L7847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7847)

```diff
-           kind: "HV"
+           kind: "Kc"
```

#### 804. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7862` → after: `L7522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7522) · [Before (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7862)

```diff
-             dN = null !== (nN = null === (eN = NN.session) || void 0 === eN ? void 0 : eN.gameNameWithVariation) && void 0 !== nN ? nN : null;
+             Ps = null !== (ws = null === (Gs = ss.session) || void 0 === Gs ? void 0 : Gs.gameNameWithVariation) && void 0 !== ws ? ws : null;
```

#### 805. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7868` → after: `L7528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7528) · [Before (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7868)

```diff
-             (0, ne.m)(rN, (0, ne.f)(ON))
+             (0, wG.o)(Us, (0, wG.g)(ns))
```

#### 806. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7877` → after: `L7537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7537) · [Before (L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7877)

```diff
-             if (nN.warmBeforeJoin((0, OV.b)(null !== (jN = null === (TN = NN.session) || void 0 === TN ? void 0 : TN.gameNameWithVariation) && void 0 !== jN ? jN : null), Vt.r.Play), NN.session && null !== OH) {
+             if (ws.warmBeforeJoin((0, Ec.c)(null !== (ks = null === (Qs = ss.session) || void 0 === Qs ? void 0 : Qs.gameNameWithVariation) && void 0 !== ks ? ks : null), cu.o.Play), ss.session && null !== cK) {
```

#### 807. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7879` → after: `L7539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7539) · [Before (L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7879)

```diff
-               if ((0, uO.n)("webgpuloss")) {
+               if ((0, cn.p)("webgpuloss")) {
```

#### 808. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7882` → after: `L7542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7542) · [Before (L7882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7882)

```diff
-                 (0, Lu.e)((NN => NN.noteWasmJoin(eN, nN, tN)))
+                 (0, xE.c)((ss => ss.noteWasmJoin(Gs, ws, us)))
```

#### 809. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7884` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7544) · [Before (L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7884)

```diff
-               if (null !== nN) throw new fn.e(nN)
+               if (null !== ws) throw new Uw.c(ws)
```

#### 810. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7888` → after: `L7548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7548) · [Before (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7888)

```diff
-             }] = await Lf(Promise.all([(0, xN.j)(nN), rf(NN), null === KN || void 0 === KN ? void 0 : KN(), nf()]), rN.signal), tN = NN.session, ON = tN ? {
+             }] = await Pb(Promise.all([(0, as.j)(ws), Zb(ss), null === Ks || void 0 === Ks ? void 0 : Ks(), Gb()]), Us.signal), us = ss.session, ns = us ? {
```

#### 811. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7904-L7905` → after: `L7564-L7565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7564-L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7564-L7565) · [Before (L7904-L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7904-L7905)

```diff
-                 if (!(NN instanceof nn.b)) return NN;
-                 if ("roomError" === NN.stage && null !== nF) return ff(new nn.b(NN.message, NN.stage, NN.code, nF), NN);
+                 if (!(ss instanceof uw.e)) return ss;
+                 if ("roomError" === ss.stage && null !== Gj) return ob(new uw.e(ss.message, ss.stage, ss.code, Gj), ss);
```

#### 812. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7907` → after: `L7567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7567) · [Before (L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7907)

```diff
-                 return void 0 === nN ? NN : ff(new nn.b(NN.message, NN.stage, nN.code, null, NN.socketOpened), NN)
+                 return void 0 === ws ? ss : ob(new uw.e(ss.message, ss.stage, ws.code, null, ss.socketOpened), ss)
```

#### 813. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7919-L7920` → after: `L7579-L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7579-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7579-L7580) · [Before (L7919-L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7919-L7920)

```diff
-                 game: null !== (eN = null === ON || void 0 === ON ? void 0 : ON.gameNameWithVariation) && void 0 !== eN ? eN : NN.roomName,
-                 lobby: String(null !== VN && void 0 !== VN ? VN : null),
+                 game: null !== (Gs = null === ns || void 0 === ns ? void 0 : ns.gameNameWithVariation) && void 0 !== Gs ? Gs : ss.roomName,
+                 lobby: String(null !== cs && void 0 !== cs ? cs : null),
```

#### 814. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7922` → after: `L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7582) · [Before (L7922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7922)

```diff
-                 postCookies: null !== (tN = NN.postCookies) && void 0 !== tN ? tN : null
+                 postCookies: null !== (us = ss.postCookies) && void 0 !== us ? us : null
```

#### 815. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7930` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7590) · [Before (L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7930)

```diff
-                 game: null !== (RN = null === (XN = NN.session) || void 0 === XN ? void 0 : XN.gameNameWithVariation) && void 0 !== RN ? RN : "",
+                 game: null !== (ls = null === (Cs = ss.session) || void 0 === Cs ? void 0 : Cs.gameNameWithVariation) && void 0 !== ls ? ls : "",
```

#### 816. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7932` → after: `L7592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7592) · [Before (L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7932)

```diff
-                 rejoinedAt: HN ? dN : null,
+                 rejoinedAt: bs ? Ps : null,
```

#### 817. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7974` → after: `L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7634) · [Before (L7974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7974)

```diff
-                           console.warn(`${Eu} the held seat of a game left while it reconnected couldn't be released`, ON)
+                           console.warn(`${NE} the held seat of a game left while it reconnected couldn't be released`, ns)
```

#### 818. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7979` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7639) · [Before (L7979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7979)

```diff
-                     Rk: NN => {
+                     KV: ss => {
```

#### 819. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7998-L7999` → after: `L7658-L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7658-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7658-L7659) · [Before (L7998-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L7998-L7999)

```diff
-                         console.warn(`${Eu} gave up reconnecting (${eN.reason}, ${eN.attempts} attempts)`, eN.lastError), (0, Zt.reportReconnectGaveUp)(eN, bK);
-                         const VN = null !== (tN = null === (ON = vH) || void 0 === ON ? void 0 : ON.rejoin) && void 0 !== tN ? tN : null;
+                         console.warn(`${NE} gave up reconnecting (${Gs.reason}, ${Gs.attempts} attempts)`, Gs.lastError), (0, Du.reportReconnectGaveUp)(Gs, FJ);
+                         const cs = null !== (us = null === (ns = tK) || void 0 === ns ? void 0 : ns.rejoin) && void 0 !== us ? us : null;
```

#### 820. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8018-L8020` → after: `L7678-L7680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7678-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7678-L7680) · [Before (L8018-L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8018-L8020)

```diff
-               }(FN, NN.endpoint), performance.mark(nu.g), null === (YN = YF) || void 0 === YN || YN.joined(), null === (gN = gF) || void 0 === gN || gN.joined(), (0, BN.I)("wasm_joined", dN), MF.reach("joined", dN), nN.warmBeforeJoin(new Uint32Array, Vt.r.Joined), setTimeout((()  … [truncated]
-                 sH === FN && (0, BN.q)()
-               }), 0), uf(), console.info(`${Eu} joined ${NN.roomName} as ${FN.seat.sessionId} at ${Math.round(performance.now())} ms`);
+               }(os, ss.endpoint), performance.mark(uE.e), null === (ms = Cj) || void 0 === ms || ms.joined(), null === (gs = mj) || void 0 === gs || gs.joined(), (0, qs.N)("wasm_joined", Ps), Tj.reach("joined", Ps), ws.warmBeforeJoin(new Uint32Array, cu.o.Joined), setTimeout((()  … [truncated]
+                 OK === os && (0, qs.o)()
+               }), 0), Jb(), console.info(`${NE} joined ${ss.roomName} as ${os.seat.sessionId} at ${Math.round(performance.now())} ms`);
```

#### 821. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8041` → after: `L7701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7701) · [Before (L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8041)

```diff
-           kind: "HV"
+           kind: "Kc"
```

#### 822. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8047` → after: `L7707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7707) · [Before (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8047)

```diff
-             console.warn(`${Eu} the cached traffic code could not be dropped`, NN)
+             console.warn(`${NE} the cached traffic code could not be dropped`, ss)
```

#### 823. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8051` → after: `L7711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7711) · [Before (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8051)

```diff
-         if (oN instanceof fn.e) return eN(oN, performance.now() - LN), {
+         if (Bs instanceof Uw.c) return Gs(Bs, performance.now() - xs), {
```

#### 824. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8056` → after: `L7716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7716) · [Before (L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8056)

```diff
-         const NN = oN instanceof nn.b && oN.code === tN.b.outdatedVersion.code,
+         const ss = Bs instanceof uw.e && Bs.code === us.e.outdatedVersion.code,
```

#### 825. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8074` → after: `L7734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7734) · [Before (L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8074)

```diff
-         dN || rN.end(), pV.c.releaseHold(fN);
+         Ps || Us.end(), tc.d.releaseHold(Zs);
```

#### 826. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8095` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7755) · [Before (L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8095)

```diff
-           tN((0, ne.f)(nN))
+           us((0, wG.g)(ws))
```

#### 827. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8116` → after: `L7776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7776) · [Before (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8116)

```diff
-       }(), null === DK || DK.left) || (DK.left = !0, null === (ON = (0, xN.i)()) || void 0 === ON || ON.socketLeft(), (0, dN.q)({
+       }(), null === hJ || hJ.left) || (hJ.left = !0, null === (ns = (0, as.h)()) || void 0 === ns || ns.socketLeft(), (0, Ps.q)({
```

#### 828. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8119` → after: `L7779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7779) · [Before (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8119)

```diff
-       oH && (0, ne.m)(oH, new DOMException("the join was left", "AbortError")), wf(null !== NN), null === (eN = OH) || void 0 === eN || eN.leave();
+       eK && (0, wG.o)(eK, new DOMException("the join was left", "AbortError")), rb(null !== ss), null === (Gs = cK) || void 0 === Gs || Gs.leave();
```

#### 829. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8121` → after: `L7781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7781) · [Before (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8121)

```diff
-       null !== NN && pV.c.setGame(NN.game), Yf(null, null !== (tN = null === NN || void 0 === NN ? void 0 : NN.controller) && void 0 !== tN ? tN : null), null === VN || void 0 === VN || VN.leave(), null === NN && (Rf = !0, Xf()), Jf(0), (0, mn.e)()
+       null !== ss && tc.d.setGame(ss.game), Cb(null, null !== (us = null === ss || void 0 === ss ? void 0 : ss.controller) && void 0 !== us ? us : null), null === cs || void 0 === cs || cs.leave(), null === ss && (Mb = !0, lb()), gb(0), (0, Nw.h)()
```

#### 830. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8125` → after: `L7785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7785) · [Before (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8125)

```diff
-       return null !== gK && 0 !== (gK.headerWord(Qe.F.LoadSteps) & Qe.S.PlayerBound) && ed() && !QF.isShown()
+       return null !== mJ && 0 !== (mJ.headerWord(LG.L.LoadSteps) & LG.Y.PlayerBound) && uZ() && !pj.isShown()
```

#### 831. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8131` → after: `L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7791) · [Before (L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8131)

```diff
-       return (0, ft.o)(NN, nN - WH, nN - zH)
+       return (0, bu.g)(ss, ws - AK, ws - dK)
```

#### 832. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8141` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7801) · [Before (L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8141)

```diff
-       null !== nN && nN !== oH && (lF = document.hidden), null === NN ? xF.end() : null === sH && xF.join(Tf), sH = NN, oH = nN, SF.joined(NN), null === sH && null === oH || (Rf = !1), null === sH && null === oH && pV.c.setGame(void 0)
+       null !== ws && ws !== eK && (vj = document.hidden), null === ss ? Yj.end() : null === OK && Yj.join(kb), OK = ss, eK = ws, Wj.joined(ss), null === OK && null === eK || (Mb = !1), null === OK && null === eK && tc.d.setGame(void 0)
```

#### 833. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8150` → after: `L7810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7810) · [Before (L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8150)

```diff
-       return null !== LK && !qF && null !== nN && !nN.isStopped && (!!LK(nn.f, 0, (0, nn.z)(NN)) && (gH = !0, 0 === NN || hH || vr(nN, !1, "all"), !0))
+       return null !== PJ && !ij && null !== ws && !ws.isStopped && (!!PJ(uw.l, 0, (0, uw.C)(ss)) && (mK = !0, 0 === ss || QK || So(ws, !1, "all"), !0))
```

#### 834. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8155-L8156` → after: `L7815-L7816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7815-L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7815-L7816) · [Before (L8155-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8155-L8156)

```diff
-       arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, yt.g)();
-       const eN = null !== (NN = null === (nN = vH) || void 0 === nN ? void 0 : nN.overflow) && void 0 !== NN ? NN : null;
+       arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, eu.f)();
+       const Gs = null !== (ss = null === (ws = tK) || void 0 === ws ? void 0 : ws.overflow) && void 0 !== ss ? ss : null;
```

#### 835. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8165` → after: `L7825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7825) · [Before (L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8165)

```diff
-       console.warn(`${Eu} the event buffer refused records in ${nN} frames (categories ${NN})`), qF || (null !== vH ? Gf(vH, NN, nN) : null !== oH && function(NN, nN, eN) {
+       console.warn(`${NE} the event buffer refused records in ${ws} frames (categories ${ss})`), ij || (null !== tK ? Fb(tK, ss, ws) : null !== eK && function(ss, ws, Gs) {
```

#### 836. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8168-L8169` → after: `L7828-L7829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7828-L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7828-L7829) · [Before (L8168-L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8168-L8169)

```diff
-           return null === NN ? "drop" : NN.activated ? "keep" : 0 !== (nN & Qe.u.NetSession) ? "fail" : "drop"
-         }((null === (tN = mH) || void 0 === tN ? void 0 : tN.join) === NN ? mH : null, nN);
+           return null === ss ? "drop" : ss.activated ? "keep" : 0 !== (ws & LG.z.NetSession) ? "fail" : "drop"
+         }((null === (us = XK) || void 0 === us ? void 0 : us.join) === ss ? XK : null, ws);
```

#### 837. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8173` → after: `L7833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7833) · [Before (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8173)

```diff
-         } : "fail" === ON && (0, ne.m)(NN, new Error("the join's net session was lost to an event overflow"))
+         } : "fail" === ns && (0, wG.o)(ss, new Error("the join's net session was lost to an event overflow"))
```

#### 838. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8186` → after: `L7846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7846) · [Before (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8186)

```diff
-         if (0 === (NN & Qe.u.NetSession)) return "none";
+         if (0 === (ss & LG.z.NetSession)) return "none";
```

#### 839. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8213` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7873) · [Before (L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8213)

```diff
-         "landingPage" === nN ? (null === eN || void 0 === eN || eN.stopWorkers(), null === tN || void 0 === tN || tN.stopWorker(), null === ON || void 0 === ON || ON.stopWorkers()) : ((0, dn.k)(nN) || "inGame" === nN) && (null === eN || void 0 === eN || eN.restartWorkers(), null  … [truncated]
+         "landingPage" === ws ? (null === Gs || void 0 === Gs || Gs.stopWorkers(), null === us || void 0 === us || us.stopWorker(), null === ns || void 0 === ns || ns.stopWorkers()) : ((0, xw.l)(ws) || "inGame" === ws) && (null === Gs || void 0 === Gs || Gs.restartWorkers(), null  … [truncated]
```

#### 840. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8218` → after: `L7878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7878) · [Before (L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8218)

```diff
-       }, dn.d.get("gameState"))
+       }, xw.e.get("gameState"))
```

#### 841. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8221` → after: `L7881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7881) · [Before (L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8221)

```diff
-     function of(NN) {
+     function Ob(ss) {
```

#### 842. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8232` → after: `L7892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7892) · [Before (L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8232)

```diff
-         tN = null !== (nN = NN.joinOptions.lobbyName) && void 0 !== nN ? nN : null;
+         us = null !== (ws = ss.joinOptions.lobbyName) && void 0 !== ws ? ws : null;
```

#### 843. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8239` → after: `L7899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7899) · [Before (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8239)

```diff
-       return eN.e(139).then((() => eN(58810))).then((NN => {
+       return Gs.e(139).then((() => Gs(58448))).then((ss => {
```

#### 844. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8245` → after: `L7905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7905) · [Before (L8245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8245)

```diff
-         console.warn(`${Eu} the cached traffic code could not be dropped`, NN)
+         console.warn(`${NE} the cached traffic code could not be dropped`, ss)
```

#### 845. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8265-L8266` → after: `L7925-L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7925-L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7925-L7926) · [Before (L8265-L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8265-L8266)

```diff
-       const dN = (0, Nn.i)(nN, (0, VV.d)(NN));
-       if (console.info(`${Eu} the game's connection closed with code ${nN} (${null!==(uN=dN.name)&&void 0!==uN?uN:"unrecognised"})`), nN === tN.b.gameOrPluginKick.code || KN || (0, Zt.reportDisconnect)(dN, bK, {
+       const Ps = (0, Gw.d)(ws, (0, Jc.i)(ss));
+       if (console.info(`${NE} the game's connection closed with code ${ws} (${null!==(Es=Ps.name)&&void 0!==Es?Es:"unrecognised"})`), ws === us.e.gameOrPluginKick.code || Ks || (0, Du.reportDisconnect)(Ps, FJ, {
```

#### 846. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8272` → after: `L7932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7932) · [Before (L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8272)

```diff
-           eN = new Error(`the game's connection closed with code ${nN}`),
+           Gs = new Error(`the game's connection closed with code ${ws}`),
```

#### 847. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8284` → after: `L7944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7944) · [Before (L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8284)

```diff
-       const LN = dN.canReconnect ? FN : null,
+       const xs = Ps.canReconnect ? os : null,
```

#### 848. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8296` → after: `L7956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7956) · [Before (L8296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8296)

```diff
-       pV.c.unwantedLeave(eN && null !== nN && 0 === AH.size), null === (ON = qH) || void 0 === ON || ON.abort();
+       tc.d.unwantedLeave(Gs && null !== ws && 0 === sj.size), null === (ns = iK) || void 0 === ns || ns.abort();
```

#### 849. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8303` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7963) · [Before (L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8303)

```diff
-         const nN = NN.code === tN.b.roomOutOfMemory.code;
+         const ws = ss.code === us.e.roomOutOfMemory.code;
```

#### 850. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8305` → after: `L7965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7965) · [Before (L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8305)

```diff
-         const eN = new be.c(ft.e, (() => {
+         const Gs = new yG.d(bu.c, (() => {
```

#### 851. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8326-L8328` → after: `L7986-L7988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR7986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L7986-L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L7986-L7988) · [Before (L8326-L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8326-L8328)

```diff
-           console.error(`${Eu} an unwanted-leave listener threw`, FN)
-         } else sn((0, wn.j)(NN, null !== KN, eN), uN.signal).then((nN => {
-           nN && (null !== KN ? KN() : NN.requiresRefresh && (0, rn.e)())
+           console.error(`${NE} an unwanted-leave listener threw`, os)
+         } else Iw((0, yw.k)(ss, null !== Ks, Gs), Es.signal).then((ws => {
+           ws && (null !== Ks ? Ks() : ss.requiresRefresh && (0, Pw.i)())
```

#### 852. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8362` → after: `L8022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8022) · [Before (L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8362)

```diff
-           aux: Ue.ec.AdEnd,
+           aux: VG.qc.AdEnd,
```

#### 853. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8391` → after: `L8051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8051) · [Before (L8391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8391)

```diff
-       if (NN.readyState === WebSocket.CLOSING || NN.readyState === WebSocket.CLOSED) return console.warn(`${Eu} a closing or closed socket can't be attached`), null;
+       if (ss.readyState === WebSocket.CLOSING || ss.readyState === WebSocket.CLOSED) return console.warn(`${NE} a closing or closed socket can't be attached`), null;
```

#### 854. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8393-L8395` → after: `L8053-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8053-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8053-L8055) · [Before (L8393-L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8393-L8395)

```diff
-       if (!ON || ON.isStopped) return console.warn(`${Eu} no core is running to attach a socket to`), NN.close(), null;
-       if (null === (0, xN.i)()) return console.warn(`${Eu} the game has not started to attach a socket to`), NN.close(), null;
-       if (FH > Ue.v) return console.warn(`${Eu} this core has attached all the sockets it can; reload to play on`), NN.close(), null;
+       if (!ns || ns.isStopped) return console.warn(`${NE} no core is running to attach a socket to`), ss.close(), null;
+       if (null === (0, as.h)()) return console.warn(`${NE} the game has not started to attach a socket to`), ss.close(), null;
+       if (bK > VG.w) return console.warn(`${NE} this core has attached all the sockets it can; reload to play on`), ss.close(), null;
```

#### 855. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8399` → after: `L8059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8059) · [Before (L8399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8399)

```diff
-       if (!Vr(ON, "open", VN, tN ? Ue.ac.Resume : 0)) return NN.close(), null;
+       if (!no(ns, "open", cs, us ? VG.mc.Resume : 0)) return ss.close(), null;
```

#### 856. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8427` → after: `L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8087) · [Before (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8427)

```diff
-             uN.heard(), KN.token = null !== (nN = (0, Xt.c)(eN)) && void 0 !== nN ? nN : KN.token,
+             Es.heard(), Ks.token = null !== (ws = (0, Mu.c)(Gs)) && void 0 !== ws ? ws : Ks.token,
```

#### 857. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8430` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8090) · [Before (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8430)

```diff
-                   NN.rings.net.writeFrame(nN, eN) || NN.crash(Vt.B, `a socket frame of ${eN.byteLength} bytes did not fit the net-in ring`)
+                   ss.rings.net.writeFrame(ws, Gs) || ss.crash(cu.u, `a socket frame of ${Gs.byteLength} bytes did not fit the net-in ring`)
```

#### 858. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8439` → after: `L8099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8099) · [Before (L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8439)

```diff
-           tN || (0, BN.I)("wasm_socket_open", performance.now());
+           us || (0, qs.N)("wasm_socket_open", performance.now());
```

#### 859. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8449` → after: `L8109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8109) · [Before (L8449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8449)

```diff
-       return NN.addEventListener("message", HN), NN.addEventListener("open", FN), NN.addEventListener("close", fN), DK = KN, null === (nN = (0, xN.i)()) || void 0 === nN || nN.socketAttached(VN), (0, dN.q)({
+       return ss.addEventListener("message", bs), ss.addEventListener("open", os), ss.addEventListener("close", Zs), hJ = Ks, null === (ws = (0, as.h)()) || void 0 === ws || ws.socketAttached(cs), (0, Ps.q)({
```

#### 860. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8473-L8474` → after: `L8133-L8134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8133-L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8133-L8134) · [Before (L8473-L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8473-L8474)

```diff
-         token: `${tN.roomId}:${nN.token}`
-       }), Vr(NN, "close", nN.conn), null === (eN = (0, xN.i)()) || void 0 === eN || eN.socketDetached(nN.conn), !0
+         token: `${us.roomId}:${ws.token}`
+       }), no(ss, "close", ws.conn), null === (Gs = (0, as.h)()) || void 0 === Gs || Gs.socketDetached(ws.conn), !0
```

#### 861. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8488-L8489` → after: `L8148-L8149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8148-L8149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8148-L8149) · [Before (L8488-L8489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8488-L8489)

```diff
-       if (!Vr(NN, "close", nN.conn, Ue.z.Held)) return !0;
-       console.warn(`${Eu} the game's connection ${ON?"went silent":`dropped with code ${eN}`}, holding it`);
+       if (!no(ss, "close", ws.conn, VG.E.Held)) return !0;
+       console.warn(`${NE} the game's connection ${ns?"went silent":`dropped with code ${Gs}`}, holding it`);
```

#### 862. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8495` → after: `L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8155) · [Before (L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8495)

```diff
-       return (0, Zt.reportDisconnect)((0, Nn.i)(eN), bK, fN, ON ? "silent" : void 0), uN.heldConn = nN.conn, uN.dropCode = eN, uN.pendingHold = {
+       return (0, Du.reportDisconnect)((0, Gw.d)(Gs), FJ, Zs, ns ? "silent" : void 0), Es.heldConn = ws.conn, Es.dropCode = Gs, Es.pendingHold = {
```

#### 863. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8497` → after: `L8157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8157) · [Before (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8497)

```diff
-         token: `${uN.roomId}:${KN}`
+         token: `${Es.roomId}:${Ks}`
```

#### 864. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8505` → after: `L8165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8165) · [Before (L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8505)

```diff
-       return null === eN || null === ON || qF || NN.left || ON.conn !== NN.conn || null === VN || "" === VN ? null : (0, tN.e)(nN) && eN.resume.canHoldSeat() ? {
+       return null === Gs || null === ns || ij || ss.left || ns.conn !== ss.conn || null === cs || "" === cs ? null : (0, us.k)(ws) && Gs.resume.canHoldSeat() ? {
```

#### 865. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8515` → after: `L8175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8175) · [Before (L8515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8515)

```diff
-       null === (eN = (0, xN.i)()) || void 0 === eN || eN.closeGame(NN), (0, zV.c)().close(NN), nN || (0, dN.q)({
+       null === (Gs = (0, as.h)()) || void 0 === Gs || Gs.closeGame(ss), (0, ic.e)().close(ss), ws || (0, Ps.q)({
```

#### 866. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8523-L8524` → after: `L8183-L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8183-L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8183-L8184) · [Before (L8523-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8523-L8524)

```diff
-       const nN = (0, xN.i)();
-       qF || null === nN || nN.Rk(NN) ? aH = null : performance.now() - JH.pause >= HK && (JH.pause = performance.now(), console.warn(`${Eu} the cmd ring had no room for SetPaused(${NN}): written before the next frame`))
+       const ws = (0, as.h)();
+       ij || null === ws || ws.KV(ss) ? aK = null : performance.now() - gK.pause >= jJ && (gK.pause = performance.now(), console.warn(`${NE} the cmd ring had no room for SetPaused(${ss}): written before the next frame`))
```

#### 867. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8537` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8197) · [Before (L8537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8537)

```diff
-       NN.heldConn = 0, NN.pendingHold = null, IH === NN && (IH = null), "left" === nN ? NN.resume.leave() : NN.resume.dispose(), 0 === xH || (null === (eN = DK) || void 0 === eN ? void 0 : eN.conn) !== xH || "left" === nN && (null === (tN = sH) || void 0 === tN ? void 0 : tN.conn … [truncated]
+       ss.heldConn = 0, ss.pendingHold = null, RK === ss && (RK = null), "left" === ws ? ss.resume.leave() : ss.resume.dispose(), 0 === YK || (null === (Gs = hJ) || void 0 === Gs ? void 0 : Gs.conn) !== YK || "left" === ws && (null === (us = OK) || void 0 === us ? void 0 : us.conn … [truncated]
```

#### 868. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8566` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8226) · [Before (L8566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8566)

```diff
-       (null === eN || void 0 === eN ? void 0 : eN.conn) === NN && (eN.left = !0, null === (nN = (0, xN.i)()) || void 0 === nN || nN.socketLeft(), (0, dN.q)({
+       (null === Gs || void 0 === Gs ? void 0 : Gs.conn) === ss && (Gs.left = !0, null === (ws = (0, as.h)()) || void 0 === ws || ws.socketLeft(), (0, Ps.q)({
```

#### 869. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8570` → after: `L8230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8230) · [Before (L8570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8570)

```diff
-       }), nn.d) : af())
+       }), uw.h) : vb())
```

#### 870. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8580` → after: `L8240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8240) · [Before (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8580)

```diff
-         ON = "open" === nN ? VN.writeOpen(eN, tN) : VN.writeClose(eN, tN), ON || NN.crash(Vt.B, `a socket ${nN} did not fit the net-in ring`)
+         ns = "open" === ws ? cs.writeOpen(Gs, us) : cs.writeClose(Gs, us), ns || ss.crash(cu.u, `a socket ${ws} did not fit the net-in ring`)
```

#### 871. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8595` → after: `L8255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8255) · [Before (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8595)

```diff
-       return (0, et.l)(NN) && (0, et.o)(NN)
+       return (0, Gu.q)(ss) && (0, Gu.u)(ss)
```

#### 872. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8600-L8603` → after: `L8260-L8263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8260-L8263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8260-L8263) · [Before (L8600-L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8600-L8603)

```diff
-       const eN = (0, et.o)(NN),
-         tN = eN ? (0, et.lb)() : "",
-         ON = nN || (0, et.db)(tN) ? "blockedAfterLoss" : eN ? "noContext" : "unsupported",
-         VN = `No WebGPU or WebGL2, and WebGL1 lacks ${NN.missing.join(", ")}`;
+       const Gs = (0, Gu.u)(ss),
+         us = Gs ? (0, Gu.ub)() : "",
+         ns = ws || (0, Gu.jb)(us) ? "blockedAfterLoss" : Gs ? "noContext" : "unsupported",
+         cs = `No WebGPU or WebGL2, and WebGL1 lacks ${ss.missing.join(", ")}`;
```

#### 873. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8606` → after: `L8266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8266) · [Before (L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8606)

```diff
-         detail: "" === tN ? VN : `${VN}; ${tN}`,
+         detail: "" === us ? cs : `${cs}; ${us}`,
```

#### 874. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8619` → after: `L8279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8279) · [Before (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8619)

```diff
-         console.warn(`${Eu} stopping before the reload threw`, NN)
+         console.warn(`${NE} stopping before the reload threw`, ss)
```

#### 875. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8624` → after: `L8284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8284) · [Before (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8624)

```diff
-       console.warn(`${Eu} ${NN}: reloading once more onto the wasm client`), (0, aV.l)(), (0, Zt.flushCrashReports)(rn.b).then(rn.e, rn.e)
+       console.warn(`${NE} ${ss}: reloading once more onto the wasm client`), (0, fc.p)(), (0, Du.flushCrashReports)(Pw.c).then(Pw.i, Pw.i)
```

#### 876. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8628` → after: `L8288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8288) · [Before (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8628)

```diff
-       return EF && "address" !== xn.q.reason
+       return Nj && "address" !== vw.o.reason
```

#### 877. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8641` → after: `L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8301) · [Before (L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8641)

```diff
-       return null !== (NN = null === (nN = iK) || void 0 === nN || null === (eN = nN.textures) || void 0 === eN ? void 0 : eN.files()) && void 0 !== NN ? NN : null
+       return null !== (ss = null === (ws = rJ) || void 0 === ws || null === (Gs = ws.textures) || void 0 === Gs ? void 0 : Gs.files()) && void 0 !== ss ? ss : null
```

#### 878. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8646` → after: `L8306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8306) · [Before (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8646)

```diff
-         null !== nN && Promise.all([Promise.all([eN.e(265), eN.e(59)]).then((() => eN(58846))), (0, aV.I)()]).then((NN => {
+         null !== ws && Promise.all([Promise.all([Gs.e(265), Gs.e(59)]).then((() => Gs(58485))), (0, fc.K)()]).then((ss => {
```

#### 879. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8650-L8652` → after: `L8310-L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8310-L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8310-L8312) · [Before (L8650-L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8650-L8652)

```diff
-           const ON = null === tN || (0, et.l)(tN) ? "webgl" : tN.backend;
-           eN(nN, DV.h, ON, (NN => {
-             DV.h.setPageFiles(NN)
+           const ns = null === us || (0, Gu.q)(us) ? "webgl" : us.backend;
+           Gs(ws, Sc.f, ns, (ss => {
+             Sc.f.setPageFiles(ss)
```

#### 880. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8655` → after: `L8315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8315) · [Before (L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8655)

```diff
-           console.warn(`${Eu} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, nN), NN()
+           console.warn(`${NE} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, ws), ss()
```

#### 881. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8661` → after: `L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8321) · [Before (L8661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8661)

```diff
-       console.warn(`${Eu} ${NN}`, nN)
+       console.warn(`${NE} ${ss}`, ws)
```

#### 882. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8666` → after: `L8326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8326) · [Before (L8666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8666)

```diff
-         load: NN => Promise.all([eN.e(265), eN.e(75)]).then((() => eN(58851))).then((nN => {
+         load: ss => Promise.all([Gs.e(265), Gs.e(75)]).then((() => Gs(58491))).then((ws => {
```

#### 883. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8673` → after: `L8333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8333) · [Before (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8673)

```diff
-         Yr: NN => {
+         Qo: ss => {
```

#### 884. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8712` → after: `L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8372) · [Before (L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8712)

```diff
-       }((NN => (0, Cn.k)(NN) ? Yr().request() : Yr().forJoin()), Fu.e, Xr),
+       }((ss => (0, Hw.l)(ss) ? Mo().request() : Mo().forJoin()), oE.e, Qo),
```

#### 885. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8749` → after: `L8409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8409) · [Before (L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8749)

```diff
-             return null !== (NN = null === (nN = OH) || void 0 === nN ? void 0 : nN.reachInJoinedGame()) && void 0 !== NN ? NN : null
+             return null !== (ss = null === (ws = cK) || void 0 === ws ? void 0 : ws.reachInJoinedGame()) && void 0 !== ss ? ss : null
```

#### 886. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8751` → after: `L8411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8411) · [Before (L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8751)

```diff
-           NT: () => NH,
+           Jq: () => wK,
```

#### 887. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8756` → after: `L8416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8416) · [Before (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8756)

```diff
-             return null !== (NN = null === (nN = UK) || void 0 === nN ? void 0 : nN.takeFailedMeshJobs()) && void 0 !== NN ? NN : 0
+             return null !== (ss = null === (ws = LJ) || void 0 === ws ? void 0 : ws.takeFailedMeshJobs()) && void 0 !== ss ? ss : 0
```

#### 888. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8765` → after: `L8425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8425) · [Before (L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8765)

```diff
-           Vk: NN => {
+           cV: ss => {
```

#### 889. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8767` → after: `L8427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8427) · [Before (L8767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8767)

```diff
-             return null !== (nN = null === (eN = KF) || void 0 === eN || null === (tN = eN.Vk) || void 0 === tN ? void 0 : tN.call(eN, NN)) && void 0 !== nN ? nN : -1
+             return null !== (ws = null === (Gs = Kj) || void 0 === Gs || null === (us = Gs.cV) || void 0 === us ? void 0 : us.call(Gs, ss)) && void 0 !== ws ? ws : -1
```

#### 890. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8771` → after: `L8431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8431) · [Before (L8771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8771)

```diff
-         console.error(`${Eu} the frame telemetry didn't start`, VN)
+         console.error(`${NE} the frame telemetry didn't start`, cs)
```

#### 891. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8778-L8779` → after: `L8438-L8439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8438-L8439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8438-L8439) · [Before (L8778-L8779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8778-L8779)

```diff
-         const VN = OF && null !== (eN = null === (tN = gK) || void 0 === tN || null === (ON = tN.lastHeader) || void 0 === ON ? void 0 : ON.renderPending) && void 0 !== eN ? eN : 0;
-         (0, DO.i)(nN, NN, sr() && !(null !== AV), VN)
+         const cs = cj && null !== (Gs = null === (us = mJ) || void 0 === us || null === (ns = us.lastHeader) || void 0 === ns ? void 0 : ns.renderPending) && void 0 !== Gs ? Gs : 0;
+         (0, hn.j)(ws, ss, zo() && !(null !== wE), cs)
```

#### 892. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8781` → after: `L8441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8441) · [Before (L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8781)

```diff
-         (0, DO.B)(), console.error(`${Eu} the quality steps stopped`, VN)
+         (0, hn.F)(), console.error(`${NE} the quality steps stopped`, cs)
```

#### 893. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8795` → after: `L8455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8455) · [Before (L8795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8795)

```diff
-       console.error(`${Eu} the frame telemetry threw: it stops`, NN)
+       console.error(`${NE} the frame telemetry threw: it stops`, ss)
```

#### 894. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8800-L8801` → after: `L8460-L8461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8460-L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8460-L8461) · [Before (L8800-L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8800-L8801)

```diff
-       if ((0, zV.c)().fire(NN), "message" === NN.type) {
-         if (XH++, NN.tr === Ue.Tc.ERROR && null !== oH) {
+       if ((0, ic.e)().fire(ss), "message" === ss.type) {
+         if (lK++, ss.Go === VG.Vc.ERROR && null !== eK) {
```

#### 895. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8806` → after: `L8466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8466) · [Before (L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8806)

```diff
-           } = (0, Nn.q)((new TextDecoder).decode(NN.payload));
+           } = (0, Gw.l)((new TextDecoder).decode(ss.payload));
```

#### 896. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8808` → after: `L8468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8468) · [Before (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8808)

```diff
-         } else if (NN.tr === Qe.uc.ResumeComplete) {
+         } else if (ss.Go === LG.cc.ResumeComplete) {
```

#### 897. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8814` → after: `L8474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8474) · [Before (L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8814)

```diff
-       NN.phase === Ue.B.Left ? YH = NN.conn : NN.phase === Ue.B.Activated && (null === (nN = mH) || void 0 === nN ? void 0 : nN.conn) === NN.conn ? mH.activated = !0 : NN.phase === Ue.B.Resumed ? function(NN) {
+       ss.phase === VG.G.Left ? CK = ss.conn : ss.phase === VG.G.Activated && (null === (ws = XK) || void 0 === ws ? void 0 : ws.conn) === ss.conn ? XK.activated = !0 : ss.phase === VG.G.Resumed ? function(ss) {
```

#### 898. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8819` → after: `L8479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8479) · [Before (L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8819)

```diff
-         console.info(`${Eu} the game resumed on conn ${NN}, waiting for its InitialInfo`);
+         console.info(`${NE} the game resumed on conn ${ss}, waiting for its InitialInfo`);
```

#### 899. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8826` → after: `L8486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8486) · [Before (L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8826)

```diff
-           _shopVersion: Mn.b
+           _shopVersion: Tw.e
```

#### 900. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8828` → after: `L8488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8488) · [Before (L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8828)

```diff
-       }(NN.conn) : NN.phase === Ue.B.Held ? function(NN) {
+       }(ss.conn) : ss.phase === VG.G.Held ? function(ss) {
```

#### 901. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8831-L8832` → after: `L8491-L8492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8491-L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8491-L8492) · [Before (L8831-L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8831-L8832)

```diff
-           tN = null !== (nN = null === eN || void 0 === eN ? void 0 : eN.pendingHold) && void 0 !== nN ? nN : null;
-         if (null !== eN && null !== tN && tN.conn === NN) return eN.pendingHold = null, eN.heldConn = NN, xH = 0, console.warn(`${Eu} the core holds the game, reconnecting`), void eN.resume.onDropped(tN.token);
+           us = null !== (ws = null === Gs || void 0 === Gs ? void 0 : Gs.pendingHold) && void 0 !== ws ? ws : null;
+         if (null !== Gs && null !== us && us.conn === ss) return Gs.pendingHold = null, Gs.heldConn = ss, YK = 0, console.warn(`${NE} the core holds the game, reconnecting`), void Gs.resume.onDropped(us.token);
```

#### 902. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8836` → after: `L8496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8496) · [Before (L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8836)

```diff
-           null === nN || nN.isStopped || (console.info(`${Eu} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Vr(nN, "close", NN))
+           null === ws || ws.isStopped || (console.info(`${NE} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), no(ws, "close", ss))
```

#### 903. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8838` → after: `L8498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8498) · [Before (L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8838)

```diff
-       }(NN.conn) : NN.phase === Ue.B.Closed && (null === (eN = IH) || void 0 === eN || null === (tN = eN.pendingHold) || void 0 === tN ? void 0 : tN.conn) === NN.conn && (IH.heldConn === NN.conn ? function(NN) {
+       }(ss.conn) : ss.phase === VG.G.Closed && (null === (Gs = RK) || void 0 === Gs || null === (us = Gs.pendingHold) || void 0 === us ? void 0 : us.conn) === ss.conn && (RK.heldConn === ss.conn ? function(ss) {
```

#### 904. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8841` → after: `L8501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8501) · [Before (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8841)

```diff
-         Nr(NN, "refused"), console.info(`${Eu} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
+         ib(ss, "refused"), console.info(`${NE} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
```

#### 905. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8844-L8847` → after: `L8504-L8507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8504-L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8504-L8507) · [Before (L8844-L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8844-L8847)

```diff
-       }(IH) : IH.pendingHold = null), NN.phase !== Ue.B.Held && NN.phase !== Ue.B.Left && NN.phase !== Ue.B.Closed || (UH.add(NN.conn), NN.conn === kH && (kH = 0));
-       const KN = Object.keys(Ue.B).find((nN => Ue.B[nN] === NN.phase)),
-         HN = 0 === NN.code ? "" : ` (code ${NN.code})`;
-       console.info(`${Eu} conn ${NN.conn}: ${null!==KN&&void 0!==KN?KN:NN.phase}${HN}, ${XH} raw messages so far`), (null === (ON = sH) || void 0 === ON ? void 0 : ON.conn) !== NN.conn || NN.phase !== Ue.B.Left && NN.phase !== Ue.B.Closed || gf(null), MH !== NN.conn || NN.phase ! … [truncated]
+       }(RK) : RK.pendingHold = null), ss.phase !== VG.G.Held && ss.phase !== VG.G.Left && ss.phase !== VG.G.Closed || (LK.add(ss.conn), ss.conn === VK && (VK = 0));
+       const Ks = Object.keys(VG.G).find((ws => VG.G[ws] === ss.phase)),
+         bs = 0 === ss.code ? "" : ` (code ${ss.code})`;
+       console.info(`${NE} conn ${ss.conn}: ${null!==Ks&&void 0!==Ks?Ks:ss.phase}${bs}, ${lK} raw messages so far`), (null === (ns = OK) || void 0 === ns ? void 0 : ns.conn) !== ss.conn || ss.phase !== VG.G.Left && ss.phase !== VG.G.Closed || mb(null), TK !== ss.conn || ss.phase ! … [truncated]
```

#### 906. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8851` → after: `L8511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8511) · [Before (L8851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8851)

```diff
-         (0, le.i)(FN, `${Eu} a connection listener threw`)
+         (0, pG.n)(os, `${NE} a connection listener threw`)
```

#### 907. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8858-L8859` → after: `L8518-L8519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8518-L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8518-L8519) · [Before (L8858-L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8858-L8859)

```diff
-       (0, aV.l)(), PF.forget(), null === sH && null === oH || (0, kt.g)(), queueMicrotask((() => {
-         dr(), (0, Zt.flushCrashReports)(rn.b).then(rn.e, rn.e)
+       (0, fc.p)(), fj.forget(), null === OK && null === eK || (0, Wu.f)(), queueMicrotask((() => {
+         oo(), (0, Du.flushCrashReports)(Pw.c).then(Pw.i, Pw.i)
```

#### 908. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8881` → after: `L8541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8541) · [Before (L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8881)

```diff
-         KN && "all" !== tN && !document.hidden && fd("backlog", `a shown tab's net-in is ${NN.rings.net.cursor} bytes behind: one frame reads it all`);
+         Ks && "all" !== us && !document.hidden && oZ("backlog", `a shown tab's net-in is ${ss.rings.net.cursor} bytes behind: one frame reads it all`);
```

#### 909. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8890` → after: `L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8550) · [Before (L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8890)

```diff
-           YH = null, gH = !1, (0, lN.O)(), null === (KN = EK) || void 0 === KN || KN.beforeFrame(), WO(fH, NN), (0, lN.E)(fH, kr), TH = !0;
+           CK = null, mK = !1, (0, Ys.P)(), null === (Ks = NJ) || void 0 === Ks || Ks.beforeFrame(), An(oK, ss), (0, Ys.G)(oK, Wo), kK = !0;
```

#### 910. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8907-L8908` → after: `L8567-L8568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8567-L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8567-L8568) · [Before (L8907-L8908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8907-L8908)

```diff
-           BF.observe(null !== (FN = null === (fN = NN.lastHeader) || void 0 === fN ? void 0 : fN.chunksCancelled) && void 0 !== FN ? FN : 0);
-           const XN = (0, Le.e)(RN);
+           xj.observe(null !== (os = null === (Zs = ss.lastHeader) || void 0 === Zs ? void 0 : Zs.chunksCancelled) && void 0 !== os ? os : 0);
+           const Cs = (0, UG.d)(ls);
```

#### 911. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8912` → after: `L8572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8572) · [Before (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8912)

```diff
-           XN && ((0, Ke.e)(fH), CF.frame(fH), xF.end());
+           Cs && ((0, JG.b)(oK), Hj.frame(oK), Yj.end());
```

#### 912. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8923` → after: `L8583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8583) · [Before (L8923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8923)

```diff
-           null !== YH && (null === YN || void 0 === YN ? void 0 : YN.conn) === YH && Vd(YN, nn.i);
+           null !== CK && (null === ms || void 0 === ms ? void 0 : ms.conn) === CK && EZ(ms, uw.o);
```

#### 913. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8925` → after: `L8585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8585) · [Before (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8925)

```diff
-             const nN = SF.frame(IF, NN.headerWord(Qe.F.LoadSteps));
+             const ws = Wj.frame(Rj, ss.headerWord(LG.L.LoadSteps));
```

#### 914. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8928` → after: `L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8588) · [Before (L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8928)

```diff
-               sH === nN && IF !== nN && (0, BN.t)()
+               OK === ws && Rj !== ws && (0, qs.v)()
```

#### 915. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8932-L8933` → after: `L8592-L8593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8592-L8593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8592-L8593) · [Before (L8932-L8933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8932-L8933)

```diff
-             const nN = 0 !== (NN.headerWord(Qe.F.LoadSteps) & Qe.S.JoinPreload);
-             nN !== CH && (CH = nN, (0, Zt.setCrashAdPreload)(nN), (0, yt.O)())
+             const ws = 0 !== (ss.headerWord(LG.L.LoadSteps) & LG.Y.JoinPreload);
+             ws !== HK && (HK = ws, (0, Du.setCrashAdPreload)(ws), (0, eu.X)())
```

#### 916. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8937-L8939` → after: `L8597-L8599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8597-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8597-L8599) · [Before (L8937-L8939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8937-L8939)

```diff
-             const KN = NN.headerWord(Qe.F.LoadSteps);
-             null === yF || IF === sH && !yF.frame(fH, 0 !== (KN & Qe.V.TerrainDrawn)) || (yF = null);
-             if (0 === (KN & Qe.S.PlayerBound)) return;
+             const Ks = ss.headerWord(LG.L.LoadSteps);
+             null === Bj || Rj === OK && !Bj.frame(oK, 0 !== (Ks & LG.Z.TerrainDrawn)) || (Bj = null);
+             if (0 === (Ks & LG.Y.PlayerBound)) return;
```

#### 917. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8944-L8946` → after: `L8604-L8606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8604-L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8604-L8606) · [Before (L8944-L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8944-L8946)

```diff
-             const fN = null !== (nN = null === HN || void 0 === HN ? void 0 : HN.firstView) && void 0 !== nN ? nN : Ue.Y.NotYet;
-             if (OF && fN === Ue.Y.NotYet) return void(0, Et.q)();
-             if (wF && (!0 !== (null === (tN = (0, xN.i)()) || void 0 === tN ? void 0 : tN.isSessionLive) || !FN)) return;
+             const Zs = null !== (ws = null === bs || void 0 === bs ? void 0 : bs.firstView) && void 0 !== ws ? ws : VG.db.NotYet;
+             if (cj && Zs === VG.db.NotYet) return void(0, au.p)();
+             if (Dj && (!0 !== (null === (us = (0, as.h)()) || void 0 === us ? void 0 : us.isSessionLive) || !os)) return;
```

#### 918. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8948` → after: `L8608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8608) · [Before (L8948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8948)

```diff
-             IF = sH, xF.shown(), OF && null !== vH && (0, OV.e)(vH.game, null !== (rN = NN.firstViewTerrainCodes()) && void 0 !== rN ? rN : []);
+             Rj = OK, Yj.shown(), cj && null !== tK && (0, Ec.d)(tK.game, null !== (Us = ss.firstViewTerrainCodes()) && void 0 !== Us ? Us : []);
```

#### 919. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8953` → after: `L8613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8613) · [Before (L8953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8953)

```diff
-                   (0, Et.o)((() => {
+                   (0, au.m)((() => {
```

#### 920. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8967` → after: `L8627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8627) · [Before (L8967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8967)

```diff
-             wF = !0, MF.done(), CF.shown(), performance.mark(nu.d), null === (VN = YF) || void 0 === VN || VN.view(), (0, uO.n)("render") && Promise.all([eN.e(101), eN.e(63)]).then((() => eN(6998))).then((NN => {
+             Dj = !0, Tj.done(), Hj.shown(), performance.mark(uE.d), null === (cs = Cj) || void 0 === cs || cs.view(), (0, cn.p)("render") && Promise.all([Gs.e(101), Gs.e(63)]).then((() => Gs(6871))).then((ss => {
```

#### 921. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8977` → after: `L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8637) · [Before (L8977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8977)

```diff
-             null !== jN && (0, BN.I)("wasm_view_links", LN, (0, TN.Eb)(jN));
+             null !== ks && (0, qs.N)("wasm_view_links", xs, (0, Qs.Hb)(ks));
```

#### 922. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8980-L8981` → after: `L8640-L8641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8640-L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8640-L8641) · [Before (L8980-L8981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8980-L8981)

```diff
-               XN = OF ? NN.readFirstViewWait(hN, null !== RN && void 0 !== RN ? RN : 0) : null;
-             null !== XN && (0, BN.G)(XN);
+               Cs = cj ? ss.readFirstViewWait(Ms, null !== ls && void 0 !== ls ? ls : 0) : null;
+             null !== Cs && (0, qs.J)(Cs);
```

#### 923. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8983-L8984` → after: `L8643-L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8643-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8643-L8644) · [Before (L8983-L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8983-L8984)

```diff
-             if (OF && fN !== Ue.Y.Drawn) {
-               const nN = fN === Ue.Y.HeldBackstop ? "held_draws" : "long",
+             if (cj && Zs !== VG.db.Drawn) {
+               const ws = Zs === VG.db.HeldBackstop ? "held_draws" : "long",
```

#### 924. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8988` → after: `L8648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8648) · [Before (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8988)

```diff
-               if (console.warn(`${Eu} playable at ${LN} ms on the first view's ${nN} backstop, ${eN}: it wasn't drawn whole in time`), YN = {
+               if (console.warn(`${NE} playable at ${xs} ms on the first view's ${ws} backstop, ${Gs}: it wasn't drawn whole in time`), ms = {
```

#### 925. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8991` → after: `L8651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8651) · [Before (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8991)

```diff
-                 }, (0, BN.I)("wasm_view_backstop", LN, `${nN}:${eN}`), "long" === nN) {
+                 }, (0, qs.N)("wasm_view_backstop", xs, `${ws}:${Gs}`), "long" === ws) {
```

#### 926. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8993` → after: `L8653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8653) · [Before (L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8993)

```diff
-                 const nN = null !== (gN = null === (JN = vH) || void 0 === JN ? void 0 : JN.game) && void 0 !== gN ? gN : "";
+                 const ws = null !== (gs = null === (rs = tK) || void 0 === rs ? void 0 : rs.game) && void 0 !== gs ? gs : "";
```

#### 927. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8999` → after: `L8659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8659) · [Before (L8999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L8999)

```diff
-                   (0, Zt.reportFirstViewNoTerrain)(nN, eN, tN, bK), (0, Qn.r)("noTerrain")
+                   (0, Du.reportFirstViewNoTerrain)(ws, Gs, us, FJ), (0, pw.q)("noTerrain")
```

#### 928. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9002` → after: `L8662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8662) · [Before (L9002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9002)

```diff
-             } else console.info(`${Eu} playable at ${LN} ms${OF?"":" (no renderer)"}`);
+             } else console.info(`${NE} playable at ${xs} ms${cj?"":" (no renderer)"}`);
```

#### 929. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9008-L9012` → after: `L8668-L8672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8668-L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8668-L8672) · [Before (L9008-L9012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9008-L9012)

```diff
-             }), setTimeout(rF, 0), (0, qn.e)().catch((NN => {
-               console.error(`${Eu} item sprites didn't load, so item particles show the missing texture`, NN)
-             })), ZV.d.warm()
-           }(NN), XN && null !== sH && 0 !== (NN.headerWord(Qe.F.LoadSteps) & Qe.V.MeshLanded) && (kF = sH), (0, bV.f)(null !== sH && kF === sH && IF !== sH), (0, bV.j)(null !== sH));
-           (0, Vt.Y)(NN, {
+             }), setTimeout(Zj, 0), (0, dw.c)().catch((ss => {
+               console.error(`${NE} item sprites didn't load, so item particles show the missing texture`, ss)
+             })), Fc.e.warm()
+           }(ss), Cs && null !== OK && 0 !== (ss.headerWord(LG.L.LoadSteps) & LG.Z.MeshLanded) && (Vj = OK), (0, zc.i)(null !== OK && Vj === OK && Rj !== OK), (0, zc.m)(null !== OK));
+           (0, cu.L)(ss, {
```

#### 930. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9021-L9022` → after: `L8681-L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8681-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8681-L8682) · [Before (L9021-L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9021-L9022)

```diff
-               if ((0, le.f)(gN)) {
-                 NN.crashOn(Vt.n, gN);
+               if ((0, pG.i)(gs)) {
+                 ss.crashOn(cu.m, gs);
```

#### 931. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9025` → after: `L8685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8685) · [Before (L9025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9025)

```diff
-               console.error(`${PO} an input action listener threw`, gN)
+               console.error(`${fn} an input action listener threw`, gs)
```

#### 932. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9028` → after: `L8688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8688) · [Before (L9028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9028)

```diff
-           }(NN), ON && (0, de.e)();
+           }(ss), ns && (0, ZG.c)();
```

#### 933. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9037` → after: `L8697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8697) · [Before (L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9037)

```diff
-       console.error(`${Eu} a frame-start listener threw`, NN)
+       console.error(`${NE} a frame-start listener threw`, ss)
```

#### 934. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9046` → after: `L8706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8706) · [Before (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9046)

```diff
-       console.error(`${Eu} a before-frame listener threw`, NN)
+       console.error(`${NE} a before-frame listener threw`, ss)
```

#### 935. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9062-L9063` → after: `L8722-L8723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8722-L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8722-L8723) · [Before (L9062-L9063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9062-L9063)

```diff
-         bound: 0 !== (KN & Qe.S.PlayerBound),
-         preload: 0 !== (KN & Qe.S.JoinPreload),
+         bound: 0 !== (Ks & LG.Y.PlayerBound),
+         preload: 0 !== (Ks & LG.Y.JoinPreload),
```

#### 936. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9065` → after: `L8725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8725) · [Before (L9065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9065)

```diff
-         renderPending: null !== (nN = null === (eN = tN.lastHeader) || void 0 === eN ? void 0 : eN.renderPending) && void 0 !== nN ? nN : 0,
+         renderPending: null !== (ws = null === (Gs = us.lastHeader) || void 0 === Gs ? void 0 : Gs.renderPending) && void 0 !== ws ? ws : 0,
```

#### 937. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9067` → after: `L8727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8727) · [Before (L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9067)

```diff
-         canvasEmpty: null !== TF && (0, Qt.e)(TF.element, TF.canvas)
+         canvasEmpty: null !== kj && (0, Lu.g)(kj.element, kj.canvas)
```

#### 938. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9069` → after: `L8729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8729) · [Before (L9069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9069)

```diff
-       HN.bound && null === HN.wait && console.warn(`${Eu} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Zt.reportFirstViewUnshown)(vF, ON, HN, uN, bK), "hidden" !== NN && "pagehide" !== NN || (0, Zt.flushCrashReports)(rn.b)
+       bs.bound && null === bs.wait && console.warn(`${NE} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, Du.reportFirstViewUnshown)(tj, ns, bs, Es, FJ), "hidden" !== ss && "pagehide" !== ss || (0, Du.flushCrashReports)(Pw.c)
```

#### 939. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9087` → after: `L8747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8747) · [Before (L9087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9087)

```diff
-       return null !== (NN = null !== (nN = null === (eN = vH) || void 0 === eN ? void 0 : eN.game) && void 0 !== nN ? nN : yH) && void 0 !== NN ? NN : ""
+       return null !== (ss = null !== (ws = null === (Gs = tK) || void 0 === Gs ? void 0 : Gs.game) && void 0 !== ws ? ws : BK) && void 0 !== ss ? ss : ""
```

#### 940. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9091` → after: `L8751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8751) · [Before (L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9091)

```diff
-       DF || (DF = !0, MF.start(performance.now(), document.hidden, sK && null !== gK ? "core_ready" : "boot") && (pF = !0, document.addEventListener("visibilitychange", mr), window.addEventListener("pagehide", Wr), EF && (HN.k.subscribe("leftPlayPage", (() => {
+       hj || (hj = !0, Tj.start(performance.now(), document.hidden, OJ && null !== mJ ? "core_ready" : "boot") && (Sj = !0, document.addEventListener("visibilitychange", No), window.addEventListener("pagehide", Xo), Nj && (bs.j.subscribe("leftPlayPage", (() => {
```

#### 941. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9093` → after: `L8753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8753) · [Before (L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9093)

```diff
-       })), HN.k.subscribe("joinFailed", (() => {
+       })), bs.j.subscribe("joinFailed", (() => {
```

#### 942. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9104-L9105` → after: `L8764-L8765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8764-L8765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8764-L8765) · [Before (L9104-L9105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9104-L9105)

```diff
-       const VN = null !== (nN = null === (eN = (0, rN.d)()) || void 0 === eN ? void 0 : eN.endedAt) && void 0 !== nN ? nN : null,
-         uN = (0, rN.h)() ? "showing" : null !== VN && VN >= tN - ON.waitedMs ? "shown" : "none";
+       const cs = null !== (ws = null === (Gs = (0, Us.b)()) || void 0 === Gs ? void 0 : Gs.endedAt) && void 0 !== ws ? ws : null,
+         Es = (0, Us.e)() ? "showing" : null !== cs && cs >= us - ns.waitedMs ? "shown" : "none";
```

#### 943. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9107-L9108` → after: `L8767-L8768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8767-L8768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8767-L8768) · [Before (L9107-L9108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9107-L9108)

```diff
-         matchmaking: (0, Wn.e)(),
-         pack: (0, jN.e)(),
+         matchmaking: (0, Xw.b)(),
+         pack: (0, ks.b)(),
```

#### 944. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9110` → after: `L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8770) · [Before (L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9110)

```diff
-       }, bK), "hidden" !== NN && "pagehide" !== NN || (0, Zt.flushCrashReports)(rn.b)
+       }, FJ), "hidden" !== ss && "pagehide" !== ss || (0, Du.flushCrashReports)(Pw.c)
```

#### 945. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9122-L9123` → after: `L8782-L8783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8782-L8783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8782-L8783) · [Before (L9122-L9123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9122-L9123)

```diff
-       const nN = (0, xN.i)(),
-         eN = (0, xN.s)(),
+       const ws = (0, as.h)(),
+         Gs = (0, as.r)(),
```

#### 946. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9125` → after: `L8785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8785) · [Before (L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9125)

```diff
-         ON = NN.headerWord(Qe.F.LoadSteps);
+         ns = ss.headerWord(LG.L.LoadSteps);
```

#### 947. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9145` → after: `L8805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8805) · [Before (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9145)

```diff
-         return 0 !== (NN & Qe.V[eN])
+         return 0 !== (ss & LG.Z[Gs])
```

#### 948. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9158` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8818) · [Before (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9158)

```diff
-           tN = GF.take(NN.headerWord(Qe.F.LoadSteps), {
+           us = zj.take(ss.headerWord(LG.L.LoadSteps), {
```

#### 949. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9165` → after: `L8825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8825) · [Before (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9165)

```diff
-         for (const VN of Ar(tN))(0, BN.A)(VN, ON)
+         for (const cs of sZ(us))(0, qs.D)(cs, ns)
```

#### 950. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9167-L9168` → after: `L8827-L8828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8827-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8827-L8828) · [Before (L9167-L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9167-L9168)

```diff
-       if (null === sF && ed() && (sF = performance.now()), null === sH || 0 === (NN.headerWord(Qe.F.LoadSteps) & Qe.S.PlayerBound) ? oF = null : oF ??= performance.now(), null === oH && null === sH) return;
-       null === sF || cF || (cF = !0, (0, BN.I)("wasm_startup_loaded", sF));
+       if (null === Oj && uZ() && (Oj = performance.now()), null === OK || 0 === (ss.headerWord(LG.L.LoadSteps) & LG.Y.PlayerBound) ? ej = null : ej ??= performance.now(), null === eK && null === OK) return;
+       null === Oj || Ij || (Ij = !0, (0, qs.N)("wasm_startup_loaded", Oj));
```

#### 951. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9170-L9171` → after: `L8830-L8831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8830-L8831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8830-L8831) · [Before (L9170-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9170-L9171)

```diff
-       null !== sH ? eN = -1 : !0 === (null === (nN = mH) || void 0 === nN ? void 0 : nN.activated) && (eN = ~Qe.V.TerrainDrawn);
-       const tN = NN.headerWord(Qe.F.LoadSteps) & eN & ~bF;
+       null !== OK ? Gs = -1 : !0 === (null === (ws = XK) || void 0 === ws ? void 0 : ws.activated) && (Gs = ~LG.Z.TerrainDrawn);
+       const us = ss.headerWord(LG.L.LoadSteps) & Gs & ~Fj;
```

#### 952. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9175-L9176` → after: `L8835-L8836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8835-L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8835-L8836) · [Before (L9175-L9176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9175-L9176)

```diff
-       0 !== (tN & Qe.V.PlayerChunk) && (MF.done(), CF.playerChunk(ON, document.hidden), vF = ar(), (0, Zt.warmCrashCounts)());
-       for (const VN of Ar(tN))(0, BN.I)(VN, ON)
+       0 !== (us & LG.Z.PlayerChunk) && (Tj.done(), Hj.playerChunk(ns, document.hidden), tj = Yo(), (0, Du.warmCrashCounts)());
+       for (const cs of sZ(us))(0, qs.N)(cs, ns)
```

#### 953. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9209` → after: `L8869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8869) · [Before (L9209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9209)

```diff
-       qF = !0, QF.stop(), xF.end(), (0, Bu.endLookDebugTake)(), Xu = null, Af(), (0, lN.K)().unlockPointer(), (0, lN.H)(null), null === (NN = mK) || void 0 === NN || NN(), mK = null, null === (nN = (0, xN.s)()) || void 0 === nN || nN.followCursorAim(null), (0, de.B)(), (0, xN.e)( … [truncated]
+       ij = !0, pj.stop(), Yj.end(), (0, qE.endLookDebugTake)(), CE = null, db(), (0, Ys.N)().unlockPointer(), (0, Ys.K)(null), null === (ss = XJ) || void 0 === ss || ss(), XJ = null, null === (ws = (0, as.r)()) || void 0 === ws || ws.followCursorAim(null), (0, ZG.F)(), (0, as.g)( … [truncated]
```

#### 954. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9211` → after: `L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8871) · [Before (L9211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9211)

```diff
-       QK = null, RN && (RN.stop(), Rd(RN)), null === (dN = nH) || void 0 === dN || dN.dispose(), nH = null, null === (LN = eH) || void 0 === LN || LN.dispose(), eH = null, WK = null, null === (BN = qK) || void 0 === BN || BN(), qK = null, null === (jN = PK) || void 0 === jN || jN … [truncated]
+       pJ = null, ls && (ls.stop(), MZ(ls)), null === (Ps = GK) || void 0 === Ps || Ps.dispose(), GK = null, null === (xs = uK) || void 0 === xs || xs.dispose(), uK = null, AJ = null, null === (qs = iJ) || void 0 === qs || qs(), iJ = null, null === (ks = fJ) || void 0 === ks || ks … [truncated]
```

#### 955. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9217` → after: `L8877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8877) · [Before (L9217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9217)

```diff
-         console.warn(`${Eu} the sky's images didn't release`, YN)
+         console.warn(`${NE} the sky's images didn't release`, ms)
```

#### 956. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9223-L9226` → after: `L8883-L8886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8883-L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8883-L8886) · [Before (L9223-L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9223-L9226)

```diff
-       const ON = null !== (eN = null === (tN = QK) || void 0 === tN ? void 0 : tN.details()) && void 0 !== eN ? eN : {},
-         VN = NN.site === Wu || NN.site === zu || NN.site === Zt.RENDER_RELOAD_SITE || NN.site === qu ? NN.error instanceof WebAssembly.RuntimeError || NN.error instanceof qe.e : !(0, et.q)(NN.error) && (0, Vt.S)(NN);
-       VN && NN.error instanceof Error && (0, pn.O)(NN.error);
-       const uN = VN || NN.site === Vt.F ? (0, Zt.readTrap)(NN.error) : null,
+       const ns = null !== (Gs = null === (us = pJ) || void 0 === us ? void 0 : us.details()) && void 0 !== Gs ? Gs : {},
+         cs = ss.site === AE || ss.site === dE || ss.site === Du.RENDER_RELOAD_SITE || ss.site === iE ? ss.error instanceof WebAssembly.RuntimeError || ss.error instanceof dG.e : !(0, Gu.w)(ss.error) && (0, cu.H)(ss);
+       cs && ss.error instanceof Error && (0, Sw.N)(ss.error);
+       const Es = cs || ss.site === cu.v ? (0, Du.readTrap)(ss.error) : null,
```

#### 957. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9228-L9229` → after: `L8888-L8889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8888-L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8888-L8889) · [Before (L9228-L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9228-L9229)

```diff
-         HN = (0, gt.m)(),
-         FN = null === lK ? (0, JV.n)(function() {
+         bs = (0, Cu.l)(),
+         os = null === vJ ? (0, rc.o)(function() {
```

#### 958. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9231` → after: `L8891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8891) · [Before (L9231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9231)

```diff
-             return (0, pn.p)().buffer.byteLength
+             return (0, Sw.r)().buffer.byteLength
```

#### 959. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9236` → after: `L8896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8896) · [Before (L9236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9236)

```diff
-         fN = KN > 0 && !FN && Br() && !(0, aV.b)() ? (0, gt.n)() : void 0;
+         Zs = Ks > 0 && !os && Uo() && !(0, fc.b)() ? (0, Cu.p)() : void 0;
```

#### 960. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9238` → after: `L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8898) · [Before (L9238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9238)

```diff
-       if (Kd(), (0, aV.b)()) return PF.releaseNow(), console.warn(`${Eu} the session stopped at ${NN.site} as the page reloads`, NN.error), void((0, et.q)(NN.error) || (null === (rN = NN.header) || void 0 === rN ? void 0 : rN.lastError) === Ue.H.CoreBusy || (0, Zt.reportStoppedCo … [truncated]
+       if (KZ(), (0, fc.b)()) return fj.releaseNow(), console.warn(`${NE} the session stopped at ${ss.site} as the page reloads`, ss.error), void((0, Gu.w)(ss.error) || (null === (Us = ss.header) || void 0 === Us ? void 0 : Us.lastError) === VG.M.CoreBusy || (0, Du.reportStoppedCo … [truncated]
```

#### 961. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9256-L9257` → after: `L8916-L8917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8916-L8917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8916-L8917) · [Before (L9256-L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9256-L9257)

```diff
-       zF = !0, MF.done(), (0, yt.Y)(), null === (nN = qH) || void 0 === nN || nN.abort(), qH = null, pV.c.release();
-       const uN = EF ? null !== (eN = tN.cancel) && void 0 !== eN ? eN : "general:back" : null;
+       dj = !0, Tj.done(), (0, eu.gb)(), null === (ws = iK) || void 0 === ws || ws.abort(), iK = null, tc.d.release();
+       const Es = Nj ? null !== (Gs = us.cancel) && void 0 !== Gs ? Gs : "general:back" : null;
```

#### 962. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9261` → after: `L8921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8921) · [Before (L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9261)

```diff
-           if (null === eN || he(!1) || he(!0)) return void(0, rn.e)();
+           if (null === Gs || kG(!1) || kG(!0)) return void(0, Pw.i)();
```

#### 963. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9264` → after: `L8924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8924) · [Before (L9264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9264)

```diff
-         EF && (0, rn.c)("/")
+         Nj && (0, Pw.f)("/")
```

#### 964. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9276` → after: `L8936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8936) · [Before (L9276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9276)

```diff
-       return !(eN - JH[NN] < HK) && (JH[NN] = eN, console.warn(`${Eu} ${nN}`), !0)
+       return !(Gs - gK[ss] < jJ) && (gK[ss] = Gs, console.warn(`${NE} ${ws}`), !0)
```

#### 965. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9285` → after: `L8945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8945) · [Before (L9285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9285)

```diff
-       VN !== iH && fd("dropped", `${VN} records dropped so far (input ${nN.dropped}, options ${ON}, net ${eN.dropped}, worker ${tN.dropped}, net-out ${wH})`) && (iH = VN)
+       cs !== rK && oZ("dropped", `${cs} records dropped so far (input ${ws.dropped}, options ${ns}, net ${Gs.dropped}, worker ${us.dropped}, net-out ${DK})`) && (rK = cs)
```

#### 966. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9290` → after: `L8950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8950) · [Before (L9290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9290)

```diff
-       const eN = (0, ot.f)();
+       const Gs = (0, Iu.g)();
```

#### 967. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9292` → after: `L8952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8952) · [Before (L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9292)

```diff
-       const tN = (0, St.w)(eN);
+       const us = (0, Ru.r)(Gs);
```

#### 968. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9295` → after: `L8955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8955) · [Before (L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9295)

```diff
-         horizontal: Math.min(tN.horizontal, null !== (NN = null === (nN = QK) || void 0 === nN ? void 0 : nN.shedDistanceInUse()) && void 0 !== NN ? NN : 1 / 0)
+         horizontal: Math.min(us.horizontal, null !== (ss = null === (ws = pJ) || void 0 === ws ? void 0 : ws.shedDistanceInUse()) && void 0 !== ss ? ss : 1 / 0)
```

#### 969. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9303` → after: `L8963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8963) · [Before (L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9303)

```diff
-         samples: OF ? jF : null,
+         samples: cj ? qj : null,
```

#### 970. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9305` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8965) · [Before (L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9305)

```diff
-         renderDistance: null !== (nN = null === (eN = dd()) || void 0 === eN ? void 0 : eN.horizontal) && void 0 !== nN ? nN : null
+         renderDistance: null !== (ws = null === (Gs = UZ()) || void 0 === Gs ? void 0 : Gs.horizontal) && void 0 !== ws ? ws : null
```

#### 971. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9310` → after: `L8970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8970) · [Before (L9310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9310)

```diff
-       yH = NN, (0, yt.O)()
+       BK = ss, (0, eu.X)()
```

#### 972. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9318-L9319` → after: `L8978-L8979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8978-L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8978-L8979) · [Before (L9318-L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9318-L9319)

```diff
-         renderDistance: null !== (nN = null === tN || void 0 === tN ? void 0 : tN.horizontal) && void 0 !== nN ? nN : null,
-         renderDistanceVertical: null !== (eN = null === tN || void 0 === tN ? void 0 : tN.vertical) && void 0 !== eN ? eN : null,
+         renderDistance: null !== (ws = null === us || void 0 === us ? void 0 : us.horizontal) && void 0 !== ws ? ws : null,
+         renderDistanceVertical: null !== (Gs = null === us || void 0 === us ? void 0 : us.vertical) && void 0 !== Gs ? Gs : null,
```

#### 973. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9322` → after: `L8982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8982) · [Before (L9322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9322)

```diff
-         renderBackend: (0, aV.A)(),
+         renderBackend: (0, fc.D)(),
```

#### 974. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9324` → after: `L8984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8984) · [Before (L9324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9324)

```diff
-         ...(0, Ct.e)(yH)
+         ...(0, Bu.d)(BK)
```

#### 975. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9331` → after: `L8991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8991) · [Before (L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9331)

```diff
-       const ON = null !== (NN = null === (nN = TF) || void 0 === nN ? void 0 : nN.canvas) && void 0 !== NN ? NN : null;
+       const ns = null !== (ss = null === (ws = kj) || void 0 === ws ? void 0 : ws.canvas) && void 0 !== ss ? ss : null;
```

#### 976. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9334-L9336` → after: `L8994-L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR8994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L8994-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L8994-L8996) · [Before (L9334-L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9334-L9336)

```diff
-         renderBackend: (0, aV.A)(),
-         canvasW: null !== (eN = null === ON || void 0 === ON ? void 0 : ON.width) && void 0 !== eN ? eN : null,
-         canvasH: null !== (tN = null === ON || void 0 === ON ? void 0 : ON.height) && void 0 !== tN ? tN : null,
+         renderBackend: (0, fc.D)(),
+         canvasW: null !== (Gs = null === ns || void 0 === ns ? void 0 : ns.width) && void 0 !== Gs ? Gs : null,
+         canvasH: null !== (us = null === ns || void 0 === ns ? void 0 : ns.height) && void 0 !== us ? us : null,
```

#### 977. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9345` → after: `L9005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9005) · [Before (L9345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9345)

```diff
-       console.info(`${Eu} wasm memory at the session's end`, NN.details());
+       console.info(`${NE} wasm memory at the session's end`, ss.details());
```

#### 978. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9357` → after: `L9017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9017) · [Before (L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9357)

```diff
-         renderBackend: null !== (nN = (0, aV.A)()) && void 0 !== nN ? nN : "none",
+         renderBackend: null !== (ws = (0, fc.D)()) && void 0 !== ws ? ws : "none",
```

#### 979. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9359` → after: `L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9019) · [Before (L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9359)

```diff
-         deviceMemory: String(null !== VN && void 0 !== VN ? VN : "unreported")
+         deviceMemory: String(null !== cs && void 0 !== cs ? cs : "unreported")
```

#### 980. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9367` → after: `L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9027) · [Before (L9367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9367)

```diff
-         NN.crash(Vt.J, eN)
+         ss.crash(cu.z, Gs)
```

#### 981. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9372` → after: `L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9032) · [Before (L9372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9372)

```diff
-       return IK ??= eN.e(93).then((() => eN(58853))).catch((NN => {
+       return RJ ??= Gs.e(93).then((() => Gs(58494))).catch((ss => {
```

#### 982. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9424` → after: `L9084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9084) · [Before (L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9424)

```diff
-             tN(), await Promise.all([(0, Zt.flushCrashReports)(rn.b), null === VN || void 0 === VN ? void 0 : VN()])
+             us(), await Promise.all([(0, Du.flushCrashReports)(Pw.c), null === cs || void 0 === cs ? void 0 : cs()])
```

#### 983. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9426` → after: `L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9086) · [Before (L9426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9426)

```diff
-           reload: rn.e
+           reload: Pw.i
```

#### 984. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9440` → after: `L9100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9100) · [Before (L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9440)

```diff
-         } = await eN.e(140).then((() => eN(45617)));
+         } = await Gs.e(140).then((() => Gs(45333)));
```

#### 985. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9468` → after: `L9128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9128) · [Before (L9468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9468)

```diff
-       Cd || (Cd = !0, bn = (NN, nN) => (0, Tn.x)(hn.f.get().getCurrentLanguageCode(), NN, nN), Vf("play", Fn), (0, dN.n)(new zd), KN.gameBridge.attach(AN), ld().catch((() => {})), (0, xN.v)((NN => {
+       BZ || (BZ = !0, zw = (ss, ws) => (0, Mw.z)(lw.f.get().getCurrentLanguageCode(), ss, ws), Eb("play", Zw), (0, Ps.n)(new XZ), Ks.gameBridge.attach(ww), pZ().catch((() => {})), (0, as.u)((ss => {
```

#### 986. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9478-L9480` → after: `L9138-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9138-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9138-L9140) · [Before (L9478-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9478-L9480)

```diff
-       booted: VN.n.INITIALISE_NOA,
-       texturesIn: VN.n.REGISTRATION,
-       modelsIn: VN.n.SETUP_LIFEFORMS
+       booted: cs.p.INITIALISE_NOA,
+       texturesIn: cs.p.REGISTRATION,
+       modelsIn: cs.p.SETUP_LIFEFORMS
```

#### 987. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9484` → after: `L9144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9144) · [Before (L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9484)

```diff
-       HN.k.dr("matchmakeAndPlayStepCompleted", {
+       bs.j.bo("matchmakeAndPlayStepCompleted", {
```

#### 988. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9496-L9497` → after: `L9156-L9157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9156-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9156-L9157) · [Before (L9496-L9497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9496-L9497)

```diff
-       if (NN.code === tN.b.serverUpdating.code && !(0, dN.f)()) return (new zd).leaveLive(), void Qd(nN, eN);
-       IN.d.leftGame(nN, NN.code), HN.k.dr("unwantedLeftGame", {
+       if (ss.code === us.e.serverUpdating.code && !(0, Ps.h)()) return (new XZ).leaveLive(), void LZ(ws, Gs);
+       Ws.e.leftGame(ws, ss.code), bs.j.bo("unwantedLeftGame", {
```

#### 989. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9512` → after: `L9172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9172) · [Before (L9512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9512)

```diff
-       } : "gameOrPluginKick" === NN.name ? (0, cn.e)(NN.reason) : `You have disconnected from the server.\n${NN.reason}`
+       } : "gameOrPluginKick" === ss.name ? (0, ew.e)(ss.reason) : `You have disconnected from the server.\n${ss.reason}`
```

#### 990. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9517` → after: `L9177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9177) · [Before (L9517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9517)

```diff
-       tN = (0, FN.x)(NN, nN), Promise.resolve().then((() => eN(1875))).then((NN => {
+       us = (0, os.o)(ss, ws), Promise.resolve().then((() => Gs(1817))).then((ss => {
```

#### 991. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9523` → after: `L9183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9183) · [Before (L9523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9523)

```diff
-         console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", NN), (0, rn.c)(tN)
+         console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", ss), (0, Pw.f)(us)
```

#### 992. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9528` → after: `L9188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9188) · [Before (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9528)

```diff
-       return Md ??= Promise.all([eN.e(94), eN.e(98), eN.e(95), eN.e(99), eN.e(96), eN.e(97), eN.e(120), eN.e(346), eN.e(347), eN.e(116), eN.e(232), eN.e(282), eN.e(264), eN.e(60)]).then((() => eN(45579))).then((NN => {
+       return HZ ??= Promise.all([Gs.e(94), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(96), Gs.e(97), Gs.e(120), Gs.e(346), Gs.e(347), Gs.e(116), Gs.e(232), Gs.e(282), Gs.e(264), Gs.e(60)]).then((() => Gs(45292))).then((ss => {
```

#### 993. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9535` → after: `L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9195) · [Before (L9535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9535)

```diff
-                 null === nN || nN.isStopped || qF ? console.warn(`${Eu} the play sources threw as they attached, after the client stopped`, NN) : Hd({
+                 null === ws || ws.isStopped || ij ? console.warn(`${NE} the play sources threw as they attached, after the client stopped`, ss) : jZ({
```

#### 994. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9544` → after: `L9204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9204) · [Before (L9544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9544)

```diff
-         throw Md = null, new xN.d(NN)
+         throw HZ = null, new as.c(ss)
```

#### 995. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9554` → after: `L9214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9214) · [Before (L9554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9554)

```diff
-       const KN = (0, rN.h)();
+       const Ks = (0, Us.e)();
```

#### 996. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9567` → after: `L9227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9227) · [Before (L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9567)

```diff
-           uN = nN.place.gameNameWithVariation, await (0, jN.f)();
+           Es = ws.place.gameNameWithVariation, await (0, ks.e)();
```

#### 997. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9596-L9597` → after: `L9256-L9257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9256-L9257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9256-L9257) · [Before (L9596-L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9596-L9597)

```diff
-             (0, rN.q)((() => {
-               NN.endJoinAd() && ((0, BN.w)(), MN.adEnded())
+             (0, Us.r)((() => {
+               ss.endJoinAd() && ((0, qs.z)(), hs.adEnded())
```

#### 998. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9600` → after: `L9260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9260) · [Before (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9600)

```diff
-           return pd || (pd = !0, (0, pN.d)()), Dd ? (Sd(VN.n.CONNECT_TO_GAME_SERVER), Sd(VN.n.SHADER_PACK), function() {
+           return hZ || (hZ = !0, (0, ts.c)()), TZ ? (RZ(cs.p.CONNECT_TO_GAME_SERVER), RZ(cs.p.SHADER_PACK), function() {
```

#### 999. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9608` → after: `L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9268) · [Before (L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9608)

```diff
-               return null !== (NN = null === (nN = OH) || void 0 === nN ? void 0 : nN.couldntRunInJoinedGame()) && void 0 !== NN ? NN : null
+               return null !== (ss = null === (ws = cK) || void 0 === ws ? void 0 : ws.couldntRunInJoinedGame()) && void 0 !== ss ? ss : null
```

#### 1000. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9611` → after: `L9271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9271) · [Before (L9611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9611)

```diff
-           }(), ON.c.value(void 0)) : Wd("The server ended the game as it joined");
+           }(), ns.b.value(void 0)) : NZ("The server ended the game as it joined");
```

#### 1001. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9615` → after: `L9275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9275) · [Before (L9615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9615)

```diff
-             if ((FN.error instanceof nn.l || FN.error instanceof nn.b) && FN.error.code === tN.b.serverUpdating.code) {
+             if ((os.error instanceof uw.s || os.error instanceof uw.e) && os.error.code === us.e.serverUpdating.code) {
```

#### 1002. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9623` → after: `L9283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9283) · [Before (L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9623)

```diff
-             return FN.error instanceof fn.e ? ON.c.errorWithCode(FN.error.messageKey, VN.n.SHADER_PACK, {
+             return os.error instanceof Uw.c ? ns.b.errorWithCode(os.error.messageKey, cs.p.SHADER_PACK, {
```

#### 1003. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9625-L9629` → after: `L9285-L9289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9285-L9289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9285-L9289) · [Before (L9625-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9625-L9629)

```diff
-             }) : ON.c.errorWithCode(function(NN) {
-               if (NN instanceof nn.v || NN instanceof UN.f) return NN.message;
-               if (Pd(NN)) return (0, Nn.m)(NN.code, NN.serverText);
-               return Nn.e
-             }(FN.error), VN.n.CONNECT_TO_GAME_SERVER, {
+             }) : ns.b.errorWithCode(function(ss) {
+               if (ss instanceof uw.B || ss instanceof ps.f) return ss.message;
+               if (YZ(ss)) return (0, Gw.h)(ss.code, ss.serverText);
+               return Gw.c
+             }(os.error), cs.p.CONNECT_TO_GAME_SERVER, {
```

#### 1004. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9632-L9635` → after: `L9292-L9295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9292-L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9292-L9295) · [Before (L9632-L9635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9632-L9635)

```diff
-               gameServerUnreachable: (0, en.d)(FN.error),
-               joinFailure: (0, en.f)(FN.error),
-               rematch: (0, SN.d)(FN.error),
-               gameRefused: (0, kN.c)(FN.error)
+               gameServerUnreachable: (0, nw.e)(os.error),
+               joinFailure: (0, nw.k)(os.error),
+               rematch: (0, Vs.e)(os.error),
+               gameRefused: (0, Ls.d)(os.error)
```

#### 1005. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9641` → after: `L9301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9301) · [Before (L9641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9641)

```diff
-         case "HV":
+         case "Kc":
```

#### 1006. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9647` → after: `L9307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9307) · [Before (L9647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9647)

```diff
-       return NN instanceof nn.l || NN instanceof nn.b && "attach" !== NN.stage
+       return ss instanceof uw.s || ss instanceof uw.e && "attach" !== ss.stage
```

#### 1007. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9651` → after: `L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9311) · [Before (L9651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9651)

```diff
-       return !(NN instanceof nn.v) && !Pd(NN) && void 0 === (0, en.d)(NN)
+       return !(ss instanceof uw.B) && !YZ(ss) && void 0 === (0, nw.e)(ss)
```

#### 1008. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9655` → after: `L9315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9315) · [Before (L9655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9655)

```diff
-       return Pd(NN) ? NN instanceof nn.b && (0, Nn.i)(NN.code).requiresRefresh ? "medium" : "low" : Ed(NN) || NN instanceof nn.v ? "medium" : "low"
+       return YZ(ss) ? ss instanceof uw.e && (0, Gw.d)(ss.code).requiresRefresh ? "medium" : "low" : aZ(ss) || ss instanceof uw.B ? "medium" : "low"
```

#### 1009. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9659` → after: `L9319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9319) · [Before (L9659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9659)

```diff
-       return ON.c.errorWithCode(NN, VN.n.CONNECT_TO_GAME_SERVER, {
+       return ns.b.errorWithCode(ss, cs.p.CONNECT_TO_GAME_SERVER, {
```

#### 1010. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9661` → after: `L9321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9321) · [Before (L9661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9661)

```diff
-         HV: !0
+         Kc: !0
```

#### 1011. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9666` → after: `L9326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9326) · [Before (L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9666)

```diff
-         if ((0, QN.c)()) {
+         if ((0, vs.d)()) {
```

#### 1012. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9668-L9669` → after: `L9328-L9329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9328-L9329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9328-L9329) · [Before (L9668-L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9668-L9669)

```diff
-           if ((0, uN.b)()) return;
-           (0, LN.c)(!0 === (null === (nN = (0, QN.h)()) || void 0 === nN || null === (eN = nN.currentViewer) || void 0 === eN ? void 0 : eN.unsavedChanges), NN)
+           if ((0, Es.e)()) return;
+           (0, xs.e)(!0 === (null === (ws = (0, vs.k)()) || void 0 === ws || null === (Gs = ws.currentViewer) || void 0 === Gs ? void 0 : Gs.unsavedChanges), ss)
```

#### 1013. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9676` → after: `L9336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9336) · [Before (L9676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9676)

```diff
-         Dd = !1, (0, vN.i)();
+         TZ = !1, (0, Rs.d)();
```

#### 1014. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9679` → after: `L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9339) · [Before (L9679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9679)

```diff
-           null === (nN = (0, xN.s)()) || void 0 === nN || nN.clearWasmCameraScreen()
+           null === (ws = (0, as.r)()) || void 0 === ws || ws.clearWasmCameraScreen()
```

#### 1015. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9691` → after: `L9351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9351) · [Before (L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9691)

```diff
-           }), HN.k.dr("leaveGame", {
+           }), bs.j.bo("leaveGame", {
```

#### 1016. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9693` → after: `L9353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9353) · [Before (L9693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9693)

```diff
-           }), (0, fN.O)()
+           }), (0, Zs.I)()
```

#### 1017. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9697` → after: `L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9357) · [Before (L9697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9697)

```diff
-         return (0, QN.c)()
+         return (0, vs.d)()
```

#### 1018. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9701` → after: `L9361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9361) · [Before (L9701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9701)

```diff
-   45513: (NN, nN, eN) => {
+   45239: (ss, ws, Gs) => {
```

#### 1019. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9706` → after: `L9365-L9366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9365-L9366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9365-L9366) · [Before (L9706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9706)

```diff
-       g: () => uN
+       j: () => Ks,
+       n: () => Es
```

#### 1020. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9718` → after: `L9378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9378) · [Before (L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9718)

```diff
-       return `it sent no start within ${Math.round(NN)} ms`
+       return `it sent no start within ${Math.round(ss)} ms`
```

#### 1021. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9761` → after: `L9421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9421) · [Before (L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9761)

```diff
-   44203: (NN, nN, eN) => {
+   43916: (ss, ws, Gs) => {
```

#### 1022. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9765-L9766` → after: `L9425-L9426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9425-L9426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9425-L9426) · [Before (L9765-L9766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9765-L9766)

```diff
-     var tN = eN(448),
-       ON = eN(757);
+     var us = Gs(418),
+       ns = Gs(716);
```

#### 1023. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9771-L9772` → after: `L9431-L9432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9431-L9432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9431-L9432) · [Before (L9771-L9772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9771-L9772)

```diff
-       const nN = (0, tN.sc)(NN);
-       return "greenville" === nN ? !(0, tN.mc)(NN) : "classic" !== nN ? VN.has(nN) : !(0, ON.k)(NN) && !uN.has((0, tN.mc)(NN))
+       const ws = (0, us.ac)(ss);
+       return "greenville" === ws ? !(0, us.Wb)(ss) : "classic" !== ws ? cs.has(ws) : !(0, ns.l)(ss) && !Es.has((0, us.Wb)(ss))
```

#### 1024. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9775` → after: `L9435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9435) · [Before (L9775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9775)

```diff
-   41922: (NN, nN, eN) => {
+   41703: (ss, ws, Gs) => {
```

#### 1025. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9781-L9785` → after: `L9441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9441) · [Before (L9781-L9785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9781-L9785)

```diff
-       C: () => GN,
-       G: () => HN,
-       I: () => XN,
-       M: () => hN,
-       b: () => RN,
+       c: () => ls,
```

#### 1026. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9788` → after: `L9446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9446) · [Before (L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9788)

```diff
-       j: () => oN,
+       k: () => Ks,
```

#### 1027. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9790` → after: `L9448-L9450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9448-L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9448-L9450) · [Before (L9790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9790)

```diff
-       r: () => KN,
+       p: () => cs,
+       s: () => es,
+       t: () => Os,
```

#### 1028. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9816` → after: `L9476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9476) · [Before (L9816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9816)

```diff
-       return `~${function(NN){return NN.length<2?NN:":"===NN[1]?NN[0]:NN[0]+NN[1]}(nN)}~${NN}`
+       return `~${function(ss){return ss.length<2?ss:":"===ss[1]?ss[0]:ss[0]+ss[1]}(ws)}~${ss}`
```

#### 1029. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9885` → after: `L9545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9545) · [Before (L9885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9885)

```diff
-       if (ON <= nN) return `t ${NN}`;
+       if (ns <= ws) return `t ${ss}`;
```

#### 1030. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9937` → after: `L9597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR9597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0c086f6e66a272f639e1bda70245f4e0576534b9...build/bloxd.io/usu52f.2792ba6c#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L9597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/usu52f.2792ba6c/bundles/bloxd.io/chunks/js/wasmPlay.js#L9597) · [Before (L9937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0c086f6e66a272f639e1bda70245f4e0576534b9/bundles/bloxd.io/chunks/js/wasmPlay.js#L9937)

```diff
-   45453: (NN, nN, eN) => {
+   45184: (ss, ws, Gs) => {
```
