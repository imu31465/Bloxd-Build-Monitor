# Changed — Bundle Modifications Report (Part 052 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `52 / 119` (**275** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 051](part-051.md) · [Part 053 →](part-053.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 19. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1477-L1560` → after: `L791-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L791-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L791-L797) · [Before (L1477-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L1477-L1560)

```diff
-     Sx.SnippetUrl = "https://snippet.babylonjs.com";
-     var dx, Gx, ux = Hx(41432);
-     class ax extends vx.e {
-       _isShaderMaterial(xx) {
-         return !!xx && "ShaderMaterial" === xx.getClassName()
-       }
-       constructor(xx) {
-         let Ex = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           vx = arguments.length > 5 ? arguments[5] : void 0,
-           Bx = arguments.length > 6 ? arguments[6] : void 0,
-           ox = arguments.length > 7 ? arguments[7] : void 0;
-         super(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Ex, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = vx, this.useVertexAlpha = Bx, this.color = new  … [truncated]
-         const fx = {
-           attributes: [rx.m.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
- ... (68 more removed lines; see GitHub link above)
+ 
+     function mw(TT, wT, NT, dT) {
+       TT.DH("matrix", function(TT, wT) {
+         const NT = new Float32Array(16 * wT);
+         for (let dT = 0; dT < wT; dT++) {
+           const wT = 16 * dT;
+           NT[wT] = 1, NT[wT + 5] = 1, NT[wT + 10] = 1, NT[wT + 12] = TT[3 * dT], NT[wT + 13] = TT[3 * dT + 1], NT[wT + 14] = TT[3 * dT + 2], NT[wT + 15] = 1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1563-L1570` → after: `L800-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L800-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L800-L839) · [Before (L1563-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L1563-L1570)

```diff
-       }
-       serialize(xx) {
-         super.serialize(xx), xx.color = this.color.THx(), xx.alpha = this.alpha
-       }
-       static Parse(xx, Ex) {
-         const Hx = new ax(xx.name, Ex);
-         return Hx.color = Kx.e.FromArray(xx.color), Hx.alpha = xx.alpha, Hx
-       }
+       }(wT, dT), 16, !0), TT.DH("color", NT, 4, !0), TT.isVisible = dT > 0
+     }
+ 
+     function Ww(TT) {
+       const {
+         camera: wT,
+         translucent: NT
+       } = TT, dT = [wT.position.x, wT.position.y, wT.position.z], yT = TT.translucentSortedFrom;
+       if (null !== yT && Math.hypot(dT[0] - yT[0], dT[1] - yT[1], dT[2] - yT[2]) < ZT) return;
+       TT.translucentSortedFrom = dT;
+       const rT = new Float64Array(NT.count),
+         xT = new Uint32Array(NT.count);
+       for (let oT = 0; oT < NT.count; oT++) {
+         const TT = NT.gW[3 * oT] - dT[0],
+           wT = NT.gW[3 * oT + 1] - dT[1],
+           yT = NT.gW[3 * oT + 2] - dT[2];
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1572-L1575` → after: `L841-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L841-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L841-L864) · [Before (L1572-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L1572-L1575)

```diff
-     ax.ForceGLSL = !1;
-     class Rx extends Bx.b {
-       constructor(xx, Ex) {
-         super(xx, Ex), this.intersectionThreshold = Ex.intersectionThreshold
+ 
+     function Sw(TT, wT, NT) {
+       let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: Tw,
+         pitch: ww
+       };
+       const yT = [TT.max[0] - TT.min[0], TT.max[1] - TT.min[1], TT.max[2] - TT.min[2]],
+         rT = Fw(dT),
+         xT = Rw(dT.heading),
+         YT = Xw(rT, xT),
+         GT = Math.tan(NT / 2),
+         oT = GT * wT;
+       let VT = 1;
+       for (const hT of [-yT[0] / 2, yT[0] / 2])
+         for (const TT of [-yT[1] / 2, yT[1] / 2])
+           for (const wT of [-yT[2] / 2, yT[2] / 2]) {
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1577-L1578` → after: `L866-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L866-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L866-L876) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L1577-L1578)

```diff
-       getClassName() {
-         return "InstancedLinesMesh"
+     }
+ 
+     function Aw(TT, wT, NT) {
+       const dT = Mw(TT),
+         yT = Mw(NT),
+         rT = uw(TT.position, fw(wT, -1)),
+         xT = [0, 1, 2].reduce(((TT, wT) => uw(TT, fw(yT[wT], kw(rT, dT[wT])))), [0, 0, 0]);
+       return {
+         position: uw(wT, xT),
+         heading: NT.heading,
+         pitch: NT.pitch
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1581` → after: `L879-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L879-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L879-L974) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L1581)

```diff
-     let tx = !1;
+ 
+     function Dw(TT) {
+       return fw(uw(TT.min, TT.max), .5)
+     }
+ 
+     function Mw(TT) {
+       const wT = Fw(TT),
+         NT = Rw(TT.heading);
+       return [wT, NT, Xw(wT, NT)]
+     }
+ 
+     function uw(TT, wT) {
+       return [TT[0] + wT[0], TT[1] + wT[1], TT[2] + wT[2]]
+     }
+ 
+     function fw(TT, wT) {
+ ... (80 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L1584-L1585` → after: `L977-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L977-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/306.js#L977-L979) · [Before (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/306.js#L1584-L1585)

```diff
-       tx || (tx = !0, vx.e._LinesMeshParser = (xx, Ex) => ax.Parse(xx, Ex))
-     }(dx = ax.prototype).enableEdgesRendering ?? (dx.enableEdgesRendering = (0, ux.h)("LinesMesh", "enableEdgesRendering")), (Gx = Rx.prototype).enableEdgesRendering ?? (Gx.enableEdgesRendering = (0, ux.h)("InstancedLinesMesh", "enableEdgesRendering"))
+       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rT;
+       (0, yT.u)(dT.f.PointerLock, dT.h.Releasing, 0, 0, 0), TT()
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L6)

```diff
-   41998: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       default: () => yH
+   42315: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => GT,
+       h: () => YT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L9-L12) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L12)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx);
-     const Bx = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       ox = 3e3;
+     var dT = NT(4260),
+       yT = NT(1414),
+       rT = NT(40056),
+       xT = NT(1513);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L15-L25` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L15) · [Before (L15-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L15-L25)

```diff
-       return xx.down && xx.inPlay && !xx.bound
-     }
- 
-     function cx(xx, Ex) {
-       let Hx = 0,
-         Kx = xx.length;
-       for (; Hx < Kx;) {
-         const rx = Hx + Kx >> 1;
-         xx[rx].atMs <= Ex ? Hx = rx + 1 : Kx = rx
-       }
-       return Hx - 1
+       return `AchievementDifficulty-${TT}`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L30-L31` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L20-L21) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L30-L31)

```diff
-         code: Ex,
-         unbound: Hx
+         difficulty: wT,
+         labelShown: NT = !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L33-L106` → after: `L23-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L23-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L23-L38) · [Before (L33-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L33-L106)

```diff
-       return `${Ex}:${Hx}`
-     }
- 
-     function px(xx, Ex) {
-       return Ex[1] - xx[1] || (xx[0] < Ex[0] ? -1 : 1)
-     }
-     const hx = {
-       Mouse1: "Left click",
-       Mouse2: "Middle click",
-       Mouse3: "Right click",
-       Mouse4: "Back button",
-       Mouse5: "Forward button",
-       Space: "Space",
-       Escape: "Esc",
-       ShiftLeft: "Shift",
-       ShiftRight: "Right Shift",
- ... (58 more removed lines; see GitHub link above)
+       const {
+         t: GT
+       } = (0, yT.G)(), oT = dT.f.indexOf(wT) + 1;
+       return (0, xT.jsxs)("span", {
+         className: `AchievementDifficultyPips ${YT(wT)}`,
+         children: [(0, xT.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: dT.f.map(((TT, wT) => (0, xT.jsx)("span", {
+             className: wT < oT ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, TT)))
+         }), (0, xT.jsx)("span", {
+           className: NT ? "AchievementDifficultyLabel" : "VisuallyHidden",
+           children: (0, rT.l)(GT, wT)
+         })]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L111-L112` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L52-L54) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L111-L112)

```diff
-         draw: Ex,
-         className: Hx
+         value: wT,
+         target: NT,
+         compact: dT = !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L114-L126` → after: `L56-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L56-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L56-L83) · [Before (L114-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L114-L126)

```diff
-       const rx = (0, Kx.useRef)(null);
-       return (0, Kx.useEffect)((() => {
-         const xx = rx.current,
-           Hx = xx.getContext("2d");
-         if (null === Ex || null === Hx) return;
-         const {
-           clientWidth: Kx,
-           clientHeight: vx
-         } = xx, Bx = window.devicePixelRatio;
-         xx.width = Math.round(Kx * Bx), xx.height = Math.round(vx * Bx), Hx.setTransform(Bx, 0, 0, Bx, 0, 0), Ex(Hx, Kx, vx, xx)
-       }), [Ex]), (0, Yx.jsx)("canvas", {
-         ref: rx,
-         className: Hx
+       const {
+         t: YT,
+         selectedLanguage: GT
+       } = (0, rT.G)(), oT = YT("achievements:progress", {
+         value: wT.toLocaleString(GT.code),
+         target: NT.toLocaleString(GT.code)
+       });
+       return (0, xT.jsxs)("div", {
+         className: yT()("AchievementProgress", {
+           Compact: dT
+         }),
+         children: [(0, xT.jsx)("div", {
+           className: "AchievementProgressBar",
+           role: "progressbar",
+           "aria-valuemin": 0,
+           "aria-valuemax": NT,
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L132-L138` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L100-L101) · [Before (L132-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L132-L138)

```diff
-         controller: Ex,
-         frames: Hx,
-         input: rx,
-         markers: vx,
-         inactiveRanges: Bx,
-         videoGaps: cx,
-         labels: Tx
+         rarity: wT,
+         className: NT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L141-L350` → after: `L104-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L104-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L104-L112) · [Before (L141-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L141-L350)

```diff
-         timeline: hx
-       } = Ex, Rx = (0, Kx.useRef)(null), [tx, Ax] = (0, Kx.useState)(0), [bx, Qx] = (0, Kx.useState)(null), nx = (0, Kx.useRef)(null), wx = Math.max(1, hx.durationMs);
-       ! function(xx, Ex, Hx) {
-         (0, Kx.useEffect)((() => {
-           let Kx = 0,
-             rx = NaN;
-           const vx = () => {
-             var Bx;
-             Kx = requestAnimationFrame(vx);
-             const ox = (null !== (Bx = Ex.current) && void 0 !== Bx ? Bx : xx.getPositionMs()) / Math.max(1, xx.timeline.durationMs) * 100;
-             ox !== rx && (rx = ox, Hx.current.style.setProperty("--brv-position", `${ox}%`))
-           };
-           return vx(), () => {
-             cancelAnimationFrame(Kx)
-           }
-         }), [xx])
- ... (194 more removed lines; see GitHub link above)
+         t: dT,
+         selectedLanguage: oT
+       } = (0, rT.G)();
+       return (0, GT.jsxs)("span", {
+         className: yT()("AchievementRarityLabel", `AchievementRarity-${wT.tier}`, NT),
+         children: [(0, GT.jsx)(xT.d, {
+           name: "gem"
+         }), (0, YT.r)(dT, oT.code, wT)]
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L352-L362` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L114-L131) · [Before (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L352-L362)

```diff
-     var tx = Hx(6662),
-       Ax = Hx(1391),
-       bx = Hx(6455),
-       Qx = Hx(1781),
-       nx = Hx(1772),
-       wx = Hx(1700),
-       Dx = Hx(8886),
-       Fx = Hx(7433),
-       Xx = Hx(7431);
-     const qx = [.5, 1, 2, 4, 8, 16];
-     var gx = Hx(42005);
+   },
+   42297: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => WT,
+       e: () => hT,
+       f: () => RT,
+       g: () => YT,
+       h: () => mT,
+       i: () => ST,
+       m: () => AT,
+       n: () => FT,
+       o: () => oT,
+       r: () => BT,
+       u: () => VT
+     });
+     var dT = NT(4260),
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L365-L371` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L134-L144) · [Before (L365-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L365-L371)

```diff
-       const Ex = xx.filter((xx => xx.endMs > xx.startMs)).sort(((xx, Ex) => xx.startMs - Ex.startMs)),
-         Hx = [];
-       for (const Kx of Ex) {
-         const xx = Hx.at(-1);
-         void 0 !== xx && Kx.startMs <= xx.endMs ? xx.endMs = Math.max(xx.endMs, Kx.endMs) : Hx.push({
-           ...Kx
-         })
+       var wT, NT;
+       const dT = TT.filter((TT => null !== TT.unlockedAt)),
+         yT = null !== (wT = dT.at(-1)) && void 0 !== wT ? wT : TT[0],
+         rT = null !== (NT = TT.slice(null === yT.unlockedAt ? 0 : TT.indexOf(yT) + 1).find((TT => null === TT.unlockedAt))) && void 0 !== NT ? NT : null,
+         xT = dT.filter((TT => TT.toClaim));
+       return {
+         key: TT[0].key,
+         tiers: TT,
+         face: yT,
+         next: rT,
+         toClaim: xT
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L375-L411` → after: `L147-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L147-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L147-L158) · [Before (L375-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L375-L411)

```diff
-     class Ix {
-       constructor(xx) {
-         this.Ph = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Ph = Vx(xx), this.positionStarts = [];
-         let Ex = 0;
-         for (const Hx of this.Ph) this.positionStarts.push(Ex), Ex += Hx.endMs - Hx.startMs;
-         this.durationMs = Ex
-       }
-       get startMs() {
-         var xx, Ex;
-         return null !== (xx = null === (Ex = this.Ph[0]) || void 0 === Ex ? void 0 : Ex.startMs) && void 0 !== xx ? xx : 0
-       }
-       get endMs() {
-         var xx, Ex;
-         return null !== (xx = null === (Ex = this.Ph.at(-1)) || void 0 === Ex ? void 0 : Ex.endMs) && void 0 !== xx ? xx : 0
-       }
-       toPosition(xx) {
- ... (21 more removed lines; see GitHub link above)
+ 
+     function YT(TT) {
+       if (0 === TT.toClaim.length) return null;
+       const wT = TT.toClaim.filter((TT => TT.claimableHere)),
+         NT = wT.length > 0 ? wT : TT.toClaim;
+       let dT = 0;
+       for (const yT of NT) dT += yT.xp;
+       return {
+         keys: wT.map((TT => TT.key)),
+         xp: dT,
+         rewards: (0, yT.g)(NT.map((TT => TT.reward))),
+         here: wT.length > 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L416` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L163-L165) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L416)

```diff
-       return [...xx].sort(((xx, Ex) => xx.startMs - Ex.startMs))
+       let wT = null;
+       for (const NT of TT.toClaim) NT.claimableHere && (null === wT || NT.unlockedAt > wT) && (wT = NT.unlockedAt);
+       return wT
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L420-L433` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L169-L170) · [Before (L420-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L420-L433)

```diff
-       let Hx = 1 / 0,
-         Kx = -1 / 0;
-       const rx = xx => {
-         Hx = Math.min(Hx, xx), Kx = Math.max(Kx, xx)
-       };
-       for (const vx of [...xx.videoSegments, ...xx.telemetryChunks]) rx(vx.startMs), rx(vx.endMs);
-       for (const vx of xx.domEvents) rx(Ex.toEpoch(vx.timestamp));
-       return Hx < Kx ? {
-         startMs: Hx,
-         endMs: Kx
-       } : {
-         startMs: 0,
-         endMs: 0
-       }
+       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return hT((0, rT.n)(TT, wT, NT).filter((TT => !(0, dT.fb)(TT.definition, NT))), (0, dT.W)(wT))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L435-L466` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L172-L174) · [Before (L435-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L435-L466)

```diff
-     class Ux {
-       constructor(xx, Ex) {
-         this.wallNowMs = Ex, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = xx, this.anchorWallMs = Ex()
-       }
-       get playing() {
-         return this.playingState
-       }
-       get speed() {
-         return this.speedState
-       }
-       timeMs() {
-         return this.timeAtWall(this.wallNowMs())
-       }
-       timeAtWall(xx) {
-         return this.playingState ? this.anchorTimeMs + (xx - this.anchorWallMs) * this.speedState : this.anchorTimeMs
-       }
- ... (16 more removed lines; see GitHub link above)
+ 
+     function VT(TT, wT) {
+       return (0, dT.ab)(TT, wT).length > 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L468-L472` → after: `L176-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L176-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L176-L181) · [Before (L468-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L468-L472)

```diff
-     const kx = "bloxd-clock";
-     class Mx {
-       constructor(xx) {
-         this.samples = void 0, this.samples = [];
-         for (const Hx of xx) {
+ 
+     function hT(TT, wT) {
+       const NT = new Map(TT.map((TT => [TT.id, TT]))),
+         dT = new Map;
+       for (const rT of wT) {
+         const TT = rT.ids.flatMap((TT => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L474-L486` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L183-L185) · [Before (L474-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L474-L486)

```diff
-           const xx = Hx.data;
-           Hx.type === gx.d.Custom && (null === xx || void 0 === xx ? void 0 : xx.tag) === kx && "number" === typeof(null === (Ex = xx.payload) || void 0 === Ex ? void 0 : Ex.epochMs) && this.samples.push({
-             domMs: Hx.timestamp,
-             offsetMs: xx.payload.epochMs - Hx.timestamp
-           })
-         }
-         this.samples.sort(((xx, Ex) => xx.domMs - Ex.domMs))
-       }
-       toEpoch(xx) {
-         return xx + this.offsetAtDom(xx)
-       }
-       toDom(xx) {
-         return xx - this.offsetAtDom(xx)
+           return null !== (wT = NT.get(TT)) && void 0 !== wT ? wT : []
+         }));
+         for (const wT of rT.ids) dT.set(wT, TT)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L488-L496` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L187-L190) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L488-L496)

```diff
-       offsetAtDom(xx) {
-         var Ex, Hx;
-         let Kx = 0,
-           rx = this.samples.length - 1;
-         for (; Kx < rx;) {
-           const Ex = Math.ceil((Kx + rx) / 2);
-           this.samples[Ex].domMs <= xx ? Kx = Ex : rx = Ex - 1
-         }
-         return null !== (Ex = null === (Hx = this.samples[Kx]) || void 0 === Hx ? void 0 : Hx.offsetMs) && void 0 !== Ex ? Ex : 0
+       const yT = [];
+       for (const rT of TT) {
+         const TT = dT.get(rT.id);
+         TT ? TT[0] === rT && yT.push(xT(TT)) : yT.push(xT([rT]))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L510-L535` → after: `L195-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L195-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L195-L203) · [Before (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L510-L535)

```diff
-     function Wx(xx, Ex, Hx) {
-       return function(xx, Ex) {
-         const Hx = [];
-         for (const Kx of xx) {
-           let xx = Kx.startMs;
-           for (const rx of Ex) rx.endMs <= xx || rx.startMs >= Kx.endMs || (rx.startMs > xx && Hx.push({
-             startMs: xx,
-             endMs: rx.startMs
-           }), xx = Math.max(xx, rx.endMs));
-           xx < Kx.endMs && Hx.push({
-             startMs: xx,
-             endMs: Kx.endMs
-           })
-         }
-         return Hx
-       }(function(xx) {
- ... (10 more removed lines; see GitHub link above)
+     function mT(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const NT = TT.scopes.filter((TT => TT !== dT.cb)),
+         yT = TT => {
+           if (TT.scope === dT.cb) return NT.length;
+           const wT = NT.indexOf(TT.scope);
+           return -1 === wT ? NT.length + 1 : wT
+         };
+       return TT.shown.sets.filter((TT => VT(TT, wT))).sort(((TT, wT) => yT(TT) - yT(wT)))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L538-L540` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L206-L207) · [Before (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L538-L540)

```diff
-     function ix(xx) {
-       var Ex, Hx, Kx;
-       return xx.type === gx.d.IncrementalSnapshot ? Jx.has(null !== (Hx = null === (Kx = xx.data) || void 0 === Kx ? void 0 : Kx.source) && void 0 !== Hx ? Hx : -1) : xx.type === gx.d.Custom && (null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.tag) === ex
+     function WT(TT, wT) {
+       return TT.tiers.some((TT => TT.key === wT))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L552-L561` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L210-L212) · [Before (L552-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L552-L561)

```diff
-     function Cx(xx) {
-       var Ex, Hx;
-       const Kx = xx.data;
-       if (xx.type !== gx.d.IncrementalSnapshot || (null === Kx || void 0 === Kx ? void 0 : Kx.source) !== gx.f.MouseInteraction) return null;
-       const rx = zx[null !== (Ex = Kx.type) && void 0 !== Ex ? Ex : -1],
-         vx = null !== rx && void 0 !== rx ? rx : Nx[null !== (Hx = Kx.type) && void 0 !== Hx ? Hx : -1];
-       return void 0 === vx ? null : {
-         kind: 1 === Kx.pointerType ? "touch" : vx,
-         change: void 0 === rx ? -1 : 1
-       }
+     function BT(TT, wT) {
+       var NT;
+       return null !== (NT = TT.tiers.find((TT => TT.key === wT))) && void 0 !== NT ? NT : TT.face
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L564` → after: `L215-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L215-L219) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L564)

```diff
-     function sx(xx) {
+     function FT(TT, wT) {
+       return TT.tiers.filter((TT => TT !== wT))
+     }
+ 
+     function RT(TT, wT) {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L566` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L221) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L566)

```diff
-       return xx.type === gx.d.IncrementalSnapshot && (null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.source) === gx.f.Scroll
+       return null !== (NT = TT.find((TT => WT(TT, wT)))) && void 0 !== NT ? NT : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L569-L582` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L224-L226) · [Before (L569-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L569-L582)

```diff
-     function xE(xx, Ex, Hx) {
-       const Kx = [],
-         rx = {},
-         vx = (xx, Ex) => {
-           const Hx = rx[xx];
-           void 0 !== Hx && (Kx.push({
-             startMs: Hx.sinceMs,
-             endMs: Math.min(Ex, Hx.sinceMs + 6e4)
-           }), delete rx[xx])
-         };
-       let Bx = 0;
-       const ox = xx => {
-         for (; Bx < Hx.length && Hx[Bx].startMs <= xx; Bx++) vx("mouse", Hx[Bx].startMs), vx("touch", Hx[Bx].startMs)
-       };
+     function ST(TT) {
+       var wT, NT;
+       let dT = null;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L584-L599` → after: `L228-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L228-L234) · [Before (L584-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L584-L599)

```diff
-         const xx = Ex.toEpoch(fx.timestamp);
-         ox(xx);
-         for (const Ex of ["mouse", "touch"]) void 0 !== rx[Ex] && xx - rx[Ex].sinceMs > 6e4 && vx(Ex, xx);
-         if (sx(fx)) vx("touch", xx);
-         else {
-           const Ex = Cx(fx),
-             Hx = null === Ex ? void 0 : rx[Ex.kind];
-           1 === (null === Ex || void 0 === Ex ? void 0 : Ex.change) && void 0 === Hx ? rx[Ex.kind] = {
-             count: 1,
-             sinceMs: xx
-           } : null !== Ex && void 0 !== Hx && (Hx.count += Ex.change, 0 === Hx.count && vx(Ex.kind, xx))
-         }
-         ix(fx) && Kx.push({
-           startMs: xx,
-           endMs: xx
-         })
+         var yT;
+         const {
+           next: TT
+         } = xT;
+         if (!TT || !(0, rT.s)(TT)) continue;
+         const wT = null === (yT = dT) || void 0 === yT ? void 0 : yT.next;
+         (!wT || (0, rT.c)(TT, wT) < 0) && (dT = xT)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L601` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L236) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L601)

```diff
-       return ox(1 / 0), vx("mouse", 1 / 0), vx("touch", 1 / 0), Kx.sort(((xx, Ex) => xx.startMs - Ex.startMs))
+       return null !== (wT = null === (NT = dT) || void 0 === NT ? void 0 : NT.key) && void 0 !== wT ? wT : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L605-L620` → after: `L240-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L240-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L240-L246) · [Before (L605-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L605-L620)

```diff
-       const Hx = [];
-       for (const Bx of xx)
-         if (Bx.type === gx.d.Custom) {
-           var Kx;
-           const xx = null === (Kx = Bx.data) || void 0 === Kx ? void 0 : Kx.tag,
-             rx = void 0 === xx ? void 0 : Ox[xx];
-           void 0 !== rx && Hx.push({
-             kind: rx,
-             atMs: Ex.toEpoch(Bx.timestamp)
-           })
-         } else if (Bx.type === gx.d.Plugin) {
-         var rx, vx;
-         const xx = Bx.data;
-         "rrweb/console@1" !== (null === xx || void 0 === xx ? void 0 : xx.plugin) || "error" !== (null === (rx = xx.payload) || void 0 === rx ? void 0 : rx.level) && "assert" !== (null === (vx = xx.payload) || void 0 === vx ? void 0 : vx.level) || Hx.push({
-           kind: "error",
-           atMs: Ex.toEpoch(Bx.timestamp)
+       var NT, dT, yT, xT, YT;
+       let oT = null;
+       for (const rT of wT) {
+         const TT = GT(rT);
+         null !== TT && (null === oT || TT > oT.at) && (oT = {
+           key: rT.key,
+           at: TT
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L623-L658` → after: `L249-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L249-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L249-L294) · [Before (L623-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L623-L658)

```diff
-       return Hx
-     }
-     const HE = 3e6;
-     class KE {
-       constructor(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HE;
-         this.fetchUrls = xx, this.onUrls = Ex, this.wallNowMs = Hx, this.refreshableAfterMs = Kx, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Hx()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const xx = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
- ... (20 more removed lines; see GitHub link above)
+       if (oT) return oT.key;
+       const VT = null === (NT = wT[0]) || void 0 === NT ? void 0 : NT.face.scope,
+         hT = void 0 !== VT && TT.scopes.includes(VT) ? ST(wT) : null;
+       if (null !== hT) return hT;
+       const mT = null !== (dT = null !== (yT = null !== (xT = wT.find((TT => {
+         let {
+           next: wT
+         } = TT;
+         return null !== wT && (0, rT.s)(wT)
+       }))) && void 0 !== xT ? xT : wT.find((TT => {
+         let {
+           next: wT
+         } = TT;
+         return null !== wT && !wT.hidden
+       }))) && void 0 !== yT ? yT : wT.find((TT => {
+         let {
+ ... (30 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L660-L710` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L296-L304) · [Before (L660-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L660-L710)

```diff
-     class rE {
-       constructor(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HE;
-         this.source = xx, this.description = Ex, this.wallNowMs = Hx, this.refreshableAfterMs = Kx, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
-       }
-       reset(xx) {
-         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
-         const Ex = this.wallNowMs();
-         for (const Hx of xx) this.entries.set(Hx.sequence, {
-           urls: Hx,
-           fetchedAtWallMs: Ex
-         })
-       }
-       get(xx) {
-         const Ex = this.getFresh(xx);
- ... (35 more removed lines; see GitHub link above)
+     var xT = NT(1876),
+       YT = NT(1345),
+       GT = NT(26);
+ 
+     function oT() {
+       const [TT, wT] = (0, dT.useState)((() => yT.achievementClientState.getSnapshot()));
+       return (0, dT.useEffect)((() => (wT(yT.achievementClientState.getSnapshot()), yT.achievementClientState.subscribe((() => {
+         wT(yT.achievementClientState.getSnapshot())
+       })))), []), TT
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L712-L731` → after: `L306-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L306-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L306-L309) · [Before (L712-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L712-L731)

```diff
-     class vE {
-       constructor(xx, Ex, Hx, Kx) {
-         let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           Bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : HE;
-         this.load = Ex, this.onLoaded = Hx, this.onFailed = Kx, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = BE([]), this.hidden = [], this.destroyed = !1, this.chunks = [...xx].sort(((xx, Ex) => xx.startMs - Ex.startMs)).map((xx => ({
-           chunk: xx,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new rE(rx, "telemetry URLs", vx, Bx), this.urls.reset(cE(xx))
-       }
-       get telemetry() {
-         return this.merged
-       }
-       get hiddenRanges() {
- ... (4 more removed lines; see GitHub link above)
+     const VT = new class {
+       constructor(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.fetchRarities = TT, this.now = wT, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L733-L751` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L311-L312) · [Before (L733-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L733-L751)

```diff
-       update(xx, Ex, Hx) {
-         if (null === this.load || this.destroyed) return;
-         const Kx = Ex.toPosition(xx),
-           rx = Ex.toTime(Kx - 1e4),
-           vx = Ex.toTime(Kx + 6e4 * Math.max(1, Hx)),
-           Bx = Ex.toTime(Kx + 12e4 * Math.max(1, Hx)),
-           ox = this.chunks.filter((xx => "idle" === xx.status && xx.chunk.endMs >= rx && xx.chunk.startMs <= Bx)).sort(((Ex, Hx) => TE(xx, Ex.chunk) - TE(xx, Hx.chunk)));
-         this.urls.request(ox.flatMap((xx => {
-           var Ex;
-           let {
-             chunk: Hx
-           } = xx;
-           return null !== (Ex = Hx.sequence) && void 0 !== Ex ? Ex : []
-         })));
-         for (const fx of ox) {
-           if (this.loading >= 3) return;
- ... (3 more removed lines; see GitHub link above)
+       get() {
+         return this.rarities
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L753-L757` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L314-L316) · [Before (L753-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L753-L757)

```diff
-       replaceUrls(xx) {
-         this.urls.reset(cE(xx));
-         for (const Ex of this.chunks) {
-           const Hx = xx.find((xx => xx.startMs === Ex.chunk.startMs && xx.endMs === Ex.chunk.endMs));
-           void 0 !== Hx && (Ex.chunk = Hx, "failed" === Ex.status && (Ex.status = "idle"))
+       subscribe(TT) {
+         return this.listeners.add(TT), () => {
+           this.listeners.delete(TT)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L760-L773` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L319-L324) · [Before (L760-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L760-L773)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
-       }
-       getUrl(xx) {
-         var Ex;
-         if (void 0 === xx.sequence) return null !== (Ex = xx.url) && void 0 !== Ex ? Ex : null;
-         const Hx = this.urls.get(xx.sequence);
-         return "string" === typeof Hx ? null : Hx.url
-       }
-       startLoad(xx, Ex, Hx) {
-         xx.status = "loading", xx.attempts++, this.loading++, Hx(Ex).then((Ex => {
-           this.destroyed || (xx.status = "loaded", xx.telemetry = Ex, this.merge(), this.onLoaded())
-         })).catch((Ex => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${xx.chunk.startMs}-${xx.chunk.endMs}.`, Ex), xx.status = xx.attempts < 2 ? "idle" : "failed", this.onFailed())
+       load() {
+         const TT = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && TT - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = TT, this.fetchRarities().then((TT => {
+           this.mocked || this.set(rT(TT))
+         }), (TT => {
+           console.error("Failed to load achievement rarities", TT)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L775-L776` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L326-L327) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L775-L776)

```diff
-           this.loading--
-         }))
+           this.fetching = !1
+         })))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L778-L814` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L329-L330) · [Before (L778-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L778-L814)

```diff
-       merge() {
-         const xx = function(xx) {
-           const Ex = [];
-           let Hx = !1;
-           for (const Kx of xx) {
-             const xx = Ex.at(-1);
-             if (null === Kx.telemetry) {
-               Hx = !1;
-               continue
-             }
-             const rx = oE(Kx.telemetry, Kx.chunk);
-             void 0 !== xx && Hx && Kx.chunk.startMs <= xx.endMs + 1e3 ? (xx.telemetry.push(rx), xx.endMs = Kx.chunk.endMs) : (Ex.push({
-               telemetry: [rx],
-               endMs: Kx.chunk.endMs
-             }), Hx = !0)
-           }
- ... (21 more removed lines; see GitHub link above)
+       setMock(TT) {
+         this.mocked = !0, this.set(rT(TT))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L816-L825` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L332-L334) · [Before (L816-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L816-L825)

```diff
-     }
- 
-     function BE(xx) {
-       return {
-         inputRecorded: xx.some((xx => xx.keys.length > 0)),
-         frames: xx.flatMap((xx => xx.frames)),
-         states: xx.flatMap((xx => xx.states)),
-         events: xx.flatMap((xx => xx.events)),
-         actions: xx.flatMap((xx => xx.actions)),
-         keys: xx.flatMap((xx => xx.keys))
+       set(TT) {
+         this.rarities = TT;
+         for (const wT of this.listeners) wT()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L827` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L336) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L827)

```diff
-     }
+     }((async () => xT.e.makeSocialApiRequest("/social/get-achievement-rarity", await YT.userContextManager.getCurrentUserContext())));
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L829-L839` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L338-L342) · [Before (L829-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L829-L839)

```diff
-     function oE(xx, Ex) {
-       const {
-         actions: Hx
-       } = xx;
-       return !xx.inputRecorded || Hx.length > 0 && Hx[0].atMs <= Ex.startMs + 1 ? xx : {
-         ...xx,
-         actions: [{
-           atMs: Ex.startMs,
-           bits: 0
-         }, ...Hx]
-       }
+     function hT() {
+       const [TT, wT] = (0, dT.useState)((() => VT.get()));
+       return (0, dT.useEffect)((() => (VT.load(), wT(VT.get()), VT.subscribe((() => {
+         wT(VT.get())
+       })))), []), TT
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L843-L849` → after: `L377-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L377-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L377-L386) · [Before (L843-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L843-L849)

```diff
-       const Hx = xx.actions.at(-1);
-       return void 0 === Hx || 0 === Hx.bits ? xx : {
-         ...xx,
-         actions: [...xx.actions, {
-           atMs: Ex,
-           bits: 0
-         }]
+       const NT = TT - wT;
+       return NT <= 0 ? null : NT >= VT ? {
+         unit: "days",
+         count: Math.floor(NT / VT)
+       } : NT >= oT ? {
+         unit: "hours",
+         count: Math.floor(NT / oT)
+       } : {
+         unit: "minutes",
+         count: Math.max(1, Math.floor(NT / GT))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L854-L961` → after: `L391-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L391-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L391-L394) · [Before (L854-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L854-L961)

```diff
-       return xx.flatMap((xx => {
-         let {
-           sequence: Ex,
-           url: Hx
-         } = xx;
-         return void 0 === Ex || void 0 === Hx ? [] : [{
-           sequence: Ex,
-           url: Hx
-         }]
-       }))
-     }
- 
-     function TE(xx, Ex) {
-       return xx < Ex.startMs ? Ex.startMs - xx : xx > Ex.endMs ? 2 * (xx - Ex.endMs) : 0
-     }
-     class pE {
- ... (92 more removed lines; see GitHub link above)
+       let {
+         retiresAt: wT
+       } = TT;
+       return void 0 === wT ? null : Date.parse(wT)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L965-L1006` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L398) · [Before (L965-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L965-L1006)

```diff
-       return Ex => xx >= Ex.startMs && xx < Ex.endMs
-     }
-     class PE {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (xx, Ex, Hx) => {
-             let {
-               replayer: Kx
-             } = Hx;
-             this.record(xx), Ex && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(Kx)
-             })))
-           }
-         }
-       }
-       settle(xx) {
- ... (26 more removed lines; see GitHub link above)
+       return TT.hidesCountdown ? null : mT(TT)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1021-L1033` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L402) · [Before (L1021-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1021-L1033)

```diff
-       let {
-         hosts: Hx
-       } = Ex, Kx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const rx = xx.trim();
-       if (/[\\\u0000-\u001f]/.test(rx)) return !1;
-       if (!RE.test(rx)) return !0;
-       let vx;
-       try {
-         vx = new URL(rx.startsWith("//") ? `https:${rx}` : rx)
-       } catch {
-         return !1
-       }
-       return "data:" === vx.protocol ? Kx ? "text/css" !== rx.slice(5).split(/[,;]/)[0].trim().toLowerCase() : tE.test(rx) : "blob:" === vx.protocol || ("http:" === vx.protocol || "https:" === vx.protocol) && Hx.some((xx => vx.hostname === xx || vx.hostname.endsWith(`.${xx}`)))
+       return (0, yT.fb)(TT, wT) ? null : WT(TT)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1037-L1042` → after: `L406-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L406-L411) · [Before (L1037-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1037-L1042)

```diff
-       return xx.replace(dE, (function(xx) {
-         for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
-         if (bE(Kx.slice(0, 7).find((xx => "string" === typeof xx)), Ex, !0)) return xx;
-         const vx = xx.slice(0, 4).toLowerCase();
-         return "url(" === vx ? `url("${AE}")` : "@imp" === vx ? `@import "${AE}"` : `"${AE}"`
-       }))
+       let NT = null;
+       for (const dT of TT.tiers) {
+         const TT = null === dT.unlockedAt ? BT(dT.definition, wT) : null;
+         null !== TT && (null === NT || TT < NT) && (NT = TT)
+       }
+       return NT
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1046` → after: `L415-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L415-L419) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1046)

```diff
-       return aE.test(xx.replace(dE, '""'))
+       const wT = Object.values(TT.achievements).map((TT => {
+         var wT;
+         return null !== (wT = WT(TT)) && void 0 !== wT ? wT : Number.NaN
+       }));
+       return wT.length > 0 && !Number.isNaN(wT[0]) && wT.every((TT => TT === wT[0])) ? wT[0] : null
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1050-L1062` → after: `L423-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L423-L425) · [Before (L1050-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1050-L1062)

```diff
-       let Ex = "between";
-       for (let Hx = 0; Hx < xx.length; Hx++) {
-         const Kx = xx[Hx];
-         if ("/" === Kx && "*" === xx[Hx + 1]) {
-           if (Hx = xx.indexOf("*/", Hx + 2), -1 === Hx) return "open";
-           Hx++, Ex = "between"
-         } else if ('"' === Kx || "'" === Kx) {
-           for (Hx++; Hx < xx.length && xx[Hx] !== Kx && !/[\n\r\f]/.test(xx[Hx]); Hx++) "\\" === xx[Hx] && Hx++;
-           if (Hx >= xx.length) return "open";
-           Ex = "token"
-         } else "\\" === Kx ? (Hx++, Ex = "token") : ";" === Kx || "{" === Kx || "}" === Kx ? Ex = "between" : /\s/.test(Kx) || (Ex = "token")
-       }
-       return Ex
+       if (void 0 === TT.retiresAt) return null;
+       const wT = void 0 === TT.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(TT.addedAt);
+       return Math.max(wT, Date.parse(TT.retiresAt) - VT)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1065-L1077` → after: `L428-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L428-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L428-L440) · [Before (L1065-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1065-L1077)

```diff
-     function DE(xx, Ex) {
-       const Hx = QE(xx, Ex);
-       if (nE(Hx) || "open" === wE(Hx)) return "";
-       if (!Hx.includes("\\")) return Hx;
-       const Kx = function(xx) {
-         return xx.replace(uE, ((xx, Ex, Hx) => void 0 !== Ex ? String.fromCodePoint(Math.min(parseInt(Ex, 16), 1114111)) : null !== Hx && void 0 !== Hx ? Hx : ""))
-       }(Hx);
-       return QE(Kx, Ex) !== Kx || nE(Kx) ? "" : Hx
-     }
- 
-     function FE(xx, Ex) {
-       const Hx = GE.test(xx) ? DE(xx, Ex) : xx;
-       return Hx.split("/* rr_split */").every((xx => "between" === wE(xx))) ? Hx : ""
+     function AT(TT, wT, NT, dT) {
+       let {
+         definition: rT,
+         unlockedAt: YT
+       } = NT;
+       const GT = null === YT ? BT(rT, dT) : null,
+         oT = null === GT ? null : hT(GT, dT);
+       if (null !== oT) return (0, xT.o)(TT, wT, oT);
+       if (!(0, yT.fb)(rT, dT)) return null;
+       const VT = ST(rT);
+       return null === VT ? TT("achievements:limitedTime") : TT("achievements:limitedTimeOn", {
+         date: (0, xT.d)(wT, VT)
+       })
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1081-L1110` → after: `L444-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L444-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L444-L449) · [Before (L1081-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1081-L1110)

```diff
-       if ("string" === typeof Ex) {
-         const Kx = xx.toLowerCase();
-         if (SE.has(Kx)) return null;
-         if (jE.has(Kx)) return function(xx, Ex) {
-           return xx.split(",").every((xx => {
-             const Hx = xx.trim().split(/\s+/)[0];
-             return void 0 === Hx || "" === Hx || bE(Hx, Ex)
-           }))
-         }(Ex, Hx) ? Ex : null;
-         if (YE.has(Kx)) {
-           return Ex.split(";").every((xx => bE(xx, Hx))) ? XE("", Ex, Hx) : null
-         }
-         return ZE.has(Kx) ? bE(Ex, Hx) ? Ex : null : "_csstext" === Kx ? FE(Ex, Hx) : GE.test(Ex) ? DE(Ex, Hx) : Ex
-       }
-       if (Array.isArray(Ex)) return Ex.map((xx => XE("", xx, Hx)));
-       if (null !== Ex && "object" === typeof Ex) {
- ... (14 more removed lines; see GitHub link above)
+       const dT = Object.keys(wT.achievements).filter((TT => (0, yT.fb)(wT.achievements[TT], NT))).map((NT => (0, YT.g)(TT, wT, NT))).filter((TT => null !== TT.unlockedAt)),
+         xT = Object.keys(wT.counters).map((TT => ({
+           counter: TT,
+           ids: (0, yT.J)(wT, TT)
+         })));
+       return (0, rT.e)(dT, xT)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1114-L1124` → after: `L453-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L453-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L453-L460) · [Before (L1114-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1114-L1124)

```diff
-       const Hx = (xx, Kx) => {
-         if (null === xx || "object" !== typeof xx) return;
-         const rx = xx;
-         if (Ex(rx, Kx), Array.isArray(rx.childNodes))
-           for (const Ex of rx.childNodes) Hx(Ex, rx.id)
-       };
-       for (const Kx of xx) {
-         const xx = Kx.data;
-         if (Kx.type === gx.d.FullSnapshot) Hx(null === xx || void 0 === xx ? void 0 : xx.node, null);
-         else if (Kx.type === gx.d.IncrementalSnapshot && Array.isArray(null === xx || void 0 === xx ? void 0 : xx.adds))
-           for (const Ex of xx.adds) Hx(null === Ex || void 0 === Ex ? void 0 : Ex.node, null === Ex || void 0 === Ex ? void 0 : Ex.parentId)
+       const NT = [],
+         dT = [];
+       for (const yT of TT.shown.sets) {
+         const xT = DT(TT, yT, wT);
+         0 !== xT.length && ((0, rT.u)(yT, wT) ? NT.push(...xT) : dT.push({
+           set: yT,
+           badges: xT
+         }))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1129-L1144` → after: `L469-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L469-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L469-L474) · [Before (L1129-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1129-L1144)

```diff
-       const Ex = new Set,
-         Hx = [];
-       qE(xx, ((xx, Kx) => {
-         let {
-           id: rx,
-           tagName: vx
-         } = xx;
-         "number" === typeof rx && ("string" === typeof vx && "style" === vx.toLowerCase() && Ex.add(rx), Hx.push({
-           id: rx,
-           parentId: Kx
-         }))
-       }));
-       const Kx = new Set;
-       for (const {
-           id: rx,
-           parentId: vx
+       const [wT, NT] = (0, dT.useState)(Date.now);
+       let rT = Number.POSITIVE_INFINITY;
+       for (const dT of TT)
+         for (const TT of Object.values(dT.achievements)) {
+           const NT = (0, yT.fb)(TT, wT) ? null : mT(TT);
+           rT = Math.min(rT, null !== NT && void 0 !== NT ? NT : Number.POSITIVE_INFINITY)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1146-L1160` → after: `L476-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L476-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L476-L482) · [Before (L1146-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1146-L1160)

```diff
-         of Hx) "number" === typeof vx && Ex.has(vx) && Kx.add(rx);
-       return Kx
-     }
-     const VE = {
-         coarse: {
-           pointer: "coarse",
-           "any-pointer": "coarse",
-           hover: "none",
-           "any-hover": "none"
-         },
-         fine: {
-           pointer: "fine",
-           "any-pointer": "fine",
-           hover: "hover",
-           "any-hover": "hover"
+       return (0, dT.useEffect)((() => {
+         if (rT === Number.POSITIVE_INFINITY) return;
+         const TT = setTimeout((() => {
+           NT(Date.now())
+         }), Math.min(GT, rT - wT));
+         return () => {
+           clearTimeout(TT)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1162-L1198` → after: `L484-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L484-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L484-L519) · [Before (L1162-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1162-L1198)

```diff
-       },
-       IE = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       lE = "(min-width: 0px)",
-       yE = "(not (min-width: 0px))",
-       UE = /@media\b[^{;]*/gi,
-       kE = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       ME = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       JE = new Set(["_cssText", "rule", "replace", "replaceSync"]);
- 
-     function eE(xx) {
-       const Ex = xx.attributes,
- ... (21 more removed lines; see GitHub link above)
+       }), [wT, rT]), wT
+     }
+   },
+   42303: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => BT,
+       c: () => kT,
+       d: () => ST,
+       g: () => WT,
+       j: () => RT,
+       n: () => DT,
+       q: () => FT,
+       s: () => fT,
+       v: () => MT,
+       w: () => UT
+     });
+ ... (20 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1203` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L524) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1203)

```diff
-     function LE(xx, Ex, Hx) {
+     function mT(TT, wT) {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1205-L1424` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L526-L527) · [Before (L1205-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1205-L1424)

```diff
-       if ("string" === typeof xx) {
-         if (!Ex) return xx;
-         const Kx = function(xx) {
-           return xx.replace(ME, "$1-webkit-mask-clip: $3; $2")
-         }(xx);
-         return null === Hx.pointer ? Kx : function(xx, Ex) {
-           return xx.replace(UE, (xx => xx.replace(kE, ((xx, Hx, Kx) => {
-             const rx = Hx.toLowerCase(),
-               vx = VE[Ex][rx];
-             if (void 0 === Kx) return "none" === vx ? yE : lE;
-             const Bx = Kx.toLowerCase();
-             return IE[rx].includes(Bx) ? Bx === vx ? lE : yE : xx
-           }))))
-         }(Kx, Hx.pointer)
-       }
-       if (Array.isArray(xx)) {
- ... (204 more removed lines; see GitHub link above)
+       const dT = null === (NT = wT.progress) || void 0 === NT ? void 0 : NT.counter;
+       return TT.scope === yT.cb && void 0 !== dT && yT.A.includes(dT)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1427-L1492` → after: `L530-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L530-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L530-L563) · [Before (L1427-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1427-L1492)

```diff
-     function EH(xx) {
-       const Ex = [];
-       let Hx = 0;
-       for (const Tx of xx) Ex.push(Hx), Hx += Tx.byteLength;
-       let Kx = 0;
-       const rx = Hx => {
-           for (; Ex[Kx] > Hx;) Kx--;
-           for (; Kx + 1 < Ex.length && Ex[Kx + 1] <= Hx;) Kx++;
-           return xx[Kx][Hx - Ex[Kx]]
-         },
-         vx = xx => rx(xx) * 2 ** 24 + 65536 * rx(xx + 1) + 256 * rx(xx + 2) + rx(xx + 3);
-       let Bx = 0,
-         ox = !1,
-         fx = !1,
-         cx = 0;
-       for (; Bx + 8 <= Hx;) {
- ... (50 more removed lines; see GitHub link above)
+     function WT(TT, wT, NT) {
+       var YT, GT, oT, VT;
+       const WT = wT.achievements[NT],
+         BT = (0, rT.f)(wT.scope, NT),
+         FT = Object.hasOwn(TT.unlocks, BT) ? TT.unlocks[BT] : null,
+         RT = null !== FT && !Object.hasOwn(TT.claims, BT),
+         ST = null !== (YT = null === (GT = WT.progress) || void 0 === GT ? void 0 : GT.target) && void 0 !== YT ? YT : 0,
+         AT = WT.progress && (0, rT.f)(wT.scope, WT.progress.counter),
+         DT = AT && Object.hasOwn(TT.counters, AT) ? TT.counters[AT] : 0,
+         MT = void 0 !== TT.otherPlayer,
+         uT = !MT && null === FT && void 0 !== WT.progress && ST > 1;
+       return {
+         key: BT,
+         scope: wT.scope,
+         id: NT,
+         definition: WT,
+ ... (18 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1496-L1522` → after: `L567-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L567-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L567-L589) · [Before (L1496-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1496-L1522)

```diff
-     function rH(xx, Ex) {
-       return `${xx}/${Ex}`
-     }
- 
-     function vH(xx) {
-       const Ex = function(xx) {
-         return xx.map(((Ex, Hx) => {
-           const Kx = xx[Hx + 1];
-           return void 0 === Kx ? Ex.endMs : Math.min(Ex.endMs, Kx.startMs)
-         }))
-       }(xx);
-       return xx.map(((xx, Hx) => ({
-         ...xx,
-         endMs: Ex[Hx]
-       }))).filter((xx => xx.endMs > xx.startMs))
-     }
- ... (11 more removed lines; see GitHub link above)
+     function BT(TT, wT, NT) {
+       var yT, rT;
+       const oT = (0, dT.g)();
+       for (const dT of wT.achUnlocked) oT[dT] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: NT,
+         shown: (0, YT.e)(xT.f, NT).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: oT,
+         claims: oT,
+         counters: (0, dT.g)(),
+         xp: null !== (yT = TT.achXp) && void 0 !== yT ? yT : 0,
+         level: (0, GT.h)(null !== (rT = TT.achXp) && void 0 !== rT ? rT : 0),
+         unclaimed: [],
+ ... (7 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1529-L1533` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L595-L596) · [Before (L1529-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1529-L1533)

```diff
-       return (Ex - xx.startMs) / 1e3
-     }
- 
-     function fH(xx) {
-       return Math.max(.4, .1 * xx)
+       var NT, yT, rT;
+       return null !== (NT = (0, dT.b)(null !== (yT = null === (rT = TT.otherPlayer) || void 0 === rT ? void 0 : rT.secrets) && void 0 !== yT ? yT : {}, wT)) && void 0 !== NT ? NT : 0
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1537-L1827` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L600-L602) · [Before (L1537-L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1537-L1827)

```diff
-       return Math.max(.0625, Math.min(16, xx))
-     }
-     class TH {
-       constructor(xx, Ex, Hx, Kx, rx, vx, Bx) {
-         this.still = Ex, this.clock = Hx, this.frameDurationS = Kx, this.wallNowMs = rx, this.onLoadFailed = Bx, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
-         }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new KH, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = vH(xx), this.segmentUrls = new sE(vx), this.segmentUrls.reset(this.segments), this … [truncated]
-           console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
-         })), this.element.appendChild(this.stillImage)
-       }
-       get visible() {
-         return null !== this.shown || this.stillShown
- ... (275 more removed lines; see GitHub link above)
+       const wT = new Map;
+       for (const {
+           definition: dT
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1829-L1889` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L604) · [Before (L1829-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1829-L1889)

```diff
-       }
-       getPositionMs() {
-         return this.timeline.toPosition(this.clock.timeMs())
-       }
-       getSyncStats() {
-         return this.videoLayer.getSyncStats()
-       }
-       resetSyncStats() {
-         this.videoLayer.resetSyncStats()
-       }
-       play() {
-         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
-       }
-       pause() {
-         this.clock.pause(), this.syncDom(), this.emit()
-       }
- ... (45 more removed lines; see GitHub link above)
+         of TT) {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1891-L1898` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L606) · [Before (L1891-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1891-L1898)

```diff
-         null === (xx = this.domLayer) || void 0 === xx || xx.sync(this.clock.timeMs(), this.clock.playing)
-       }
-       emit() {
-         this.emitState(this.getState())
-       }
-       emitState(xx) {
-         this.lastState = xx;
-         for (const Ex of this.listeners) Ex(xx)
+         if (dT.hint) wT.set(dT.hint, (null !== (NT = wT.get(dT.hint)) && void 0 !== NT ? NT : 0) + 1)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1926-L2053` → after: `L611-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L611-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L611-L614) · [Before (L1926-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L1926-L2053)

```diff
-     function dH(xx) {
-       const [Ex, Hx] = (0, Kx.useState)({
-         bits: 0,
-         presses: []
-       });
-       return (0, Kx.useEffect)((() => {
-         let Ex = 0,
-           Kx = "";
-         const rx = () => {
-           Ex = requestAnimationFrame(rx);
-           const vx = xx.timeline.toTime(xx.getPositionMs()),
-             {
-               actions: Bx,
-               keys: ox
-             } = xx.input,
-             hx = function(xx, Ex) {
- ... (112 more removed lines; see GitHub link above)
+     function ST(TT, wT) {
+       const NT = (0, rT.l)(wT),
+         dT = NT && TT.shown.getAchievementSet(NT.scope);
+       return dT && Object.hasOwn(dT.achievements, NT.name) ? WT(TT, dT, NT.name) : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2074-L2084` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L617-L618) · [Before (L2074-L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2074-L2084)

```diff
-     function aH(xx) {
-       let {
-         path: Ex
-       } = xx;
-       return (0, Yx.jsx)("svg", {
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, Yx.jsx)("path", {
-           d: Ex
-         })
-       })
+     function AT(TT, wT) {
+       return (0, oT.g)(wT) || Object.hasOwn(TT.unlocks, wT)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2092-L2105` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L621-L623) · [Before (L2092-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2092-L2105)

```diff
-     function tH(xx) {
-       let {
-         label: Ex,
-         onClick: Hx,
-         children: Kx
-       } = xx;
-       return (0, Yx.jsx)("button", {
-         type: "button",
-         className: "brv-button",
-         title: Ex,
-         "aria-label": Ex,
-         onClick: Hx,
-         children: Kx
-       })
+     function DT(TT, wT) {
+       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(wT.achievements).map((NT => WT(TT, wT, NT))).filter((wT => AT(TT, wT.key) && (!(0, yT.fb)(wT.definition, NT) || null !== wT.unlockedAt)))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2108-L2112` → after: `L626-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L626-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L626-L651) · [Before (L2108-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2108-L2112)

```diff
-     function AH(xx) {
-       if (!document.fullscreenEnabled) return;
-       (document.fullscreenElement === xx ? document.exitFullscreen() : xx.requestFullscreen()).catch((xx => {
-         console.warn("Couldn't toggle fullscreen.", xx)
-       }))
+     function MT(TT, wT) {
+       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
+         dT = 0,
+         xT = 0,
+         YT = 0;
+       const GT = [];
+       for (const oT of (0, yT.ab)(wT, NT)) {
+         const NT = (0, rT.f)(wT.scope, oT);
+         if (!AT(TT, NT)) continue;
+         GT.push(oT);
+         const VT = (0, yT.Y)(wT.achievements[oT]);
+         YT += VT, Object.hasOwn(TT.unlocks, NT) && (dT++, xT += Object.hasOwn(TT.claims, NT) ? VT : 0)
+       }
+       return dT = Math.min(GT.length, dT + FT(TT, wT.scope)), {
+         scope: wT.scope,
+         unlocked: dT,
+ ... (10 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2116-L2347` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L655) · [Before (L2116-L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2116-L2347)

```diff
-       let {
-         data: Ex,
-         className: Hx,
-         autoPlay: rx = !1,
-         options: vx,
-         labels: Bx = uH,
-         onController: ox
-       } = xx;
-       const fx = (0, Kx.useRef)(null),
-         cx = (0, Kx.useRef)(null),
-         Tx = (0, Kx.useRef)(vx);
-       Tx.current = vx;
-       const px = (0, Kx.useRef)(rx);
-       px.current = rx;
-       const hx = (0, Kx.useRef)(ox);
-       hx.current = ox;
- ... (216 more removed lines; see GitHub link above)
+       return null === TT.progress ? 0 : TT.progress.value / TT.progress.target
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2353-L2455` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L659) · [Before (L2353-L2455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2353-L2455)

```diff
-       let {
-         gameAnalyticsId: Ex,
-         recordingId: Hx,
-         userContext: rx,
-         autoPlay: vx
-       } = xx;
-       const {
-         t: Bx
-       } = (0, Ax.J)(), [ox, fx] = (0, Kx.useState)({
-         status: "loading"
-       }), [cx, Tx] = (0, Kx.useState)(0), px = (0, Kx.useMemo)((() => function(xx) {
-         return {
-           play: xx("studio:replayPlay"),
-           pause: xx("studio:replayPause"),
-           speed: xx("studio:replaySpeed"),
-           skipInactive: xx("studio:replaySkipIdle"),
- ... (87 more removed lines; see GitHub link above)
+       return null === TT.unlockedAt && !TT.hidden && !(0, yT.fb)(TT.definition) && null !== TT.progress && TT.progress.value > 0
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2458-L2476` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L662-L663) · [Before (L2458-L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2458-L2476)

```diff
-     function DH(xx) {
-       let {
-         onPlay: Ex
-       } = xx;
-       const {
-         t: Hx
-       } = (0, Ax.J)();
-       return (0, Yx.jsx)("button", {
-         type: "button",
-         className: "StudioReplayPlaceholder",
-         "aria-label": Hx("general:play"),
-         onClick: Ex,
-         children: (0, Yx.jsx)("span", {
-           className: "StudioReplayPlaceholderPlay",
-           children: (0, Yx.jsx)(wx.c, {
-             name: "play"
- ... (3 more removed lines; see GitHub link above)
+     function kT(TT, wT) {
+       return uT(wT) - uT(TT) || TT.xp - wT.xp
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2478-L2504` → after: `L665-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L665-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L665-L671) · [Before (L2478-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2478-L2504)

```diff
-     var FH = Hx(1475);
-     const XH = Dx.U.replay,
-       qH = Dx.U.filters,
-       gH = Dx.U.endedAt,
-       VH = {
-         newPlayers: "studio:replaysFilterNewPlayers",
-         quickQuits: "studio:replaysFilterQuickQuits",
-         neverMoved: "studio:replaysFilterNeverMoved",
-         leftAfterDying: "studio:replaysFilterLeftAfterDying",
-         unboundKeys: "studio:replaysFilterUnboundKeys",
-         lowFps: "studio:replaysFilterLowFps",
-         mobile: "studio:replaysFilterMobile",
-         chromebooks: "studio:replaysFilterChromebooks",
-         errors: "studio:replaysFilterErrors"
-       },
-       IH = {
- ... (11 more removed lines; see GitHub link above)
+     const XT = [
+       [10, "X"],
+       [9, "IX"],
+       [5, "V"],
+       [4, "IV"],
+       [1, "I"]
+     ];
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2507-L2536` → after: `L674-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L674-L678) · [Before (L2507-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2507-L2536)

```diff
-       let {
-         item: Ex,
-         selected: Hx,
-         onSelect: Kx
-       } = xx;
-       const {
-         t: rx
-       } = (0, Ax.J)(), Bx = (0, Dx.s)(Ex);
-       return (0, Yx.jsxs)("button", {
-         type: "button",
-         className: vx()("StudioReplayListItem", {
-           StudioReplayListItemSelected: Hx
-         }),
-         onClick: Kx,
-         children: [(0, Yx.jsxs)("div", {
-           className: "StudioReplayListItemTop",
- ... (14 more removed lines; see GitHub link above)
+       let wT = TT,
+         NT = "";
+       for (const [dT, yT] of XT)
+         for (; wT >= dT;) NT += yT, wT -= dT;
+       return NT
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2540-L2564` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L692) · [Before (L2540-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2540-L2564)

```diff
-       let {
-         gameAnalyticsId: Ex,
-         userContext: Hx,
-         availability: Kx
-       } = xx;
-       const {
-         t: rx
-       } = (0, Ax.J)();
-       return "on" === Kx ? (0, Yx.jsx)(UH, {
-         gameAnalyticsId: Ex,
-         userContext: Hx
-       }) : "failed" === Kx ? (0, Yx.jsxs)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: [(0, Yx.jsx)(wx.c, {
-           name: "face-dizzy"
-         }), rx("studio:replaysStartFailed"), (0, Yx.jsx)(nx.ab, {
- ... (9 more removed lines; see GitHub link above)
+       return "object" === typeof TT && null !== TT && !Array.isArray(TT)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2568-L2710` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L696) · [Before (L2568-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2568-L2710)

```diff
-       var Ex, Hx;
-       let {
-         gameAnalyticsId: rx,
-         userContext: Bx
-       } = xx;
-       const {
-         t: ox
-       } = (0, Ax.J)(), fx = function(xx, Ex) {
-         const {
-           t: Hx
-         } = (0, Ax.J)(), [rx, vx] = (0, Kx.useState)({
-           status: "loading"
-         });
-         return (0, Kx.useEffect)((() => {
-           let Kx = !1;
-           return vx({
- ... (127 more removed lines; see GitHub link above)
+       return xT(TT) && rT.includes(TT.achKind) ? TT : (console.warn("Ignored a malformed achievements message"), null)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L2712` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/307.js#L698-L699) · [Before (L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/307.js#L2712)

```diff
-   }
+   },
+   42354: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L5)

```diff
-   42005: (xx, Ex, Hx) => {
+   40896: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L7-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L6) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L7-L10)

```diff
-       d: () => nB,
-       f: () => wB,
-       i: () => DB,
-       k: () => Tf
+       c: () => oT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L12-L40` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L8-L9) · [Before (L12-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L12-L40)

```diff
-     var Kx, rx = Object.defineProperty,
-       vx = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? rx(xx, Ex, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Hx
-       }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
-       Bx = Object.defineProperty,
-       ox = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? Bx(xx, Ex, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Hx
-       }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
-       fx = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(fx || {});
-     const cx = {
- ... (13 more removed lines; see GitHub link above)
+     var dT = NT(6783);
+     const yT = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L43-L157` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L12-L16) · [Before (L43-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L43-L157)

```diff
-       if (px[xx]) return px[xx];
-       const Ex = globalThis[xx],
-         Hx = Ex.prototype,
-         Kx = xx in cx ? cx[xx] : void 0,
-         rx = Boolean(Kx && Kx.every((xx => {
-           var Ex, Kx;
-           return Boolean(null == (Kx = null == (Ex = Object.getOwnPropertyDescriptor(Hx, xx)) ? void 0 : Ex.get) ? void 0 : Kx.toString().includes("[native code]"))
-         }))),
-         vx = xx in Tx ? Tx[xx] : void 0,
-         Bx = Boolean(vx && vx.every((xx => {
-           var Ex;
-           return "function" === typeof Hx[xx] && (null == (Ex = Hx[xx]) ? void 0 : Ex.toString().includes("[native code]"))
-         })));
-       if (rx && Bx && !globalThis.Zone) return px[xx] = Ex.prototype, Ex.prototype;
-       try {
-         const Kx = document.createElement("iframe");
- ... (99 more removed lines; see GitHub link above)
+       return new Promise(((wT, NT) => {
+         TT.onsuccess = () => {
+           wT(TT.result)
+         }, TT.onerror = () => {
+           NT(TT.error)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L159-L168` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L18) · [Before (L159-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L159-L168)

```diff
-       }
-     };
- 
-     function ux(xx) {
-       return xx.nodeType === xx.ELEMENT_NODE
-     }
- 
-     function ax(xx) {
-       const Ex = xx && "host" in xx && "mode" in xx && Gx.host(xx) || null;
-       return Boolean(Ex && "shadowRoot" in Ex && Gx.shadowRoot(Ex) === xx)
+       }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L172` → after: `L22-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L22-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L22-L31) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L172)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(xx)
+       return new Promise(((wT, NT) => {
+         TT.oncomplete = () => {
+           wT()
+         }, TT.onerror = () => {
+           NT(TT.error)
+         }, TT.onabort = () => {
+           var wT;
+           NT(null !== (wT = TT.error) && void 0 !== wT ? wT : new Error("IndexedDB transaction aborted"))
+         }
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L176-L186` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L35) · [Before (L176-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L176-L186)

```diff
-       try {
-         const Hx = xx.rules || xx.cssRules;
-         if (!Hx) return null;
-         let Kx = xx.href;
-         !Kx && xx.ownerNode && (Kx = xx.ownerNode.baseURI);
-         const rx = Array.from(Hx, (xx => Ax(xx, Kx))).join("");
-         return (Ex = rx).includes(" background-clip: text;") && !Ex.includes(" -webkit-background-clip: text;") && (Ex = Ex.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Ex
-       } catch (Hx) {
-         return null
-       }
-       var Ex
+       return IDBKeyRange.bound([TT], [TT, []])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L190-L193` → after: `L39-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L39-L48) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L190-L193)

```diff
-       if (function(xx) {
-           return "styleSheet" in xx
-         }(xx)) {
-         let Ex;
+       return IDBKeyRange.bound([TT, wT], [TT, wT, []])
+     }
+     class oT {
+       constructor() {
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       }
+       get working() {
+         return !this.failed
+       }
+       static get supported() {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L195` → after: `L50-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L50-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L50-L78) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L195)

```diff
-           Ex = tx(xx.styleSheet) || function(xx) {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
+         }
+       }
+       putRecording(TT) {
+         this.write(["recordings"], (wT => {
+           wT.objectStore("recordings").put(TT)
+         }))
+       }
+       putVideoSequence(TT, wT, NT) {
+         this.write(["recordings", "videoSequences"], (dT => {
+           dT.objectStore("recordings").put(TT), dT.objectStore("videoSequences").put({
+             recordingId: TT.recordingId,
+             segmentId: wT,
+             sequence: NT
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L197` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L80-L81) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L197)

```diff
-               cssText: Ex
+               recordingId: dT,
+               segmentId: yT
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L199-L214` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L83-L85) · [Before (L199-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L199-L214)

```diff
-             if (Ex.split('"').length < 3) return Ex;
-             const Hx = ["@import", `url(${JSON.stringify(xx.href)})`];
-             return "" === xx.layerName ? Hx.push("layer") : xx.layerName && Hx.push(`layer(${xx.layerName})`), xx.supportsText && Hx.push(`supports(${xx.supportsText})`), xx.media.length && Hx.push(xx.media.mediaText), Hx.join(" ") + ";"
-           }(xx)
-         } catch (Hx) {
-           Ex = xx.cssText
-         }
-         return xx.styleSheet.href ? lx(Ex, xx.styleSheet.href) : Ex
-       } {
-         let Hx = xx.cssText;
-         return function(xx) {
-           return "selectorText" in xx
-         }(xx) && xx.selectorText.includes(":") && (Hx = function(xx) {
-           const Ex = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
-           return xx.replace(Ex, "$1\\$2")
-         }(Hx)), Ex ? lx(Hx, Ex) : Hx
+             NT.objectStore("videoChunks").delete(IDBKeyRange.bound([dT, yT, 0], [dT, yT, wT], !1, !0))
+           }
+         }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L216-L219` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L87-L90) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L216-L219)

```diff
-     }
-     class bx {
-       constructor() {
-         ox(this, "idNodeMap", new Map), ox(this, "nodeMetaMap", new WeakMap)
+       removeVideoChunks(TT, wT) {
+         this.write(["videoChunks"], (NT => {
+           NT.objectStore("videoChunks").delete(GT(TT, wT))
+         }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L221-L224` → after: `L92-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L92-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L92-L105) · [Before (L221-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L221-L224)

```diff
-       getId(xx) {
-         var Ex;
-         if (!xx) return -1;
-         return (null == (Ex = this.getMeta(xx)) ? void 0 : Ex.id) ?? -1
+       removeVideo(TT, wT) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (NT => {
+           NT.objectStore("videoHeaders").delete([TT, wT]), NT.objectStore("videoChunks").delete(GT(TT, wT)), NT.objectStore("videoSequences").delete([TT, wT]), NT.objectStore("videoProgress").delete([TT, wT])
+         }))
+       }
+       putTelemetry(TT) {
+         this.write(["telemetry"], (wT => {
+           wT.objectStore("telemetry").put(TT)
+         }))
+       }
+       removeTelemetry(TT, wT) {
+         this.write(["telemetry"], (NT => {
+           NT.objectStore("telemetry").delete([TT, wT])
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L226-L227` → after: `L107-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L107-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L107-L119) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L226-L227)

```diff
-       HJ(xx) {
-         return this.idNodeMap.get(xx) || null
+       putDom(TT) {
+         this.write(["dom"], (wT => {
+           wT.objectStore("dom").put(TT)
+         }))
+       }
+       queueDom(TT, wT, NT) {
+         this.write(["recordings", "dom", "domTail"], (dT => {
+           dT.objectStore("recordings").put(TT), dT.objectStore("dom").put(wT), dT.objectStore("domTail").delete(GT(wT.recordingId, NT))
+         }), (dT => {
+           console.warn(`Session replay couldn't journal page recording chunk ${wT.sequence}; a closing tab may lose it.`, dT), this.write(["recordings", "domTail"], (dT => {
+             dT.objectStore("recordings").put(TT), dT.objectStore("domTail").delete(GT(wT.recordingId, NT))
+           }))
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L229-L230` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L121-L124) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L229-L230)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       putDomTail(TT) {
+         this.tailRecordings.add(TT.recordingId), this.write(["domTail"], (wT => {
+           wT.objectStore("domTail").put(TT)
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L232-L233` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L126-L129) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L232-L233)

```diff
-       getMeta(xx) {
-         return this.nodeMetaMap.get(xx) || null
+       removeDomTail(TT, wT) {
+         this.write(["domTail"], (NT => {
+           NT.objectStore("domTail").delete(GT(TT, wT))
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L235-L237` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L131-L134) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L235-L237)

```diff
-       removeNodeFromMap(xx) {
-         const Ex = this.getId(xx);
-         this.idNodeMap.delete(Ex), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
+       removeDom(TT, wT) {
+         this.write(["dom"], (NT => {
+           NT.objectStore("dom").delete([TT, wT])
+         }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L239-L240` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L136-L139) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L239-L240)

```diff
-       has(xx) {
-         return this.idNodeMap.has(xx)
+       putTimeline(TT) {
+         this.write(["timeline"], (wT => {
+           wT.objectStore("timeline").put(TT)
+         }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L242-L243` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L141-L145) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L242-L243)

```diff
-       hasNode(xx) {
-         return this.nodeMetaMap.has(xx)
+       removeTimeline(TT, wT) {
+         0 !== wT.length && this.write(["timeline"], (NT => {
+           const dT = NT.objectStore("timeline");
+           for (const yT of wT) dT.delete([TT, yT])
+         }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L245-L247` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L147-L149) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L245-L247)

```diff
-       add(xx, Ex) {
-         const Hx = Ex.id;
-         this.idNodeMap.set(Hx, xx), this.nodeMetaMap.set(xx, Ex)
+       async listRecordings() {
+         const TT = await this.open();
+         return await rT(TT.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L249-L253` → after: `L151-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L151-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L151-L170) · [Before (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L249-L253)

```diff
-       replace(xx, Ex) {
-         const Hx = this.HJ(xx);
-         if (Hx) {
-           const xx = this.nodeMetaMap.get(Hx);
-           xx && this.nodeMetaMap.set(Ex, xx)
+       async read(TT) {
+         const wT = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
+           NT = YT(TT.recordingId),
+           dT = TT => rT(wT.objectStore(TT).getAll(NT)),
+           [yT, xT, GT, oT, VT, hT, mT, WT] = await Promise.all([dT("videoHeaders"), dT("videoChunks"), dT("videoSequences"), dT("videoProgress"), dT("telemetry"), dT("dom"), dT("domTail"), dT("timeline")]);
+         return {
+           recording: TT,
+           telemetry: VT,
+           dom: hT,
+           domTails: mT,
+           timeline: WT,
+           video: yT.map((TT => {
+             var wT, NT, dT;
+             return {
+               header: TT,
+               sequence: null !== (wT = null === (NT = GT.find((wT => wT.segmentId === TT.segmentId))) || void 0 === NT ? void 0 : NT.sequence) && void 0 !== wT ? wT : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L257-L258` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L173-L177) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L257-L258)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       async deleteRecording(TT) {
+         const wT = (await this.open()).transaction([...yT], "readwrite");
+         wT.objectStore("recordings").delete(TT);
+         for (const NT of yT.slice(1)) wT.objectStore(NT).delete(YT(TT));
+         await xT(wT)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L260` → after: `L179-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L179-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L179-L273) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L260)

```diff
-     }
+       async forgetSent(TT, wT) {
+         const NT = (await this.open()).transaction([...yT], "readwrite"),
+           {
+             recordingId: dT
+           } = TT;
+         NT.objectStore("recordings").put(TT);
+         for (const yT of wT.videoSegmentIds) NT.objectStore("videoHeaders").delete([dT, yT]), NT.objectStore("videoChunks").delete(GT(dT, yT)), NT.objectStore("videoSequences").delete([dT, yT]), NT.objectStore("videoProgress").delete([dT, yT]);
+         for (const yT of wT.telemetrySequences) NT.objectStore("telemetry").delete([dT, yT]);
+         for (const yT of wT.domSequences) NT.objectStore("dom").delete([dT, yT]);
+         for (const yT of wT.domTailChunks) NT.objectStore("domTail").delete(GT(dT, yT));
+         for (const yT of wT.timelineUuids) NT.objectStore("timeline").delete([dT, yT]);
+         await xT(NT)
+       }
+       write(TT, wT) {
+         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TT => {
+           this.fail(TT)
+ ... (79 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L262-L263` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L275-L278) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L262-L263)

```diff
-     function Qx() {
-       return new bx
+     function rT(TT, wT) {
+       return new Blob([yT.encode(`${JSON.stringify(TT)}\n`), wT], {
+         type: "text/plain"
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L265-L276` → after: `L280-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L280-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L280-L322) · [Before (L265-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L265-L276)

```diff
- 
-     function nx(xx) {
-       let {
-         element: Ex,
-         maskInputOptions: Hx,
-         tagName: Kx,
-         type: rx,
-         value: vx,
-         maskInputFn: Bx
-       } = xx, ox = vx || "";
-       const fx = rx && wx(rx);
-       return (Hx[Kx.toLowerCase()] || fx && Hx[fx]) && (ox = Bx ? Bx(ox, Ex) : "*".repeat(ox.length)), ox
+     class xT {
+       constructor(TT, wT) {
+         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = TT, this.relay = wT, this.nowMs = NT, this.refused = !1, this.skipUntilMs = 0
+       }
+       async send(TT, wT, NT, yT, xT) {
+         if (this.goesDirect(wT, NT)) return null;
+         const YT = rT({
+             token: this.token,
+             contentType: NT,
+             target: TT
+           }, wT),
+           GT = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+ ... (27 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L280` → after: `L326-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L326-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L326-L335) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L280)

```diff
-       return xx.toLowerCase()
+       return void 0 === (null === TT || void 0 === TT ? void 0 : TT.relay) ? null : new xT(TT.token, TT.relay)
+     }
+     class GT {
+       constructor() {
+         this.relays = new Map
+       }
+       for (TT) {
+         let wT = this.relays.get(TT.recordingId);
+         return void 0 === wT && (wT = YT(TT.partJoiner), this.relays.set(TT.recordingId, wT)), wT
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L282` → after: `L337-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L337-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L337-L347) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L282)

```diff
-     const Dx = "__rrweb_original__";
+   },
+   40870: (TT, wT, NT) => {
+     NT.d(wT, {
+       c: () => BT,
+       e: () => WT,
+       i: () => GT
+     });
+     var dT = NT(40841),
+       yT = NT(1444),
+       rT = NT(40864);
+     const xT = 1024;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L285-L286` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L350) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L285-L286)

```diff
-       const Ex = xx.type;
-       return xx.hasAttribute("data-rr-is-password") ? "password" : Ex ? wx(Ex) : null
+       return 6e4 + Math.ceil(TT / 16384 * 1e3)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L289-L294` → after: `L353-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L353-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L353-L361) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L289-L294)

```diff
-     function Xx(xx, Ex) {
-       let Hx;
-       try {
-         Hx = new URL(xx, Ex ?? window.location.href)
-       } catch (rx) {
-         return null
+     function GT(TT, wT, NT) {
+       const yT = new FormData;
+       let rT = wT.byteLength + xT;
+       for (const [xT, YT] of Object.entries(TT.fields)) yT.append(xT, YT), rT += (0, dT.k)(xT) + (0, dT.k)(YT);
+       return yT.append("file", new Blob([wT], {
+         type: NT
+       })), {
+         form: yT,
+         byteLength: rT
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L304-L319` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L365-L366) · [Before (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L304-L319)

```diff
-     function lx(xx, Ex) {
-       return (xx || "").replace(qx, ((xx, Hx, Kx, rx, vx, Bx) => {
-         const ox = Kx || vx || Bx,
-           fx = Hx || rx || "";
-         if (!ox) return xx;
-         if (gx.test(ox) || Vx.test(ox)) return `url(${fx}${ox}${fx})`;
-         if (Ix.test(ox)) return `url(${fx}${ox}${fx})`;
-         if ("/" === ox[0]) return `url(${fx}${function(xx){let Ex="";return Ex=xx.indexOf("//")>-1?xx.split("/").slice(0,3).join("/"):xx.split("/")[0],Ex=Ex.split("?")[0],Ex}(Ex)+ox}${fx})`;
-         const cx = ox.split("#")[0],
-           Tx = ox.substring(cx.length),
-           px = Ex.split("#")[0].split("/"),
-           hx = cx.split("/");
-         px.pop();
-         for (const Ex of hx) "." !== Ex && (".." === Ex ? px.pop() : px.push(Ex));
-         return `url(${fx}${px.join("/")}${Tx}${fx})`
-       }))
+     function oT(TT, wT, NT) {
+       return new rT.d(`Segment ${TT} failed with ${wT}${null===NT?"":` (${NT})`}`, wT, NT)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L326` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L370) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L326)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? xx.replace(kx, "") : xx.replace(Ux, "$1")
+       if (TT < 200 || TT > 299) throw oT("POST", TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L330-L375` → after: `L374-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L374-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L374-L472) · [Before (L330-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L330-L375)

```diff
-       return function(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Kx = Array.from(Ex.childNodes),
-           rx = [];
-         let vx = 0;
-         if (Kx.length > 1 && xx && "string" === typeof xx) {
-           let Ex = Mx(xx, Hx);
-           const Bx = Ex.length / xx.length;
-           for (let ox = 1; ox < Kx.length; ox++)
-             if (Kx[ox].textContent && "string" === typeof Kx[ox].textContent) {
-               const fx = Mx(Kx[ox].textContent, Hx),
-                 cx = 100;
-               let Tx = 3;
-               for (; Tx < fx.length && (fx[Tx].match(/[a-zA-Z0-9]/) || -1 !== fx.indexOf(fx.substring(0, Tx), 1)); Tx++);
-               for (; Tx < fx.length; Tx++) {
-                 let px = fx.substring(0, Tx),
- ... (30 more removed lines; see GitHub link above)
+       if ((TT < 200 || TT > 299) && (!wT || 412 !== TT)) throw oT("PUT", TT, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }
+     async function mT(TT) {
+       var wT, NT;
+       if (TT.ok) return null;
+       let dT;
+       try {
+         dT = await TT.text()
+       } catch (yT) {
+         return console.warn("Session replay couldn't read storage's error answer", yT), null
+       }
+       return null !== (wT = null === (NT = /<Code>([^<]+)<\/Code>/.exec(dT)) || void 0 === NT ? void 0 : NT[1]) && void 0 !== wT ? wT : null
+     }
+     class WT {
+       constructor(TT) {
+         var wT;
+ ... (83 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L377-L378` → after: `L474-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L474-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L474-L480) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L377-L378)

```diff
-         return rx.push(xx), rx
-       }(xx, Ex).join("/* rr_split */")
+       }
+       put() {
+         return Promise.resolve()
+       }
+       post() {
+         return Promise.resolve()
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L380-L381` → after: `L482-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L482-L488) · [Before (L380-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L380-L381)

```diff
-     let ex = 1;
-     const mx = new RegExp("[^a-z0-9-_:]");
+   },
+   40809: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => xT
+     });
+     var dT = NT(39531),
+       yT = NT.n(dT);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L384` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L491) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L384)

```diff
-       return ex++
+       return yT()('(()=>{var TT={7:(TT,wT,NT)=>{function dT(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function yT(TT){return TT instanceof Uint8Array&&(!dT()||!Buffer.isBuffer(TT))}function rT(TT){return TT i … [truncated]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L386-L392` → after: `L493-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L493-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L493-L565) · [Before (L386-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L386-L392)

```diff
-     let Ox, Wx;
-     const ix = /^[^ \t\n\r\u000c]+/,
-       zx = /^[, \t\n\r\u000c]+/;
-     const Nx = new WeakMap;
- 
-     function Cx(xx, Ex) {
-       return Ex && "" !== Ex.trim() ? xE(xx, Ex) : Ex
+     class xT {
+       constructor() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = TT, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(TT) {
+         return new Promise(((wT, NT) => {
+           var dT;
+           const yT = null !== (dT = this.worker) && void 0 !== dT ? dT : this.start();
+           if (null === yT) return void NT(this.failure);
+           const rT = this.nextId++;
+           this.waiting.set(rT, {
+             resolve: wT,
+             reject: NT
+           });
+           const xT = {
+ ... (57 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L396` → after: `L575-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L575-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L575-L579) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L396)

```diff
-       return Boolean("svg" === xx.tagName || xx.ownerSVGElement)
+       const wT = (new TextEncoder).encode(TT);
+       return {
+         bytes: (0, dT.b)(wT),
+         inflatedBytes: wT.byteLength
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L399-L404` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L589-L592) · [Before (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L399-L404)

```diff
-     function xE(xx, Ex) {
-       let Hx = Nx.get(xx);
-       if (Hx || (Hx = xx.createElement("a"), Nx.set(xx, Hx)), Ex) {
-         if (Ex.startsWith("blob:") || Ex.startsWith("data:")) return Ex
-       } else Ex = "";
-       return Hx.setAttribute("href", Ex), Hx.href
+     function rT() {
+       const TT = performance.now(),
+         wT = Date.now();
+       return Math.abs(wT - (TT + yT)) > dT && (yT = wT - TT), TT + yT
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L407-L441` → after: `L603-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L603-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L603-L610) · [Before (L407-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L407-L441)

```diff
-     function EE(xx, Ex, Hx, Kx) {
-       return Kx ? "src" === Hx || "href" === Hx && ("use" !== Ex || "#" !== Kx[0]) || "xlink:href" === Hx && "#" !== Kx[0] || "background" === Hx && ["table", "td", "th"].includes(Ex) ? Cx(xx, Kx) : "srcset" === Hx ? function(xx, Ex) {
-         if ("" === Ex.trim()) return Ex;
-         let Hx = 0;
- 
-         function Kx(xx) {
-           let Kx;
-           const rx = xx.exec(Ex.substring(Hx));
-           return rx ? (Kx = rx[0], Hx += Kx.length, Kx) : ""
-         }
-         const rx = [];
-         for (; Kx(zx), !(Hx >= Ex.length);) {
-           let vx = Kx(ix);
-           if ("," === vx.slice(-1)) vx = Cx(xx, vx.substring(0, vx.length - 1)), rx.push(vx);
-           else {
-             let Kx = "";
- ... (19 more removed lines; see GitHub link above)
+     function xT() {
+       return {
+         segmentUploadUrl: `${rT.clientSideServerUrls.indexUrl}${dT.l}`,
+         manifestUrl: `${rT.clientSideServerUrls.indexUrl}${dT.g}`,
+         timeline: {
+           url: `${rT.clientSideServerUrls.indexUrl}${yT.p}`,
+           maxEvents: yT.f,
+           maxBodyBytes: yT.c
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L443-L444` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L612) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L443-L444)

```diff
-         return rx.join(", ")
-       }(xx, Kx) : "style" === Hx ? lx(Kx, xE(xx)) : "object" === Ex && "data" === Hx ? Cx(xx, Kx) : Kx : Kx
+       }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L447-L448` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L624-L625) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L447-L448)

```diff
-     function HE(xx, Ex, Hx) {
-       return ["video", "audio"].includes(xx) && "autoplay" === wx(Ex)
+     function rT(TT) {
+       return (new TextEncoder).encode(TT).byteLength
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L450-L456` → after: `L627-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L627-L629) · [Before (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L450-L456)

```diff
- 
-     function KE(xx, Ex, Hx) {
-       if (!xx) return !1;
-       if (xx.nodeType !== xx.ELEMENT_NODE) return !!Hx && KE(Gx.parentNode(xx), Ex, Hx);
-       for (let Kx = xx.classList.length; Kx--;) {
-         const Hx = xx.classList[Kx];
-         if (Ex.test(Hx)) return !0
+     const xT = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L458-L467` → after: `L631-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L631-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L631-L661) · [Before (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L458-L467)

```diff
-       return !!Hx && KE(Gx.parentNode(xx), Ex, Hx)
-     }
- 
-     function rE(xx, Ex, Hx, Kx) {
-       let rx;
-       if (ux(xx)) {
-         if (rx = xx, !Gx.childNodes(rx).length) return !1
-       } else {
-         if (null === Gx.parentElement(xx)) return !1;
-         rx = Gx.parentElement(xx)
+       async fetch(TT, wT, NT, yT, rT) {
+         if (this.inFlightBytes + NT > 49152) return await fetch(TT, wT);
+         this.inFlightBytes += NT, this.countLabel(yT, 1), null === rT || void 0 === rT || rT(!0);
+         const xT = () => {
+           this.inFlightBytes -= NT, this.countLabel(yT, -1)
+         };
+         let YT;
+         try {
+           YT = await fetch(TT, {
+             ...wT,
+             keepalive: !0
+           })
+         } catch (oT) {
+           var GT;
+           if (xT(), null !== (GT = wT.signal) && void 0 !== GT && GT.aborted || (0, dT.e)()) throw oT;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", oT), null === rT || void 0 === rT || rT(!1), await fetch(TT, wT)
+ ... (15 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L470-L480` → after: `L684-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L684-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L684-L699) · [Before (L470-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L470-L480)

```diff
-         if ("string" === typeof Ex) {
-           if (Kx) {
-             if (rx.closest(`.${Ex}`)) return !0
-           } else if (rx.classList.contains(Ex)) return !0
-         } else if (KE(rx, Ex, Kx)) return !0;
-         if (Hx)
-           if (Kx) {
-             if (rx.closest(Hx)) return !0
-           } else if (rx.matches(Hx)) return !0
-       } catch (vx) {}
-       return !1
+         const wT = await dT.i.fetch(TT, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+           },
+           body: NT,
+           signal: (0, yT.t)(rT)
+         }, (0, dT.k)(NT));
+         return await async function(TT) {
+           if (!TT.ok) return 413 === TT.status ? "refused" : "retryLater";
+           const wT = await TT.json();
+           return "rejected" in wT ? (console.warn(`Session replay manifest refused: ${wT.reason}`), wT.retryable ? "retryLater" : "refused") : "uploaded"
+         }(wT)
+       } catch (xT) {
+         return console.warn("Session replay manifest upload failed.", xT), "retryLater"
+       }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L485-L1037` → after: `L715-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L715-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L715-L730) · [Before (L485-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L485-L1037)

```diff
-         doc: Hx,
-         mirror: Kx,
-         blockClass: rx,
-         blockSelector: vx,
-         needsMask: Bx,
-         inlineStylesheet: ox,
-         maskInputOptions: cx = {},
-         maskTextFn: Tx,
-         maskInputFn: px,
-         dataURLOptions: hx = {},
-         inlineImages: Px,
-         recordCanvas: Zx,
-         keepIframeSrcFn: jx,
-         newlyAddedElement: Yx = !1,
-         cssCaptured: Sx = !1
-       } = Ex, dx = function(xx, Ex) {
- ... (537 more removed lines; see GitHub link above)
+         domSegments: YT,
+         ...GT
+       } = TT.manifest, oT = () => ({
+         ...TT,
+         manifest: {
+           ...GT,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), VT = (0, dT.k)(JSON.stringify(oT())), hT = [];
+       let mT = {
+           request: oT(),
+           items: []
+         },
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1039-L1172` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L732) · [Before (L1039-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L1039-L1172)

```diff
-       class Hx extends Error {
-         constructor(xx, Ex, Kx, rx, vx, Bx) {
-           super(xx), this.name = "CssSyntaxError", this.reason = xx, vx && (this.file = vx), rx && (this.source = rx), Bx && (this.plugin = Bx), "undefined" !== typeof Ex && "undefined" !== typeof Kx && ("number" === typeof Ex ? (this.line = Ex, this.column = Kx) : (this.line = E … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(Hx) {
-           if (!this.source) return "";
-           let Kx = this.source;
-           null == Hx && (Hx = xx.isColorSupported), Ex && Hx && (Kx = Ex(Kx));
-           let rx, vx, Bx = Kx.split(/\r?\n/),
-             ox = Math.max(this.line - 3, 0),
-             fx = Math.min(this.line + 2, Bx.length),
-             cx = String(fx).length;
-           if (Hx) {
- ... (118 more removed lines; see GitHub link above)
+       const BT = (TT, wT) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1174-L1260` → after: `L734-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L734-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L734-L743) · [Before (L1174-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L1174-L1260)

```diff
-           return "undefined" === typeof rx && (rx = xx[Kx]), Bx.rawCache[Kx] = rx, rx
-         }
-         rawBeforeClose(xx) {
-           let Ex;
-           return xx.walk((xx => {
-             if (xx.nodes && xx.nodes.length > 0 && "undefined" !== typeof xx.raws.after) return Ex = xx.raws.after, Ex.includes("\n") && (Ex = Ex.replace(/[^\n]+$/, "")), !1
-           })), Ex && (Ex = Ex.replace(/\S/g, "")), Ex
-         }
-         rawBeforeComment(xx, Ex) {
-           let Hx;
-           return xx.walkComments((xx => {
-             if ("undefined" !== typeof xx.raws.before) return Hx = xx.raws.before, Hx.includes("\n") && (Hx = Hx.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Hx ? Hx = this.raw(Ex, null, "beforeDecl") : Hx && (Hx = Hx.replace(/\S/g, "")), Hx
-         }
-         rawBeforeDecl(xx, Ex) {
-           let Hx;
- ... (71 more removed lines; see GitHub link above)
+           return "domSegments" === wT ? null !== (NT = TT.manifest.domSegments) && void 0 !== NT ? NT : [] : "creatorGrants" === wT ? TT.creatorGrants : TT.manifest[wT]
+         },
+         FT = (TT, wT, NT) => NT + (TT.length > 0 ? 1 : "domSegments" === wT.list ? xT : 0);
+       for (const yT of wT) {
+         const TT = (0, dT.k)(JSON.stringify(yT.value));
+         let wT = BT(mT.request, yT.list);
+         mT.items.length > 0 && (WT + FT(wT, yT, TT) > NT || wT.length >= rT) && (hT.push(mT), mT = {
+           request: oT(),
+           items: []
+         }, WT = VT, wT = BT(mT.request, yT.list)), WT += FT(wT, yT, TT), "domSegments" === yT.list && (mT.request.manifest.domSegments = wT), wT.push(yT.value), mT.items.push(yT)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1262` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L745) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L1262)

```diff
-       return AE = Ex, Ex.default = Ex, AE
+       return hT.push(mT), hT
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1265-L1281` → after: `L748-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L748-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L748-L771) · [Before (L1265-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L1265-L1281)

```diff
-     function QH() {
-       if (nE) return QE;
-       nE = 1;
-       let {
-         isClean: xx,
-         my: Ex
-       } = tH(), Hx = uE(), Kx = AH(), rx = bH();
- 
-       function vx(xx, Ex) {
-         let Hx = new xx.constructor;
-         for (let Kx in xx) {
-           if (!Object.prototype.hasOwnProperty.call(xx, Kx)) continue;
-           if ("proxyCache" === Kx) continue;
-           let rx = xx[Kx],
-             Bx = typeof rx;
-           "parent" === Kx && "object" === Bx ? Ex && (Hx[Kx] = Ex) : "source" === Kx ? Hx[Kx] = rx : Array.isArray(rx) ? Hx[Kx] = rx.map((xx => vx(xx, Hx))) : ("object" === Bx && null !== rx && (rx = vx(rx)), Hx[Kx] = rx)
- ... (1 more removed lines; see GitHub link above)
+     function GT(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yT;
+       return YT(TT, function(TT) {
+         var wT;
+         return [...TT.creatorGrants.map((TT => ({
+           list: "creatorGrants",
+           value: TT
+         }))), ...TT.manifest.games.map((TT => ({
+           list: "games",
+           value: TT
+         }))), ...TT.manifest.videoSegments.map((TT => ({
+           list: "videoSegments",
+           value: TT
+         }))), ...TT.manifest.telemetrySegments.map((TT => ({
+           list: "telemetrySegments",
+           value: TT
+ ... (8 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1283-L1606` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L773) · [Before (L1283-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L1283-L1606)

```diff
-       }
-       class Bx {
-         constructor() {
-           let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[xx] = !1, this[Ex] = !0;
-           for (let xx in Hx)
-             if ("nodes" === xx) {
-               this.nodes = [];
-               for (let Ex of Hx[xx]) "function" === typeof Ex.clone ? this.append(Ex.clone()) : this.append(Ex)
-             } else this[xx] = Hx[xx]
-         }
-         addToError(xx) {
-           if (xx.postcssNode = this, xx.stack && this.source && /\n\s{4}at /.test(xx.stack)) {
-             let Ex = this.source;
-             xx.stack = xx.stack.replace(/\n\s{4}at /, `$&${Ex.input.from}:${Ex.start.line}:${Ex.start.column}$&`)
-           }
- ... (308 more removed lines; see GitHub link above)
+       }))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1608-L1744` → after: `L775-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L775-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L775-L783) · [Before (L1608-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L1608-L1744)

```diff
- 
-     function FH() {
-       if (IE) return VE;
-       IE = 1;
-       let {
-         SourceMapConsumer: xx,
-         SourceMapGenerator: Ex
-       } = SE, {
-         fileURLToPath: Hx,
-         pathToFileURL: Kx
-       } = SE, {
-         isAbsolute: rx,
-         resolve: vx
-       } = SE, {
-         nanoid: Bx
-       } = wH(), ox = SE, fx = uE(), cx = DH(), Tx = Symbol("fromOffsetCache"), px = Boolean(xx && Ex), hx = Boolean(vx && rx);
- ... (121 more removed lines; see GitHub link above)
+   },
+   40864: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => dT
+     });
+     class dT extends Error {
+       constructor(TT, wT) {
+         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(TT), this.status = wT, this.storageCode = NT
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1748-L10153` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L786-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L786-L812) · [Before (L1748-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L1748-L10153)

```diff
- 
-     function XH() {
-       if (yE) return lE;
-       yE = 1;
-       let {
-         SourceMapConsumer: xx,
-         SourceMapGenerator: Ex
-       } = SE, {
-         dirname: Hx,
-         relative: Kx,
-         resolve: rx,
-         sep: vx
-       } = SE, {
-         pathToFileURL: Bx
-       } = SE, ox = FH(), fx = Boolean(xx && Ex), cx = Boolean(Hx && rx && Kx && vx);
-       return lE = class {
- ... (8390 more removed lines; see GitHub link above)
+   },
+   40833: (TT, wT, NT) => {
+     NT.d(wT, {
+       c: () => yT,
+       f: () => rT,
+       h: () => xT,
+       l: () => YT,
+       p: () => dT
+     });
+     const dT = "/index/replay/timeline",
+       yT = 102400,
+       rT = 100,
+       xT = 64,
+       YT = 32768
+   },
+   40826: (TT, wT, NT) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L10156-L11240` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L815-L817) · [Before (L10156-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L10156-L11240)

```diff
-       return xx.type == nB.IncrementalSnapshot && (xx.data.source == wB.TouchMove || xx.data.source == wB.MouseInteraction && xx.data.type == DB.TouchStart)
-     }
-     class Tf {
-       constructor(xx, Ex) {
-         var Hx = this;
-         if (vx(this, "wrapper"), vx(this, "iframe"), vx(this, "UNSAFE_replayCanvas", !1), vx(this, "service"), vx(this, "speedService"), vx(this, "config"), vx(this, "usingVirtualDom", !1), vx(this, "virtualDom", new Rv), vx(this, "mouse"), vx(this, "mouseTail", null), vx(this, " … [truncated]
-             this.iframe.style.display = "inherit";
-             for (const Ex of [this.mouseTail, this.iframe]) Ex && (Ex.setAttribute("width", String(xx.width)), Ex.setAttribute("height", String(xx.height)))
-           })), vx(this, "applyEventsSynchronously", (xx => {
-             for (const Ex of xx) {
-               switch (Ex.type) {
-                 case nB.DomContentLoaded:
-                 case nB.Load:
-                   continue;
-                 case nB.FullSnapshot:
-                 case nB.Meta:
- ... (1069 more removed lines; see GitHub link above)
+       return {
+         count: Math.ceil(TT.segmentDurationMs / TT.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * TT.bitrate / 8 * (TT.partDurationMs / 1e3)) + 32768
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L11243-L11249` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/308.js#L820-L821) · [Before (L11243-L11249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/308.js#L11243-L11249)

```diff
-     const {
-       addCustomEvent: pf
-     } = wo, {
-       freezePage: hf
-     } = wo, {
-       takeFullSnapshot: Pf
-     } = wo
+     const YT = 24576,
+       GT = (Math.ceil(YT / 3), 432e5)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L5-L24` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L7) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/309.js#L5-L24)

```diff
-   42013: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       FirebaseError: () => Kx.d,
-       SDK_VERSION: () => Kx.g,
-       _DEFAULT_ENTRY_NAME: () => Kx.j,
-       lL: () => Kx.l,
-       _addOrOverwriteComponent: () => Kx.m,
-       _apps: () => Kx.q,
-       _clearComponents: () => Kx.u,
-       _components: () => Kx.x,
-       _getProvider: () => Kx.A,
-       _registerComponent: () => Kx.D,
-       _removeServiceInstance: () => Kx.F,
-       deleteApp: () => Kx.G,
-       getApp: () => Kx.M,
-       getApps: () => Kx.K,
- ... (4 more removed lines; see GitHub link above)
+   40924: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => Do,
+       f: () => CW
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L26-L27` → after: `L9-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L9-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/309.js#L9-L12783) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/309.js#L26-L27)

```diff
-     var Kx = Hx(42022);
-     (0, Kx.T)("firebase", "9.23.0", "app")
+     const dT = "0.9.4",
+       yT = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: dT
+       };
+     var rT = yT;
+     const xT = "$early_access_features",
+       YT = "$active_feature_flags",
+       GT = "$feature_flag_details",
+       oT = "$feature_flag_errors",
+       VT = "$feature_flag_evaluated_at",
+       hT = "$feature_flag_request_id",
+       mT = "$minimal_flag_called_events",
+       WT = "$enabled_feature_flags",
+ ... (12759 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L5-L30` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L10) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L5-L30)

```diff
-   42031: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       A: () => Fx,
-       D: () => px,
-       G: () => Tx,
-       I: () => hx,
-       J: () => kx,
-       L: () => Zx,
-       O: () => Yx,
-       S: () => bx,
-       U: () => dx,
-       W: () => Gx,
-       Y: () => jx,
-       Z: () => Sx,
-       ab: () => Dx,
-       db: () => wx,
- ... (10 more removed lines; see GitHub link above)
+   41047: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       getBlockFaces: () => mT,
+       getIngameIconUrl: () => FT,
+       getItemIconUrl: () => BT,
+       getItemTextureUrl: () => WT,
+       getParticleTextureUrl: () => RT
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L32-L274` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L12-L18) · [Before (L32-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L32-L274)

```diff
-     const Kx = function(xx) {
-         const Ex = [];
-         let Hx = 0;
-         for (let Kx = 0; Kx < xx.length; Kx++) {
-           let rx = xx.charCodeAt(Kx);
-           rx < 128 ? Ex[Hx++] = rx : rx < 2048 ? (Ex[Hx++] = rx >> 6 | 192, Ex[Hx++] = 63 & rx | 128) : 55296 === (64512 & rx) && Kx + 1 < xx.length && 56320 === (64512 & xx.charCodeAt(Kx + 1)) ? (rx = 65536 + ((1023 & rx) << 10) + (1023 & xx.charCodeAt(++Kx)), Ex[Hx++] = rx >> 1 … [truncated]
-         }
-         return Ex
-       },
-       rx = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (227 more removed lines; see GitHub link above)
+     var dT = NT(12145),
+       yT = NT(41050),
+       rT = NT(12065),
+       xT = NT(5705);
+     const YT = new Set,
+       GT = new Set;
+     let oT = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L277-L279` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L21-L23) · [Before (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L277-L279)

```diff
-       for (const Ex in xx)
-         if (Object.prototype.hasOwnProperty.call(xx, Ex)) return !1;
-       return !0
+       YT.has(TT) || (YT.add(TT), GT.add(TT), oT ??= setTimeout((() => {
+         console.warn(`Docs gallery: no default texture for ${GT.size} names`, [...GT]), GT.clear(), oT = null
+       }), 1e3))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L283-L292` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L27-L30) · [Before (L283-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L283-L292)

```diff
-       if (xx === Ex) return !0;
-       const Hx = Object.keys(xx),
-         Kx = Object.keys(Ex);
-       for (const rx of Hx) {
-         if (!Kx.includes(rx)) return !1;
-         const Hx = xx[rx],
-           vx = Ex[rx];
-         if (nx(Hx) && nx(vx)) {
-           if (!Qx(Hx, vx)) return !1
-         } else if (Hx !== vx) return !1
+       try {
+         return (0, rT.getDefaultTexture)(TT, wT).url
+       } catch {
+         return VT(TT), null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L300` → after: `L35-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L35-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L35-L49) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L300)

```diff
-       return null !== xx && "object" === typeof xx
+       var wT, NT;
+       const rT = yT.p[TT];
+       if (!rT || rT.itemTexture || !rT.textureInfo) return null;
+       const {
+         textureInfo: YT,
+         texturePerSide: GT
+       } = rT, oT = TT => {
+         return "string" === typeof(wT = GT && Array.isArray(YT) ? YT[GT[TT]] : YT) ? hT(wT, xT.i.BLOCK) : wT && "object" === typeof wT && "animTextures" in wT ? hT((0, dT.h)(wT), xT.i.BLOCK) : null;
+         var wT
+       }, VT = oT(2);
+       return VT ? {
+         top: VT,
+         left: null !== (wT = oT(4)) && void 0 !== wT ? wT : VT,
+         right: null !== (NT = oT(0)) && void 0 !== NT ? NT : VT
+       } : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L304-L308` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L53-L55) · [Before (L304-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L304-L308)

```diff
-       const Ex = [];
-       for (const [Hx, Kx] of Object.entries(xx)) Array.isArray(Kx) ? Kx.forEach((xx => {
-         Ex.push(encodeURIComponent(Hx) + "=" + encodeURIComponent(xx))
-       })) : Ex.push(encodeURIComponent(Hx) + "=" + encodeURIComponent(Kx));
-       return Ex.length ? "&" + Ex.join("&") : ""
+       var wT;
+       const NT = yT.p[TT];
+       return hT(null !== (wT = null === NT || void 0 === NT ? void 0 : NT.itemTexture) && void 0 !== wT ? wT : "string" === typeof(null === NT || void 0 === NT ? void 0 : NT.textureInfo) ? NT.textureInfo : TT, xT.i.ITEM)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L312-L318` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L59-L60) · [Before (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L312-L318)

```diff
-       const Ex = {};
-       return xx.replace(/^\?/, "").split("&").forEach((xx => {
-         if (xx) {
-           const [Hx, Kx] = xx.split("=");
-           Ex[decodeURIComponent(Hx)] = decodeURIComponent(Kx)
-         }
-       })), Ex
+       var wT, NT;
+       return yT.p[TT] ? null !== (wT = null === (NT = mT(TT)) || void 0 === NT ? void 0 : NT.top) && void 0 !== wT ? wT : WT(TT) : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L322-L395` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L64) · [Before (L322-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L322-L395)

```diff
-       const Ex = xx.indexOf("?");
-       if (!Ex) return "";
-       const Hx = xx.indexOf("#", Ex);
-       return xx.substring(Ex, Hx > 0 ? Hx : void 0)
-     }
- 
-     function Xx(xx, Ex) {
-       const Hx = new qx(xx, Ex);
-       return Hx.subscribe.bind(Hx)
-     }
-     class qx {
-       constructor(xx, Ex) {
-         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = Ex, this.task.then((() => {
-           xx(this)
-         })).catch((xx => {
-           this.error(xx)
- ... (58 more removed lines; see GitHub link above)
+       return hT(TT, xT.i.ICON)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L405-L412` → after: `L68-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L68-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L68-L72) · [Before (L405-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L405-L412)

```diff
-       let Ex = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ix;
-       const Hx = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vx) * Math.pow(Ex, xx),
-         Kx = Math.round(yx * Hx * (Math.random() - .5) * 2);
-       return Math.min(lx, Hx + Kx)
-     }
- 
-     function kx(xx) {
-       return xx && xx._delegate ? xx._delegate : xx
+       try {
+         return NT(5852)(`./${TT}.png`)
+       } catch {
+         return VT(TT), null
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L415` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L75) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L415)

```diff
-   42022: (xx, Ex, Hx) => {
+   41081: (TT, wT, NT) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L417-L434` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L77) · [Before (L417-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L417-L434)

```diff
-       d: () => vx.j,
-       g: () => pE,
-       j: () => Cx,
-       l: () => HE,
-       m: () => KE,
-       q: () => xE,
-       u: () => oE,
-       x: () => EE,
-       A: () => vE,
-       D: () => rE,
-       F: () => BE,
-       G: () => jE,
-       M: () => PE,
-       K: () => ZE,
-       O: () => hE,
-       Q: () => SE,
- ... (2 more removed lines; see GitHub link above)
+       c: () => dT
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L436-L452` → after: `L79-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L79-L85) · [Before (L436-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L436-L452)

```diff
-     var Kx = Hx(42027),
-       rx = Hx(42040),
-       vx = Hx(42031);
-     let Bx, ox;
-     const fx = new WeakMap,
-       cx = new WeakMap,
-       Tx = new WeakMap,
-       px = new WeakMap,
-       hx = new WeakMap;
-     let Px = {
-       get(xx, Ex, Hx) {
-         if (xx instanceof IDBTransaction) {
-           if ("done" === Ex) return cx.get(xx);
-           if ("objectStoreNames" === Ex) return xx.objectStoreNames || Tx.get(xx);
-           if ("store" === Ex) return Hx.objectStoreNames[1] ? void 0 : Hx.objectStore(Hx.objectStoreNames[0])
-         }
- ... (1 more removed lines; see GitHub link above)
+     const dT = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L454-L610` → after: `L87-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L87-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L87-L92) · [Before (L454-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L454-L610)

```diff
-       set: (xx, Ex, Hx) => (xx[Ex] = Hx, !0),
-       has: (xx, Ex) => xx instanceof IDBTransaction && ("done" === Ex || "store" === Ex) || Ex in xx
-     };
- 
-     function Zx(xx) {
-       return xx !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (ox || (ox = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(xx) ? function() {
-         for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
-         return xx.apply(Sx(this), Hx), Yx(fx.get(this))
-       } : function() {
-         for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
-         return Yx(xx.apply(Sx(this), Hx))
-       } : function(Ex) {
-         for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
-         const vx = xx.call(Sx(this), Ex, ...Kx);
-         return Tx.set(vx, Ex.sort ? Ex.sort() : [Ex]), Yx(vx)
-       }
- ... (141 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L612-L661` → after: `L94-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L94-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L94-L99) · [Before (L612-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L612-L661)

```diff
-       xE = new Map,
-       EE = new Map;
- 
-     function HE(xx, Ex) {
-       try {
-         xx.container.T_(Ex)
-       } catch (Hx) {
-         bx.debug(`Component ${Ex.name} failed to register with FirebaseApp ${xx.name}`, Hx)
-       }
-     }
- 
-     function KE(xx, Ex) {
-       xx.container.addOrOverwriteComponent(Ex)
-     }
- 
-     function rE(xx) {
- ... (34 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
+         damageMultiplier: 1.65,
+         cooldownMultiplier: .83,
+         ability: "starfall"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L663-L1019` → after: `L101-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L101-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L101-L178) · [Before (L663-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L663-L1019)

```diff
-       cE = new vx.f("app", "Firebase", fE);
-     class TE {
-       constructor(xx, Ex, Hx) {
-         this._isDeleted = !1, this._options = Object.assign({}, xx), this._config = Object.assign({}, Ex), this._name = Ex.name, this._automaticDataCollectionEnabled = Ex.automaticDataCollectionEnabled, this._container = Hx, this.container.T_(new Kx.f("app", (() => this), "PUBLIC … [truncated]
-       }
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
-       }
-       set automaticDataCollectionEnabled(xx) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = xx
-       }
-       get name() {
-         return this.checkDestroyed(), this._name
-       }
-       get options() {
-         return this.checkDestroyed(), this._options
- ... (341 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-sanguine-magmasteel": {
+         name: "Triune Flame",
+         lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
+         damageMultiplier: 1.65,
+         cooldownMultiplier: .83,
+         ability: "magmaWave"
+       },
+       "skyblock:forged:magmasteel-magmasteel-magmasteel": {
+         name: "Vulcan's Bane",
+         lore: "Forged in the heat of his own rift. It remembers the way down.",
+         damageMultiplier: 1.56,
+         cooldownMultiplier: .83,
+         ability: "magmaWave"
+       },
+       "skyblock:forged:magmasteel-astral-sanguine": {
+         name: "Comet's Wake",
+ ... (62 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1021-L1053` → after: `L180-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L180-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L180-L195) · [Before (L1021-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L1021-L1053)

```diff
-       }
-       clearInstance() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vx;
-         this.instancesDeferred.delete(xx), this.instancesOptions.delete(xx), this.instances.delete(xx)
-       }
-       async delete() {
-         const xx = Array.from(this.instances.values());
-         await Promise.all([...xx.filter((xx => "INTERNAL" in xx)).map((xx => xx.INTERNAL.delete())), ...xx.filter((xx => "_delete" in xx)).map((xx => xx._delete()))])
-       }
-       isComponentSet() {
-         return null != this.component
-       }
-       isInitialized() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vx;
-         return this.instances.has(xx)
-       }
- ... (17 more removed lines; see GitHub link above)
+       },
+       "skyblock:forged:diamond-moonstone-gold": {
+         name: "Jeweller's Pride",
+         lore: "Too pretty to fight with. Fight with it anyway.",
+         damageMultiplier: 1.24,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge"
+       },
+       "skyblock:forged:gold-gold-gold": {
+         name: "King's Ransom",
+         lore: "Worth more than the treasure it guards.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .91,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2.5
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1055-L1064` → after: `L197-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L197-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L197-L206) · [Before (L1055-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L1055-L1064)

```diff
-         return Kx
-       }
-       sp(xx, Ex) {
-         var Hx;
-         const Kx = this.normalizeInstanceIdentifier(Ex),
-           rx = null !== (Hx = this.onInitCallbacks.get(Kx)) && void 0 !== Hx ? Hx : new Set;
-         rx.add(xx), this.onInitCallbacks.set(Kx, rx);
-         const vx = this.instances.get(Kx);
-         return vx && xx(vx, Kx), () => {
-           rx.delete(xx)
+       },
+       "skyblock:forged:gold-moonstone-gold": {
+         name: "Midas Moon",
+         lore: "Mobs it fells seem to rattle with coins.",
+         damageMultiplier: 1.18,
+         cooldownMultiplier: .92,
+         ability: "gildedEdge",
+         traits: {
+           coins: 2,
+           bossBane: .6
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1138-L1144` → after: `L209-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L209-L214) · [Before (L1138-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L1138-L1144)

```diff
-       Bx = rx.INFO,
-       ox = {
-         [rx.DEBUG]: "log",
-         [rx.VERBOSE]: "log",
-         [rx.INFO]: "info",
-         [rx.WARN]: "warn",
-         [rx.ERROR]: "error"
+       "skyblock:forged:iron-iron-iron": {
+         name: "Old Faithful",
+         lore: "It has never let anyone down. It never will.",
+         damageMultiplier: 1.15,
+         cooldownMultiplier: .94,
+         ability: "warcry"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1146-L1231` → after: `L216-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L216-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/310.js#L216-L235) · [Before (L1146-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/310.js#L1146-L1231)

```diff
-       fx = function(xx, Ex) {
-         if (Ex < xx.logLevel) return;
-         const Hx = (new Date).toISOString(),
-           Kx = ox[Ex];
-         if (!Kx) throw new Error(`Attempted to log a message with an invalid logType (value: ${Ex})`);
-         for (var rx = arguments.length, vx = new Array(rx > 2 ? rx - 2 : 0), Bx = 2; Bx < rx; Bx++) vx[Bx - 2] = arguments[Bx];
-         console[Kx](`[${Hx}]  ${xx.name}:`, ...vx)
-       };
-     class cx {
-       constructor(xx) {
-         this.name = xx, this._logLevel = Bx, this._logHandler = fx, this._userLogHandler = null, Kx.push(this)
-       }
-       get logLevel() {
-         return this._logLevel
-       }
-       set logLevel(xx) {
- ... (70 more removed lines; see GitHub link above)
+       "skyblock:forged:iron-wood-wood": {
+         name: "Militia Blade",
+         lore: "Handed out at the outpost gate when the rift first opened.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "warcry"
+       },
+       "skyblock:forged:stone-stone-stone": {
+         name: "Quarryman's Cleaver",
+         lore: "Chipped from one block of stone, handle and all.",
+         damageMultiplier: 1.09,
+         cooldownMultiplier: .97,
+         ability: "quake"
+       },
+       "skyblock:forged:wood-wood-wood": {
+         name: "Lorenzo's Lesson",
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/311.js#L5)

```diff
-   42043: (xx, Ex, Hx) => {
+   41095: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L7-L18` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/311.js#L6) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/311.js#L7-L18)

```diff
-       getAnalytics: () => OE,
-       getGoogleAnalyticsClientId: () => NE,
-       initializeAnalytics: () => WE,
-       isSupported: () => iE,
-       logEvent: () => HH,
-       setAnalyticsCollectionEnabled: () => xH,
-       setConsent: () => KH,
-       setCurrentScreen: () => zE,
-       setDefaultEventParameters: () => EH,
-       setUserId: () => CE,
-       setUserProperties: () => sE,
-       settings: () => mE
+       playDocsSound: () => GT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L20-L219` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L11) · [Before (L20-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/311.js#L20-L219)

```diff
-     var Kx = Hx(42022),
-       rx = Hx(42040),
-       vx = Hx(42031),
-       Bx = Hx(42027);
-     let ox, fx;
-     const cx = new WeakMap,
-       Tx = new WeakMap,
-       px = new WeakMap,
-       hx = new WeakMap,
-       Px = new WeakMap;
-     let Zx = {
-       get(xx, Ex, Hx) {
-         if (xx instanceof IDBTransaction) {
-           if ("done" === Ex) return Tx.get(xx);
-           if ("objectStoreNames" === Ex) return xx.objectStoreNames || px.get(xx);
-           if ("store" === Ex) return Hx.objectStoreNames[1] ? void 0 : Hx.objectStore(Hx.objectStoreNames[0])
- ... (184 more removed lines; see GitHub link above)
+     var dT = NT(7311),
+       yT = NT(12045),
+       rT = NT(1424),
+       xT = NT(12043);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L222-L385` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/311.js#L14-L26) · [Before (L222-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/311.js#L222-L385)

```diff
-     function mx(xx, Ex) {
-       const Hx = Jx(xx);
-       Lx(Hx, Ex),
-         function(xx, Ex) {
-           const Hx = Wx();
-           Hx && Hx.postMessage({
-             key: xx,
-             fid: Ex
-           });
-           ix()
-         }(Hx, Ex)
-     }
- 
-     function Lx(xx, Ex) {
-       const Hx = ex.get(xx);
-       if (Hx)
- ... (148 more removed lines; see GitHub link above)
+     function GT(TT, wT, NT, GT, oT) {
+       let VT, hT = 0;
+       if (wT) VT = new dT.Howl({
+         src: [`${rT.clientSideServerUrls.staticUrl}/sounds/music/${TT}.mp3`],
+         html5: !0,
+         volume: NT
+       });
+       else {
+         const wT = (0, yT.q)(TT);
+         hT = wT.ms / 1e3, VT = YT.get(TT), VT || (VT = new dT.Howl({
+           src: [...wT.src],
+           volume: 1
+         }), YT.set(TT, VT))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L387-L438` → after: `L28-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L28-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/311.js#L28-L36) · [Before (L387-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/311.js#L387-L438)

```diff
-     }
-     async function KE(xx) {
-       let Ex = await rE(xx.appConfig);
-       for (; 1 === Ex.registrationStatus;) await Ux(100), Ex = await rE(xx.appConfig);
-       if (0 === Ex.registrationStatus) {
-         const {
-           installationEntry: Ex,
-           registrationPromise: Hx
-         } = await HE(xx);
-         return Hx || Ex
-       }
-       return Ex
-     }
- 
-     function rE(xx) {
-       return EE(xx, (xx => {
- ... (36 more removed lines; see GitHub link above)
+       const mT = wT ? VT.play() : VT.play(xT.b);
+       (0, xT.f)(VT, NT, mT), GT > 0 && VT.seek(GT, mT);
+       const WT = () => {
+         const TT = VT.duration();
+         return wT || TT > 0 ? TT : hT
+       };
+       let BT = !1;
+       const FT = TT => {
+           BT || (BT = !0, VT.off("play", RT, mT), VT.off("end", ST, mT), VT.off("loaderror", DT), VT.off("playerror", AT, mT), wT && VT.unload(), oT.onEnd(TT))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L440-L443` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/311.js#L38-L39) · [Before (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/311.js#L440-L443)

```diff
-         fx = {
-           method: "POST",
-           headers: vx,
-           body: JSON.stringify(ox)
+         RT = () => {
+           oT.onPlay(WT())
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L445-L674` → after: `L41-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L41-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/311.js#L41-L71) · [Before (L445-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/311.js#L445-L674)

```diff
-         cx = await yx((() => fetch(rx, fx)));
-       if (cx.ok) {
-         return gx(await cx.json())
-       }
-       throw await Vx("Generate Auth Token", cx)
-     }
-     async function oE(xx) {
-       let Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const Kx = await EE(xx.appConfig, (Kx => {
-         if (!cE(Kx)) throw Fx.create("not-registered");
-         const rx = Kx.authToken;
-         if (!Hx && function(xx) {
-             return 2 === xx.requestStatus && ! function(xx) {
-               const Ex = Date.now();
-               return Ex < xx.creationTime || xx.creationTime + xx.expiresIn < Ex + wx
-             }(xx)
- ... (214 more removed lines; see GitHub link above)
+         ST = () => {
+           FT(!1)
+         },
+         AT = (wT, NT) => {
+           console.error(`Could not play docs sound ${TT}`, NT), FT(!0)
+         },
+         DT = (NT, dT) => {
+           wT || YT.get(TT) !== VT || (YT.delete(TT), VT.unload()), AT(NT, dT)
+         };
+       return VT.on("play", RT, mT), VT.once("end", ST, mT), VT.once("loaderror", DT), VT.once("playerror", AT, mT), {
+         pause: () => {
+           VT.pause(mT)
+         },
+         resume: () => {
+           VT.play(mT)
+         },
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (142 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1)

```diff
- /*! For license information please see bvbs3a.312.caecc033.chunk.js.LICENSE.txt */
+ /*! For license information please see li2brt.312.178ba2f0.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L5-L365` → after: `L5-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L5-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L5-L31) · [Before (L5-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L5-L365)

```diff
-     42051: (xx, Ex, Hx) => {
-         Hx.r(Ex), Hx.d(Ex, {
-           ActionCodeOperation: () => hx,
-           ActionCodeURL: () => NE,
-           AuthCredential: () => yE,
-           AuthErrorCodes: () => Sx,
-           EmailAuthCredential: () => LE,
-           EmailAuthProvider: () => sE,
-           FacebookAuthProvider: () => KH,
-           FactorId: () => fx,
-           GithubAuthProvider: () => vH,
-           GoogleAuthProvider: () => rH,
-           OAuthCredential: () => WE,
-           OAuthProvider: () => HH,
-           OperationType: () => px,
-           PhoneAuthCredential: () => zE,
- ... (345 more removed lines; see GitHub link above)
+   43123: TT => {
+     TT.exports = function(TT) {
+       return null != TT && null != TT.constructor && "function" === typeof TT.constructor.isBuffer && TT.constructor.isBuffer(TT)
+     }
+   },
+   43100: (TT, wT, NT) => {
+     var dT = NT(43108),
+       yT = NT(43117),
+       rT = NT(43123);
+     NT.g.__TYPEDARRAY_POOL || (NT.g.__TYPEDARRAY_POOL = {
+       UINT8: yT([32, 0]),
+       UINT16: yT([32, 0]),
+       UINT32: yT([32, 0]),
+       INT8: yT([32, 0]),
+       INT16: yT([32, 0]),
+       INT32: yT([32, 0]),
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L367-L372` → after: `L33-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L33-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L33-L39) · [Before (L367-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L367-L372)

```diff
-         function Gx(xx) {
-           if (dx.logLevel <= Bx.d.ERROR) {
-             for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
-             dx.error(`Auth (${rx.g}): ${xx}`, ...Hx)
-           }
-         }
+     function VT(TT) {
+       if (TT) {
+         var wT = TT.length || TT.byteLength,
+           NT = dT.log2(wT);
+         GT[NT].push(TT)
+       }
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L374-L377` → after: `L41-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L41-L46) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L374-L377)

```diff
-         function ux(xx) {
-           for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
-           throw Ax(xx, ...Hx)
-         }
+     function hT(TT) {
+       TT = dT.nextPow2(TT);
+       var wT = dT.log2(TT),
+         NT = GT[wT];
+       return NT.length > 0 ? NT.pop() : new ArrayBuffer(TT)
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L379-L382` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L48-L50) · [Before (L379-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L379-L382)

```diff
-         function ax(xx) {
-           for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
-           return Ax(xx, ...Hx)
-         }
+     function mT(TT) {
+       return new Uint8Array(hT(TT), 0, TT)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L384-L391` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L52-L54) · [Before (L384-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L384-L391)

```diff
-         function Rx(xx, Ex, Hx) {
-           const rx = Object.assign(Object.assign({}, jx()), {
-             [Ex]: Hx
-           });
-           return new Kx.f("auth", "Firebase", rx).create(Ex, {
-             appName: xx.name
-           })
-         }
+     function WT(TT) {
+       return new Uint16Array(hT(2 * TT), 0, TT)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L393-L395` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L56-L58) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L393-L395)

```diff
-         function tx(xx, Ex, Hx) {
-           if (!(Ex instanceof Hx)) throw Hx.name !== Ex.constructor.name && ux(xx, "argument-error"), Rx(xx, "argument-error", `Type of ${Ex.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
-         }
+     function BT(TT) {
+       return new Uint32Array(hT(4 * TT), 0, TT)
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L397-L405` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L60-L62) · [Before (L397-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L397-L405)

```diff
-         function Ax(xx) {
-           for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
-           if ("string" !== typeof xx) {
-             const Ex = Hx[0],
-               Kx = [...Hx.slice(1)];
-             return Kx[0] && (Kx[0].appName = xx.name), xx._errorFactory.create(Ex, ...Kx)
-           }
-           return Yx.create(xx, ...Hx)
-         }
+     function FT(TT) {
+       return new Int8Array(hT(TT), 0, TT)
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L407-L412` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L64-L66) · [Before (L407-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L407-L412)

```diff
-         function bx(xx, Ex) {
-           if (!xx) {
-             for (var Hx = arguments.length, Kx = new Array(Hx > 2 ? Hx - 2 : 0), rx = 2; rx < Hx; rx++) Kx[rx - 2] = arguments[rx];
-             throw Ax(Ex, ...Kx)
-           }
-         }
+     function RT(TT) {
+       return new Int16Array(hT(2 * TT), 0, TT)
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L414-L417` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L68-L70) · [Before (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L414-L417)

```diff
-         function Qx(xx) {
-           const Ex = "INTERNAL ASSERTION FAILED: " + xx;
-           throw Gx(Ex), new Error(Ex)
-         }
+     function ST(TT) {
+       return new Int32Array(hT(4 * TT), 0, TT)
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L419-L421` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L72-L74) · [Before (L419-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L419-L421)

```diff
-         function nx(xx, Ex) {
-           xx || Qx(Ex)
-         }
+     function AT(TT) {
+       return new Float32Array(hT(4 * TT), 0, TT)
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L423-L426` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L76-L78) · [Before (L423-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L423-L426)

```diff
-         function wx() {
-           var xx;
-           return "undefined" !== typeof self && (null === (xx = self.location) || void 0 === xx ? void 0 : xx.href) || ""
-         }
+     function DT(TT) {
+       return new Float64Array(hT(8 * TT), 0, TT)
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L428-L430` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L80-L82) · [Before (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L428-L430)

```diff
-         function Dx() {
-           return "http:" === Fx() || "https:" === Fx()
-         }
+     function MT(TT) {
+       return xT ? new Uint8ClampedArray(hT(TT), 0, TT) : mT(TT)
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L432-L443` → after: `L84-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L84-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L84-L207) · [Before (L432-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L432-L443)

```diff
-         function Fx() {
-           var xx;
-           return "undefined" !== typeof self && (null === (xx = self.location) || void 0 === xx ? void 0 : xx.protocol) || null
-         }
-         class Xx {
-           constructor(xx, Ex) {
-             this.shortDelay = xx, this.longDelay = Ex, nx(Ex > xx, "Short delay should be less than long delay!"), this.isMobile = (0, Kx.Y)() || (0, Kx.Z)()
-           }
-           get() {
-             return "undefined" !== typeof navigator && navigator && "onLine" in navigator && "boolean" === typeof navigator.onLine && (Dx() || (0, Kx.O)() || "connection" in navigator) && !navigator.onLine ? Math.min(5e3, this.shortDelay) : this.isMobile ? this.longDelay : this.s … [truncated]
-           }
-         }
+     function uT(TT) {
+       return new DataView(hT(TT), 0, TT)
+     }
+     wT.free = function(TT) {
+       if (rT(TT)) oT[dT.log2(TT.length)].push(TT);
+       else {
+         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(TT) && (TT = TT.buffer), !TT) return;
+         var wT = TT.length || TT.byteLength,
+           NT = 0 | dT.log2(wT);
+         GT[NT].push(TT)
+       }
+     }, wT.freeUint8 = wT.freeUint16 = wT.freeUint32 = wT.freeInt8 = wT.freeInt16 = wT.freeInt32 = wT.freeFloat32 = wT.freeFloat = wT.freeFloat64 = wT.freeDouble = wT.freeUint8Clamped = wT.freeDataView = function(TT) {
+       VT(TT.buffer)
+     }, wT.freeArrayBuffer = VT, wT.freeBuffer = function(TT) {
+       oT[dT.log2(TT.length)].push(TT)
+     }, wT.malloc = function(TT, wT) {
+ ... (108 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L445-L557` → after: `L209-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L209-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L209-L239) · [Before (L445-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L445-L557)

```diff
-         function qx(xx, Ex) {
-           nx(xx.emulator, "Emulator should always be set here");
-           const {
-             url: Hx
-           } = xx.emulator;
-           return Ex ? `${Hx}${Ex.startsWith("/")?Ex.slice(1):Ex}` : Hx
-         }
-         class gx {
-           static initialize(xx, Ex, Hx) {
-             this.fetchImpl = xx, Ex && (this.headersImpl = Ex), Hx && (this.responseImpl = Hx)
-           }
-           static fetch() {
-             return this.fetchImpl ? this.fetchImpl : "undefined" !== typeof self && "fetch" in self ? self.fetch : void Qx("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
-           }
-           static headers() {
-             return this.headersImpl ? this.headersImpl : "undefined" !== typeof self && "Headers" in self ? self.Headers : void Qx("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")
- ... (97 more removed lines; see GitHub link above)
+     function YT(TT, wT) {
+       for (var NT = 0; NT < TT; ++NT)
+         if (!(wT[NT] <= wT[NT + TT])) return !0;
+       return !1
+     }
+ 
+     function GT(TT, wT, NT, dT) {
+       for (var yT = 0, rT = 0, xT = 0, GT = TT.length; xT < GT; ++xT) {
+         var oT = TT[xT];
+         if (!YT(wT, oT)) {
+           for (var VT = 0; VT < 2 * wT; ++VT) NT[yT++] = oT[VT];
+           dT[rT++] = xT
+         }
+       }
+       return rT
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L559-L563` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L241) · [Before (L559-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L559-L563)

```diff
-           } catch (vx) {
-             if (vx instanceof Kx.j) throw vx;
-             ux(xx, "network-request-failed", {
-               message: String(vx)
-             })
+             yT.free(mT), yT.free(WT)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L566-L572` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L245-L246) · [Before (L566-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L566-L572)

```diff
-         async function kx(xx, Ex, Hx, Kx) {
-           let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-           const vx = await yx(xx, Ex, Hx, Kx, rx);
-           return "mfaPendingCredential" in vx && ux(xx, "multi-factor-auth-required", {
-             _serverResponse: vx
-           }), vx
-         }
+       }
+     }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L574-L582` → after: `L248-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L248-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L248-L336) · [Before (L574-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L574-L582)

```diff
-         function Mx(xx, Ex, Hx, Kx) {
-           const rx = `${Ex}${Hx}?${Kx}`;
-           return xx.config.emulator ? qx(xx.config, rx) : `${xx.config.apiScheme}://${rx}`
-         }
-         class Jx {
-           constructor(xx) {
-             this.auth = xx, this.timer = null, this.promise = new Promise(((xx, Ex) => {
-               this.timer = setTimeout((() => Ex(ax(this.auth, "network-request-failed"))), Ix.get())
-             }))
+     function VT(TT, wT) {
+       dT.push([TT, wT])
+     }
+   },
+   43149: (TT, wT) => {
+     var NT = "d",
+       dT = "ax",
+       yT = "fp",
+       rT = "es",
+       xT = "rs",
+       YT = "re",
+       GT = "rb",
+       oT = "bs",
+       VT = "be",
+       hT = "bb",
+       mT = [NT, dT, "vv", xT, YT, GT, "ri", oT, VT, hT, "bi"];
+ ... (73 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L584-L585` → after: `L338-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L338-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L338-L362) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L584-L585)

```diff
-           clearNetworkTimeout() {
-             clearTimeout(this.timer)
+           var Tw = BT(TT, jT, PT, qT, CT, ZT, nT, vT);
+           if (PT < Tw)
+             if (TT * (Tw - PT) < hT) {
+               if (void 0 !== (ET = YT(TT, jT + 1, wT, PT, Tw, CT, ZT, zT, sT, IT, tT))) return ET
+             } else if (jT === TT - 2) {
+             if (void 0 !== (ET = JT ? GT.sweepBipartite(TT, wT, zT, sT, IT, tT, PT, Tw, CT, ZT) : GT.sweepBipartite(TT, wT, PT, Tw, CT, ZT, zT, sT, IT, tT))) return ET
+           } else XT(iT++, jT + 1, PT, Tw, zT, sT, JT, -1 / 0, 1 / 0), XT(iT++, jT + 1, zT, sT, PT, Tw, 1 ^ JT, -1 / 0, 1 / 0);
+           if (Tw < qT) {
+             var ww = oT(TT, jT, zT, sT, IT, tT),
+               Nw = IT[cT * ww + jT],
+               dw = FT(TT, jT, ww, sT, IT, tT, Nw);
+             if (dw < sT && XT(iT++, jT, Tw, qT, dw, sT, (4 | JT) + (OT ? 16 : 0), Nw, vT), zT < ww && XT(iT++, jT, Tw, qT, zT, ww, (2 | JT) + (OT ? 16 : 0), nT, Nw), ww + 1 === dw) {
+               if (void 0 !== (ET = OT ? lT(TT, jT, wT, Tw, qT, CT, ZT, ww, IT, tT[ww]) : UT(TT, jT, wT, JT, Tw, qT, CT, ZT, ww, IT, tT[ww]))) return ET
+             } else if (ww < dw) {
+               var yw;
+               if (OT) {
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L589-L596` → after: `L389-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L389-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L389-L394) · [Before (L589-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L589-L596)

```diff
-         function ex(xx, Ex, Hx) {
-           const Kx = {
-             appName: xx.name
-           };
-           Hx.email && (Kx.email = Hx.email), Hx.phoneNumber && (Kx.phoneNumber = Hx.phoneNumber);
-           const rx = ax(xx, Ex, Kx);
-           return rx.customData._tokenResponse = Hx, rx
-         }
+     function XT(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
+       var oT = MT * TT;
+       fT[oT] = wT, fT[oT + 1] = NT, fT[oT + 2] = dT, fT[oT + 3] = yT, fT[oT + 4] = rT, fT[oT + 5] = xT;
+       var VT = uT * TT;
+       kT[VT] = YT, kT[VT + 1] = GT
+     }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L598-L603` → after: `L396-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L396-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L396-L413) · [Before (L598-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L598-L603)

```diff
-         function mx(xx) {
-           if (xx) try {
-             const Ex = new Date(Number(xx));
-             if (!isNaN(Ex.getTime())) return Ex.toUTCString()
-           } catch (Ex) {}
-         }
+     function UT(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT, VT) {
+       var hT = 2 * TT,
+         mT = GT * hT,
+         WT = oT[mT + wT];
+       TT: for (var BT = yT, FT = yT * hT; BT < rT; ++BT, FT += hT) {
+         var RT = xT[FT + wT],
+           ST = xT[FT + wT + TT];
+         if (!(WT < RT || ST < WT) && (!dT || WT !== RT)) {
+           for (var AT, DT = YT[BT], MT = wT + 1; MT < TT; ++MT) {
+             RT = xT[FT + MT], ST = xT[FT + MT + TT];
+             var uT = oT[mT + MT],
+               fT = oT[mT + MT + TT];
+             if (ST < uT || fT < RT) continue TT
+           }
+           if (void 0 !== (AT = dT ? NT(VT, DT) : NT(DT, VT))) return AT
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L605-L626` → after: `L415-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L415-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L415-L482) · [Before (L605-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L605-L626)

```diff
-         function Lx(xx) {
-           let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           return (0, Kx.J)(xx).getIdToken(Ex)
-         }
-         async function Ox(xx) {
-           let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const Hx = (0, Kx.J)(xx),
-             rx = await Hx.getIdToken(Ex),
-             vx = ix(rx);
-           bx(vx && vx.exp && vx.auth_time && vx.iat, Hx.auth, "internal-error");
-           const Bx = "object" === typeof vx.firebase ? vx.firebase : void 0,
-             ox = null === Bx || void 0 === Bx ? void 0 : Bx.sign_in_provider;
-           return {
-             claims: vx,
-             token: rx,
-             authTime: mx(Wx(vx.auth_time)),
- ... (6 more removed lines; see GitHub link above)
+     function lT(TT, wT, NT, dT, yT, rT, xT, YT, GT, oT) {
+       var VT = 2 * TT,
+         hT = YT * VT,
+         mT = GT[hT + wT];
+       TT: for (var WT = dT, BT = dT * VT; WT < yT; ++WT, BT += VT) {
+         var FT = xT[WT];
+         if (FT !== oT) {
+           var RT = rT[BT + wT],
+             ST = rT[BT + wT + TT];
+           if (!(mT < RT || ST < mT)) {
+             for (var AT = wT + 1; AT < TT; ++AT) {
+               RT = rT[BT + AT], ST = rT[BT + AT + TT];
+               var DT = GT[hT + AT],
+                 MT = GT[hT + AT + TT];
+               if (ST < DT || MT < RT) continue TT
+             }
+ ... (52 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L628-L630` → after: `L484-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L484-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L484-L510) · [Before (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L628-L630)

```diff
-         function Wx(xx) {
-           return 1e3 * Number(xx)
-         }
+     function rT(TT, wT, NT, dT, yT, rT) {
+       for (var xT = 2 * TT, YT = xT * (NT + 1) + wT, GT = NT + 1; GT < dT; ++GT, YT += xT)
+         for (var oT = yT[YT], VT = GT, hT = xT * (GT - 1); VT > NT && yT[hT + wT] > oT; --VT, hT -= xT) {
+           for (var mT = hT, WT = hT + xT, BT = 0; BT < xT; ++BT, ++mT, ++WT) {
+             var FT = yT[mT];
+             yT[mT] = yT[WT], yT[WT] = FT
+           }
+           var RT = rT[VT];
+           rT[VT] = rT[VT - 1], rT[VT - 1] = RT
+         }
+     }
+   },
+   43158: TT => {
+     TT.exports = function(TT, NT) {
+       var dT = "abcdef".split("").concat(NT),
+         yT = [];
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L632-L673` → after: `L512-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L512-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L512-L630) · [Before (L632-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L632-L673)

```diff
-         function ix(xx) {
-           const [Ex, Hx, rx] = xx.split(".");
-           if (void 0 === Ex || void 0 === Hx || void 0 === rx) return Gx("JWT malformed, contained fewer than 3 sections"), null;
-           try {
-             const xx = (0, Kx.q)(Hx);
-             return xx ? JSON.parse(xx) : (Gx("Failed to decode base64 JWT payload"), null)
-           } catch (vx) {
-             return Gx("Caught error parsing JWT payload as JSON", null === vx || void 0 === vx ? void 0 : vx.toString()), null
-           }
-         }
-         async function zx(xx, Ex) {
-           if (arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) return Ex;
-           try {
-             return await Ex
-           } catch (Hx) {
-             throw Hx instanceof Kx.j && function(xx) {
- ... (26 more removed lines; see GitHub link above)
+     function NT(TT, wT, NT) {
+       for (var dT = 2 * (TT + 1), yT = TT + 1; yT <= wT; ++yT) {
+         for (var rT = NT[dT++], xT = NT[dT++], YT = yT, GT = dT - 2; YT-- > TT;) {
+           var oT = NT[GT - 2],
+             VT = NT[GT - 1];
+           if (oT < rT) break;
+           if (oT === rT && VT < xT) break;
+           NT[GT] = oT, NT[GT + 1] = VT, GT -= 2
+         }
+         NT[GT] = rT, NT[GT + 1] = xT
+       }
+     }
+ 
+     function dT(TT, wT, NT) {
+       wT *= 2;
+       var dT = NT[TT *= 2],
+ ... (103 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L675-L688` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L632-L637) · [Before (L675-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L675-L688)

```diff
-           }
-           schedule() {
-             let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             if (!this.isRunning) return;
-             const Ex = this.getInterval(xx);
-             this.timerId = setTimeout((async () => {
-               await this.iteration()
-             }), Ex)
-           }
-           async iteration() {
-             try {
-               await this.user.getIdToken(!0)
-             } catch (xx) {
-               return void("auth/network-request-failed" === (null === xx || void 0 === xx ? void 0 : xx.code) && this.schedule(!0))
+             RT(VT, hT, eT++, LT)
+           } else {
+             LT = -LT - 1 | 0;
+             for (ET = 0; ET < eT; ++ET) {
+               var iT;
+               if (void 0 !== (iT = wT(LT, VT[ET]))) return iT
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L690-L706` → after: `L639-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L639-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L639-L664) · [Before (L690-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L690-L706)

```diff
-             this.schedule()
-           }
-         }
-         class Cx {
-           constructor(xx, Ex) {
-             this.createdAt = xx, this.lastLoginAt = Ex, this._initializeTime()
-           }
-           _initializeTime() {
-             this.lastSignInTime = mx(this.lastLoginAt), this.creationTime = mx(this.createdAt)
-           }
-           _copy(xx) {
-             this.createdAt = xx.createdAt, this.lastLoginAt = xx.lastLoginAt, this._initializeTime()
-           }
-           toJSON() {
-             return {
-               createdAt: this.createdAt,
- ... (1 more removed lines; see GitHub link above)
+             RT(GT, oT, gT++, LT)
+           }
+         }
+       },
+       sweepComplete: function(TT, wT, NT, dT, yT, xT, YT, ST, AT, DT) {
+         for (var MT = 0, uT = 2 * TT, fT = TT - 1, kT = uT - 1, XT = NT; XT < dT; ++XT) {
+           var UT = xT[XT] + 1 << 1,
+             lT = uT * XT;
+           BT[MT++] = yT[lT + fT], BT[MT++] = -UT, BT[MT++] = yT[lT + kT], BT[MT++] = UT
+         }
+         for (XT = YT; XT < ST; ++XT) {
+           UT = DT[XT] + 1 << 1;
+           var bT = uT * XT;
+           BT[MT++] = AT[bT + fT], BT[MT++] = 1 | -UT, BT[MT++] = AT[bT + kT], BT[MT++] = 1 | UT
+         }
+         var gT = MT >>> 1;
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L710-L732` → after: `L681-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L681-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L681-L722) · [Before (L710-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L710-L732)

```diff
-         async function sx(xx) {
-           var Ex;
-           const Hx = xx.auth,
-             Kx = await xx.getIdToken(),
-             rx = await zx(xx, async function(xx, Ex) {
-               return yx(xx, "POST", "/v1/accounts:lookup", Ex)
-             }(Hx, {
-               idToken: Kx
-             }));
-           bx(null === rx || void 0 === rx ? void 0 : rx.users.length, Hx, "internal-error");
-           const Bx = rx.users[0];
-           xx._notifyReloadListener(Bx);
-           const ox = (null === (Ex = Bx.providerUserInfo) || void 0 === Ex ? void 0 : Ex.length) ? Bx.providerUserInfo.map((xx => {
-             var {
-               providerId: Ex
-             } = xx, Hx = vx(xx, ["providerId"]);
- ... (7 more removed lines; see GitHub link above)
+       },
+       scanBipartite: function(TT, wT, NT, dT, yT, YT, VT, hT, mT, WT, ST, AT) {
+         var DT = 0,
+           MT = 2 * TT,
+           uT = wT,
+           fT = wT + TT,
+           kT = 1,
+           XT = 1;
+         dT ? XT = xT : kT = xT;
+         for (var UT = yT; UT < YT; ++UT) {
+           var lT = UT + kT,
+             bT = MT * UT;
+           BT[DT++] = VT[bT + uT], BT[DT++] = -lT, BT[DT++] = VT[bT + fT], BT[DT++] = lT
+         }
+         for (UT = mT; UT < WT; ++UT) {
+           lT = UT + XT;
+ ... (26 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L734-L806` → after: `L724-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L724-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L724-L760) · [Before (L734-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L734-L806)

```diff
-           })) : [];
-           const fx = (cx = xx.providerData, Tx = ox, [...cx.filter((xx => !Tx.some((Ex => Ex.providerId === xx.providerId)))), ...Tx]);
-           var cx, Tx;
-           const px = xx.isAnonymous,
-             hx = !(xx.email && Bx.passwordHash) && !(null === fx || void 0 === fx ? void 0 : fx.length),
-             Px = !!px && hx,
-             Zx = {
-               uid: Bx.localId,
-               displayName: Bx.displayName || null,
-               photoURL: Bx.photoUrl || null,
-               email: Bx.email || null,
-               emailVerified: Bx.emailVerified || !1,
-               phoneNumber: Bx.phoneNumber || null,
-               tenantId: Bx.tenantId || null,
-               providerData: fx,
-               metadata: new Cx(Bx.createdAt, Bx.lastLoginAt),
- ... (57 more removed lines; see GitHub link above)
+           } else FT(GT, oT, LT--, ET - kT)
+         }
+       },
+       scanComplete: function(TT, wT, NT, dT, yT, YT, oT, VT, hT, mT, WT) {
+         for (var FT = 0, RT = 2 * TT, ST = wT, AT = wT + TT, DT = dT; DT < yT; ++DT) {
+           var MT = DT + xT,
+             uT = RT * DT;
+           BT[FT++] = YT[uT + ST], BT[FT++] = -MT, BT[FT++] = YT[uT + AT], BT[FT++] = MT
+         }
+         for (DT = VT; DT < hT; ++DT) {
+           MT = DT + 1;
+           var fT = RT * DT;
+           BT[FT++] = mT[fT + ST], BT[FT++] = -MT
+         }
+         var kT = FT >>> 1;
+         rT(BT, kT);
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L834-L844` → after: `L763-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L763-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L763-L784) · [Before (L834-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L834-L844)

```diff
-           }
-           _assign(xx) {
-             this.accessToken = xx.accessToken, this.refreshToken = xx.refreshToken, this.expirationTime = xx.expirationTime
-           }
-           _clone() {
-             return Object.assign(new EE, this.toJSON())
-           }
-           _performRefresh() {
-             return Qx("not implemented")
-           }
-         }
+           } else {
+             for (MT = UT - xT, LT = XT - 1; LT >= 0; --LT)
+               if (GT[LT] === MT) {
+                 for (KT = LT + 1; KT < XT; ++KT) GT[KT - 1] = GT[KT];
+                 break
+               }-- XT
+           }
+         }
+       }
+     };
+     var dT = NT(43100),
+       yT = NT(43108),
+       rT = NT(43131),
+       xT = 1 << 28,
+       YT = 1024,
+       GT = dT.mallocInt32(YT),
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L846-L852` → after: `L786-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L786-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L786-L856) · [Before (L846-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L846-L852)

```diff
-         function HE(xx, Ex) {
-           bx("string" === typeof xx || "undefined" === typeof xx, "internal-error", {
-             appName: Ex
-           })
-         }
-         class KE {
-           constructor(xx) {
+     function FT(TT, wT, NT, dT) {
+       var yT = wT[dT],
+         rT = TT[NT - 1];
+       TT[yT] = rT, wT[rT] = yT
+     }
+ 
+     function RT(TT, wT, NT, dT) {
+       TT[NT] = dT, wT[dT] = NT
+     }
+   },
+   43117: TT => {
+     function wT(TT, NT, dT) {
+       var yT = 0 | TT[dT];
+       if (yT <= 0) return [];
+       var rT, xT = new Array(yT);
+       if (dT === TT.length - 1)
+ ... (55 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L854-L972` → after: `L858-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L858-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L858-L864) · [Before (L854-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L854-L972)

```diff
-               uid: Ex,
-               auth: Hx,
-               stsTokenManager: Kx
-             } = xx, rx = vx(xx, ["uid", "auth", "stsTokenManager"]);
-             this.providerId = "firebase", this.proactiveRefresh = new Nx(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Ex, this.auth = Hx, this.stsTokenManager = Kx, this.accessToken = Kx.accessToken, this.displayName = rx.displayName || null, this.ema … [truncated]
-           }
-           async getIdToken(xx) {
-             const Ex = await zx(this, this.stsTokenManager.getToken(this.auth, xx));
-             return bx(Ex, this.auth, "internal-error"), this.accessToken !== Ex && (this.accessToken = Ex, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Ex
-           }
-           getIdTokenResult(xx) {
-             return Ox(this, xx)
-           }
-           reload() {
-             return xE(this)
-           }
- ... (103 more removed lines; see GitHub link above)
+               entID: NT,
+               data: dT
+             } = TT[wT], yT = dT.hash[NT];
+             if (yT) {
+               for (var rT = 0; rT < yT.length; rT++) yT[rT] || (yT.splice(rT, 1), rT--);
+               0 === yT.length && (dT.remove(NT), YT.removals.push(dT))
+             }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L974-L975` → after: `L866-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L866-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L866-L1085) · [Before (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L974-L975)

```diff
-         }
-         const rE = new Map;
+           TT.length = 0
+         }(YT.multiComps), YT.removals.length && function(TT) {
+           for (var wT = 0; wT < TT.length; wT++) {
+             TT[wT].flush()
+           }
+           TT.length = 0
+         }(YT.removals)
+       }
+       this.yrT = yT, this._systems = rT, this._renderSystems = xT, this.xrT = function(wT) {
+         var dT = NT++;
+         return Array.isArray(wT) && wT.forEach((wT => TT.YTT(dT, wT))), dT
+       }, this.deleteEntity = function(wT) {
+         return Object.keys(yT).forEach((TT => {
+           yT[TT].hash[wT] && GT(wT, TT)
+         })), TT
+       }, this.rrT = function(TT) {
+ ... (204 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L977-L1003` → after: `L1087-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1087-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1087-L1089) · [Before (L977-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L977-L1003)

```diff
-         function vE(xx) {
-           nx(xx instanceof Function, "Expected a class definition");
-           let Ex = rE.get(xx);
-           return Ex ? (nx(Ex instanceof xx, "Instance stored in cache mismatched with class"), Ex) : (Ex = new xx, rE.set(xx, Ex), Ex)
-         }
-         class BE {
-           constructor() {
-             this.type = "NONE", this.storage = {}
-           }
-           async _isAvailable() {
-             return !0
-           }
-           async _set(xx, Ex) {
-             this.storage[xx] = Ex
-           }
-           async _get(xx) {
- ... (11 more removed lines; see GitHub link above)
+     function aT(TT, wT) {
+       return TT.set(wT[0], wT[1]), TT
+     }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1005-L1062` → after: `L1091-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1091-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1091-L1093) · [Before (L1005-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1005-L1062)

```diff
-         function fE(xx, Ex, Hx) {
-           return `firebase:${xx}:${Ex}:${Hx}`
-         }
-         class cE {
-           constructor(xx, Ex, Hx) {
-             this.persistence = xx, this.auth = Ex, this.userKey = Hx;
-             const {
-               config: Kx,
-               name: rx
-             } = this.auth;
-             this.fullUserKey = fE(this.userKey, Kx.apiKey, rx), this.fullPersistenceKey = fE("persistence", Kx.apiKey, rx), this.boundEventHandler = Ex._onStorageEvent.bind(Ex), this.persistence._addListener(this.fullUserKey, this.boundEventHandler)
-           }
-           setCurrentUser(xx) {
-             return this.persistence._set(this.fullUserKey, xx.toJSON())
-           }
-           async getCurrentUser() {
- ... (42 more removed lines; see GitHub link above)
+     function pT(TT, wT) {
+       return TT.add(wT), TT
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1064-L1083` → after: `L1095-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1095-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1095-L1100) · [Before (L1064-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1064-L1083)

```diff
-         function TE(xx) {
-           const Ex = xx.toLowerCase();
-           if (Ex.includes("opera/") || Ex.includes("opr/") || Ex.includes("opios/")) return "Opera";
-           if (ZE(Ex)) return "IEMobile";
-           if (Ex.includes("msie") || Ex.includes("trident/")) return "IE";
-           if (Ex.includes("edge/")) return "Edge";
-           if (pE(Ex)) return "Firefox";
-           if (Ex.includes("silk/")) return "Silk";
-           if (YE(Ex)) return "Blackberry";
-           if (SE(Ex)) return "Webos";
-           if (hE(Ex)) return "Safari";
-           if ((Ex.includes("chrome/") || PE(Ex)) && !Ex.includes("edge/")) return "Chrome";
-           if (jE(Ex)) return "Android";
-           {
-             const Ex = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,
-               Hx = xx.match(Ex);
- ... (4 more removed lines; see GitHub link above)
+     function nT(TT, wT, NT, dT) {
+       var yT = -1,
+         rT = TT ? TT.length : 0;
+       for (dT && rT && (NT = TT[++yT]); ++yT < rT;) NT = wT(NT, TT[yT], yT, TT);
+       return NT
+     }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1085-L1088` → after: `L1102-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1102-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1102-L1108) · [Before (L1085-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1085-L1088)

```diff
-         function pE() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
-           return /firefox\//i.test(xx)
-         }
+     function vT(TT) {
+       var wT = !1;
+       if (null != TT && "function" != typeof TT.toString) try {
+         wT = !!(TT + "")
+       } catch (NT) {}
+       return wT
+     }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1090-L1093` → after: `L1110-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1110-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1110-L1116) · [Before (L1090-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1090-L1093)

```diff
-         function hE() {
-           const xx = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)()).toLowerCase();
-           return xx.includes("safari/") && !xx.includes("chrome/") && !xx.includes("crios/") && !xx.includes("android")
-         }
+     function JT(TT) {
+       var wT = -1,
+         NT = Array(TT.size);
+       return TT.forEach((function(TT, dT) {
+         NT[++wT] = [dT, TT]
+       })), NT
+     }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1095-L1098` → after: `L1118-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1118-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1118-L1122) · [Before (L1095-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1095-L1098)

```diff
-         function PE() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
-           return /crios\//i.test(xx)
-         }
+     function OT(TT, wT) {
+       return function(NT) {
+         return TT(wT(NT))
+       }
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1100-L1103` → after: `L1124-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1124-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1124-L1165) · [Before (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1100-L1103)

```diff
-         function ZE() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
-           return /iemobile/i.test(xx)
-         }
+     function CT(TT) {
+       var wT = -1,
+         NT = Array(TT.size);
+       return TT.forEach((function(TT) {
+         NT[++wT] = TT
+       })), NT
+     }
+     var ZT = Array.prototype,
+       IT = Function.prototype,
+       tT = Object.prototype,
+       QT = PT["__core-js_shared__"],
+       HT = function() {
+         var TT = /[^.]+$/.exec(QT && QT.keys && QT.keys.IE_PROTO || "");
+         return TT ? "Symbol(src)_1." + TT : ""
+       }(),
+       Tw = IT.toString,
+ ... (26 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1105-L1108` → after: `L1167-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1167-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1167-L1174) · [Before (L1105-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1105-L1108)

```diff
-         function jE() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
-           return /android/i.test(xx)
-         }
+     function bw(TT) {
+       var wT = -1,
+         NT = TT ? TT.length : 0;
+       for (this.clear(); ++wT < NT;) {
+         var dT = TT[wT];
+         this.set(dT[0], dT[1])
+       }
+     }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1110-L1113` → after: `L1176-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1176-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1176-L1183) · [Before (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1110-L1113)

```diff
-         function YE() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
-           return /blackberry/i.test(xx)
-         }
+     function gw(TT) {
+       var wT = -1,
+         NT = TT ? TT.length : 0;
+       for (this.clear(); ++wT < NT;) {
+         var dT = TT[wT];
+         this.set(dT[0], dT[1])
+       }
+     }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1115-L1118` → after: `L1185-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1185-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1185-L1192) · [Before (L1115-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1115-L1118)

```diff
-         function SE() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
-           return /webos/i.test(xx)
-         }
+     function ew(TT) {
+       var wT = -1,
+         NT = TT ? TT.length : 0;
+       for (this.clear(); ++wT < NT;) {
+         var dT = TT[wT];
+         this.set(dT[0], dT[1])
+       }
+     }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1120-L1123` → after: `L1194-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1194-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1194-L1196) · [Before (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1120-L1123)

```diff
-         function dE() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
-           return /iphone|ipad|ipod/i.test(xx) || /macintosh/i.test(xx) && /mobile/i.test(xx)
-         }
+     function Lw(TT) {
+       this.__data__ = new gw(TT)
+     }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1125-L1128` → after: `L1198-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1198-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1198-L1213) · [Before (L1125-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1125-L1128)

```diff
-         function GE() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.L)();
-           return dE(xx) || jE(xx) || SE(xx) || YE(xx) || /windows phone/i.test(xx) || ZE(xx)
-         }
+     function Ew(TT, wT) {
+       var NT = Zw(TT) || function(TT) {
+           return function(TT) {
+             return function(TT) {
+               return !!TT && "object" == typeof TT
+             }(TT) && Iw(TT)
+           }(TT) && ww.call(TT, "callee") && (!ow.call(TT, "callee") || Nw.call(TT) == rT)
+         }(TT) ? function(TT, wT) {
+           for (var NT = -1, dT = Array(TT); ++NT < TT;) dT[NT] = wT(NT);
+           return dT
+         }(TT.length, String) : [],
+         dT = NT.length,
+         yT = !!dT;
+       for (var xT in TT) !wT && !ww.call(TT, xT) || yT && ("length" == xT || vw(xT, dT)) || NT.push(xT);
+       return NT
+     }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1130-L1147` → after: `L1215-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1215-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1215-L1218) · [Before (L1130-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1130-L1147)

```diff
-         function uE(xx) {
-           let Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-           switch (xx) {
-             case "Browser":
-               Ex = TE((0, Kx.L)());
-               break;
-             case "Worker":
-               Ex = `${TE((0,Kx.L)())}-${xx}`;
-               break;
-             default:
-               Ex = xx
-           }
-           const vx = Hx.length ? Hx.join(",") : "FirebaseCore-web";
-           return `${Ex}/JsCore/${rx.g}/${vx}`
-         }
-         async function aE(xx, Ex) {
- ... (2 more removed lines; see GitHub link above)
+     function iw(TT, wT, NT) {
+       var dT = TT[wT];
+       ww.call(TT, wT) && Cw(dT, NT) && (void 0 !== NT || wT in TT) || (TT[wT] = NT)
+     }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1149-L1151` → after: `L1220-L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1220-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1220-L1224) · [Before (L1149-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1149-L1151)

```diff
-         function RE(xx) {
-           return void 0 !== xx && void 0 !== xx.getResponse
-         }
+     function Kw(TT, wT) {
+       for (var NT = TT.length; NT--;)
+         if (Cw(TT[NT][0], wT)) return NT;
+       return -1
+     }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1153-L1161` → after: `L1226-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1226-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1226-L1332) · [Before (L1153-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1153-L1161)

```diff
-         function tE(xx) {
-           return void 0 !== xx && void 0 !== xx.enterprise
-         }
-         class AE {
-           constructor(xx) {
-             if (this.siteKey = "", this.emailPasswordEnabled = !1, void 0 === xx.recaptchaKey) throw new Error("recaptchaKey undefined");
-             this.siteKey = xx.recaptchaKey.split("/")[3], this.emailPasswordEnabled = xx.recaptchaEnforcementState.some((xx => "EMAIL_PASSWORD_PROVIDER" === xx.provider && "OFF" !== xx.enforcementState))
-           }
-         }
+     function jw(TT, wT, NT, dT, yT, WT, AT) {
+       var ET;
+       if (dT && (ET = WT ? dT(TT, yT, WT, AT) : dT(TT)), void 0 !== ET) return ET;
+       if (!Hw(TT)) return TT;
+       var iT = Zw(TT);
+       if (iT) {
+         if (ET = function(TT) {
+             var wT = TT.length,
+               NT = TT.constructor(wT);
+             wT && "string" == typeof TT[0] && ww.call(TT, "index") && (NT.index = TT.index, NT.input = TT.input);
+             return NT
+           }(TT), !wT) return function(TT, wT) {
+           var NT = -1,
+             dT = TT.length;
+           wT || (wT = Array(dT));
+           for (; ++NT < dT;) wT[NT] = TT[NT];
+ ... (91 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1163-L1175` → after: `L1334-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1334-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1334-L1515) · [Before (L1163-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1163-L1175)

```diff
-         function bE(xx) {
-           return new Promise(((Ex, Hx) => {
-             const Kx = document.createElement("script");
-             Kx.setAttribute("src", xx), Kx.onload = Ex, Kx.onerror = xx => {
-                 const Ex = ax("internal-error");
-                 Ex.customData = xx, Hx(Ex)
-               }, Kx.type = "text/javascript", Kx.charset = "UTF-8",
-               function() {
-                 var xx, Ex;
-                 return null !== (Ex = null === (xx = document.getElementsByTagName("head")) || void 0 === xx ? void 0 : xx[0]) && void 0 !== Ex ? Ex : document
-               }().appendChild(Kx)
-           }))
-         }
+     function Pw(TT) {
+       return !(!Hw(TT) || (wT = TT, HT && HT in wT)) && (Qw(TT) || vT(TT) ? dw : ET).test(Ow(TT));
+       var wT
+     }
+ 
+     function qw(TT) {
+       var wT = new TT.constructor(TT.byteLength);
+       return new xw(wT).set(new xw(TT)), wT
+     }
+ 
+     function zw(TT, wT, NT, dT) {
+       NT || (NT = {});
+       for (var yT = -1, rT = wT.length; ++yT < rT;) {
+         var xT = wT[yT],
+           YT = dT ? dT(NT[xT], TT[xT], xT, NT, TT) : void 0;
+         iw(NT, xT, void 0 === YT ? TT[xT] : YT)
+ ... (166 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1177-L1198` → after: `L1517-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1517-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1517-L1958) · [Before (L1177-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1177-L1198)

```diff
-         function QE(xx) {
-           return `__${xx}${Math.floor(1e6*Math.random())}`
-         }
-         class nE {
-           constructor(xx) {
-             this.type = "recaptcha-enterprise", this.auth = XE(xx)
-           }
-           async verify() {
-             let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "verify",
-               Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- 
-             function Hx(Ex, Hx, Kx) {
-               const rx = window.grecaptcha;
-               tE(rx) ? rx.enterprise.ready((() => {
-                 rx.enterprise.execute(Ex, {
-                   action: xx
- ... (6 more removed lines; see GitHub link above)
+     function xT(TT, wT) {
+       return TT[0] - wT[0]
+     }
+ 
+     function YT() {
+       var TT, wT = this.stride,
+         NT = new Array(wT.length);
+       for (TT = 0; TT < NT.length; ++TT) NT[TT] = [Math.abs(wT[TT]), TT];
+       NT.sort(xT);
+       var dT = new Array(NT.length);
+       for (TT = 0; TT < dT.length; ++TT) dT[TT] = NT[TT][1];
+       return dT
+     }
+ 
+     function GT(TT, wT) {
+       var NT = ["View", wT, "d", TT].join("");
+ ... (426 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1200-L1271` → after: `L1960-L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1960-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1960-L1971) · [Before (L1200-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1200-L1271)

```diff
-             return new Promise(((xx, Kx) => {
-               (async function(xx) {
-                 if (!Ex) {
-                   if (null == xx.tenantId && null != xx._agentRecaptchaConfig) return xx._agentRecaptchaConfig.siteKey;
-                   if (null != xx.tenantId && void 0 !== xx._tenantRecaptchaConfigs[xx.tenantId]) return xx._tenantRecaptchaConfigs[xx.tenantId].siteKey
-                 }
-                 return new Promise((async (Ex, Hx) => {
-                   aE(xx, {
-                     clientType: "CLIENT_TYPE_WEB",
-                     version: "RECAPTCHA_ENTERPRISE"
-                   }).then((Kx => {
-                     if (void 0 !== Kx.recaptchaKey) {
-                       const Hx = new AE(Kx);
-                       return null == xx.tenantId ? xx._agentRecaptchaConfig = Hx : xx._tenantRecaptchaConfigs[xx.tenantId] = Hx, Ex(Hx.siteKey)
-                     }
-                     Hx(new Error("recaptcha Enterprise site key undefined"))
- ... (56 more removed lines; see GitHub link above)
+             break
+           }
+           case FT.ANIMATIONTYPE_QUATERNION: {
+             const TT = RT ? this.quaternionInterpolateFunctionWithTangents(YT, rT.outTangent.scale(ST), BT, xT.inTangent.scale(ST), AT) : this.quaternionInterpolateFunction(YT, BT, AT);
+             switch (wT.Ky) {
+               case FT.ANIMATIONLOOPMODE_CYCLE:
+               case FT.ANIMATIONLOOPMODE_CONSTANT:
+               case FT.ANIMATIONLOOPMODE_YOYO:
+                 return TT;
+               case FT.ANIMATIONLOOPMODE_RELATIVE:
+               case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return TT.addInPlace((wT.offsetValue || GT).scale(wT.repeatCount))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1274-L1286` → after: `L1975-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1975-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1975-L1984) · [Before (L1274-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1274-L1286)

```diff
-           async runMiddleware(xx) {
-             if (this.auth.currentUser === xx) return;
-             const Ex = [];
-             try {
-               for (const Hx of this.queue) await Hx(xx), Hx.onAbort && Ex.push(Hx.onAbort)
-             } catch (Hx) {
-               Ex.reverse();
-               for (const xx of Ex) try {
-                 xx()
-               } catch (Kx) {}
-               throw this.auth._errorFactory.create("login-blocked", {
-                 originalMessage: null === Hx || void 0 === Hx ? void 0 : Hx.message
-               })
+           case FT.ANIMATIONTYPE_VECTOR3: {
+             const TT = RT ? this.vector3InterpolateFunctionWithTangents(YT, rT.outTangent.scale(ST), BT, xT.inTangent.scale(ST), AT) : this.vector3InterpolateFunction(YT, BT, AT);
+             switch (wT.Ky) {
+               case FT.ANIMATIONLOOPMODE_CYCLE:
+               case FT.ANIMATIONLOOPMODE_CONSTANT:
+               case FT.ANIMATIONLOOPMODE_YOYO:
+                 return TT;
+               case FT.ANIMATIONLOOPMODE_RELATIVE:
+               case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return TT.add((wT.offsetValue || oT).scale(wT.repeatCount))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1288-L1322` → after: `L1986-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1986-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1986-L1997) · [Before (L1288-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1288-L1322)

```diff
-           }
-         }
-         class FE {
-           constructor(xx, Ex, Hx, Kx) {
-             this.app = xx, this.heartbeatServiceProvider = Ex, this.appCheckServiceProvider = Hx, this.config = Kx, this.currentUser = null, this.emulatorConfig = null, this.operations = Promise.resolve(), this.authStateSubscription = new qE(this), this.idTokenSubscription = new  … [truncated]
-               appVerificationDisabledForTesting: !1
-             }, this.frameworks = [], this.name = xx.name, this.clientVersion = Kx.sdkClientVersion
-           }
-           _initializeWithPersistence(xx, Ex) {
-             return Ex && (this._popupRedirectResolver = vE(Ex)), this._initializationPromise = this.queue((async () => {
-               var Hx, Kx;
-               if (!this._deleted && (this.persistenceManager = await cE.create(this, xx), !this._deleted)) {
-                 if (null === (Hx = this._popupRedirectResolver) || void 0 === Hx ? void 0 : Hx._shouldInitProactively) try {
-                   await this._popupRedirectResolver._initialize(this)
-                 } catch (rx) {}
-                 await this.initializeCurrentUser(Ex), this.lastNotifiedUid = (null === (Kx = this.currentUser) || void 0 === Kx ? void 0 : Kx.uid) || null, this._deleted || (this._isInitialized = !0)
- ... (19 more removed lines; see GitHub link above)
+             break
+           }
+           case FT.ANIMATIONTYPE_VECTOR2: {
+             const TT = RT ? this.vector2InterpolateFunctionWithTangents(YT, rT.outTangent.scale(ST), BT, xT.inTangent.scale(ST), AT) : this.vector2InterpolateFunction(YT, BT, AT);
+             switch (wT.Ky) {
+               case FT.ANIMATIONLOOPMODE_CYCLE:
+               case FT.ANIMATIONLOOPMODE_CONSTANT:
+               case FT.ANIMATIONLOOPMODE_YOYO:
+                 return TT;
+               case FT.ANIMATIONLOOPMODE_RELATIVE:
+               case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return TT.add((wT.offsetValue || VT).scale(wT.repeatCount))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1324-L1331` → after: `L1999-L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1999-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L1999-L2009) · [Before (L1324-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1324-L1331)

```diff
-             if (!Kx) return this.directlySetCurrentUser(null);
-             if (!Kx._redirectEventId) {
-               if (rx) try {
-                 await this.beforeStateQueue.runMiddleware(Kx)
-               } catch (vx) {
-                 Kx = Hx, this._popupRedirectResolver._overrideRedirectResult(this, (() => Promise.reject(vx)))
-               }
-               return Kx ? this.reloadAndSetCurrentUserOrClear(Kx) : this.directlySetCurrentUser(null)
+             break
+           }
+           case FT.ANIMATIONTYPE_SIZE:
+             switch (wT.Ky) {
+               case FT.ANIMATIONLOOPMODE_CYCLE:
+               case FT.ANIMATIONLOOPMODE_CONSTANT:
+               case FT.ANIMATIONLOOPMODE_YOYO:
+                 return this.sizeInterpolateFunction(YT, BT, AT);
+               case FT.ANIMATIONLOOPMODE_RELATIVE:
+               case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return this.sizeInterpolateFunction(YT, BT, AT).add((wT.offsetValue || hT).scale(wT.repeatCount))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1333-L1340` → after: `L2011-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2011-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2011-L2021) · [Before (L1333-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1333-L1340)

```diff
-             return bx(this._popupRedirectResolver, this, "argument-error"), await this.getOrInitRedirectPersistenceManager(), this.redirectUser && this.redirectUser._redirectEventId === Kx._redirectEventId ? this.directlySetCurrentUser(Kx) : this.reloadAndSetCurrentUserOrClear(Kx … [truncated]
-           }
-           async tryRedirectSignIn(xx) {
-             let Ex = null;
-             try {
-               Ex = await this._popupRedirectResolver._completeRedirectFn(this, xx, !0)
-             } catch (Hx) {
-               await this._setRedirectUser(null)
+             break;
+           case FT.ANIMATIONTYPE_COLOR3: {
+             const TT = RT ? this.color3InterpolateFunctionWithTangents(YT, rT.outTangent.scale(ST), BT, xT.inTangent.scale(ST), AT) : this.color3InterpolateFunction(YT, BT, AT);
+             switch (wT.Ky) {
+               case FT.ANIMATIONLOOPMODE_CYCLE:
+               case FT.ANIMATIONLOOPMODE_CONSTANT:
+               case FT.ANIMATIONLOOPMODE_YOYO:
+                 return TT;
+               case FT.ANIMATIONLOOPMODE_RELATIVE:
+               case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return TT.add((wT.offsetValue || mT).scale(wT.repeatCount))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1342-L1348` → after: `L2023-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2023-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2023-L2034) · [Before (L1342-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1342-L1348)

```diff
-             return Ex
-           }
-           async reloadAndSetCurrentUserOrClear(xx) {
-             try {
-               await sx(xx)
-             } catch (Ex) {
-               if ("auth/network-request-failed" !== (null === Ex || void 0 === Ex ? void 0 : Ex.code)) return this.directlySetCurrentUser(null)
+             break
+           }
+           case FT.ANIMATIONTYPE_COLOR4: {
+             const TT = RT ? this.color4InterpolateFunctionWithTangents(YT, rT.outTangent.scale(ST), BT, xT.inTangent.scale(ST), AT) : this.color4InterpolateFunction(YT, BT, AT);
+             switch (wT.Ky) {
+               case FT.ANIMATIONLOOPMODE_CYCLE:
+               case FT.ANIMATIONLOOPMODE_CONSTANT:
+               case FT.ANIMATIONLOOPMODE_YOYO:
+                 return TT;
+               case FT.ANIMATIONLOOPMODE_RELATIVE:
+               case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return TT.add((wT.offsetValue || WT).scale(wT.repeatCount))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1350-L1387` → after: `L2036-L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2036-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2036-L2046) · [Before (L1350-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1350-L1387)

```diff
-             return this.directlySetCurrentUser(xx)
-           }
-           useDeviceLanguage() {
-             this.languageCode = function() {
-               if ("undefined" === typeof navigator) return null;
-               const xx = navigator;
-               return xx.languages && xx.languages[0] || xx.language || null
-             }()
-           }
-           async _delete() {
-             this._deleted = !0
-           }
-           async updateCurrentUser(xx) {
-             const Ex = xx ? (0, Kx.J)(xx) : null;
-             return Ex && bx(Ex.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token"), this._updateCurrentUser(Ex && Ex._clone(this))
-           }
- ... (22 more removed lines; see GitHub link above)
+             break
+           }
+           case FT.ANIMATIONTYPE_MATRIX:
+             switch (wT.Ky) {
+               case FT.ANIMATIONLOOPMODE_CYCLE:
+               case FT.ANIMATIONLOOPMODE_CONSTANT:
+               case FT.ANIMATIONLOOPMODE_YOYO:
+                 return FT.AllowMatricesInterpolation ? this.matrixInterpolateFunction(YT, BT, AT, wT.workValue) : YT;
+               case FT.ANIMATIONLOOPMODE_RELATIVE:
+               case FT.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:
+                 return YT
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1389-L1414` → after: `L2048-L2079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2048-L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2048-L2079) · [Before (L1389-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1389-L1414)

```diff
-           }
-           _getRecaptchaConfig() {
-             return null == this.tenantId ? this._agentRecaptchaConfig : this._tenantRecaptchaConfigs[this.tenantId]
-           }
-           _getPersistence() {
-             return this.assertedPersistence.persistence.type
-           }
-           _updateErrorMap(xx) {
-             this._errorFactory = new Kx.f("auth", "Firebase", xx())
-           }
-           onAuthStateChanged(xx, Ex, Hx) {
-             return this.registerStateListener(this.authStateSubscription, xx, Ex, Hx)
-           }
-           beforeAuthStateChanged(xx, Ex) {
-             return this.beforeStateQueue.pushCallback(xx, Ex)
-           }
- ... (10 more removed lines; see GitHub link above)
+         }
+         return 0
+       }
+       matrixInterpolateFunction(TT, wT, NT, yT) {
+         return FT.AllowMatrixDecomposeForInterpolation ? yT ? (dT.c.DecomposeLerpToRef(TT, wT, NT, yT), yT) : dT.c.DecomposeLerp(TT, wT, NT) : yT ? (dT.c.LerpToRef(TT, wT, NT, yT), yT) : dT.c.Lerp(TT, wT, NT)
+       }
+       clone() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const wT = new FT(this.name, this.targetPropertyPath.join("."), this.framePerSecond, this.dataType, this.Ky);
+         if (wT.enableBlending = this.enableBlending, wT.blendingSpeed = this.blendingSpeed, this._keys && wT.setKeys(this._keys, !1, TT), this._ranges) {
+           wT._ranges = {};
+           for (const TT in this._ranges) {
+             const NT = this._ranges[TT];
+             NT && (wT._ranges[TT] = NT.clone())
+           }
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1417-L1768` → after: `L2082-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2082-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2082-L2086) · [Before (L1417-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1417-L1768)

```diff
-           async _setRedirectUser(xx, Ex) {
-             const Hx = await this.getOrInitRedirectPersistenceManager(Ex);
-             return null === xx ? Hx.removeCurrentUser() : Hx.setCurrentUser(xx)
-           }
-           async getOrInitRedirectPersistenceManager(xx) {
-             if (!this.redirectPersistenceManager) {
-               const Ex = xx && vE(xx) || this._popupRedirectResolver;
-               bx(Ex, this, "argument-error"), this.redirectPersistenceManager = await cE.create(this, [vE(Ex._redirectPersistence)], "redirectUser"), this.redirectUser = await this.redirectPersistenceManager.getCurrentUser()
-             }
-             return this.redirectPersistenceManager
-           }
-           async _redirectUserForId(xx) {
-             var Ex, Hx;
-             return this._isInitialized && await this.queue((async () => {})), (null === (Ex = this._currentUser) || void 0 === Ex ? void 0 : Ex._redirectEventId) === xx ? this._currentUser : (null === (Hx = this.redirectUser) || void 0 === Hx ? void 0 : Hx._redirectEventId) === x … [truncated]
-           }
-           async _persistUserIfCurrent(xx) {
- ... (336 more removed lines; see GitHub link above)
+       }
+       createKeyForFrame(TT) {
+         BT.key = 0;
+         const wT = this._interpolate(TT, BT, !0);
+         if (!wT) return this._keys[BT.key].frame === TT ? BT.key : BT.key + 1;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1770` → after: `L2088-L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2088-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2088-L2089) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1770)

```diff
-           USER_NOT_FOUND: "user-not-found"
+           frame: TT,
+           value: wT.clone ? wT.clone() : wT
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1772-L1867` → after: `L2091-L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2091-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2091-L2567) · [Before (L1772-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1772-L1867)

```diff
-         class zE extends yE {
-           constructor(xx) {
-             super("phone", "phone"), this.params = xx
-           }
-           static _fromVerification(xx, Ex) {
-             return new zE({
-               verificationId: xx,
-               verificationCode: Ex
-             })
-           }
-           static _fromTokenResponse(xx, Ex) {
-             return new zE({
-               phoneNumber: xx,
-               temporaryProof: Ex
-             })
-           }
- ... (80 more removed lines; see GitHub link above)
+         return this._keys.splice(BT.key + 1, 0, NT), BT.key + 1
+       }
+       serialize() {
+         const TT = {};
+         TT.name = this.name, TT.property = this.targetProperty, TT.framePerSecond = this.framePerSecond, TT.dataType = this.dataType, TT.loopBehavior = this.Ky, TT.enableBlending = this.enableBlending, TT.blendingSpeed = this.blendingSpeed;
+         const wT = this.dataType;
+         TT.keys = [];
+         const NT = this.getKeys();
+         for (let dT = 0; dT < NT.length; dT++) {
+           const yT = NT[dT],
+             rT = {};
+           switch (rT.frame = yT.frame, wT) {
+             case FT.ANIMATIONTYPE_FLOAT:
+               rT.values = [yT.value], void 0 !== yT.inTangent && rT.values.push(yT.inTangent), void 0 !== yT.outTangent && (void 0 === yT.inTangent && rT.values.push(void 0), rT.values.push(yT.outTangent)), void 0 !== yT.interpolation && (void 0 === yT.inTangent && rT.values.push … [truncated]
+               break;
+             case FT.ANIMATIONTYPE_QUATERNION:
+ ... (461 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1869-L1882` → after: `L2569-L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2569-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2569-L2585) · [Before (L1869-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1869-L1882)

```diff
-               }(null !== (rx = fx.mode) && void 0 !== rx ? rx : null);
-             bx(cx && Tx && px, "argument-error"), this.apiKey = cx, this.operation = px, this.code = Tx, this.continueUrl = null !== (vx = fx.continueUrl) && void 0 !== vx ? vx : null, this.languageCode = null !== (Bx = fx.languageCode) && void 0 !== Bx ? Bx : null, this.tenantId … [truncated]
-           }
-           static parseLink(xx) {
-             const Ex = function(xx) {
-               const Ex = (0, Kx.ab)((0, Kx.A)(xx)).link,
-                 Hx = Ex ? (0, Kx.ab)((0, Kx.A)(Ex)).deep_link_id : null,
-                 rx = (0, Kx.ab)((0, Kx.A)(xx)).deep_link_id;
-               return (rx ? (0, Kx.ab)((0, Kx.A)(rx)).link : null) || rx || Hx || Ex || xx
-             }(xx);
-             try {
-               return new NE(Ex)
-             } catch (Hx) {
-               return null
+               }
+             }, this._observer = this.camera.dTT()._inputManager._addCameraPointerObserver(this._pointerInput, hT.b.POINTERDOWN | hT.b.POINTERUP | hT.b.POINTERMOVE | hT.b.POINTERDOUBLETAP), this._onLostFocus = () => {
+               this._pointA = this._pointB = null, dT = 0, yT = null, this.onLostFocus()
+             }, this._contextMenuBind = TT => this.onContextMenu(TT), NT && NT.addEventListener("contextmenu", this._contextMenuBind, !1);
+             const rT = this.camera.dTT().bS().getHostWindow();
+             rT && fT.e.RegisterTopRootEvents(rT, [{
+               name: "blur",
+               handler: this._onLostFocus
+             }])
+           }
+           detachControl() {
+             if (this._onLostFocus) {
+               const TT = this.camera.dTT().bS().getHostWindow();
+               TT && fT.e.UnregisterTopRootEvents(TT, [{
+                 name: "blur",
+                 handler: this._onLostFocus
+ ... (1 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1884-L1973` → after: `L2587-L2592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2587-L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2587-L2592) · [Before (L1884-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1884-L1973)

```diff
-           }
-         }
- 
-         function CE(xx) {
-           return NE.parseLink(xx)
-         }
-         class sE {
-           constructor() {
-             this.providerId = sE.PROVIDER_ID
-           }
-           static credential(xx, Ex) {
-             return LE._fromEmailAndPassword(xx, Ex)
-           }
-           static credentialWithLink(xx, Ex) {
-             const Hx = NE.parseLink(Ex);
-             return bx(Hx, "argument-error"), LE._fromEmailAndCode(xx, Hx.code, Hx.tenantId)
- ... (74 more removed lines; see GitHub link above)
+             if (this._observer) {
+               if (this.camera.dTT()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
+                 const TT = this.camera.dTT().bS().getInputElement();
+                 TT && TT.removeEventListener("contextmenu", this._contextMenuBind)
+               }
+               this._onLostFocus = null
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1975-L1977` → after: `L2594-L2643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2594-L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2594-L2643) · [Before (L1975-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1975-L1977)

```diff
-           }
-         }
-         class KH extends EH {
+             this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._currentMousePointerIdDown = -1
+           }
+           getClassName() {
+             return "BaseCameraPointersInput"
+           }
+           getSimpleName() {
+             return "pointers"
+           }
+           onDoubleTap(TT, wT) {}
+           onTouch(TT, wT, NT) {}
+           onMultiTouch(TT, wT, NT, dT, yT, rT) {}
+           onContextMenu(TT) {
+             TT.preventDefault()
+           }
+           onButtonDown(TT) {}
+           onButtonUp(TT) {}
+ ... (34 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1979-L2008` → after: `L2645-L2724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2645-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2645-L2724) · [Before (L1979-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L1979-L2008)

```diff
-             super("facebook.com")
-           }
-           static credential(xx) {
-             return WE._fromParams({
-               providerId: KH.PROVIDER_ID,
-               signInMethod: KH.FACEBOOK_SIGN_IN_METHOD,
-               accessToken: xx
-             })
-           }
-           static credentialFromResult(xx) {
-             return KH.credentialFromTaggedObject(xx)
-           }
-           static credentialFromError(xx) {
-             return KH.credentialFromTaggedObject(xx.customData || {})
-           }
-           static credentialFromTaggedObject(xx) {
- ... (14 more removed lines; see GitHub link above)
+             super(...arguments), this.pinchZoom = (0, yT.k)(this, YT, !0), this.multiTouchPanning = ((0, yT.k)(this, GT), (0, yT.k)(this, oT, !0)), this.multiTouchPanAndZoom = ((0, yT.k)(this, VT), (0, yT.k)(this, hT, !0)), this._isPinching = ((0, yT.k)(this, mT), !1), this._twoF … [truncated]
+           }
+           _computePinchZoom(TT, wT) {}
+           _computeMultiTouchPanning(TT, wT) {}
+           onMultiTouch(TT, wT, NT, dT, yT, rT) {
+             0 === NT && null === yT || 0 === dT && null === rT || (this.multiTouchPanAndZoom ? (this._computePinchZoom(NT, dT), this._computeMultiTouchPanning(yT, rT)) : this.multiTouchPanning && this.pinchZoom ? (this._twoFingerActivityCount++, this._isPinching || this._shouldSt … [truncated]
+           }
+           onButtonUp(TT) {
+             this._twoFingerActivityCount = 0, this._isPinching = !1
+           }
+           onLostFocus() {
+             this._twoFingerActivityCount = 0, this._isPinching = !1
+           }
+         }, (() => {
+           const WT = "function" === typeof Symbol && Symbol.metadata ? Object.create(xT[Symbol.metadata] ?? null) : void 0;
+           wT = [(0, rT.J)()], NT = [(0, rT.J)()], dT = [(0, rT.J)()], (0, yT.h)(null, null, wT, {
+ ... (64 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2010-L2039` → after: `L2726-L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2726-L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2726-L2734) · [Before (L2010-L2039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2010-L2039)

```diff
-             super("google.com"), this.addScope("profile")
-           }
-           static credential(xx, Ex) {
-             return WE._fromParams({
-               providerId: rH.PROVIDER_ID,
-               signInMethod: rH.GOOGLE_SIGN_IN_METHOD,
-               idToken: xx,
-               accessToken: Ex
-             })
-           }
-           static credentialFromResult(xx) {
-             return rH.credentialFromTaggedObject(xx)
-           }
-           static credentialFromError(xx) {
-             return rH.credentialFromTaggedObject(xx.customData || {})
-           }
- ... (14 more removed lines; see GitHub link above)
+             super(...arguments), this.buttons = (0, yT.k)(this, hT, [0, 1, 2]), this.angularSensibilityX = ((0, yT.k)(this, mT), (0, yT.k)(this, WT, 1e3)), this.angularSensibilityY = ((0, yT.k)(this, BT), (0, yT.k)(this, FT, 1e3)), this.pinchPrecision = ((0, yT.k)(this, RT), (0,  … [truncated]
+               button: 0,
+               modifiers: {}
+             }, this._pointerModifiers = {
+               ctrl: !1,
+               alt: !1,
+               shift: !1
+             }, this._pointerConditions = {
+               modifiers: this._pointerModifiers
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2042-L2053` → after: `L2737-L2738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2737-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2737-L2738) · [Before (L2042-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2042-L2053)

```diff
-         }
-         rH.GOOGLE_SIGN_IN_METHOD = "google.com", rH.PROVIDER_ID = "google.com";
-         class vH extends EH {
-           constructor() {
-             super("github.com")
-           }
-           static credential(xx) {
-             return WE._fromParams({
-               providerId: vH.PROVIDER_ID,
-               signInMethod: vH.GITHUB_SIGN_IN_METHOD,
-               accessToken: xx
-             })
+           getClassName() {
+             return "ArcRotateCameraPointersInput"
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2055-L2070` → after: `L2740-L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2740-L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2740-L2746) · [Before (L2055-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2055-L2070)

```diff
-           static credentialFromResult(xx) {
-             return vH.credentialFromTaggedObject(xx)
-           }
-           static credentialFromError(xx) {
-             return vH.credentialFromTaggedObject(xx.customData || {})
-           }
-           static credentialFromTaggedObject(xx) {
-             let {
-               _tokenResponse: Ex
-             } = xx;
-             if (!Ex || !("oauthAccessToken" in Ex)) return null;
-             if (!Ex.oauthAccessToken) return null;
-             try {
-               return vH.credential(Ex.oauthAccessToken)
-             } catch (Hx) {
-               return null
+           _computeMultiTouchPanning(TT, wT) {
+             if (TT && wT) {
+               const NT = wT.x - TT.x,
+                 dT = wT.y - TT.y,
+                 yT = this.camera.movement.input.getEntry("pointer", "pan"),
+                 rT = yT?.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
+               0 !== rT && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -NT * rT, this.camera.movement.panAccumulatedPixels.y += dT * rT)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2073-L2094` → after: `L2749-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2749-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2749-L2757) · [Before (L2073-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2073-L2094)

```diff
-         }
-         vH.GITHUB_SIGN_IN_METHOD = "github.com", vH.PROVIDER_ID = "github.com";
-         class BH extends yE {
-           constructor(xx, Ex) {
-             super(xx, xx), this.pendingToken = Ex
-           }
-           _getIdTokenResponse(xx) {
-             return OE(xx, this.buildRequest())
-           }
-           _linkToIdToken(xx, Ex) {
-             const Hx = this.buildRequest();
-             return Hx.idToken = Ex, OE(xx, Hx)
-           }
-           _getReauthenticationResolver(xx) {
-             const Ex = this.buildRequest();
-             return Ex.autoCreate = !1, OE(xx, Ex)
- ... (6 more removed lines; see GitHub link above)
+           _computePinchZoom(wT, NT) {
+             const dT = this.camera.radius || TT.MinimumRadiusForPinch;
+             if (this.useNaturalPinchZoom) this.camera.radius = dT * Math.sqrt(wT) / Math.sqrt(NT);
+             else if (this.pinchDeltaPercentage) {
+               const TT = .001 * (NT - wT) * dT * this.pinchDeltaPercentage;
+               this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += TT
+             } else {
+               const TT = (NT - wT) / (this.pinchPrecision * (this.pinchInwards ? 1 : -1) * (this.angularSensibilityX + this.angularSensibilityY) / 2);
+               this.camera.movement.activeInput = !0, this.camera.movement.zoomAccumulatedPixels += TT
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2097-L2238` → after: `L2760-L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2760-L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2760-L2769) · [Before (L2097-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2097-L2238)

```diff
-           static fromJSON(xx) {
-             const Ex = "string" === typeof xx ? JSON.parse(xx) : xx,
-               {
-                 providerId: Hx,
-                 signInMethod: Kx,
-                 pendingToken: rx
-               } = Ex;
-             return Hx && Kx && rx && Hx === Kx ? new BH(Hx, rx) : null
-           }
-           static _create(xx, Ex) {
-             return new BH(xx, Ex)
-           }
-           buildRequest() {
-             return {
-               requestUri: "http://localhost",
-               returnSecureToken: !0,
- ... (126 more removed lines; see GitHub link above)
+           onTouch(TT, wT, NT) {
+             const dT = this._activeEntry ?? (this.camera.bS().isPointerLock ? this.camera.movement.input.resolveInteraction("pointer", this._pointerLockConditions) : null);
+             if (dT)
+               if ("pan" === dT.interaction) {
+                 const TT = dT.sensitivity ?? (0 !== this.panningSensibility ? 1 / this.panningSensibility : 0);
+                 0 !== TT && (this.camera.movement.activeInput = !0, this.camera.movement.panAccumulatedPixels.x += -wT * TT, this.camera.movement.panAccumulatedPixels.y += NT * TT)
+               } else if ("rotate" === dT.interaction) {
+               const TT = dT.B5 ?? dT.sensitivity ?? 1 / this.angularSensibilityX,
+                 yT = dT.T_ ?? dT.sensitivity ?? 1 / this.angularSensibilityY;
+               this.camera.movement.activeInput = !0, this.camera.movement.rotationAccumulatedPixels.x += -wT * TT, this.camera.movement.rotationAccumulatedPixels.y += -NT * yT
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2241-L2381` → after: `L2772-L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2772-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2772-L2884) · [Before (L2241-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2241-L2381)

```diff
-           static _fromErrorAndOperation(xx, Ex, Hx, Kx) {
-             return new PH(xx, Ex, Hx, Kx)
-           }
-         }
- 
-         function ZH(xx, Ex, Hx, Kx) {
-           return ("reauthenticate" === Ex ? Hx._getReauthenticationResolver(xx) : Hx._getIdTokenResponse(xx)).catch((Hx => {
-             if ("auth/multi-factor-auth-required" === Hx.code) throw PH._fromErrorAndOperation(xx, Hx, Ex, Kx);
-             throw Hx
-           }))
-         }
- 
-         function jH(xx) {
-           return new Set(xx.map((xx => {
-             let {
-               providerId: Ex
- ... (125 more removed lines; see GitHub link above)
+           onDoubleTap() {
+             this.camera.useInputToRestoreState && this.camera.restoreState()
+           }
+           onMultiTouch(TT, wT, NT, dT, yT, rT) {
+             this._shouldStartPinchZoom = this._twoFingerActivityCount < 20 && Math.abs(Math.sqrt(dT) - Math.sqrt(NT)) > this.camera.pinchToPanMaxDistance, super.onMultiTouch(TT, wT, NT, dT, yT, rT)
+           }
+           onButtonDown(TT) {
+             this._pointerConditions.button = TT.button, this._pointerModifiers.ctrl = TT.ctrlKey, this._pointerModifiers.alt = TT.altKey, this._pointerModifiers.shift = TT.shiftKey, this._activeEntry = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditio … [truncated]
+           }
+           onButtonUp(TT) {
+             this._activeEntry = null, super.onButtonUp(TT)
+           }
+           onLostFocus() {
+             this._activeEntry = null, super.onLostFocus()
+           }
+         }, (() => {
+ ... (97 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2383-L2388` → after: `L2886-L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2886-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2886-L2941) · [Before (L2383-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2383-L2388)

```diff
-         }
-         async function XH(xx, Ex) {
-           await async function(xx, Ex) {
-             return yx(xx, "POST", "/v1/accounts:update", lx(xx, Ex))
-           }((0, Kx.J)(xx), {
-             oobCode: Ex
+         })(), TT.MinimumRadiusForPinch = .001, TT
+       })();
+     uT.c.ArcRotateCameraPointersInput = UT;
+     var lT = NT(41502);
+     let bT = (() => {
+       var TT;
+       let wT, NT, dT, xT, GT, oT, VT, hT, mT, WT, BT, FT = [],
+         RT = [],
+         ST = [],
+         AT = [],
+         DT = [],
+         MT = [],
+         uT = [],
+         kT = [],
+         XT = [],
+         UT = [],
+ ... (40 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2391-L2441` → after: `L2944-L2956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2944-L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2944-L2956) · [Before (L2391-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2391-L2441)

```diff
-         async function qH(xx, Ex) {
-           const Hx = (0, Kx.J)(xx),
-             rx = await UE(Hx, {
-               oobCode: Ex
-             }),
-             vx = rx.requestType;
-           switch (bx(vx, Hx, "internal-error"), vx) {
-             case "EMAIL_SIGNIN":
-               break;
-             case "VERIFY_AND_CHANGE_EMAIL":
-               bx(rx.newEmail, Hx, "internal-error");
-               break;
-             case "REVERT_SECOND_FACTOR_ADDITION":
-               bx(rx.mfaInfo, Hx, "internal-error");
-             default:
-               bx(rx.email, Hx, "internal-error")
- ... (35 more removed lines; see GitHub link above)
+         attachControl(TT) {
+           TT = fT.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.dTT(), this._engine = this._scene.bS(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((wT => {
+             const NT = wT.event;
+             if (!NT.metaKey)
+               if (wT.type === lT.d.KEYDOWN) {
+                 if (this._ctrlPressed = NT.ctrlKey, this._altPressed = NT.altKey, -1 !== this.keysUp.indexOf(NT.keyCode) || -1 !== this.keysDown.indexOf(NT.keyCode) || -1 !== this.keysLeft.indexOf(NT.keyCode) || -1 !== this.keysRight.indexOf(NT.keyCode) || -1 !== this.keysReset.i … [truncated]
+                   -1 === this._keys.indexOf(NT.keyCode) && this._keys.push(NT.keyCode), NT.preventDefault && (TT || NT.preventDefault())
+                 }
+               } else if (-1 !== this.keysUp.indexOf(NT.keyCode) || -1 !== this.keysDown.indexOf(NT.keyCode) || -1 !== this.keysLeft.indexOf(NT.keyCode) || -1 !== this.keysRight.indexOf(NT.keyCode) || -1 !== this.keysReset.indexOf(NT.keyCode) || -1 !== this.keysZoomIn.indexOf(NT.k … [truncated]
+               const wT = this._keys.indexOf(NT.keyCode);
+               wT >= 0 && this._keys.splice(wT, 1), NT.preventDefault && (TT || NT.preventDefault())
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2443-L2473` → after: `L2958-L2981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2958-L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2958-L2981) · [Before (L2443-L2473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2443-L2473)

```diff
-             return Promise.reject(xx)
-           }));
-           const ox = await Bx.catch((xx => Promise.reject(xx))),
-             fx = await TH._fromIdTokenResponse(rx, "signIn", ox);
-           return await rx._updateCurrentUser(fx.user), fx
-         }
- 
-         function IH(xx, Ex, Hx) {
-           return aH((0, Kx.J)(xx), sE.credential(Ex, Hx))
-         }
-         async function lH(xx, Ex, Hx) {
-           var Kx;
-           const rx = XE(xx),
-             vx = {
-               requestType: "EMAIL_SIGNIN",
-               email: Ex,
- ... (15 more removed lines; see GitHub link above)
+           })))
+         }
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const TT = this.camera,
+               wT = TT.movement.input;
+             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
+             const NT = this._rotateDirection.set(0, 0),
+               dT = this._panDirection.set(0, 0);
+             let yT = 0,
+               rT = 0;
+             for (let xT = 0; xT < this._keys.length; xT++) {
+               const YT = this._keys[xT];
+ ... (8 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2475-L2575` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2983) · [Before (L2475-L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2475-L2575)

```diff
-           }))
-         }
- 
-         function yH(xx, Ex) {
-           const Hx = NE.parseLink(Ex);
-           return "EMAIL_SIGNIN" === (null === Hx || void 0 === Hx ? void 0 : Hx.operation)
-         }
-         async function UH(xx, Ex, Hx) {
-           const rx = (0, Kx.J)(xx),
-             vx = sE.credentialWithLink(Ex, Hx || wx());
-           return bx(vx._tenantId === (rx.tenantId || null), rx, "tenant-id-mismatch"), aH(rx, vx)
-         }
-         async function kH(xx, Ex) {
-           const Hx = {
-               identifier: Ex,
-               continueUri: Dx() ? wx() : "http://localhost"
- ... (85 more removed lines; see GitHub link above)
+             0 === NT.x && 0 === NT.y || (NT.normalize().scaleInPlace(yT), wT.handlers.rotate(NT.x, NT.y)), 0 === dT.x && 0 === dT.y || (dT.normalize().scaleInPlace(rT), wT.handlers.pan(dT.x, dT.y))
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2578-L2581` → after: `L2986-L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2986-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2986-L2987) · [Before (L2578-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2578-L2581)

```diff
-         class iH extends WH {
-           constructor(xx, Ex, Hx, Kx) {
-             super(xx, Ex, Hx), this.username = Kx
-           }
+         getClassName() {
+           return "ArcRotateCameraKeyboardMoveInput"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2583-L2586` → after: `L2989-L2990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2989-L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2989-L2990) · [Before (L2583-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2583-L2586)

```diff
-         class zH extends WH {
-           constructor(xx, Ex) {
-             super(xx, "facebook.com", Ex)
-           }
+         getSimpleName() {
+           return "keyboard"
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2588-L2621` → after: `L2992-L3013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2992-L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L2992-L3013) · [Before (L2588-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2588-L2621)

```diff
-         class NH extends iH {
-           constructor(xx, Ex) {
-             super(xx, "github.com", Ex, "string" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.login) ? null === Ex || void 0 === Ex ? void 0 : Ex.login : null)
-           }
-         }
-         class CH extends WH {
-           constructor(xx, Ex) {
-             super(xx, "google.com", Ex)
-           }
-         }
-         class sH extends iH {
-           constructor(xx, Ex, Hx) {
-             super(xx, "twitter.com", Ex, Hx)
-           }
-         }
- 
- ... (18 more removed lines; see GitHub link above)
+       }, (() => {
+         const YT = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         wT = [(0, rT.J)()], NT = [(0, rT.J)()], dT = [(0, rT.J)()], xT = [(0, rT.J)()], GT = [(0, rT.J)()], oT = [(0, rT.J)()], VT = [(0, rT.J)()], hT = [(0, rT.J)()], mT = [(0, rT.J)()], WT = [(0, rT.J)()], BT = [(0, rT.J)()], (0, yT.h)(TT, null, BT, {
+           kind: "getter",
+           name: "useAltToZoom",
+           static: !1,
+           private: !1,
+           access: {
+             has: TT => "useAltToZoom" in TT,
+             get: TT => TT.useAltToZoom
+           },
+           metadata: YT
+         }, null, FT), (0, yT.h)(null, null, wT, {
+           kind: "field",
+           name: "keysUp",
+           static: !1,
+ ... (6 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2623-L2637` → after: `L3015-L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3015-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3015-L3026) · [Before (L2623-L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2623-L2637)

```diff
-             if (!Kx) return null;
-             switch (Kx) {
-               case "facebook.com":
-                 return new zH(vx, rx);
-               case "github.com":
-                 return new NH(vx, rx);
-               case "google.com":
-                 return new CH(vx, rx);
-               case "twitter.com":
-                 return new sH(vx, rx, xx.screenName || null);
-               case "custom":
-               case "anonymous":
-                 return new WH(vx, null);
-               default:
-                 return new WH(vx, Kx, rx)
+           },
+           metadata: YT
+         }, RT, ST), (0, yT.h)(null, null, NT, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: TT => "keysDown" in TT,
+             get: TT => TT.keysDown,
+             set: (TT, wT) => {
+               TT.keysDown = wT
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2639-L2691` → after: `L3028-L3039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3028-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3028-L3039) · [Before (L2639-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2639-L2691)

```diff
-           }(Hx)
-         }
- 
-         function EK(xx, Ex) {
-           return (0, Kx.J)(xx).setPersistence(Ex)
-         }
- 
-         function HK(xx) {
-           return XE(xx).initializeRecaptchaConfig()
-         }
- 
-         function KK(xx, Ex, Hx, rx) {
-           return (0, Kx.J)(xx).onIdTokenChanged(Ex, Hx, rx)
-         }
- 
-         function rK(xx, Ex, Hx) {
- ... (37 more removed lines; see GitHub link above)
+           },
+           metadata: YT
+         }, AT, DT), (0, yT.h)(null, null, dT, {
+           kind: "field",
+           name: "keysLeft",
+           static: !1,
+           private: !1,
+           access: {
+             has: TT => "keysLeft" in TT,
+             get: TT => TT.keysLeft,
+             set: (TT, wT) => {
+               TT.keysLeft = wT
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2693-L2698` → after: `L3041-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3041-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3041-L3052) · [Before (L2693-L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2693-L2698)

```diff
-           }
-           static fromJSON(xx) {
-             var Ex, Hx;
-             if (null === xx || void 0 === xx ? void 0 : xx.multiFactorSession) {
-               if (null === (Ex = xx.multiFactorSession) || void 0 === Ex ? void 0 : Ex.pendingCredential) return TK._fromMfaPendingCredential(xx.multiFactorSession.pendingCredential);
-               if (null === (Hx = xx.multiFactorSession) || void 0 === Hx ? void 0 : Hx.idToken) return TK._fromIdtoken(xx.multiFactorSession.idToken)
+           },
+           metadata: YT
+         }, MT, uT), (0, yT.h)(null, null, xT, {
+           kind: "field",
+           name: "keysRight",
+           static: !1,
+           private: !1,
+           access: {
+             has: TT => "keysRight" in TT,
+             get: TT => TT.keysRight,
+             set: (TT, wT) => {
+               TT.keysRight = wT
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2700-L2776` → after: `L3054-L3065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3054-L3065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3054-L3065) · [Before (L2700-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2700-L2776)

```diff
-             return null
-           }
-         }
-         class pK {
-           constructor(xx, Ex, Hx) {
-             this.session = xx, this.hints = Ex, this.signInResolver = Hx
-           }
-           static _fromError(xx, Ex) {
-             const Hx = XE(xx),
-               Kx = Ex.customData._serverResponse,
-               rx = (Kx.mfaInfo || []).map((xx => bH._fromServerResponse(Hx, xx)));
-             bx(Kx.mfaPendingCredential, Hx, "internal-error");
-             const vx = TK._fromMfaPendingCredential(Kx.mfaPendingCredential);
-             return new pK(vx, rx, (async xx => {
-               const rx = await xx._process(Hx, vx);
-               delete Kx.mfaInfo, delete Kx.mfaPendingCredential;
- ... (61 more removed lines; see GitHub link above)
+           },
+           metadata: YT
+         }, kT, XT), (0, yT.h)(null, null, GT, {
+           kind: "field",
+           name: "keysReset",
+           static: !1,
+           private: !1,
+           access: {
+             has: TT => "keysReset" in TT,
+             get: TT => TT.keysReset,
+             set: (TT, wT) => {
+               TT.keysReset = wT
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2778-L2796` → after: `L3067-L3078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3067-L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3067-L3078) · [Before (L2778-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2778-L2796)

```diff
-             var Kx, rx
-           }
-         }
-         const ZK = new WeakMap;
- 
-         function jK(xx) {
-           const Ex = (0, Kx.J)(xx);
-           return ZK.has(Ex) || ZK.set(Ex, PK._fromUser(Ex)), ZK.get(Ex)
-         }
-         const YK = "__sak";
-         class SK {
-           constructor(xx, Ex) {
-             this.storageRetriever = xx, this.type = Ex
-           }
-           _isAvailable() {
-             try {
- ... (3 more removed lines; see GitHub link above)
+           },
+           metadata: YT
+         }, UT, bT), (0, yT.h)(null, null, oT, {
+           kind: "field",
+           name: "keysZoomIn",
+           static: !1,
+           private: !1,
+           access: {
+             has: TT => "keysZoomIn" in TT,
+             get: TT => TT.keysZoomIn,
+             set: (TT, wT) => {
+               TT.keysZoomIn = wT
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2798-L2811` → after: `L3080-L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3080-L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3080-L3160) · [Before (L2798-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2798-L2811)

```diff
-           }
-           _set(xx, Ex) {
-             return this.storage.setItem(xx, JSON.stringify(Ex)), Promise.resolve()
-           }
-           _get(xx) {
-             const Ex = this.storage.getItem(xx);
-             return Promise.resolve(Ex ? JSON.parse(Ex) : null)
-           }
-           _remove(xx) {
-             return this.storage.removeItem(xx), Promise.resolve()
-           }
-           get storage() {
-             return this.storageRetriever()
-           }
+           },
+           metadata: YT
+         }, gT, eT), (0, yT.h)(null, null, VT, {
+           kind: "field",
+           name: "keysZoomOut",
+           static: !1,
+           private: !1,
+           access: {
+             has: TT => "keysZoomOut" in TT,
+             get: TT => TT.keysZoomOut,
+             set: (TT, wT) => {
+               TT.keysZoomOut = wT
+             }
+           },
+           metadata: YT
+         }, LT, ET), (0, yT.h)(null, null, hT, {
+ ... (65 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2813-L2822` → after: `L3162-L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3162-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3162-L3176) · [Before (L2813-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2813-L2822)

```diff
-         class dK extends SK {
-           constructor() {
-             super((() => window.localStorage), "LOCAL"), this.boundEventHandler = (xx, Ex) => this.onStorageEvent(xx, Ex), this.listeners = {}, this.localCache = {}, this.pollTimer = null, this.safariLocalStorageNotSynced = function() {
-               const xx = (0, Kx.L)();
-               return hE(xx) || dE(xx)
-             }() && function() {
-               try {
-                 return !(!window || window === window.top)
-               } catch (xx) {
-                 return !1
+         attachControl(TT) {
+           TT = fT.e.BackCompatCameraNoPreventDefault(arguments), this._wheel = wT => {
+             if (wT.type !== hT.b.POINTERWHEEL) return;
+             const NT = wT.event;
+             let dT;
+             const yT = NT.deltaMode === eT.d.DOM_DELTA_LINE ? 40 : 1,
+               rT = -NT.deltaY * yT;
+             if (this.customComputeDeltaFromMouseWheel) dT = this.customComputeDeltaFromMouseWheel(rT, this, NT);
+             else if (this.wheelDeltaPercentage) {
+               if (dT = this._computeDeltaFromMouseWheelLegacyEvent(rT, this.camera.radius), dT > 0) {
+                 const TT = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
+                 let wT = this.camera.radius,
+                   NT = TT + dT;
+                 for (let dT = 0; dT < 20 && !(wT <= NT) && !(Math.abs(NT * this.camera.inertia) < .001); dT++) wT -= NT, NT *= this.camera.inertia;
+                 wT = (0, GT.d)(wT, 0, Number.MAX_VALUE), dT = this._computeDeltaFromMouseWheelLegacyEvent(rT, wT)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2824-L2830` → after: `L3178-L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3178-L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3178-L3180) · [Before (L2824-L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2824-L2830)

```diff
-             }(), this.fallbackToPolling = GE(), this._shouldAllowMigration = !0
-           }
-           forAllChangedKeys(xx) {
-             for (const Ex of Object.keys(this.listeners)) {
-               const Hx = this.storage.getItem(Ex),
-                 Kx = this.localCache[Ex];
-               Hx !== Kx && xx(Ex, Kx, Hx)
+             } else {
+               const TT = this.camera.movement.input.getEntry("wheel", "zoom");
+               dT = rT * (TT?.sensitivity ?? 1 / (40 * this.wheelPrecision))
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2832-L2842` → after: `L3182-L3247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3182-L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3182-L3247) · [Before (L2832-L2842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2832-L2842)

```diff
-           }
-           onStorageEvent(xx) {
-             let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             if (!xx.key) return void this.forAllChangedKeys(((xx, Ex, Hx) => {
-               this.notifyListeners(xx, Hx)
-             }));
-             const Hx = xx.key;
-             if (Ex ? this.detachListener() : this.stopPolling(), this.safariLocalStorageNotSynced) {
-               const Kx = this.storage.getItem(Hx);
-               if (xx.newValue !== Kx) null !== xx.newValue ? this.storage.setItem(Hx, xx.newValue) : this.storage.removeItem(Hx);
-               else if (this.localCache[Hx] === xx.newValue && !Ex) return
+             dT && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(dT)) : this.camera.movement.zoomAccumulatedPixels += dT), NT.preventDefault && (TT || NT.preventDefault())
+           }, this._observer = this.camera.dTT()._inputManager._addCameraPointerObserver(this._wheel, hT.b.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.I3(0)
+         }
+         detachControl() {
+           this._observer && (this.camera.dTT()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
+         }
+         checkInputs() {
+           if (!this.zoomToMouseLocation) return;
+           const TT = this.camera;
+           if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(TT.inertialAlphaOffset) + Math.abs(TT.inertialBetaOffset) + Math.abs(TT.inertialRadiusOffset)) {
+             this._updateHitPlane(), TT.target.addInPlace(this._inertialPanning), TT.radius -= this._zoomToMouseRadiusOffset;
+             const wT = TT.movement.getFrameIndependentDecay(TT.inertia);
+             this._inertialPanning.scaleInPlace(wT), this._zoomToMouseRadiusOffset *= wT, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < WT.b && (this._zoomToMouseRadiusOffset = 0)
+           }
+         }
+         getClassName() {
+ ... (50 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2844-L2849` → after: `L3249-L3505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3249-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3249-L3505) · [Before (L2844-L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2844-L2849)

```diff
-             const rx = () => {
-                 const xx = this.storage.getItem(Hx);
-                 (Ex || this.localCache[Hx] !== xx) && this.notifyListeners(Hx, xx)
-               },
-               vx = this.storage.getItem(Hx);
-             (0, Kx.U)() && 10 === document.documentMode && vx !== xx.newValue && xx.newValue !== xx.oldValue ? setTimeout(rx, 10) : rx()
+           },
+           metadata: YT
+         }, xT, oT), (0, yT.h)(null, null, NT, {
+           kind: "field",
+           name: "zoomToMouseLocation",
+           static: !1,
+           private: !1,
+           access: {
+             has: TT => "zoomToMouseLocation" in TT,
+             get: TT => TT.zoomToMouseLocation,
+             set: (TT, wT) => {
+               TT.zoomToMouseLocation = wT
+             }
+           },
+           metadata: YT
+         }, VT, mT), (0, yT.h)(null, null, dT, {
+ ... (241 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2851-L2866` → after: `L3507-L3509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3507-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3507-L3509) · [Before (L2851-L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2851-L2866)

```diff
-           notifyListeners(xx, Ex) {
-             this.localCache[xx] = Ex;
-             const Hx = this.listeners[xx];
-             if (Hx)
-               for (const Kx of Array.from(Hx)) Kx(Ex ? JSON.parse(Ex) : Ex)
-           }
-           startPolling() {
-             this.stopPolling(), this.pollTimer = setInterval((() => {
-               this.forAllChangedKeys(((xx, Ex, Hx) => {
-                 this.onStorageEvent(new StorageEvent("storage", {
-                   key: xx,
-                   oldValue: Ex,
-                   newValue: Hx
-                 }), !0)
-               }))
-             }), 1e3)
+           get pinchDeltaPercentage() {
+             const TT = this.inputs.attached.pointers;
+             return TT ? TT.pinchDeltaPercentage : 0
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2868-L2869` → after: `L3511-L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3511-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3511-L3513) · [Before (L2868-L2869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2868-L2869)

```diff
-           stopPolling() {
-             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
+           set pinchDeltaPercentage(TT) {
+             const wT = this.inputs.attached.pointers;
+             wT && (wT.pinchDeltaPercentage = TT)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2871-L2872` → after: `L3515-L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3515-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3515-L3517) · [Before (L2871-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2871-L2872)

```diff
-           attachListener() {
-             window.addEventListener("storage", this.boundEventHandler)
+           get useNaturalPinchZoom() {
+             const TT = this.inputs.attached.pointers;
+             return !!TT && TT.useNaturalPinchZoom
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2874-L2875` → after: `L3519-L3521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3519-L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3519-L3521) · [Before (L2874-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2874-L2875)

```diff
-           detachListener() {
-             window.removeEventListener("storage", this.boundEventHandler)
+           set useNaturalPinchZoom(TT) {
+             const wT = this.inputs.attached.pointers;
+             wT && (wT.useNaturalPinchZoom = TT)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2877-L2878` → after: `L3523-L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3523-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3523-L3525) · [Before (L2877-L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2877-L2878)

```diff
-           _addListener(xx, Ex) {
-             0 === Object.keys(this.listeners).length && (this.fallbackToPolling ? this.startPolling() : this.attachListener()), this.listeners[xx] || (this.listeners[xx] = new Set, this.localCache[xx] = this.storage.getItem(xx)), this.listeners[xx].add(Ex)
+           get panningSensibility() {
+             const TT = this.inputs.attached.pointers;
+             return TT ? TT.panningSensibility : 0
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2880-L2881` → after: `L3527-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3527-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3527-L3529) · [Before (L2880-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2880-L2881)

```diff
-           _removeListener(xx, Ex) {
-             this.listeners[xx] && (this.listeners[xx].delete(Ex), 0 === this.listeners[xx].size && delete this.listeners[xx]), 0 === Object.keys(this.listeners).length && (this.detachListener(), this.stopPolling())
+           set panningSensibility(TT) {
+             const wT = this.inputs.attached.pointers;
+             wT && (wT.panningSensibility = TT)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2883-L2884` → after: `L3531-L3533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3531-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3531-L3533) · [Before (L2883-L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2883-L2884)

```diff
-           async _set(xx, Ex) {
-             await super._set(xx, Ex), this.localCache[xx] = JSON.stringify(Ex)
+           get keysUp() {
+             const TT = this.inputs.attached.keyboard;
+             return TT ? TT.keysUp : []
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2886-L2888` → after: `L3535-L3537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3535-L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3535-L3537) · [Before (L2886-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2886-L2888)

```diff
-           async _get(xx) {
-             const Ex = await super._get(xx);
-             return this.localCache[xx] = JSON.stringify(Ex), Ex
+           set keysUp(TT) {
+             const wT = this.inputs.attached.keyboard;
+             wT && (wT.keysUp = TT)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2890-L2891` → after: `L3539-L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3539-L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3539-L3541) · [Before (L2890-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2890-L2891)

```diff
-           async _remove(xx) {
-             await super._remove(xx), delete this.localCache[xx]
+           get keysDown() {
+             const TT = this.inputs.attached.keyboard;
+             return TT ? TT.keysDown : []
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2893-L2954` → after: `L3543-L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3543-L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3543-L3545) · [Before (L2893-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2893-L2954)

```diff
-         }
-         dK.type = "LOCAL";
-         const GK = dK;
-         class uK extends SK {
-           constructor() {
-             super((() => window.sessionStorage), "SESSION")
-           }
-           _addListener(xx, Ex) {}
-           _removeListener(xx, Ex) {}
-         }
-         uK.type = "SESSION";
-         const aK = uK;
-         class RK {
-           constructor(xx) {
-             this.eventTarget = xx, this.handlersMap = {}, this.boundEventHandler = this.handleEvent.bind(this)
-           }
- ... (46 more removed lines; see GitHub link above)
+           set keysDown(TT) {
+             const wT = this.inputs.attached.keyboard;
+             wT && (wT.keysDown = TT)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2956-L3014` → after: `L3547-L3549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3547-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3547-L3549) · [Before (L2956-L3014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L2956-L3014)

```diff
-           _subscribe(xx, Ex) {
-             0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[xx] || (this.handlersMap[xx] = new Set), this.handlersMap[xx].add(Ex)
-           }
-           _unsubscribe(xx, Ex) {
-             this.handlersMap[xx] && Ex && this.handlersMap[xx].delete(Ex), Ex && 0 !== this.handlersMap[xx].size || delete this.handlersMap[xx], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
-           }
-         }
- 
-         function tK() {
-           let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
-             Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
-             Hx = "";
-           for (let Kx = 0; Kx < Ex; Kx++) Hx += Math.floor(10 * Math.random());
-           return xx + Hx
-         }
-         RK.receivers = [];
- ... (43 more removed lines; see GitHub link above)
+           get keysLeft() {
+             const TT = this.inputs.attached.keyboard;
+             return TT ? TT.keysLeft : []
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3016-L3030` → after: `L3551-L3553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3551-L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3551-L3553) · [Before (L3016-L3030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3016-L3030)

```diff
-         }
- 
-         function bK() {
-           return window
-         }
- 
-         function QK() {
-           return "undefined" !== typeof bK().WorkerGlobalScope && "function" === typeof bK().importScripts
-         }
-         const nK = "firebaseLocalStorageDb",
-           wK = "firebaseLocalStorage",
-           DK = "fbase_key";
-         class FK {
-           constructor(xx) {
-             this.request = xx
+           set keysLeft(TT) {
+             const wT = this.inputs.attached.keyboard;
+             wT && (wT.keysLeft = TT)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3032-L3039` → after: `L3555-L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3555-L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3555-L3557) · [Before (L3032-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3032-L3039)

```diff
-           toPromise() {
-             return new Promise(((xx, Ex) => {
-               this.request.addEventListener("success", (() => {
-                 xx(this.request.result)
-               })), this.request.addEventListener("error", (() => {
-                 Ex(this.request.error)
-               }))
-             }))
+           get keysRight() {
+             const TT = this.inputs.attached.keyboard;
+             return TT ? TT.keysRight : []
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3041-L3085` → after: `L3559-L3561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3559-L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3559-L3561) · [Before (L3041-L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3041-L3085)

```diff
-         }
- 
-         function XK(xx, Ex) {
-           return xx.transaction([wK], Ex ? "readwrite" : "readonly").objectStore(wK)
-         }
- 
-         function qK() {
-           const xx = indexedDB.open(nK, 1);
-           return new Promise(((Ex, Hx) => {
-             xx.addEventListener("error", (() => {
-               Hx(xx.error)
-             })), xx.addEventListener("upgradeneeded", (() => {
-               const Ex = xx.result;
-               try {
-                 Ex.createObjectStore(wK, {
-                   keyPath: DK
- ... (29 more removed lines; see GitHub link above)
+           set keysRight(TT) {
+             const wT = this.inputs.attached.keyboard;
+             wT && (wT.keysRight = TT)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3087-L3088` → after: `L3563-L3565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3563-L3565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3563-L3565) · [Before (L3087-L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3087-L3088)

```diff
-           async _openDb() {
-             return this.db || (this.db = await qK()), this.db
+           get wheelPrecision() {
+             const TT = this.inputs.attached.mousewheel;
+             return TT ? TT.wheelPrecision : 0
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3090-L3098` → after: `L3567-L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3567-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3567-L3569) · [Before (L3090-L3098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3090-L3098)

```diff
-           async _withRetries(xx) {
-             let Ex = 0;
-             for (;;) try {
-               const Ex = await this._openDb();
-               return await xx(Ex)
-             } catch (Hx) {
-               if (Ex++ > 3) throw Hx;
-               this.db && (this.db.close(), this.db = void 0)
-             }
+           set wheelPrecision(TT) {
+             const wT = this.inputs.attached.mousewheel;
+             wT && (wT.wheelPrecision = TT)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3100-L3101` → after: `L3571-L3573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3571-L3573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3571-L3573) · [Before (L3100-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3100-L3101)

```diff
-           async initializeServiceWorkerMessaging() {
-             return QK() ? this.initializeReceiver() : this.initializeSender()
+           get zoomToMouseLocation() {
+             const TT = this.inputs.attached.mousewheel;
+             return !!TT && TT.zoomToMouseLocation
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3103-L3106` → after: `L3575-L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3575-L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3575-L3577) · [Before (L3103-L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3103-L3106)

```diff
-           async initializeReceiver() {
-             this.receiver = RK._getInstance(QK() ? self : null), this.receiver._subscribe("keyChanged", (async (xx, Ex) => ({
-               keyProcessed: (await this._poll()).includes(Ex.key)
-             }))), this.receiver._subscribe("ping", (async (xx, Ex) => ["keyChanged"]))
+           set zoomToMouseLocation(TT) {
+             const wT = this.inputs.attached.mousewheel;
+             wT && (wT.zoomToMouseLocation = TT)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3108-L3120` → after: `L3579-L3581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3579-L3581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3579-L3581) · [Before (L3108-L3120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3108-L3120)

```diff
-           async initializeSender() {
-             var xx, Ex;
-             if (this.activeServiceWorker = await async function() {
-                 if (!(null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker)) return null;
-                 try {
-                   return (await navigator.serviceWorker.ready).active
-                 } catch (xx) {
-                   return null
-                 }
-               }(), !this.activeServiceWorker) return;
-             this.sender = new AK(this.activeServiceWorker);
-             const Hx = await this.sender._send("ping", {}, 800);
-             Hx && (null === (xx = Hx[0]) || void 0 === xx ? void 0 : xx.fulfilled) && (null === (Ex = Hx[0]) || void 0 === Ex ? void 0 : Ex.value.includes("keyChanged")) && (this.serviceWorkerReceiverAvailable = !0)
+           get wheelDeltaPercentage() {
+             const TT = this.inputs.attached.mousewheel;
+             return TT ? TT.wheelDeltaPercentage : 0
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3122-L3146` → after: `L3583-L3588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3583-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3583-L3588) · [Before (L3122-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3122-L3146)

```diff
-           async notifyServiceWorker(xx) {
-             if (this.sender && this.activeServiceWorker && function() {
-                 var xx;
-                 return (null === (xx = null === navigator || void 0 === navigator ? void 0 : navigator.serviceWorker) || void 0 === xx ? void 0 : xx.controller) || null
-               }() === this.activeServiceWorker) try {
-               await this.sender._send("keyChanged", {
-                 key: xx
-               }, this.serviceWorkerReceiverAvailable ? 800 : 50)
-             } catch (Ex) {}
-           }
-           async _isAvailable() {
-             try {
-               if (!indexedDB) return !1;
-               const xx = await qK();
-               return await gK(xx, YK, "1"), await VK(xx, YK), !0
-             } catch (xx) {}
- ... (9 more removed lines; see GitHub link above)
+           set wheelDeltaPercentage(TT) {
+             const wT = this.inputs.attached.mousewheel;
+             wT && (wT.wheelDeltaPercentage = TT)
+           }
+           get _useCtrlForPanning() {
+             return this._useCtrlForPanningInternal
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3148-L3173` → after: `L3590-L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3590-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3590-L3607) · [Before (L3148-L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3148-L3173)

```diff
-           async _set(xx, Ex) {
-             return this._withPendingWrite((async () => (await this._withRetries((Hx => gK(Hx, xx, Ex))), this.localCache[xx] = Ex, this.notifyServiceWorker(xx))))
-           }
-           async _get(xx) {
-             const Ex = await this._withRetries((Ex => async function(xx, Ex) {
-               const Hx = XK(xx, !1).get(Ex),
-                 Kx = await new FK(Hx).toPromise();
-               return void 0 === Kx ? null : Kx.value
-             }(Ex, xx)));
-             return this.localCache[xx] = Ex, Ex
-           }
-           async _remove(xx) {
-             return this._withPendingWrite((async () => (await this._withRetries((Ex => VK(Ex, xx))), delete this.localCache[xx], this.notifyServiceWorker(xx))))
-           }
-           async _poll() {
-             const xx = await this._withRetries((xx => {
- ... (10 more removed lines; see GitHub link above)
+           set _useCtrlForPanning(TT) {
+             this._useCtrlForPanningInternal = TT;
+             const wT = this.movement.input,
+               NT = wT.getEntry("keyboard", "pan", {
+                 modifiers: {
+                   ctrl: !0
+                 }
+               });
+             !TT && NT ? wT.inputMap.splice(wT.inputMap.indexOf(NT), 1) : TT && !NT && wT.addEntry({
+               source: "keyboard",
+               modifiers: {
+                 ctrl: !0
+               },
+               interaction: "pan"
+             });
+             const dT = wT.getEntry("pointer", "pan", {
+ ... (2 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3175-L3177` → after: `L3609-L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3609-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3609-L3617) · [Before (L3175-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3175-L3177)

```diff
-               of xx) Hx.add(Kx), JSON.stringify(this.localCache[Kx]) !== JSON.stringify(rx) && (this.notifyListeners(Kx, rx), Ex.push(Kx));
-             for (const Kx of Object.keys(this.localCache)) this.localCache[Kx] && !Hx.has(Kx) && (this.notifyListeners(Kx, null), Ex.push(Kx));
-             return Ex
+             });
+             !TT && dT ? wT.inputMap.splice(wT.inputMap.indexOf(dT), 1) : TT && !dT && wT.addEntry({
+               source: "pointer",
+               button: 0,
+               modifiers: {
+                 ctrl: !0
+               },
+               interaction: "pan"
+             })
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3179-L3183` → after: `L3619-L3620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3619-L3620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3619-L3620) · [Before (L3179-L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3179-L3183)

```diff
-           notifyListeners(xx, Ex) {
-             this.localCache[xx] = Ex;
-             const Hx = this.listeners[xx];
-             if (Hx)
-               for (const Kx of Array.from(Hx)) Kx(Ex)
+           get _panningMouseButton() {
+             return this._panningMouseButtonInternal
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3185-L3186` → after: `L3622-L3627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3622-L3627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3622-L3627) · [Before (L3185-L3186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3185-L3186)

```diff
-           startPolling() {
-             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
+           set _panningMouseButton(TT) {
+             this._panningMouseButtonInternal = TT;
+             const wT = this.movement.input.getEntry("pointer", "pan", {
+               modifiers: {}
+             });
+             wT && (wT.button = TT)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3188-L3189` → after: `L3629-L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3629-L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3629-L3630) · [Before (L3188-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3188-L3189)

```diff
-           stopPolling() {
-             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
+           get isInterpolating() {
+             return this._isInterpolating
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3191-L3192` → after: `L3632-L3633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3632-L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3632-L3633) · [Before (L3191-L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3191-L3192)

```diff
-           _addListener(xx, Ex) {
-             0 === Object.keys(this.listeners).length && this.startPolling(), this.listeners[xx] || (this.listeners[xx] = new Set, this._get(xx)), this.listeners[xx].add(Ex)
+           get bouncingBehavior() {
+             return this._bouncingBehavior
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3194-L3195` → after: `L3635-L3636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3635-L3636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3635-L3636) · [Before (L3194-L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3194-L3195)

```diff
-           _removeListener(xx, Ex) {
-             this.listeners[xx] && (this.listeners[xx].delete(Ex), 0 === this.listeners[xx].size && delete this.listeners[xx]), 0 === Object.keys(this.listeners).length && this.stopPolling()
+           get useBouncingBehavior() {
+             return null != this._bouncingBehavior
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3197-L3203` → after: `L3638-L3639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3638-L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3638-L3639) · [Before (L3197-L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3197-L3203)

```diff
-         }
-         IK.type = "LOCAL";
-         const lK = IK;
-         const yK = 1e12;
-         class UK {
-           constructor(xx) {
-             this.auth = xx, this.counter = yK, this._widgets = new Map
+           set useBouncingBehavior(TT) {
+             TT !== this.useBouncingBehavior && (TT ? (this._bouncingBehavior = new ST, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L3205-L3207` → after: `L3641-L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L3641-L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/312.js#L3641-L3642) · [Before (L3205-L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/312.js#L3205-L3207)

```diff
-           render(xx, Ex) {
-             const Hx = this.counter;
-             return this._widgets.set(Hx, new kK(xx, this.auth.name, Ex || {})), this.counter++, Hx
+           get framingBehavior() {
+             return this._framingBehavior
```
