# Changed — Bundle Modifications Report (Part 043 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `43 / 117` (**308** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 042](part-042.md) · [Part 044 →](part-044.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 5. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L270-L422` → after: `L163-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L163-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/240.js#L163-L208) · [Before (L270-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/240.js#L270-L422)

```diff
-       const tf = [];
-       for (const If of ff) Cf(If, 8, tf);
-       return new Uf(Tf, ff.length, tf)
-     }
- 
-     function Kf(ff) {
-       if (!Bf(ff)) throw new RangeError("String contains non-numeric characters");
-       const tf = [];
-       for (let If = 0; If < ff.length;) {
-         const bf = Math.min(ff.length - If, 3);
-         Cf(Number.parseInt(ff.substring(If, If + bf), 10), 3 * bf + 1, tf), If += bf
-       }
-       return new Uf(Jf, ff.length, tf)
-     }
- 
-     function lf(ff) {
- ... (137 more removed lines; see GitHub link above)
+       const Ex = function(xx, Ex, Hx) {
+         return null !== Ex || xx.onlyWhereSold && !Hx() ? void 0 !== xx.limitLine && Ex !== xx.benefit ? {
+           kind: "line",
+           line: xx.limitLine
+         } : {
+           kind: "drop"
+         } : {
+           kind: "open"
+         }
+       }(xx, Vx, Ax.e);
+       if ("open" !== Ex.kind) return void("line" === Ex.kind && function(xx) {
+         var Ex;
+         Xx.b.addMessage({
+           content: [xx]
+         });
+         const Hx = null !== (Ex = Fx.d.get("middleTextLower")) && void 0 !== Ex ? Ex : "";
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 1. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/241.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/241.js#L2)

```diff
- export const ids = [240, 241];
+ export const ids = [241];
```

#### 2. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/241.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/241.js#L4)

```diff
-   37245: (ff, tf, If) => {
+   12183: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/241.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/241.js#L6)

```diff
-       c: () => af
+       e: () => rx,
+       h: () => vx
```

#### 4. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8-L583` → after: `L9-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L9-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/241.js#L9-L1514) · [Before (L8-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/241.js#L8-L583)

```diff
-     var bf = If(4856),
-       ef = If(1379),
-       Lf = If(4901),
-       nf = If(1768),
-       Ef = If(1474);
- 
-     function af(ff) {
-       let {
-         text: tf,
-         shareLabel: If
-       } = ff;
-       const {
-         t: af
-       } = (0, ef.B)(), [df, sf] = (0, Lf.g)(), Df = void 0 !== If && (0, Lf.c)();
-       return (0, Ef.jsxs)("div", {
-         className: "CopyTextRow",
- ... (560 more removed lines; see GitHub link above)
+     var Kx = Hx(12101);
+     const rx = "Air",
+       vx = Object.freeze(new Kx.g(rx, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   },
+   29901: xx => {
+     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
+   },
+   36247: xx => {
+     xx.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
+   },
+   36253: xx => {
+     xx.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
+   },
+   29909: xx => {
+     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
+   },
+ ... (1490 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 1. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L4-L9825` → after: `L4-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/242.js#L4-L20) · [Before (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/242.js#L4-L9825)

```diff
-   37115: function(ff) {
-     var tf;
-     "undefined" !== typeof self && self, tf = function() {
-       return function(ff) {
-         var tf = {};
- 
-         function If(bf) {
-           if (tf[bf]) return tf[bf].exports;
-           var ef = tf[bf] = {
-             i: bf,
-             l: !1,
-             exports: {}
-           };
-           return ff[bf].call(ef.exports, ef, ef.exports, If), ef.l = !0, ef.exports
-         }
-         return If.m = ff, If.c = tf, If.d = function(ff, tf, bf) {
- ... (9806 more removed lines; see GitHub link above)
+   37240: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       FORMER_BLOCK_IMAGE_NAMES: () => Kx,
+       textureAnimationData: () => rx.u,
+       textureNameToIndex: () => rx.x
+     });
+     const Kx = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((xx => [xx, `${xx}_block`])));
+     var rx = Hx(12047)
+   },
+   12183: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => rx,
+       h: () => vx
+     });
+     var Kx = Hx(12101);
+     const rx = "Air",
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4` → after: `L4-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/243.js#L4-L91) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/243.js#L4)

```diff
-   37122: (ff, tf, If) => {
+   41321: (xx, Ex, Hx) => {
+     var Kx = Hx(41323);
+ 
+     function rx(xx) {
+       for (var Ex, Hx, rx = 0, vx = xx.length, Bx = 0; Bx < xx.length;) {
+         for (Ex = xx[Bx], Hx = 0; Bx < vx && xx[Bx] === Ex;) ++Bx, ++Hx;
+         rx += Kx.log2(Hx) / 7 | 0, rx += Kx.log2(Ex >>> 0) / 7 | 0, rx += 2
+       }
+       return rx
+     }
+     Ex.size = rx, Ex.encode = function(xx, Ex) {
+       Ex || (Ex = new Uint8Array(rx(xx)));
+       for (var Hx, Kx, vx = 0, Bx = Ex.length, ox = 0; ox < xx.length;) {
+         for (Hx = xx[ox], Kx = 0; ox < xx.length && xx[ox] === Hx;) ++ox, ++Kx;
+         for (; vx < Bx && Kx >= 128;) Ex[vx++] = 128 + (127 & Kx), Kx >>>= 7;
+         if (vx >= Bx) throw new Error("RLE buffer overflow");
+ ... (72 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L6-L8` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/243.js#L93-L95) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/243.js#L6-L8)

```diff
-       compilePagePack: () => sf,
-       prefetchCompiler: () => af,
-       reconcileHint: () => df
+       emptyColumnHeight: () => Gx,
+       loadHeatmapSchematic: () => ux,
+       readSchematicBlocks: () => ax
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L10-L14` → after: `L97-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L97-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/243.js#L97-L310) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/243.js#L10-L14)

```diff
-     var bf = If(8747),
-       ef = If(8794),
-       Lf = If(5205),
-       nf = If(8783),
-       Ef = If(8792);
+     var Kx = Hx(3218),
+       rx = Hx.n(Kx),
+       vx = Hx(3181),
+       Bx = Hx(41321),
+       ox = Hx(873),
+       fx = Hx(12047),
+       cx = Hx(41332);
+     const Tx = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (198 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L17-L18` → after: `L313-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L313-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/243.js#L313-L322) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/243.js#L17-L18)

```diff
-       (0, bf.loadPageShaderPackCompiler)()
-     }
+       return new Promise((xx => {
+         setTimeout(xx, 0)
+       }))
+     }
+   },
+   41332: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => rx
+     });
+     var Kx = Hx(41335);
```

#### 5. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L47-L62` → after: `L325-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L325-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/243.js#L325-L378) · [Before (L47-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/243.js#L47-L62)

```diff
-         name: Xf,
-         keepCircleShadows: of
-       } = Df.manifest, Cf = (0, Ef.isShaderPackPreset)(Df.preset) ? Df.preset : void 0;
-       return {
-         status: "active",
-         pack: {
-           name: Xf,
-           variants: uf.variants,
-           keepCircleShadows: !0 === of,
-           ...Cf && {
-             preset: Cf,
-             presetCopy: Df
-           }
-         }
-       }
-     }
+         averageColors: xx
+       } = await Hx.e(10).then((() => Hx(37714)));
+       return new Kx.b(xx)
+     }
+   },
+   41335: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => ox,
+       c: () => Bx
+     });
+     var Kx = Hx(12047);
+     const rx = {
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
+       },
+       vx = [150, 150, 150],
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4-L6` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/244.js#L4-L71) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/244.js#L4-L6)

```diff
-   37129: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       PRESET_SOURCES: () => bf
+   64548: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx
+     });
+     var Kx = Hx(64557),
+       rx = Hx(1482);
+     const vx = 1.5;
+ 
+     function Bx(xx) {
+       let {
+         zoom: Ex,
+         zoomInLabel: Hx,
+         zoomOutLabel: Bx
+       } = xx;
+       return (0, rx.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L9-L15` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/244.js#L74-L76) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/244.js#L9-L15)

```diff
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+         zoom: 1,
+         x: 0,
+         y: 0
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L17-L26` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/244.js#L78-L83) · [Before (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/244.js#L17-L26)

```diff
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       rx = 12,
+       vx = {
+         x0: 0,
+         y0: 0,
+         x1: 1,
+         y1: 1
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L28-L37` → after: `L85-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L85-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/244.js#L85-L623) · [Before (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/244.js#L28-L37)

```diff
-       ultra: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       Bx = .45;
+ 
+     function ox(xx, Ex, Hx) {
+       return Math.min(Hx, Math.max(Ex, xx))
+     }
+ 
+     function fx(xx, Ex, Hx) {
+       const Kx = Math.min(1, Hx * Ex / xx),
+         rx = Math.min(1, xx / (Hx * Ex));
+       return {
+         x0: (1 - Kx) / 2,
+         y0: (1 - rx) / 2,
+         x1: (1 + Kx) / 2,
+         y1: (1 + rx) / 2
+       }
+     }
+ ... (523 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/245.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/245.js#L4-L6)

```diff
-   37133: (ff, tf, If) => {
-     If.d(tf, {
-       parseShaderPack: () => bf
+   37196: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       getLatestPublishedUpdateLog: () => ox,
+       updateLogsData: () => Bx
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L10-L26` → after: `L2894-L2897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L2894-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/245.js#L2894-L2897) · [Before (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/245.js#L10-L26)

```diff
-       var tf, If;
-       const bf = ff.get("shaderPackUrl"),
-         ef = null !== (tf = ff.get("shaderPackMode")) && void 0 !== tf ? tf : "strict";
-       if (null === bf) {
-         if (ff.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== ff.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(ff) {
-           return "strict" === ff || "allow" === ff
-         }(ef)) throw new Error(`Unknown shaderPackMode "${ef}" - use strict or allow`);
-       const Lf = (null !== (If = ff.get("variants")) && void 0 !== If ? If : "").split(",").find((ff => ff.trim().startsWith("liteShaderPack")));
-       if (void 0 !== Lf) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Lf.trim()}`);
-       return {
-         url: bf,
-         mode: ef
- ... (1 more removed lines; see GitHub link above)
+       const Ex = Date.now();
+       let Hx = null;
+       for (const Kx of Bx) Kx.date.getTime() > Ex || xx && !xx(Kx) || (!Hx || Kx.date.getTime() > Hx.date.getTime()) && (Hx = Kx);
+       return Hx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/246.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/246.js#L2)

```diff
- export const ids = [246, 247];
+ export const ids = [246];
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4-L80` → after: `L4-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/246.js#L4-L11892) · [Before (L4-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/246.js#L4-L80)

```diff
-   37158: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       reportJsMainStall: () => Ef,
-       resetJsMainStallReport: () => af
-     });
-     var bf = If(37167),
-       ef = If(2200),
-       Lf = If(37173);
-     let nf = !1;
- 
-     function Ef(ff, tf, If, Ef) {
-       nf || (nf = !0, (0, ef.reportClientError)("wasm_load", (0, Lf.c)(ff, tf, If, Ef, (0, Lf.d)()), "JS-mainStall", !0, bf.CAPPED_COUNTS_VISIT_CAP))
-     }
- 
-     function af() {
-       nf = !1
- ... (61 more removed lines; see GitHub link above)
+   37198: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(xx, Ex, Hx) {
+               xx.exports = Hx(7588)
+             },
+             5036: function(xx, Ex, Hx) {
+               Hx(1719), Hx(5677), Hx(6394), Hx(5334), Hx(6969), Hx(2021), Hx(8328), Hx(2129);
+               var Kx = Hx(1287);
+               xx.exports = Kx.Promise
+             },
+             2582: function(xx, Ex, Hx) {
+               Hx(1646), Hx(6394), Hx(2004), Hx(462), Hx(8407), Hx(2429), Hx(1172), Hx(8288), Hx(1274), Hx(8201), Hx(6626), Hx(3211), Hx(9952), Hx(15), Hx(9831), Hx(7521), Hx(2972), Hx(6956), Hx(5222), Hx(2257);
+               var Kx = Hx(1287);
+ ... (11873 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/247.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/247.js#L4-L10)

```diff
-   37167: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       CAPPED_COUNTS_VISIT_CAP: () => Lf,
-       reportCappedWasmFailure: () => af,
-       reportUncappedWasmFailure: () => Ef,
-       reportWasmCrash: () => ef,
-       reportWasmFailure: () => nf
+   37206: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       encode: () => Vx
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L12-L34` → after: `L8-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L8-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/247.js#L8-L422) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/247.js#L12-L34)

```diff
-     var bf = If(2200);
- 
-     function ef(ff) {
-       (0, bf.reportClientError)("wasm_load", ff.message, ff.code)
-     }
-     const Lf = bf.MAX_ERRORS_PER_VISIT - 4;
- 
-     function nf(ff, tf, If, ef) {
-       (0, bf.reportClientError)(ff, tf, If, !1, bf.MAX_ERRORS_PER_VISIT, {
-         context: ef
-       })
-     }
- 
-     function Ef(ff, tf, If, ef) {
-       (0, bf.reportClientError)(ff, tf, If, !1, 1 / 0, {
-         context: ef
- ... (7 more removed lines; see GitHub link above)
+     var Kx = (xx => (xx[xx.Border = -1] = "Border", xx[xx.Data = 0] = "Data", xx[xx.Function = 1] = "Function", xx[xx.Position = 2] = "Position", xx[xx.Timing = 3] = "Timing", xx[xx.Alignment = 4] = "Alignment", xx))(Kx || {});
+     const rx = [1, 0],
+       vx = [2, 3],
+       Bx = [3, 2],
+       ox = {
+         L: [0, 1],
+         M: rx,
+         Q: vx,
+         H: Bx
+       },
+       fx = /^\d*$/,
+       cx = /^[A-Z0-9 $%*+./:-]*$/,
+       Tx = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       px = 1,
+       hx = 40,
+       Px = [
+ ... (399 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [248];
+ export const ids = [247, 248];
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/248.js#L4-L45) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/248.js#L4)

```diff
-   37213: (ff, tf, If) => {
+   37348: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => fx
+     });
+     var Kx = Hx(4953),
+       rx = Hx(1391),
+       vx = Hx(4991),
+       Bx = Hx(1772),
+       ox = Hx(1482);
+ 
+     function fx(xx) {
+       let {
+         text: Ex,
+         shareLabel: Hx
+       } = xx;
+       const {
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L6-L7` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/248.js#L47) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/248.js#L6-L7)

```diff
-       coreDevTools: () => ef,
-       devTools: () => Lf
+       DevPhoneTestOverlay: () => Yx
```

#### 4. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L9-L13` → after: `L49-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L49-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/248.js#L49-L176) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/248.js#L9-L13)

```diff
-     var bf = If(1490);
-     const ef = {
-       tools: If(37222).d,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
+     var Kx = Hx(76),
+       rx = Hx(37206),
+       vx = Hx(836),
+       Bx = Hx(412),
+       ox = Hx(37348),
+       fx = Hx(5572),
+       cx = Hx(1513),
+       Tx = Hx(5598),
+       px = Hx(5603),
+       hx = Hx(1482);
+     const Px = "DevPhoneTest";
+ 
+     function Zx() {
+       const [xx, Ex] = (0, Kx.useState)((() => {
+         if ((0, px.i)(window.location.hostname, (0, Tx.n)())) return window.location.href;
+         const xx = (0, Tx.s)();
+ ... (112 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L15-L50` → after: `L178-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L178-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/248.js#L178-L583) · [Before (L15-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/248.js#L15-L50)

```diff
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
-     };
-     const Lf = new class {
-       constructor() {
-         this.host = ef
-       }
-       setHost(ff) {
-         this.host = null !== ff && void 0 !== ff ? ff : ef
- ... (20 more removed lines; see GitHub link above)
+       fx = /^\d*$/,
+       cx = /^[A-Z0-9 $%*+./:-]*$/,
+       Tx = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       px = 1,
+       hx = 40,
+       Px = [
+         [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
+         [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
+         [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
+         [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
+       ],
+       Zx = [
+         [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
+         [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
+         [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
+         [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
+ ... (390 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [248, 249];
+ export const ids = [249];
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L56` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/249.js#L4-L9825) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/249.js#L4-L56)

```diff
-   37222: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => bf
-     });
-     const bf = new Set(["chunkBorders"])
-   },
-   37213: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       coreDevTools: () => ef,
-       devTools: () => Lf
-     });
-     var bf = If(1490);
-     const ef = {
-       tools: If(37222).d,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
- ... (37 more removed lines; see GitHub link above)
+   37212: function(xx) {
+     var Ex;
+     "undefined" !== typeof self && self, Ex = function() {
+       return function(xx) {
+         var Ex = {};
+ 
+         function Hx(Kx) {
+           if (Ex[Kx]) return Ex[Kx].exports;
+           var rx = Ex[Kx] = {
+             i: Kx,
+             l: !1,
+             exports: {}
+           };
+           return xx[Kx].call(rx.exports, rx, rx.exports, Hx), rx.l = !0, rx.exports
+         }
+         return Hx.m = xx, Hx.c = Ex, Hx.d = function(xx, Ex, Kx) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/250.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/250.js#L4)

```diff
-   40090: (ff, tf, If) => {
+   37223: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/250.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/250.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => qf,
-       isOnboardingShort: () => gf,
-       showOnboardingPopup: () => pf
+       PRESET_SOURCES: () => Kx
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L697-L765` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L9-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/250.js#L9-L37) · [Before (L697-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/250.js#L697-L765)

```diff
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
- 
-     function df(ff) {
-       return af[ff]
-     }
- 
-     function sf(ff) {
-       return (0, Ef.b)(ff) ? "outdated" : ff instanceof bf.d ? 429 === ff.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function Df(ff, tf, If) {
-       return (0, nf.postJsonWithMetricsCookiesAndJsonResponse)(`${Lf.clientSideServerUrls.indexUrl}${tf}`, If, {
- ... (53 more removed lines; see GitHub link above)
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+       },
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/251.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/251.js#L4-L6)

```diff
-   37291: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Lf
+   37225: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       harnessPackFiles: () => Bx,
+       harnessPresetPack: () => ox
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L12` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/251.js#L9-L14) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/251.js#L8-L12)

```diff
-     var bf = If(1494);
- 
-     function ef() {
-       var ff, tf;
-       return null !== (ff = null === (tf = screen.orientation) || void 0 === tf ? void 0 : tf.type) && void 0 !== ff ? ff : innerWidth > innerHeight ? "landscape" : "portrait"
+     const Kx = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function rx(xx) {
+       return [{
+         path: "pack.wgsl",
+         source: (await xx).default
+       }]
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L14-L18` → after: `L16-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L16-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/251.js#L16-L50) · [Before (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/251.js#L14-L18)

```diff
-     const Lf = new class {
-       constructor() {
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
+     const vx = {
+       water: () => rx(Promise.resolve().then((function() {
+         var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw xx.code = "MODULE_NOT_FOUND", xx
+       }))),
+       sway: () => rx(Promise.resolve().then((function() {
+         var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw xx.code = "MODULE_NOT_FOUND", xx
+       }))),
+       crack: () => rx(Promise.resolve().then((function() {
+         var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw xx.code = "MODULE_NOT_FOUND", xx
+       }))),
+       vivid: () => rx(Promise.resolve().then((function() {
+         var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw xx.code = "MODULE_NOT_FOUND", xx
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L20-L437` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/251.js#L52) · [Before (L20-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/251.js#L20-L437)

```diff
-       isHeld() {
-         return this.holding && ef() !== this.heldOrientation && (this.holding = !1), this.holding
-       }
-       hold() {
-         this.heldOrientation = ef(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, bf.mw)(new Error("Game view size held for 60 s"))
-         }), 6e4)
-       }
-       release() {
-         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
-           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
-           else {
-             this.holding = !1;
-             for (const ff of this.resizers) ff()
-           }
-         }), 1e3)
- ... (402 more removed lines; see GitHub link above)
+     };
```

#### 5. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L440-L444` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/251.js#L55-L58) · [Before (L440-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/251.js#L440-L444)

```diff
-       return {
-         untilEpochMs: Date.now() + (ff.untilMs - performance.now()),
-         backoffMs: ff.backoffMs,
-         fps: ff.fps
-       }
+       return "swizzle" === xx ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: Kx
+       }]) : vx[xx]()
```

#### 6. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L446-L730` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/251.js#L60-L67) · [Before (L446-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/251.js#L446-L730)

```diff
- 
-     function tt(ff) {
-       return void 0 === ff || "number" !== typeof ff.fps ? null : {
-         untilMs: performance.now() + (ff.untilEpochMs - Date.now()),
-         backoffMs: ff.backoffMs,
-         fps: ff.fps
-       }
-     }
-     let It = null;
- 
-     function bt() {
-       if (null === It) {
-         const ff = new URLSearchParams(window.location.search).get("msaa");
-         It = ef.c.get("clientEscMenuOptions").antiAliasing && ("0" === ff || "1" !== ff && !(0, Ef.e)("antiAliasing") && (0, mf.d)())
-       }
-       return It
- ... (269 more removed lines; see GitHub link above)
+     async function ox() {
+       const [{
+         checkShaderPackPreset: xx
+       }, {
+         loadShaderPackPreset: Ex,
+         toStoredPreset: Kx
+       }] = await Promise.all([Hx.e(252).then((() => Hx(37228))), Hx.e(174).then((() => Hx(9069)))]);
+       return xx(new URLSearchParams(location.search)), Kx(await Ex("low"), null, "low")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L4-L6)

```diff
-   37375: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => Lf
+   37228: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       RENDERER_STORAGE_KEY: () => fx,
+       checkShaderPackPreset: () => Zx,
+       parseHarnessParams: () => Tx,
+       parseShaderPack: () => Yx,
+       sceneWithWorldParams: () => Gx
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8-L9` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L12-L24) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L8-L9)

```diff
-     var bf = If(6279),
-       ef = If(6282);
+     const Kx = 72e4,
+       rx = {
+         dawn: 675,
+         sunrise: 697.5,
+         day: 0,
+         midday: 195,
+         afternoon: 195,
+         evening: 390,
+         sunset: 412.5,
+         dusk: 390,
+         night: 435,
+         midnight: 555
+       };
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L12-L20` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L27-L33) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L12-L20)

```diff
-       let {
-         children: tf,
-         showing: If,
-         globallyUniqueKey: Lf,
-         alwaysMountChildren: nf = !1,
-         doGameplayStartStopOnShow: Ef = !0,
-         keepsMovement: af = !1
-       } = ff;
-       return (0, ef.d)(!0, If, Lf, af), (0, bf.b)(Ef, If), If || nf ? tf : null
+       if (null === xx) return null;
+       const Ex = xx.trim().toLowerCase();
+       if (Object.hasOwn(rx, Ex)) return rx[Ex];
+       const Hx = Number(Ex);
+       if ("" === Ex || !Number.isFinite(Hx)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(rx).join(", ")}, got "${xx}"`);
+       const vx = Kx / 1e3;
+       return (Hx % vx + vx) % vx
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L50-L68` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L37-L43) · [Before (L50-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L50-L68)

```diff
-       const [tf] = (0, ef.b)(), [If, Lf] = (0, bf.useState)(!1);
-       return (0, bf.useLayoutEffect)((() => {
-         if (!ff) return;
-         const tf = document.querySelector(`.${df}`),
-           If = document.querySelector(`.${sf}`),
-           bf = () => {
-             const bf = ff.getBoundingClientRect(),
-               ef = tf ? tf.getBoundingClientRect().right : 0,
-               nf = If ? If.getBoundingClientRect().left : window.innerWidth,
-               Ef = bf.left < ef + af,
-               df = bf.right > nf - af;
-             Lf(Ef || df)
-           };
-         bf();
-         const ef = new ResizeObserver(bf);
-         return ef.observe(ff), tf && ef.observe(tf), If && ef.observe(If), () => {
- ... (3 more removed lines; see GitHub link above)
+       const Ex = xx.get("skyTimePerFrame");
+       if (null === Ex) return null;
+       const Hx = Number(Ex);
+       if ("" === Ex || !Number.isFinite(Hx) || Hx <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${Ex}"`);
+       if (!xx.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
+       if (xx.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
+       return Hx
```

#### 5. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L70-L75` → after: `L45-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L45-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L45-L101) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L70-L75)

```diff
-     const uf = `.InGameUi .${df}`,
-       Xf = [uf, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       of = `.InGameUi .${sf}`,
-       Cf = `${of} .${Ef.d}`,
-       wf = "cornerPushed",
-       Uf = 1e3;
+     var ox = Hx(5277);
+     const fx = "bloxdRenderer";
+ 
+     function cx(xx) {
+       return "babylon" !== xx
+     }
+ 
+     function Tx(xx) {
+       var Ex, Hx, Kx, rx, ox, Tx;
+       const Zx = new URLSearchParams(xx);
+       if (Zx.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
+       const jx = Zx.get("renderer"),
+         Sx = null !== jx && void 0 !== jx ? jx : "babylon";
+       if ("babylon" !== Sx && "lite" !== Sx) throw new Error(`Unknown renderer "${Sx}" - use babylon or lite`);
+       const dx = null !== (Ex = Zx.get("backend")) && void 0 !== Ex ? Ex : cx(Sx) ? "webgpu" : "webgl";
+       if ("webgl" !== dx && "webgpu" !== dx) throw new Error(`Unknown backend "${dx}" - use webgl or webgpu`);
+ ... (41 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L78-L79` → after: `L104-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L104-L108) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L78-L79)

```diff
-       for (const bf of If) tf.includes(bf) || ff.observe(bf);
-       for (const bf of tf) If.includes(bf) || ff.unobserve(bf);
+       const Kx = xx.get(Ex);
+       if (null === Kx) return null;
+       if ("lite" !== Hx) throw new Error(`${Ex}= needs renderer=lite: shader packs run on Lite only`);
+       const rx = Number(Kx);
+       if ("" === Kx || !Number.isFinite(rx) || rx < 0) throw new Error(`Expected ${Ex}= in seconds, 0 or more, got "${Kx}"`);
```

#### 7. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L84-L91` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L113-L115) · [Before (L84-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L84-L91)

```diff
-       return Of(ff).some((ff => kf(ff, tf)))
-     }
- 
-     function Tf(ff, tf) {
-       return Of(ff).some((ff => {
-         var If;
-         return ff.getBoundingClientRect().bottom > tf.top && 0 !== (null === (If = ff.closest(`.${Ef.g}-exit`)) || void 0 === If ? void 0 : If.getBoundingClientRect().height) && kf(ff, tf)
-       }))
+       const Hx = hx(xx, "packSecondsPerFrame", Ex);
+       if (null !== Hx && !xx.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
+       return Hx
```

#### 8. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L95` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L119-L122) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L95)

```diff
-       return Array.from(ff.querySelectorAll(`:scope > .${Ef.g} .NotificationToast`))
+       if (!xx.has("shaderPackPreset")) return;
+       if (null === (0, ox.j)(xx)) throw new Error(`Unknown shaderPackPreset "${xx.get("shaderPackPreset")}" - use ${ox.e.join(", ")}`);
+       const Ex = jx(xx);
+       if (xx.has("shaderPackUrl") || void 0 !== Ex) throw new Error("shaderPackPreset= runs its own pack: drop " + (void 0 === Ex ? "shaderPackUrl=" : `variants=${Ex.trim()}`))
```

#### 9. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L98-L101` → after: `L125-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L125-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L125-L127) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L98-L101)

```diff
-     function kf(ff, tf) {
-       const If = ff.getBoundingClientRect(),
-         bf = new DOMMatrixReadOnly(getComputedStyle(ff).transform).m41;
-       return If.width > 0 && tf.left < If.right - bf + af && tf.right > If.left - bf - af
+     function jx(xx) {
+       var Ex;
+       return (null !== (Ex = xx.get("variants")) && void 0 !== Ex ? Ex : "").split(",").find((xx => xx.trim().startsWith("liteShaderPack")))
```

#### 10. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L110-L121` → after: `L131-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L131-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L131-L150) · [Before (L110-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L110-L121)

```diff
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff,
-         If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         ef = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [Ef, df] = (0, bf.useState)(Kf), sf = (0, bf.useRef)(null);
-       return (0, bf.useLayoutEffect)((() => {
-         if (!ff) return;
-         const bf = new ResizeObserver((() => {
-           Of()
-         }));
-         bf.observe(ff), tf && tf !== ff && bf.observe(tf);
-         let Ef = [],
-           zf = null;
+       var Ex;
+       const Hx = xx.get("shaderPackUrl"),
+         Kx = null !== (Ex = xx.get("shaderPackMode")) && void 0 !== Ex ? Ex : "strict";
+       if (null === Hx) {
+         if (xx.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== xx.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
+       if (! function(xx) {
+           return "strict" === xx || "allow" === xx
+         }(Kx)) throw new Error(`Unknown shaderPackMode "${Kx}" - use strict or allow`);
+       const rx = jx(xx);
+       if (void 0 !== rx) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${rx.trim()}`);
+       return {
+         url: Hx,
+         mode: Kx
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L123-L128` → after: `L152-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L152-L167) · [Before (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L123-L128)

```diff
-         function wf(ff, tf, If) {
-           df((bf => bf.top === ff && bf.bottom === tf && bf.belowToasts === If ? bf : {
-             top: ff,
-             bottom: tf,
-             belowToasts: If
-           }))
+     function Gx(xx, Ex) {
+       var Hx, Kx, rx, vx;
+       const Bx = Ex.worldDistance;
+       if (null !== Bx) {
+         if ("worldgen" !== xx.xh.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${xx.name}'s world is ${xx.xh.type}`);
+         const [Ex, Hx] = Bx, [Kx, rx] = Sx, [vx, ox] = dx;
+         if (Ex < Kx || Ex > rx || Hx < vx || Hx > ox) throw new Error(`worldDistance=${Ex},${Hx} is outside the client's clamp (horizontal ${Kx}-${rx}, vertical ${vx}-${ox})`)
+       }
+       return "worldgen" !== xx.xh.type || null === Ex.worldSeed && null === Ex.worldCenter && null === Bx ? xx : {
+         ...xx,
+         xh: {
+           ...xx.xh,
+           seed: null !== (Hx = Ex.worldSeed) && void 0 !== Hx ? Hx : xx.xh.seed,
+           center: null !== (Kx = Ex.worldCenter) && void 0 !== Kx ? Kx : xx.xh.center,
+           horizontalDistance: null !== (rx = null === Bx || void 0 === Bx ? void 0 : Bx[0]) && void 0 !== rx ? rx : xx.xh.horizontalDistance,
+           verticalDistance: null !== (vx = null === Bx || void 0 === Bx ? void 0 : Bx[1]) && void 0 !== vx ? vx : xx.xh.verticalDistance
```

#### 12. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L445-L446` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L172-L176) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L445-L446)

```diff
-     function df(ff, tf) {
-       return Math.abs(Math.atan2(Math.sin(ff - tf), Math.cos(ff - tf)))
+     function ux(xx) {
+       if (null === xx) return null;
+       const Ex = Number(xx);
+       if (!Number.isInteger(Ex) || Ex <= 0) throw new Error(`Expected a positive integer, got "${xx}"`);
+       return Ex
```

#### 13. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L450` → after: `L180-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L180-L183) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L450)

```diff
-       return Math.max(0, Math.min(1, ff))
+       if (null === xx) return null;
+       const Ex = xx.split(",").map(Number);
+       if (3 !== Ex.length || Ex.some((xx => !Number.isFinite(xx)))) throw new Error(`Expected x,y,z, got "${xx}"`);
+       return [Ex[0], Ex[1], Ex[2]]
```

#### 14. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L453-L454` → after: `L186-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L186-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/252.js#L186-L194) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/252.js#L453-L454)

```diff
-     function Df(ff, tf) {
-       const If = ff.indexOf(tf); - 1 !== If && ff.splice(If, 1)
+     function Rx(xx) {
+       if (null === xx) return null;
+       const Ex = xx.split(",").map(Number);
+       if (2 !== Ex.length || Ex.some((xx => !Number.isInteger(xx) || xx <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${xx}"`);
+       return [Ex[0], Ex[1]]
+     }
+ 
+     function tx(xx) {
+       return null === xx || "" === xx ? null : "0" !== xx && "false" !== xx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/253.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/253.js#L2)

```diff
- export const ids = [253];
+ export const ids = [253, 254];
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/253.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/253.js#L4)

```diff
-   37411: (ff, tf, If) => {
+   37246: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L6-L29` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/253.js#L6-L7) · [Before (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/253.js#L6-L29)

```diff
-       MAX_BLOCK_ID: () => bf,
-       armourReductionOf: () => Gf,
-       clipSizeOf: () => Nf,
-       creativeAltNames: () => dt,
-       creativeCategoryOf: () => ft,
-       creativeItemCategories: () => Ef,
-       creativeItemCategoryIcons: () => af,
-       creativeItemIds: () => Hf,
-       descriptionOf: () => mf,
-       displayNameOf: () => yf,
-       dropsNothing: () => Mf,
-       enchantmentPerksOf: () => pf,
-       gunTypeOf: () => xf,
-       harvestsNullLevelOf: () => Wf,
-       isDevOnlyItem: () => et,
-       itemIsDisabled: () => nt,
- ... (8 more removed lines; see GitHub link above)
+       reportJsMainStall: () => ox,
+       resetJsMainStallReport: () => fx
```

#### 4. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L31-L51` → after: `L9-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L9-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/253.js#L9-L49) · [Before (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/253.js#L31-L51)

```diff
-     const bf = 8646,
-       ef = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       Lf = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       nf = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       Ef = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       af = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
-         materials: "Iron Bar",
- ... (5 more removed lines; see GitHub link above)
+     var Kx = Hx(37249),
+       rx = Hx(2225),
+       vx = Hx(37257);
+     let Bx = !1;
+ 
+     function ox(xx, Ex, Hx, ox) {
+       Bx || (Bx = !0, (0, rx.reportClientError)("wasm_load", (0, vx.d)(xx, Ex, Hx, ox, (0, vx.e)()), "JS-mainStall", !0, Kx.CAPPED_COUNTS_VISIT_CAP))
+     }
+ 
+     function fx() {
+       Bx = !1
+     }
+   },
+   37257: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => ox,
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L54-L58` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/253.js#L52) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/253.js#L54-L58)

```diff
-       let tf = null;
-       return If => {
-         var bf;
-         return tf ??= (0, sf.G)(ff, 10218), null !== (bf = tf[If]) && void 0 !== bf ? bf : 0
-       }
+       (0, Kx.reportClientError)("wasm_load", xx.message, xx.code)
```

#### 6. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L61-L201` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/253.js#L56-L59) · [Before (L61-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/253.js#L61-L201)

```diff
-     function uf(ff, tf, If) {
-       const bf = zf(ff);
-       let ef = null,
-         Lf = [];
-       return ff => {
-         const nf = bf(ff);
-         if (0 !== nf) return null === ef && (ef = tf.split(sf.x), Lf = new Array(ef.length)), Lf[nf - 1] ??= If(ef[nf - 1])
-       }
-     }
- 
-     function Xf(ff) {
-       return ff
-     }
- 
-     function of(ff) {
-       return ff === sf.g ? null : (0, sf.I)(ff)
- ... (125 more removed lines; see GitHub link above)
+     function Bx(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, Kx.MAX_ERRORS_PER_VISIT, {
+         context: rx
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L205-L207` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/253.js#L63-L65) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/253.js#L205-L207)

```diff
-       var ef;
-       const Lf = null !== (ef = Pf(ff)) && void 0 !== ef ? ef : 0;
-       return 0 !== (Lf & sf.e.DisabledInPublicLobbies) && tf || 0 !== (Lf & sf.e.DisabledInProduction) && !0 || !If || !bf && 0 !== (Lf & sf.e.DevOnly)
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, 1 / 0, {
+         context: rx
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L211-L225` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/253.js#L68-L71) · [Before (L211-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/253.js#L211-L225)

```diff
-     function dt() {
-       if (null === Et) {
-         const ff = nf.split(sf.x),
-           tf = new Map,
-           If = new sf.z(Lf);
-         let bf = 0,
-           ef = 0;
-         for (; !If.done;) {
-           bf += (0, sf.Q)(If.next());
-           const Lf = If.next();
-           tf.set(bf, Object.freeze(ff.slice(ef, ef + Lf))), ef += Lf
-         }
-         Et = tf
-       }
-       return Et
+     function fx(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, vx, {
+         context: rx
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/254.js#L4-L10) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/254.js#L4-L8)

```diff
-   39595: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => kf,
-       e: () => Kf,
-       g: () => Bf
+   37249: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       CAPPED_COUNTS_VISIT_CAP: () => vx,
+       reportCappedWasmFailure: () => fx,
+       reportUncappedWasmFailure: () => ox,
+       reportWasmCrash: () => rx,
+       reportWasmFailure: () => Bx
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L10-L30` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/254.js#L12) · [Before (L10-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/254.js#L10-L30)

```diff
-     var bf = If(39580),
-       ef = If(5785),
-       Lf = If(39602),
-       nf = If(5793);
-     const Ef = new(If(39610).d)(new URL(If.p + If.u(44), If.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var af = If(1128),
-       df = If(99);
-     const sf = 3e4,
-       Df = 1e4;
-     let zf = null,
-       uf = !1,
-       Xf = 0;
-     const of = new Map;
- ... (5 more removed lines; see GitHub link above)
+     var Kx = Hx(2225);
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L33-L38` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/254.js#L15) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/254.js#L33-L38)

```diff
-       var tf;
-       uf || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ff}`), uf = !0, null === (tf = zf) || void 0 === tf || tf.then((ff => {
-         ff.terminate()
-       }), (() => {})), zf = null;
-       for (const If of of.values()) If("failed");
-       of.clear()
+       (0, Kx.reportClientError)("wasm_load", xx.message, xx.code)
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L41-L88` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/254.js#L19-L22) · [Before (L41-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/254.js#L41-L88)

```diff
-     function Jf() {
-       return zf ??= (async () => {
-         const ff = await async function() {
-           return await Ef.ready(), Ef.start()
-         }(), tf = new Promise(((tf, If) => {
-           ff.onmessage = If => {
-             var bf;
-             let {
-               data: ef
-             } = If;
-             "started" !== ef.type ? "failed" !== ef.type ? (null === (bf = of.get(ef.id)) || void 0 === bf || bf(ef.url), of.delete(ef.id)) : Uf(`failed a picture (${ef.message})`) : tf(ff)
-           }, ff.onerror = ff => {
-             ff.preventDefault();
-             const tf = ff.message || "its script did not load or run";
-             Uf(`stopped (${tf})`), If(new Error(tf))
-           }
- ... (32 more removed lines; see GitHub link above)
+     function Bx(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, Kx.MAX_ERRORS_PER_VISIT, {
+         context: rx
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L92-L187` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/254.js#L26-L28) · [Before (L92-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/254.js#L92-L187)

```diff
-       return new Promise((Lf => {
-         let Ef = !1;
-         const sf = ef => {
-           (0, bf.c)((() => {
-             if (!tf() || !ff.isConnected) return void Lf();
-             const bf = kf(ff),
-               zf = lf(bf);
-             if (null === zf) return void Lf();
-             if ("ls" === If.wanted(zf.height)) return If.ls(), void Lf();
-             const rf = (0, nf.n)(),
-               Kf = () => {
-                 ef > 1 && tf() ? sf(ef - 1) : Lf()
-               },
-               Qf = ff => {
-                 const tf = performance.now();
-                 If.taken(ff, zf.height, rf), Of(Tf.keep, tf)
- ... (80 more removed lines; see GitHub link above)
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, 1 / 0, {
+         context: rx
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L190-L594` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/254.js#L31-L34) · [Before (L190-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/254.js#L190-L594)

```diff
-     function lf(ff) {
-       let {
-         width: tf,
-         height: If
-       } = ff;
-       if (tf <= 0 || If <= 0) return null;
-       const bf = Math.min(1, rf / If);
-       return {
-         width: Math.max(1, Math.round(tf * bf)),
-         height: Math.max(1, Math.round(If * bf))
-       }
-     }
- 
-     function Bf(ff) {
-       const tf = lf(ff);
-       if (null === tf) return null;
- ... (389 more removed lines; see GitHub link above)
+     function fx(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, vx, {
+         context: rx
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L4-L6)

```diff
-   40238: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => Lf
+   37328: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       coreDevTools: () => rx,
+       devTools: () => vx
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L8-L78` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L9-L22) · [Before (L8-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L8-L78)

```diff
-     var bf = If(77),
-       ef = If(5132);
- 
-     function Lf(ff, tf, If) {
-       const Lf = (0, bf.useRef)(null),
-         {
-           width: nf,
-           height: Ef
-         } = (0, ef.b)(ff);
-       (0, bf.useEffect)((() => {
-         const If = tf(ff.current);
-         return Lf.current = If, () => {
-           If.close(), Lf.current = null
-         }
-       }), [ff, tf]), (0, bf.useEffect)((() => {
-         nf <= 0 || Ef <= 0 || Lf.current.resize(nf, Ef)
- ... (55 more removed lines; see GitHub link above)
+     var Kx = Hx(1520);
+     const rx = {
+       tools: Hx(37331).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L80-L233` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L24) · [Before (L80-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L80-L233)

```diff
-     }
-     const Ef = nf([0, 0, 0], [0, 0, 0], .07),
-       af = (0, ef.c)((0, bf.e)(Ef), "mobIdle"),
-       df = nf([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       sf = nf([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       Df = (0, ef.c)((0, bf.e)(df), "gunReady"),
-       zf = (0, ef.c)((0, bf.e)(sf), "gunAimed")
-   },
-   37471: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Lf
-     });
-     const bf = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
- ... (138 more removed lines; see GitHub link above)
+     };
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L236` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L27) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L236)

```diff
-         this.host = null, this.makeDefault = null
+         this.host = rx
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L239` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L30) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L239)

```diff
-         this.host = ff
+         this.host = null !== xx && void 0 !== xx ? xx : rx
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L241-L242` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L32-L33) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L241-L242)

```diff
-       setDefaultHost(ff) {
-         this.makeDefault = ff
+       supports(xx) {
+         return this.host.tools.has(xx)
```

#### 7. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L244-L249` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L35-L36) · [Before (L244-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L244-L249)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       downloadScene(xx, Ex) {
+         return this.host.downloadScene(xx, Ex)
```

#### 8. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L251-L252` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L38-L39) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L251-L252)

```diff
-       openMob(ff) {
-         return new Ef(this.current().openMob(ff))
+       setAmbientLightIntensity(xx) {
+         return this.host.setAmbientLightIntensity(xx)
```

#### 9. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L254-L255` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L41-L42) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L254-L255)

```diff
-       openPet(ff) {
-         return new Ef(this.current().openPet(ff))
+       capturePhoto(xx, Ex, Hx) {
+         return this.host.capturePhoto(xx, Ex, Hx)
```

#### 10. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L257-L258` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L44-L45) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L257-L258)

```diff
-       openMobLineup(ff) {
-         return new Ef(this.current().openMobLineup(ff))
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 11. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L260-L365` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/255.js#L47-L49) · [Before (L260-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/255.js#L260-L365)

```diff
-       client() {
-         return this.current().client
-       }
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
-       }
-       openCharacter(ff, tf) {
-         return new af(this.current().openCharacter(ff, tf))
-       }
-     }
-   },
-   37459: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => bf.b,
-       c: () => nf,
-       e: () => bf.d
- ... (90 more removed lines; see GitHub link above)
+     };
+     (0, Kx.P)((() => {
+       vx.setHost(rx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [256];
+ export const ids = [255, 256];
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L122` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L4) · [Before (L4-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L4-L122)

```diff
-   66667: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       MobPreview: () => Df
-     });
-     var bf = If(77),
-       ef = If(1293),
-       Lf = If.n(ef),
-       nf = If(40238),
-       Ef = If(37459),
-       af = If(40216),
-       df = If(1474);
- 
-     function sf(ff) {
-       return Ef.e.openMob(ff)
-     }
-     const Df = (0, bf.memo)((function(ff) {
- ... (103 more removed lines; see GitHub link above)
+   37331: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L127-L130` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L17-L19) · [Before (L127-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L127-L130)

```diff
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
+       tools: Hx(37331).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L132-L135` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L21-L22) · [Before (L132-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L132-L135)

```diff
-       ef = {
-         ...bf,
-         radius: 33,
-         target: [0, 3.9, 0]
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L137-L143` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L24-L28) · [Before (L137-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L137-L143)

```diff
-       Lf = {
-         player: bf,
-         store: ef,
-         showcase: {
-           ...ef,
-           target: [0, 1.9, 0]
-         }
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L145-L251` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L30) · [Before (L145-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L145-L251)

```diff
-   },
-   37467: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => Lf,
-       d: () => df
-     });
-     var bf = If(1903),
-       ef = If(37471);
- 
-     function Lf(ff) {
-       var tf;
-       return {
-         ...ef.e.store,
-         yaw: ef.e.store.yaw + (null !== (tf = bf.b[ff].previewYaw) && void 0 !== tf ? tf : 0)
-       }
-     }
- ... (91 more removed lines; see GitHub link above)
+     };
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L254` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L33) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L254)

```diff
-         this.host = null, this.makeDefault = null
+         this.host = rx
```

#### 8. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L257` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L36) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L257)

```diff
-         this.host = ff
+         this.host = null !== xx && void 0 !== xx ? xx : rx
```

#### 9. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L259-L260` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L38-L39) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L259-L260)

```diff
-       setDefaultHost(ff) {
-         this.makeDefault = ff
+       supports(xx) {
+         return this.host.tools.has(xx)
```

#### 10. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L262-L267` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L41-L42) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L262-L267)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       downloadScene(xx, Ex) {
+         return this.host.downloadScene(xx, Ex)
```

#### 11. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L269-L270` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L44-L45) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L269-L270)

```diff
-       openMob(ff) {
-         return new Ef(this.current().openMob(ff))
+       setAmbientLightIntensity(xx) {
+         return this.host.setAmbientLightIntensity(xx)
```

#### 12. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L272-L273` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L47-L48) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L272-L273)

```diff
-       openPet(ff) {
-         return new Ef(this.current().openPet(ff))
+       capturePhoto(xx, Ex, Hx) {
+         return this.host.capturePhoto(xx, Ex, Hx)
```

#### 13. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L275-L276` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L50-L51) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L275-L276)

```diff
-       openMobLineup(ff) {
-         return new Ef(this.current().openMobLineup(ff))
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 14. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L278-L327` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/256.js#L53-L56) · [Before (L278-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/256.js#L278-L327)

```diff
-       client() {
-         return this.current().client
-       }
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
-       }
-       openCharacter(ff, tf) {
-         return new af(this.current().openCharacter(ff, tf))
-       }
-     }
-   },
-   37459: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => bf.b,
-       c: () => nf,
-       e: () => bf.d
- ... (34 more removed lines; see GitHub link above)
+     };
+     (0, Kx.P)((() => {
+       vx.setHost(rx)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L4)

```diff
-   53212: (ff, tf, If) => {
+   40274: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L6)

```diff
-       CharacterPreview: () => wf
+       isMoreOptionsInFooter: () => Wx,
+       isOnboardingShort: () => ix,
+       showOnboardingPopup: () => zx
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L8-L17` → after: `L10-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L10-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L10-L81) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L8-L17)

```diff
-     var bf = If(77),
-       ef = If(5132),
-       Lf = If(755),
-       nf = If(4240),
-       Ef = If(37471),
-       af = If(37459),
-       df = If(5085),
-       sf = If(4534),
-       Df = If(1494),
-       zf = If(1474);
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(1391),
+       ox = Hx(1499),
+       fx = Hx(1662),
+       cx = Hx(2706),
+       Tx = Hx(1772),
+       px = Hx(1505),
+       hx = Hx(1124),
+       Px = Hx(6189),
+       Zx = Hx(1891),
+       jx = Hx(468),
+       Yx = Hx(1884),
+       Sx = Hx(3058),
+       dx = Hx(1331),
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L21-L22` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L89-L92) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L21-L22)

```diff
-         framing: bf,
-         owner: ef
+         label: Ex,
+         colours: Hx,
+         picked: Kx,
+         onPick: rx
```

#### 5. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L24-L33` → after: `L94-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L94-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L94-L485) · [Before (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L24-L33)

```diff
-       try {
-         (0, Df.logClientErrorFromEveryPage)(tf, {
-           site: "characterPreview",
-           step: ff,
-           framing: bf,
-           owner: ef,
-           client: af.e.client()
-         })
-       } catch (Lf) {
-         console.warn("Failed to log the character preview's failure", Lf)
+       const {
+         t: ox
+       } = (0, Bx.J)();
+       return (0, Ax.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, Ax.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: Ex
+         }), (0, Ax.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": Ex,
+           children: Hx.map(((xx, Ex) => {
+             let {
+               rbg: Hx,
+               index: Bx
+ ... (376 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L36-L37` → after: `L488-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L488-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L488-L526) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L36-L37)

```diff
-     let Xf = null;
-     const of = [], Cf = .6 * Math.PI, wf = (0, bf.memo)((0, bf.forwardRef)((function(ff, tf) {
+ 
+     function Wx(xx) {
+       return xx < 500
+     }
+ 
+     function ix(xx) {
+       return xx < 320
+     }
+ 
+     function zx() {
+       const xx = {
+           finished: !1,
+           signIn: !1
+         },
+         Ex = {
+           press: null
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L39-L48` → after: `L528-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L528-L529) · [Before (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L39-L48)

```diff
-         onReady: If,
-         onDrawn: Df,
-         onSetupFailed: wf,
-         owner: Uf = "other",
-         framing: Jf = "player",
-         forcedCosmetics: rf,
-         uc: Tf,
-         emotePlaySeq: Of,
-         turntableFromYaw: kf = null,
-         nametag: Kf
+         onFinish: Ex,
+         doneRef: Hx
```

#### 8. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L50-L61` → after: `L531-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L531-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L531-L536) · [Before (L50-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L50-L61)

```diff
-       const lf = (0, bf.useRef)(null),
-         {
-           width: Bf,
-           height: Qf
-         } = (0, ef.b)(lf),
-         Yf = (0, bf.useRef)({
-           width: Bf,
-           height: Qf
-         });
-       Yf.current = {
-         width: Bf,
-         height: Qf
+       const {
+         t: rx
+       } = (0, Bx.J)(), [fx, cx] = (0, Kx.useState)(!1), Zx = (0, Kx.useRef)(!1), jx = Ox((() => {
+         Ex(Zx.current)
+       })), Yx = xx => {
+         Zx.current = xx, cx(xx), jx.submit()
```

#### 9. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L63-L81` → after: `L538-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L538-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L538-L544) · [Before (L63-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L63-L81)

```diff
-       const Af = (0, bf.useRef)(null),
-         Sf = (0, bf.useRef)({}),
-         Vf = (0, bf.useRef)({}),
-         [jf, Rf] = (0, bf.useState)(!1),
-         Pf = (0, bf.useRef)(If);
-       Pf.current = If;
-       const yf = (0, bf.useRef)(Df);
-       yf.current = Df;
-       const mf = (0, bf.useRef)(wf);
-       mf.current = wf;
-       const hf = (0, bf.useRef)(null),
-         vf = (0, bf.useRef)(!1),
-         Nf = (0, bf.useRef)(Kf);
-       Nf.current = Kf;
-       const Gf = (0, bf.useRef)(0),
-         Zf = (0, bf.useRef)(!1),
- ... (3 more removed lines; see GitHub link above)
+       (0, Kx.useEffect)((() => {
+         !jx.busy && fx && cx(!1)
+       }), [jx.busy, fx]);
+       const Sx = jx.busy ? fx ? "signIn" : "done" : null,
+         dx = xx => ({
+           loading: Sx === xx,
+           disabled: !jx.ready || null !== Sx && Sx !== xx
```

#### 10. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L83-L97` → after: `L546-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L546-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L546-L555) · [Before (L83-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L83-L97)

```diff
-         Mf = (0, bf.useCallback)((() => {
-           const ff = Af.current;
-           if (!ff || !yf.current || vf.current || !Zf.current) return;
-           const tf = {};
-           hf.current = tf, queueMicrotask((() => {
-             if (hf.current !== tf) return;
-             const If = Promise.all(Lf.t.map((tf => ff.untilDrawn(tf)))).then((() => !0), (tf => (console.error("Failed to draw the character preview", tf), Af.current === ff && ff.isReady() && uf("draw", tf, xf.current), !1))),
-               bf = new Promise((ff => {
-                 setTimeout((() => {
-                   ff(!1)
-                 }), 1e4)
-               }));
-             Promise.race([If, bf]).then((If => {
-               const bf = yf.current;
-               Af.current === ff && hf.current === tf && !vf.current && bf && (vf.current = !0, bf(If))
+         Gx = jx.ready && !jx.busy ? () => {
+           Yx(!1)
+         } : null,
+         ux = function() {
+           const xx = "one_screen_signin" === Ix.d.onboarding_popup_v1 && (0, lx.isMobileApp)(),
+             [Ex, Hx] = (0, Kx.useState)(!1),
+             rx = (0, ax.b)();
+           (0, Kx.useEffect)((() => {
+             xx && (0, yx.h)().then((xx => {
+               rx.current && Hx(xx)
```

#### 11. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L100-L104` → after: `L586-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L586-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L586-L593) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L100-L104)

```diff
-         }), []);
-       return (0, bf.useImperativeHandle)(tf, (() => {
-         const ff = (ff, tf) => {
-           var If;
-           (Sf.current[ff] = tf, null !== rf && void 0 !== rf && rf[ff]) || (null === (If = Af.current) || void 0 === If || If.setCosmetic(ff, tf), Mf())
+         }), [xx]), xx && Ex
+       }(jx.hadFocus), Dx = (0, Kx.useRef)(null);
+       (0, Kx.useLayoutEffect)((() => {
+         wx && Dx.current && (Dx.current.scrollTop = 0)
+       }), [wx]);
+       const Fx = (0, hx.o)(((xx, Ex) => Wx(Ex))) || wx,
+         Xx = () => {
+           nx(!bx)
```

#### 12. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L106-L243` → after: `L595-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L595-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L595-L634) · [Before (L106-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L106-L243)

```diff
-         return {
-           updateCosmetic: ff,
-           setAllCosmetics(tf) {
-             for (const bf of Lf.t) {
-               var If;
-               ff(bf, null !== (If = tf[bf]) && void 0 !== If ? If : (0, nf.c)(bf))
-             }
-           },
-           isReady() {
-             var ff, tf;
-             return null !== (ff = null === (tf = Af.current) || void 0 === tf ? void 0 : tf.isReady()) && void 0 !== ff && ff
-           },
-           resetCamera() {
-             var ff;
-             null === (ff = Af.current) || void 0 === ff || ff.resetCamera()
-           },
- ... (122 more removed lines; see GitHub link above)
+       return (0, Kx.useEffect)((() => {
+         (0, Px.t)()
+       }), []), (0, Ax.jsxs)("div", {
+         className: vx()("Onboarding", {
+           OnboardingShort: wx
+         }),
+         children: [(0, Ax.jsx)(px.e, {
+           children: rx("homePage:onboardingTitle")
+         }), (0, Ax.jsxs)("div", {
+           className: "OnboardingBody",
+           ref: Dx,
+           children: [jx.field, (0, Ax.jsx)(Vx, {
+             moreOptions: bx,
+             onToggleMoreOptions: Xx,
+             moreOptionsBelowPresets: !Fx
+           })]
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L245` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L636) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L245)

```diff
-   37471: (ff, tf, If) => {
+   37602: (xx, Ex, Hx) => {
```

#### 14. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L274-L281` → after: `L640-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L640-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L640-L644) · [Before (L274-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L274-L281)

```diff
-     var bf = If(1903),
-       ef = If(37471);
- 
-     function Lf(ff) {
-       var tf;
-       return {
-         ...ef.e.store,
-         yaw: ef.e.store.yaw + (null !== (tf = bf.b[ff].previewYaw) && void 0 !== tf ? tf : 0)
+     var Kx = Hx(2437),
+       rx = Hx(1834);
+     const vx = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
```

#### 15. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L283-L293` → after: `L646-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L646-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L646-L669) · [Before (L283-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L283-L293)

```diff
-     }
- 
-     function nf(ff, tf) {
-       ff instanceof Promise ? ff.then(tf).catch((ff => {
-         console.error("Couldn't open the preview", ff)
-       })) : tf(ff)
-     }
-     class Ef {
-       constructor(ff) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, nf(ff, (ff => {
-           this.closed ? ff.close() : (this.opened = ff, null !== this.size && ff.resize(this.size.width, this.size.height), null !== this.view && ff.show(this.view))
+       save(xx, Ex) {
+         xx !== this.userContext && this.sendHeld(), this.userContext = xx;
+         for (const [Kx, rx] of Ex) this.pending.set(Kx, rx);
+         if (null !== this.timer) return;
+         const Hx = this.lastSentAt + 1100 - Date.now();
+         Hx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Hx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+       send(xx) {
+         const Ex = Array.from(this.pending, (xx => {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L296-L298` → after: `L672-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L672-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L672-L727) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L296-L298)

```diff
-       show(ff) {
-         var tf;
-         this.view = ff, null === (tf = this.opened) || void 0 === tf || tf.show(ff)
+     };
+ 
+     function Bx(xx, Ex) {
+       for (const [Hx, Kx] of Ex) xx.setPlayerCosmetics(Hx, Kx);
+       if (null === Kx.gameBridge.latest("connectedGame").websocketUrl) vx.save(xx, Ex);
+       else
+         for (const [Hx, rx] of Ex) Kx.gameBridge.send("updateMyCosmetic", {
+           nH: Hx,
+           wH: rx
+         })
+     }
+   },
+   37337: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => dx,
+       i: () => cx,
+ ... (40 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L300-L305` → after: `L729-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L729-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L729-L762) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L300-L305)

```diff
-       resize(ff, tf) {
-         var If;
-         this.size = {
-           width: ff,
-           height: tf
-         }, null === (If = this.opened) || void 0 === If || If.resize(ff, tf)
+     }
+     async function Zx(xx) {
+       const Ex = await px(xx, "/index/name/random", {});
+       return hx(Ex) ? Ex : "err" in Ex ? Px(Ex.err) : (xx.setPlayerName(Ex.name), {
+         outcome: "changed",
+         name: Ex.name
+       })
+     }
+     async function jx(xx, Ex) {
+       const Hx = await px(xx, "/index/name/update", {
+         name: Ex
+       });
+       return hx(Hx) ? Hx : "err" in Hx ? Px(Hx.err) : Hx.nameExists ? {
+         outcome: "taken"
+       } : (xx.setPlayerName(Ex), {
+         outcome: "changed",
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L307-L309` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/257.js#L764-L765) · [Before (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/257.js#L307-L309)

```diff
-       close() {
-         var ff;
-         this.closed = !0, null === (ff = this.opened) || void 0 === ff || ff.close(), this.opened = null
+       return {
+         outcome: "taken"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L4-L6)

```diff
-   40104: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       GiftOpening: () => dt
+   37380: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => EE,
+       d: () => tE,
+       h: () => lE,
+       l: () => IE,
+       m: () => UE,
+       n: () => dE,
+       o: () => aE,
+       q: () => RE,
+       s: () => bE,
+       v: () => yE,
+       w: () => AE
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L8-L27` → after: `L18-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L18-L54) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L8-L27)

```diff
-     var bf = If(77),
-       ef = If(1293),
-       Lf = If.n(ef),
-       nf = If(1379),
-       Ef = If(22),
-       af = If(1799),
-       df = If(37471),
-       sf = If(6271),
-       Df = If(1768),
-       zf = If(1686),
-       uf = If(3920),
-       Xf = If(4458),
-       of = If(3914),
-       Cf = If(1299),
-       wf = If(5433),
-       Uf = If(1474);
- ... (4 more removed lines; see GitHub link above)
+     var Kx = Hx(911),
+       rx = Hx(25),
+       vx = Hx(113),
+       Bx = Hx(1987),
+       ox = Hx(6368),
+       fx = Hx(5400),
+       cx = Hx(5408),
+       Tx = Hx(5526),
+       px = Hx(5517),
+       hx = Hx(42);
+     const {
+       windows: Px,
+       target: Zx,
+       stepDown: jx,
+       stepUp: Yx,
+       noGain: Sx,
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L29-L36` → after: `L56-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L56-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L56-L61) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L29-L36)

```diff
-     function rf(ff) {
-       let {
-         wrap: tf,
-         className: If,
-         rootRef: bf,
-         bodyRef: ef,
-         lidRef: nf,
-         seamRef: Ef
+     function bx(xx, Ex, Hx) {
+       const {
+         fast: Kx,
+         masked: rx,
+         longFrame: vx,
+         paced: Bx
```

#### 4. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L38-L93` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L63) · [Before (L38-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L38-L93)

```diff
-       const af = Jf[tf];
-       return (0, Uf.jsxs)("div", {
-         className: Lf()("GiftBox", `GiftBoxWrap_${tf}`, If),
-         ref: bf,
-         children: [(0, Uf.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, Uf.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: ef,
-           children: [(0, Uf.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, Uf.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [af && (0, Uf.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: af
- ... (40 more removed lines; see GitHub link above)
+       return !vx && (Kx && !Bx || Ex) ? rx && !Hx ? "hold" : "rise" : rx ? xx.dropping ? "break" : "hold" : (vx ? Kx || Ex : Kx && !Hx) ? "hold" : "break"
```

#### 5. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L95-L97` → after: `L65-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L65-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L65-L339) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L95-L97)

```diff
-     var Tf = If(6085),
-       Of = If(4593),
-       kf = If(3737);
+     const Qx = Px.windowMs,
+       nx = Px.settleMs,
+       wx = Px.graceMs,
+       Dx = Px.minIntervals,
+       Fx = 1e3 * Dx / Qx,
+       Xx = Math.floor(1e4 / Qx),
+       qx = Sx.backoffMs,
+       gx = Sx.maxMs;
+     class Vx {
+       constructor(xx, Ex) {
+         let {
+           lowest: Hx,
+           startStep: Kx = 0,
+           noGain: rx = null,
+           storesNoGain: vx = !0,
+           upWait: Bx = null,
+ ... (259 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L99-L109` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L341-L342) · [Before (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L99-L109)

```diff
-     function Kf(ff, tf) {
-       const [If] = tf.cosmeticPacks;
-       return void 0 !== If ? (0, kf.j)(If) : tf.superDays > 0 ? ff("paymentHistory:superRankDays", {
-         count: tf.superDays
-       }) : tf.hyperDays > 0 ? ff("paymentHistory:hyperRankDays", {
-         count: tf.hyperDays
-       }) : void 0 !== tf.seasonPassLevel ? ff("paymentHistory:seasonPassLevel", {
-         level: tf.seasonPassLevel
-       }) : ff("paymentHistory:premiumCurrency", {
-         count: tf.premiumCurrency
-       })
+     function mx() {
+       return (0, fx.F)(rx.d.get("clientEscMenuOptions").pixelScale) * (0, fx.A)()
```

#### 7. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L112-L120` → after: `L345-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L345-L351) · [Before (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L112-L120)

```diff
-     function lf(ff) {
-       var tf, If;
-       const {
-         t: bf
-       } = (0, nf.B)(), ef = (0, Of.g)(null !== (tf = ff.message) && void 0 !== tf ? tf : "");
-       return null === ef ? null : bf(ef.key, {
-         name: ff.recipientName,
-         tier: null !== (If = ff.tierLabel) && void 0 !== If ? If : ""
-       })
+     function Lx() {
+       const xx = mx(),
+         Ex = (0, fx.o)(xx);
+       return (0, px.d)() ? function(xx, Ex) {
+         const Hx = cE(xx, Ex) + 1;
+         return xx.slice(Hx < xx.length ? Hx : 0)
+       }(Ex, xx) : null === (0, px.i)() ? Ex : Ex.slice(cE(Ex, xx))
```

#### 8. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L123-L145` → after: `L355-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L355-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L355-L375) · [Before (L123-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L123-L145)

```diff
-     function Bf(ff) {
-       let {
-         gift: tf,
-         shown: If
-       } = ff;
-       const {
-         t: bf
-       } = (0, nf.B)(), ef = lf(tf);
-       return (0, Uf.jsxs)("div", {
-         className: Lf()("GiftOpeningCard", {
-           GiftOpeningCardShown: If
-         }),
-         children: [(0, Uf.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: Kf(bf, tf.items)
-         }), null !== ef && (0, Uf.jsx)("div", {
- ... (7 more removed lines; see GitHub link above)
+     function Wx() {
+       if (null === Ox) {
+         const xx = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: Ex,
+             weakKeepShare: Hx
+           } = cx.c.probe;
+         if (null === xx) Ox = {
+           share: (0, Tx.i)() ? Hx : 0,
+           byUrl: !1
+         };
+         else {
+           const Kx = Number(xx),
+             rx = 1 === Kx ? (0, lx.f)() ? Hx : Ex : Kx > .5 && Kx < 1 ? Kx : 0;
+           0 !== Kx && 0 === rx && console.warn(`?stepProbe=${xx} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Ox = {
+             share: rx,
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L148-L156` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L378-L379) · [Before (L148-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L148-L156)

```diff
-     function Qf(ff) {
-       let {
-         gift: tf
-       } = ff;
-       const If = lf(tf);
-       return null === If ? null : (0, Uf.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${If}"`
-       })
+     function ix() {
+       return Wx().share
```

#### 10. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L159-L199` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L382-L383) · [Before (L159-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L159-L199)

```diff
-     function Yf(ff) {
-       let {
-         gift: tf,
-         preview: If,
-         analyticsValue: bf,
-         onReplay: ef,
-         onClose: Lf
-       } = ff;
-       const {
-         t: df
-       } = (0, nf.B)(), {
-         gameState: sf
-       } = (0, Ef.m)(["gameState"]), uf = !If && tf.items.cosmeticPacks.length > 0 && !(0, Ef.d)(sf);
-       return (0, Uf.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [If && (0, Uf.jsxs)(Df.i, {
- ... (25 more removed lines; see GitHub link above)
+     function zx() {
+       return Wx().byUrl ? Mx : kx
```

#### 11. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L219-L220` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L386-L388) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L219-L220)

```diff
-     function Rf(ff, tf) {
-       return "sting" === ff ? Sf[tf] : Vf[ff]
+     function Nx() {
+       const xx = hx.j.getItem(zx());
+       return "object" !== typeof xx || null === xx || "string" !== typeof xx.gpu ? null : xx
```

#### 12. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L223-L228` → after: `L391-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L391-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L391-L395) · [Before (L223-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L223-L228)

```diff
-     function Pf(ff, tf) {
-       let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         Af.c.play(Rf(ff, tf), jf[ff]).rate(Math.pow(2, 2 * If / 12))
-       } catch (bf) {
-         console.warn("[gift-opening] a sound failed to play", bf)
+     function Cx(xx) {
+       return {
+         untilEpochMs: Date.now() + (xx.untilMs - performance.now()),
+         backoffMs: xx.backoffMs,
+         fps: xx.fps
```

#### 13. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L231-L550` → after: `L398-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L398-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L398-L403) · [Before (L231-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L231-L550)

```diff
-     const yf = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class mf {
-       constructor(ff, tf) {
-         this.parts = ff, this.options = tf, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(ff) {
-         this.phase = ff, this.options.onPhase(ff)
-       }
-       at(ff, tf) {
-         this.timers.push(setTimeout(tf, ff))
-       }
-       animate(ff, tf, If) {
-         this.animations.push(ff.animate(tf, {
-           fill: "forwards",
-           ...If
-         }))
- ... (304 more removed lines; see GitHub link above)
+ 
+     function sx(xx) {
+       return void 0 === xx || "number" !== typeof xx.fps ? null : {
+         untilMs: performance.now() + (xx.untilEpochMs - Date.now()),
+         backoffMs: xx.backoffMs,
+         fps: xx.fps
```

#### 14. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L553-L596` → after: `L406-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L406-L411) · [Before (L553-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L553-L596)

```diff
-     var hf = If(4599);
-     const vf = {
-       2: 500,
-       3: 1200
-     };
-     const Nf = {
-       1: {
-         arriveMs: 450,
-         wobbles: [5, 9],
-         chargeMs: 500,
-         hitStopMs: 80,
-         revealAt: 700,
-         cardAt: 1050,
-         buttonsAt: 2400,
-         burstParticles: 50,
-         flashAlpha: .25,
- ... (28 more removed lines; see GitHub link above)
+     let xE = null;
+ 
+     function EE() {
+       if (null === xE) {
+         const xx = new URLSearchParams(window.location.search).get("msaa");
+         xE = rx.d.get("clientEscMenuOptions").antiAliasing && ("0" === xx || "1" !== xx && !(0, ox.e)("antiAliasing") && (0, lx.f)())
```

#### 15. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L598` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L413-L414) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L598)

```diff
-     };
+       return xE
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L601-L605` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L417-L418) · [Before (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L601-L605)

```diff
-       const tf = Nf[ff];
-       return {
-         ...tf,
-         burstAt: tf.chargeMs + tf.hitStopMs
-       }
+       const Ex = "number" === typeof xx ? Date.now() - xx : -1;
+       return Ex >= 0 && Ex < Jx
```

#### 17. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L607-L611` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L420) · [Before (L607-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L607-L611)

```diff
-     const Zf = {
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
-     };
+     let KE = null;
```

#### 18. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L613-L619` → after: `L422-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L422-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L422-L445) · [Before (L613-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L613-L619)

```diff
-     function xf(ff, tf, If) {
-       const bf = document.createElement("canvas"),
-         ef = Math.ceil(ff * tf);
-       bf.width = ef, bf.height = ef;
-       const Lf = bf.getContext("2d");
-       return Lf && If(Lf, ef), {
-         image: bf
+     function rE() {
+       return KE ??= (0, vx.getDeviceDefaultPixelScale)(), vE(KE)
+     }
+ 
+     function vE(xx) {
+       const Ex = rx.d.get("clientEscMenuOptions");
+       return Ex.pixelSmoothing && !(0, ox.e)("pixelScale") && Ex.pixelScale === xx
+     }
+     let BE = null,
+       oE = 0;
+ 
+     function fE() {
+       if (null === BE || oE !== mx()) {
+         var xx;
+         oE = mx();
+         const Ex = Number(null !== (xx = new URLSearchParams(window.location.search).get(ex)) && void 0 !== xx ? xx : ""),
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L624-L626` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L451) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L624-L626)

```diff
-       return xf(16, tf, ((tf, If) => {
-         tf.fillStyle = ff, tf.fillRect(.3 * If, 0, .4 * If, If)
-       }))
+       return (0, fx.w)(xx, (0, fx.y)(Ex))
```

#### 20. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L630-L632` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L455-L456) · [Before (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L630-L632)

```diff
-       return xf(14, If, ((If, bf) => {
-         If.fillStyle = tf, If.fillRect(0, 0, bf, bf), If.fillStyle = ff, If.fillRect(0, 0, bf, .35 * bf)
-       }))
+       const Kx = xx.length - 1;
+       return !(0, vx.isMobile)() || ix() > 0 && ((0, lx.f)() || (0, Tx.i)()) ? Kx : Math.min(Kx, Math.max(Hx, cE(xx, Ex) + cx.c.pixels.mobileRungsBelowStart))
```

#### 21. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L636-L645` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L460-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L460-L465) · [Before (L636-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L636-L645)

```diff
-       return xf(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, tf, ((tf, If) => {
-         const bf = If / 2;
-         tf.fillStyle = ff, tf.beginPath();
-         for (let ff = 0; ff < 10; ff++) {
-           const If = ff % 2 === 0 ? bf : .45 * bf,
-             ef = -Math.PI / 2 + ff * Math.PI / 5;
-           tf.lineTo(bf + Math.cos(ef) * If, bf + Math.sin(ef) * If)
-         }
-         tf.closePath(), tf.fill()
-       }))
+       var Hx;
+       const Kx = Ex.indexOf(null !== (Hx = xx.failedUpN) && void 0 !== Hx ? Hx : -1);
+       return Kx >= 0 && HE(xx.failedUpAt) ? {
+         step: Kx,
+         untilMs: performance.now() + cx.c.stepUp.failWaitsMs[0]
+       } : null
```

#### 22. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L648-L652` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L472-L473) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L648-L652)

```diff
-     function gf(ff, tf) {
-       return xf(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, tf, ((tf, If) => {
-         const bf = tf.createRadialGradient(If / 2, If / 2, 0, If / 2, If / 2, If / 2);
-         bf.addColorStop(0, "rgba(255,255,255,1)"), bf.addColorStop(.25, ff), bf.addColorStop(1, "rgba(0,0,0,0)"), tf.fillStyle = bf, tf.fillRect(0, 0, If, If)
-       }))
+     function YE() {
+       for (const xx of jE) xx()
```

#### 23. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L699-L701` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L476-L477) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L699-L701)

```diff
-     function Hf(ff) {
-       let [tf, If] = ff;
-       return tf + Math.random() * (If - tf)
+     function SE() {
+       return PE ? null : (DE(), null === hE ? (null !== KE || null !== (0, vx.peekGpuVendor)() ? rE() : vE(1)) ? fE() : null : rE() ? hE.currentStep() : null)
```

#### 24. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L704-L705` → after: `L480-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L480-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L480-L485) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L704-L705)

```diff
-     function ft(ff) {
-       return ff[Math.floor(Math.random() * ff.length)]
+     function dE() {
+       const xx = SE();
+       if (null === xx) return null;
+       const Ex = Lx(),
+         Hx = Ex[Math.min(xx, Ex.length - 1)];
+       return Hx === GE() ? null : Hx
```

#### 25. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L707-L885` → after: `L487-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L487-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L487-L509) · [Before (L707-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L707-L885)

```diff
-     class tt {
-       constructor(ff, tf) {
-         var If, bf, ef;
-         this.canvas = ff, this.options = tf, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const tf = Math.min(ff - this.lastAt, 50);
-           this.lastAt = ff, this.spawnLingering(tf), this.step(tf), this.draw();
-           const If = ff < this.embersUntil || ff < this.rainUntil;
-           this.frame = this.particles.length > 0 || If ? requestAnimationFrame(this.tD) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = ff.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, tf.phone ? 1.5 : 2), this.sprites = (If = tf.wrap, bf = Zf[tf.tier], ef = this.scale, {
-           burst: pf[If](ef),
-           spark: gf(bf, ef),
-           rain: [qf("#ffc83d", ef, 16), Mf("#ffc83d", ef), Mf("#fff1b8", ef)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (163 more removed lines; see GitHub link above)
+ 
+     function GE() {
+       return (0, fx.s)(rx.d.get("clientEscMenuOptions").pixelScale, (0, fx.A)())
+     }
+ 
+     function uE() {
+       if (!(0, px.d)()) return GE();
+       const xx = Lx();
+       return xx[cE(xx, mx())]
+     }
+ 
+     function aE() {
+       const xx = null === hE ? null : dE();
+       return null !== xx && xx !== uE()
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L895-L911` → after: `L513-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L513-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L513-L518) · [Before (L895-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L895-L911)

```diff
-       let {
-         request: tf
-       } = ff;
-       const {
-         t: If
-       } = (0, nf.B)(), {
-         userContext: ef
-       } = (0, Cf.c)(), {
-         gift: Jf,
-         preview: Of
-       } = tf, {
-         isTouchScreen: kf
-       } = (0, Ef.m)(["isTouchScreen"]), Kf = function(ff) {
-         var tf;
-         const If = hf.k.find((tf => tf.id === ff));
-         return null !== (tf = null === If || void 0 === If ? void 0 : If.id) && void 0 !== tf ? tf : "classic"
- ... (1 more removed lines; see GitHub link above)
+       return jE.add(xx), () => {
+         jE.delete(xx)
+       }
+     }
+ 
+     function bE(xx, Ex, Hx) {
```

#### 27. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L913-L965` → after: `L520-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L520-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L520-L529) · [Before (L913-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L913-L965)

```diff
-       const Vf = `${Kf}:t${lf}`,
-         [jf] = (0, bf.useState)((() => function(ff, tf) {
-           const [If] = ff.cosmeticPacks;
-           let bf = null;
-           if ((0, It.g)(ff) ? bf = "rank" : void 0 === If && ff.premiumCurrency > 0 && (bf = "gems"), void 0 === If) return {
-             cosmetics: tf,
-             badge: bf
-           };
-           const ef = (0, bt.f)(If),
-             Lf = void 0 === ef ? void 0 : et.b[ef];
-           if (void 0 !== Lf) return {
-             cosmetics: Lf.cosmetics,
-             badge: bf
-           };
-           const nf = {
-               ...tf
- ... (37 more removed lines; see GitHub link above)
+       if (null !== hE || PE || (0, lx.l)()) return;
+       const vx = (0, Ix.d)(xx, Ex, Hx);
+       null !== vx && ((0, lx.o)(vx.vendor), "" !== vx.renderer && (0, Kx.y)(vx.vendor, vx.renderer)), ZE = `${xx}:${(null===vx||void 0===vx?void 0:vx.renderer)||(null===vx||void 0===vx?void 0:vx.vendor)||""}`, (null === (rx = Nx()) || void 0 === rx ? void 0 : rx.gpu) !== ZE && (h … [truncated]
+         gpu: ZE
+       }), BE = null), wE(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var xx;
+           null === (xx = hE) || void 0 === xx || xx.hidden()
+         } catch (Ex) {
+           yE(), console.error("The quality steps stopped", Ex)
```

#### 28. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L967-L998` → after: `L531-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L531-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L531-L551) · [Before (L967-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L967-L998)

```diff
-       }), []), (0, bf.useEffect)((() => {
-         const ff = (0, nt.d)(),
-           If = Hf.canvas.current,
-           bf = If && !ff ? new tt(If, {
-             wrap: Kf,
-             tier: lf,
-             phone: kf
-           }) : null,
-           ef = () => {
-             null === bf || void 0 === bf || bf.resize()
-           };
-         window.addEventListener("resize", ef),
-           function(ff) {
-             for (const tf of ["wobble", "pop", "sparkle", "sting"]) Af.c.preload(Rf(tf, ff))
-           }(lf), yf("arrive");
-         const Lf = new mf({
- ... (16 more removed lines; see GitHub link above)
+       }))
+     }
+     let QE = 0,
+       nE = !0;
+ 
+     function wE() {
+       var xx;
+       const Ex = null !== (xx = Nx()) && void 0 !== xx ? xx : {
+           gpu: ZE
+         },
+         Hx = Lx();
+       QE = mx();
+       const Kx = fE();
+       nE = Hx[0] === (0, fx.o)(QE)[0] && null === (0, px.i)(), hE = new Vx({
+           changed: YE,
+           Ap: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1000-L1009` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L553) · [Before (L1000-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1000-L1009)

```diff
-             Of || ((0, af.reportAnalyticsClick)({
-               id: "gift.open_anim",
-               value: Vf
-             }), null === (ff = tf.onOpened) || void 0 === ff || ff.call(tf))
-           }
-         });
-         return Ff.current = Lf, Lf.arrive(), () => {
-           window.removeEventListener("resize", ef), Lf.dispose(), bf && (! function(ff) {
-             if (ff.frameMs.length < 10) return;
-             const tf = [...ff.frameMs].sort(((ff, tf) => ff - tf)),
+             const Hx = Lx()[xx],
```

#### 30. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1011-L1013` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L555-L557) · [Before (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1011-L1013)

```diff
-                 frames: tf.length,
-                 medianFps: Math.round(1e3 / Math.max(tf[Math.floor(tf.length / 2)], 1)),
-                 p95FrameMs: Math.round(tf[Math.floor(.95 * tf.length)])
+                 heldN: Hx,
+                 heldAt: Date.now(),
+                 heldTarget: mx()
```

#### 31. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1015-L1126` → after: `L559-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L559-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L559-L586) · [Before (L1015-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1015-L1126)

```diff
-             window.giftOpeningFrames = If, console.info("[gift-opening] frames", If)
-           }(bf), bf.stop())
-         }
-       }), [Nf]);
-       const ft = () => {
-           (0, Tf.b)(tf)
-         },
-         dt = () => {
-           var ff;
-           Of || (0, af.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${Vf}:${Pf}`
-           }), null === (ff = Ff.current) || void 0 === ff || ff.skip()
-         },
-         ct = Mf || qf,
-         st = "arrive" === Pf || "wait" === Pf || "charge" === Pf,
- ... (96 more removed lines; see GitHub link above)
+             (null === (Ex = Nx()) || void 0 === Ex ? void 0 : Ex.failedUpN) === Hx && (Kx.failedUpN = void 0), FE(Kx)
+           },
+           upFailed: xx => {
+             FE({
+               failedUpN: Lx()[xx],
+               failedUpAt: Date.now()
+             })
+           },
+           noGain: xx => {
+             FE({
+               noGain: null === xx ? void 0 : Cx(xx)
+             })
+           }
+         }, {
+           lowest: TE(Hx, QE, Kx),
+           startStep: Kx,
+ ... (12 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1128-L1141` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L588) · [Before (L1128-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1128-L1141)

```diff
-               ("wait" !== Pf || ct) && (null === (ff = Ff.current) || void 0 === ff || ff.tap())
-             }
-           }), Dt && (0, Uf.jsxs)(Df.k, {
-             className: "GiftOpeningSkip",
-             onClick: dt,
-             children: [If("giftOpening:skip"), " ", (0, Uf.jsx)(zf.b, {
-               name: "arrow-right"
-             })]
-           }), "done" === Pf && (0, Uf.jsx)(Yf, {
-             gift: Jf,
-             preview: Of,
-             analyticsValue: Vf,
-             onReplay: () => {
-               xf(Nf + 1)
+               return null !== (xx = dE()) && void 0 !== xx ? xx : GE()
```

#### 33. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1143-L1146` → after: `L590-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L590-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L590-L607) · [Before (L1143-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1143-L1146)

```diff
-             onClose: ft
-           })]
-         })
-       })
+             get scale() {
+               var xx;
+               return (0, fx.o)(mx())[0] / (null !== (xx = dE()) && void 0 !== xx ? xx : GE())
+             },
+             get msaaOff() {
+               return EE()
+             },
+             get probeShare() {
+               return ix()
+             },
+             log: xx.log,
+             windows: xx.windows
+           };
+           Object.defineProperty(window, "__qualitySteps", {
+             value: Ex,
+             configurable: !0
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1148-L1159` → after: `L609-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L609-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L609-L616) · [Before (L1148-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1148-L1159)

```diff
-   },
-   37471: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Lf
-     });
-     const bf = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       ef = {
+ 
+     function DE() {
+       null !== hE && mx() !== QE && (BE = null, wE())
+     }
+ 
+     function FE(xx) {
+       hx.j.setItem(zx(), {
+         ...Nx(),
```

#### 35. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1161-L1169` → after: `L618-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L618-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L618-L643) · [Before (L1161-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1161-L1169)

```diff
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       Lf = {
-         player: bf,
-         store: ef,
-         showcase: {
-           ...ef,
-           target: [0, 1.9, 0]
+         gpu: ZE
+       })
+     }
+     let XE = 0,
+       qE = 0,
+       gE = 0,
+       VE = !1;
+ 
+     function IE() {
+       XE++
+     }
+ 
+     function lE(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       DE(), null !== hE && (xx - gE >= 1e3 && (VE = XE - qE > cx.c.sceneChange.meshesPerSecond, qE = XE, gE = xx), Ux.c.isHeld() || yx.e.isHeld() ? hE.paused(xx) : hE.frame(xx, Ex, Hx && !document.hidden && rE(), VE || Kx > 0 || (0, Bx.r)()))
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1172-L1177` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L646) · [Before (L1172-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1172-L1177)

```diff
-   },
-   40130: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => ef
-     });
-     var bf = If(3082);
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1179-L1180` → after: `L648-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L648-L650) · [Before (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1179-L1180)

```diff
-     function ef(ff) {
-       return ff === (0, bf.i)().qP ? (0, bf.i)().Iy : ff
+     function UE() {
+       var xx;
+       null === (xx = hE) || void 0 === xx || xx.resized(performance.now())
```

#### 38. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1183` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L653) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1183)

```diff
-   40107: (ff, tf, If) => {
+   37388: (xx, Ex, Hx) => {
```

#### 39. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1185` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L655) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1185)

```diff
-       c: () => Bf
+       d: () => vx
```

#### 40. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1187-L1412` → after: `L657-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L657-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L657-L677) · [Before (L1187-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1187-L1412)

```diff
-     var bf = If(40113),
-       ef = If(876),
-       Lf = If(7033),
-       nf = If(40118),
-       Ef = If(40122),
-       af = If(40183),
-       df = If(40130),
-       sf = If(459),
-       Df = If.n(sf),
-       zf = If(3082),
-       uf = If(40181),
-       Xf = If(28),
-       of = If(22),
-       Cf = If(40138),
-       wf = If(40142),
-       Uf = If(40146),
- ... (210 more removed lines; see GitHub link above)
+     var Kx = Hx(113),
+       rx = Hx(792);
+ 
+     function vx(xx, Ex, Hx) {
+       if ("webgpu" === xx) return Hx ? ((0, Kx.seedGpuVendor)(Hx), {
+         vendor: Hx,
+         renderer: ""
+       }) : null;
+       try {
+         const Hx = function(xx, Ex) {
+           if ("transferControlToOffscreen" in Ex) return "webgl" === xx ? Ex.getContext("webgl2") : Ex.getContext("webgl");
+           return Ex.getContext("webgl2")
+         }(xx, Ex);
+         "webgl" === xx && Hx && (0, rx.x)(Hx);
+         const vx = null === Hx || void 0 === Hx ? void 0 : Hx.getExtension("WEBGL_debug_renderer_info");
+         if (Hx && vx) {
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L1424-L1437` → after: `L680-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/258.js#L680-L682) · [Before (L1424-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/258.js#L1424-L1437)

```diff
-         return ef
-       }
-       makeSound(ff, tf) {
-         (0, Jf.i)(tf);
-         const If = new lf(tf);
-         return If.setGlobalVolume(of.c.get("soundVolume")), ff[tf] = If, If
-       }
-       freeSoundsAfterGame() {
-         (0, rf.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const ff of [this.stereoSounds, this.spatialSounds])
-           for (const [tf, If] of Object.entries(ff)) !wf.c.has((0, bf.o)(tf)) && If.loaded() && (If.unloadOnceIdle(), delete ff[tf])
-       }
+         Hx && (0, rx.D)(String(Hx.getParameter(Hx.VENDOR)), String(Hx.getParameter(Hx.RENDERER)))
+       } catch {}
+       return null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/259.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/259.js#L4-L6)

```diff
-   40100: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => et
+   37471: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => vx
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L8-L59` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/259.js#L8-L9) · [Before (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/259.js#L8-L59)

```diff
-     var bf = If(77);
-     const ef = "newPlayerDeal",
-       Lf = 36e5,
-       nf = [4, 12, 20, 20, 30];
-     const Ef = 12 * Lf;
- 
-     function af(ff) {
-       return ff - Ef
-     }
- 
-     function df(ff, tf, If) {
-       const bf = af(If);
-       return tf >= bf && tf < If && (null === ff.lastShownAt || ff.lastShownAt < bf)
-     }
- 
-     function sf(ff, tf) {
- ... (36 more removed lines; see GitHub link above)
+     var Kx = Hx(6418),
+       rx = Hx(6404);
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L63-L65` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/259.js#L13-L18) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/259.js#L63-L65)

```diff
-         shownView: tf,
-         close: If,
-         shownAt: ef
+         children: Ex,
+         showing: Hx,
+         globallyUniqueKey: vx,
+         alwaysMountChildren: Bx = !1,
+         doGameplayStartStopOnShow: ox = !0,
+         keepsMovement: fx = !1
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L67-L86` → after: `L20-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L20-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/259.js#L20-L184) · [Before (L67-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/259.js#L67-L86)

```diff
-       const {
-         t: Lf
-       } = (0, Vf.B)(), nf = (0, Af.N)(), {
-         purchaseUnderWay: Ef,
-         notice: af,
-         needsLogin: df,
-         buyPack: sf
-       } = (0, mf.f)("popup", (() => {
-         If(!1)
-       })), Df = null === nf;
-       (0, bf.useEffect)((() => {
-         Df && If(!1)
-       }), [Df, If]);
-       const zf = null !== nf && void 0 !== nf ? nf : tf;
-       (0, bf.useLayoutEffect)((() => {
-         ef.current = performance.now()
- ... (4 more removed lines; see GitHub link above)
+       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
+     }
+   },
+   37679: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       B: () => bx,
+       c: () => dx,
+       f: () => Sx,
+       g: () => jx,
+       h: () => Yx,
+       j: () => fx,
+       m: () => cx,
+       o: () => Tx,
+       q: () => px,
+       t: () => Gx,
+       u: () => ux,
+ ... (149 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L88` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/259.js#L186-L187) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/259.js#L88)

```diff
-         className: "NewPlayerDealPopup",
+         className: "DamageFeedback",
+         ref: Ex.bindElement,
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L90-L91` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/259.js#L189-L192) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/259.js#L90-L91)

```diff
-           className: "NewPlayerDealPopupTitle",
-           children: Lf("newPlayerDeal:title")
+           className: "DamageFeedbackLow",
+           children: (0, rx.jsx)("div", {
+             className: "DamageFeedbackShade"
+           })
```

#### 7. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L93-L125` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/259.js#L194) · [Before (L93-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/259.js#L93-L125)

```diff
-           className: "NewPlayerDealPopupSub",
-           children: Lf("newPlayerDeal:samePrice")
-         }), (0, hf.jsx)(Pf.d, {
-           className: "NewPlayerDealClockBig",
-           endsAt: zf.endsAt,
-           children: (0, hf.jsx)("span", {
-             className: "NewPlayerDealClockLimit",
-             children: Lf("newPlayerDeal:limit")
-           })
-         }), (0, hf.jsx)(Pf.f, {
-           view: zf,
-           needsLogin: df,
-           busy: Ef,
-           highlight: null,
-           lit: !0,
-           limitBelow: !1,
- ... (17 more removed lines; see GitHub link above)
+           className: "DamageFeedbackArcs"
```

#### 8. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L131-L183` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/259.js#L450-L451) · [Before (L131-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/259.js#L131-L183)

```diff
-       let {
-         arm: tf,
-         children: If
-       } = ff;
-       return (0, bf.useEffect)((() => {
-         (0, Af.G)(!0)
-       }), []), (0, Af.Q)(tf, "popup"), If
-     }
- 
-     function Gf(ff) {
-       let tf = null;
-       const If = {
-         current: 1 / 0
-       };
-       let bf = () => {};
-       rf.NotificationProvider.showCustomPopup({
- ... (37 more removed lines; see GitHub link above)
+       return Math.max(0, Math.min(1, xx))
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L186-L659` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/259.js#L454-L456) · [Before (L186-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/259.js#L186-L659)

```diff
-       var If;
-       return (null === (If = Ff) || void 0 === If ? void 0 : If.accountId) === tf && Ff.shownCount === ff.shownCount
-     }
- 
-     function ft(ff, tf, If) {
-       return !!Hf(tf, If) && (Ff = null, (0, Af.v)(If), Gf(ff), !0)
-     }
-     async function tt(ff, tf, If, bf) {
-       if (pf) return !1;
-       let ef;
-       pf = !0;
-       try {
-         ef = await async function(ff) {
-           const {
-             newPlayerDeal: tf,
-             counted: If
- ... (458 more removed lines; see GitHub link above)
+       const Hx = xx.indexOf(Ex); - 1 !== Hx && xx.splice(Hx, 1)
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L6` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/260.js#L4-L29) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/260.js#L4-L6)

```diff
-   37492: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => bf
+   37493: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       MAX_BLOCK_ID: () => Kx,
+       armourReductionOf: () => Mx,
+       clipSizeOf: () => kx,
+       creativeAltNames: () => BE,
+       creativeCategoryOf: () => Cx,
+       creativeItemCategories: () => ox,
+       creativeItemCategoryIcons: () => fx,
+       creativeItemIds: () => Nx,
+       descriptionOf: () => lx,
+       displayNameOf: () => Ix,
+       dropsNothing: () => mx,
+       enchantmentPerksOf: () => ix,
+       gunTypeOf: () => ex,
+       harvestsNullLevelOf: () => Lx,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L8` → after: `L31-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L31-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/260.js#L31-L226) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/260.js#L8)

```diff
-     const bf = 10
+     const Kx = 8646,
+       rx = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       vx = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       Bx = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       ox = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       fx = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+ ... (180 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/261.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/261.js#L2)

```diff
- export const ids = [260, 261];
+ export const ids = [261];
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/261.js#L4-L437) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/261.js#L4)

```diff
-   40005: (ff, tf, If) => {
+   39781: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => tx,
+       c: () => Ax,
+       e: () => Qx
+     });
+     var Kx = Hx(39773),
+       rx = Hx(5938),
+       vx = Hx(39790),
+       Bx = Hx(5947);
+     const ox = new(Hx(39793).c)(new URL(Hx.p + Hx.u(44), Hx.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var fx = Hx(1107),
+       cx = Hx(113);
+ ... (418 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L7-L8` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L440-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/261.js#L440-L447) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/261.js#L7-L8)

```diff
-       f: () => uf,
-       g: () => of
+       e: () => hx,
+       h: () => Yx,
+       l: () => Zx,
+       p: () => Px,
+       s: () => ux,
+       t: () => Sx,
+       w: () => dx,
+       y: () => jx
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L10-L126` → after: `L449-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L449-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/261.js#L449-L523) · [Before (L10-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/261.js#L10-L126)

```diff
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(4145),
-       nf = If(40019),
-       Ef = If(40044),
-       af = If(1379),
-       df = If(40014),
-       sf = If(40035),
-       Df = If(1474);
- 
-     function zf(ff) {
-       let {
-         achievementKey: tf,
-         unlockedAt: If
-       } = ff;
-       const {
- ... (101 more removed lines; see GitHub link above)
+     var Kx = Hx(6579);
+     const rx = 30,
+       vx = 4;
+     let Bx = 0,
+       ox = [],
+       fx = !1,
+       cx = !1,
+       Tx = Number.NEGATIVE_INFINITY,
+       px = [];
+ 
+     function hx() {
+       0 === Bx && (fx = !1, cx = !1), Bx++;
+       let xx = !1;
+       return () => {
+         xx || (xx = !0, Bx--)
+       }
+ ... (59 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L128-L173` → after: `L525-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L525-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/261.js#L525-L567) · [Before (L128-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/261.js#L128-L173)

```diff
-       })
-     }
-   },
-   39994: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       ProfileCardAchievements: () => zf,
-       default: () => Df
-     });
-     If(40001);
-     var bf = If(40063),
-       ef = If(1379),
-       Lf = If(1686),
-       nf = If(40005),
-       Ef = If(40035),
-       af = If(40050),
-       df = If(40055),
- ... (30 more removed lines; see GitHub link above)
+       },
+       stallMs: 2e4
+     };
+     class rx {
+       constructor(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx;
+         this.url = xx, this.options = Ex, this.timing = Hx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
+       }
+       ready() {
+         if (null === this.fetched) {
+           const xx = new AbortController;
+           this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Ex => (this.fetchAbort === xx && (this.fetchAbort = null), Ex)))
+         }
+         return this.fetched
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L175-L245` → after: `L569-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L569-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/261.js#L569-L596) · [Before (L175-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/261.js#L175-L245)

```diff
-           children: [(0, sf.jsx)(Lf.b, {
-             name: "trophy"
-           }), af("achievements:accountLevel", {
-             level: Df.level.toLocaleString(df.code)
-           })]
-         }), (0, sf.jsx)(nf.d, {
-           showcase: If.achShowcase,
-           compact: !0
-         })]
-       })
-     }
-   },
-   40055: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => zf,
-       h: () => af,
- ... (55 more removed lines; see GitHub link above)
+           vx = () => {
+             Hx.abort()
+           };
+         Ex.addEventListener("abort", vx, {
+           once: !0
+         }), rx();
+         try {
+           var Bx;
+           const Ex = await fetch(xx, {
+             signal: Hx.signal
+           });
+           if (!Ex.ok) return !1;
+           const Kx = null === (Bx = Ex.body) || void 0 === Bx ? void 0 : Bx.getReader();
+           if (!Kx) return !1;
+           for (;;) {
+             const {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L2)

```diff
- export const ids = [260, 262];
+ export const ids = [262];
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L4)

```diff
-   42367: (ff, tf, If) => {
+   40418: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L6-L7)

```diff
-       c: () => uf,
-       d: () => Df
+       c: () => vx
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L9-L84` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L8-L9) · [Before (L9-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L9-L84)

```diff
-     If(42374);
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(1379),
-       nf = If(40014),
-       Ef = If(42354),
-       af = If(40035),
-       df = If(42378),
-       sf = If(1474);
- 
-     function Df() {
-       const {
-         t: ff
-       } = (0, Lf.B)();
-       return (0, sf.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
- ... (60 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(5231);
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L86-L123` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L11-L26) · [Before (L86-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L86-L123)

```diff
-     function Xf(ff) {
-       let {
-         view: tf
-       } = ff;
-       const {
-         t: If,
-         selectedLanguage: bf
-       } = (0, Lf.B)(), df = null === tf.unlockedAt;
-       return (0, sf.jsxs)("div", {
-         className: ef()("AchievementRow", {
-           Locked: df
-         }),
-         children: [(0, sf.jsx)(nf.e, {
-           className: "AchievementRowIcon",
-           scope: tf.scope,
-           id: tf.id,
- ... (22 more removed lines; see GitHub link above)
+     function vx(xx, Ex, Hx) {
+       const vx = (0, Kx.useRef)(null),
+         {
+           width: Bx,
+           height: ox
+         } = (0, rx.d)(xx);
+       (0, Kx.useEffect)((() => {
+         const Hx = Ex(xx.current);
+         return vx.current = Hx, () => {
+           Hx.close(), vx.current = null
+         }
+       }), [xx, Ex]), (0, Kx.useEffect)((() => {
+         Bx <= 0 || ox <= 0 || vx.current.resize(Bx, ox)
+       }), [Bx, ox]), (0, Kx.useEffect)((() => {
+         vx.current.show(Hx)
+       }), [Hx])
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L126` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L29) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L126)

```diff
-   42334: (ff, tf, If) => {
+   40395: (xx, Ex, Hx) => {
```

#### 7. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L128` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L31-L32) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L128)

```diff
-       e: () => af,
+       b: () => hx,
+       c: () => px,
```

#### 8. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L131-L134` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L35-L36) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L131-L134)

```diff
-     var bf = If(4147),
-       ef = If(1379),
-       Lf = If(40035),
-       nf = If(1474);
+     var Kx = Hx(40402),
+       rx = Hx(40397);
```

#### 9. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L136-L137` → after: `L38-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L38-L46) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L136-L137)

```diff
-     function Ef(ff) {
-       return `AchievementDifficulty-${ff}`
+     function vx(xx, Ex) {
+       let [Hx, Kx, rx] = xx;
+       return [0, .5, 1].map((xx => ({
+         timeFraction: xx,
+         rotation: {
+           kr: "catmull-rom-spline",
+           point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
+         }
+       })))
```

#### 10. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L140-L160` → after: `L49-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L49-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L49-L79) · [Before (L140-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L140-L160)

```diff
-     function af(ff) {
-       let {
-         difficulty: tf,
-         labelShown: If = !0
-       } = ff;
-       const {
-         t: af
-       } = (0, ef.B)(), df = bf.h.indexOf(tf) + 1;
-       return (0, nf.jsxs)("span", {
-         className: `AchievementDifficultyPips ${Ef(tf)}`,
-         children: [(0, nf.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: bf.h.map(((ff, tf) => (0, nf.jsx)("span", {
-             className: tf < df ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ff)))
- ... (5 more removed lines; see GitHub link above)
+     function Bx(xx, Ex, Hx) {
+       return {
+         Vr: 3200,
+         loop: !0,
+         lr: {
+           Root: {
+             timeline: [0, .5, 1].map((xx => ({
+               timeFraction: xx,
+               position: {
+                 kr: "catmull-rom-spline",
+                 point: [0, .5 === xx ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((xx => ({
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L163` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L88) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L163)

```diff
-   40014: (ff, tf, If) => {
+   37567: (xx, Ex, Hx) => {
```

#### 12. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L165` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L90) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L165)

```diff
-       e: () => wf
+       c: () => vx
```

#### 13. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L167-L197` → after: `L92-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L92-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L92-L108) · [Before (L167-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L167-L197)

```diff
-     var bf = If(77),
-       ef = If(1293),
-       Lf = If.n(ef),
-       nf = If(40019),
-       Ef = If(4145),
-       af = If(4147);
-     const df = new Map([
-       [af.bb, () => If.e(320).then((() => If(52859))).then((ff => ff.default))]
-     ]);
-     var sf = If(1686),
-       Df = If(1474);
-     const zf = new Map;
- 
-     function uf(ff) {
-       var tf;
-       const [If, ef] = (0, bf.useState)(null);
- ... (15 more removed lines; see GitHub link above)
+     const Kx = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       rx = {
+         ...Kx,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       vx = {
+         player: Kx,
+         store: rx,
+         showcase: {
+           ...rx,
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L199-L298` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L110) · [Before (L199-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L199-L298)

```diff
-       }), [ff]), null === ff ? null : (null === If || void 0 === If ? void 0 : If.scope) === ff ? If.art : null !== (tf = zf.get(ff)) && void 0 !== tf ? tf : null
-     }
-     const Xf = 128;
-     let of = 0;
- 
-     function Cf(ff) {
-       let {
-         src: tf,
-         silhouette: If
-       } = ff;
-       const [ef] = (0, bf.useState)((() => of ++)), [Lf, nf] = (0, bf.useState)(!1);
-       if (Lf) return null;
-       const Ef = `AchievementArtOutline${ef}${If?"Silhouette":""}`;
-       return (0, Df.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
- ... (84 more removed lines; see GitHub link above)
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L300` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L112) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L300)

```diff
-   42354: (ff, tf, If) => {
+   40397: (xx, Ex, Hx) => {
```

#### 16. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L302` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L114-L115) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L302)

```diff
-       b: () => Ef
+       d: () => rx,
+       f: () => vx
```

#### 17. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L304-L307` → after: `L117-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L117-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L117-L121) · [Before (L304-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L304-L307)

```diff
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(1379),
-       nf = If(1474);
+     const Kx = new WeakMap;
+ 
+     function rx(xx, Ex) {
+       return Kx.set(xx, Ex), xx
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L310-L343` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L124-L125) · [Before (L310-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L310-L343)

```diff
-       let {
-         value: tf,
-         target: If,
-         compact: bf = !1
-       } = ff;
-       const {
-         t: Ef,
-         selectedLanguage: af
-       } = (0, Lf.B)(), df = Ef("achievements:progress", {
-         value: tf.toLocaleString(af.code),
-         target: If.toLocaleString(af.code)
-       });
-       return (0, nf.jsxs)("div", {
-         className: ef()("AchievementProgress", {
-           Compact: bf
-         }),
- ... (18 more removed lines; see GitHub link above)
+       var Ex;
+       return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
```

#### 19. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L346-L348` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L128-L131) · [Before (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L346-L348)

```diff
-   53238: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => hf
+   37564: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       f: () => cx
```

#### 20. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L350-L355` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L133-L134) · [Before (L350-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L350-L355)

```diff
-     var bf = If(77),
-       ef = If(440),
-       Lf = If(22),
-       nf = If(42280),
-       Ef = If(1990),
-       af = If(42282);
+     var Kx = Hx(1891),
+       rx = Hx(37567);
```

#### 21. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L358-L366` → after: `L137-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L137-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L137-L140) · [Before (L358-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L358-L366)

```diff
-       switch (ff.kind) {
-         case "unlock":
-           return [ff.event.key];
-         case "moreUnlocks":
-           return ff.events.map((ff => ff.key));
-         case "backfill":
-           return ff.backfill.keys;
-         case "claimed":
-           return ff.claimed.keys
+       var Ex;
+       return {
+         ...rx.c.store,
+         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
```

#### 22. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L371-L377` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L145-L147) · [Before (L371-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L371-L377)

```diff
-       return "moreUnlocks" === ff.kind && "moreUnlocks" === tf.kind ? {
-         kind: "moreUnlocks",
-         events: [...ff.events, ...tf.events]
-       } : "claimed" === ff.kind && "claimed" === tf.kind ? {
-         kind: "claimed",
-         claimed: (0, af.h)(ff.claimed, tf.claimed)
-       } : null
+       xx instanceof Promise ? xx.then(Ex).catch((xx => {
+         console.error("Couldn't open the preview", xx)
+       })) : Ex(xx)
```

#### 23. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L379-L421` → after: `L149-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L149-L153) · [Before (L379-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L379-L421)

```diff
-     var Df = If(2001),
-       zf = (If(40001), If(1293)),
-       uf = If.n(zf),
-       Xf = If(125),
-       of = If(4145),
-       Cf = If(40019),
-       wf = If(4147),
-       Uf = If(1379),
-       Jf = If(2770),
-       rf = If(2773),
-       Tf = If(42309),
-       Of = If(42407),
-       kf = If(42367),
-       Kf = If(40014),
-       lf = If(42334),
-       Bf = If(40035),
- ... (27 more removed lines; see GitHub link above)
+     class ox {
+       constructor(xx) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
+           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
+         }))
```

#### 24. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L423-L464` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L155-L157) · [Before (L423-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L423-L464)

```diff
-       const Lf = (0, of.o)(ff),
-         nf = Cf.g.getDefinition(ff);
-       return Lf && nf ? {
-         key: ff,
-         scope: Lf.scope,
-         id: Lf.name,
-         title: nf.title,
-         description: nf.description,
-         difficulty: (0, wf.M)(nf),
-         claimXp: (0, wf.$)(nf),
-         reward: Cf.g.getReward(ff),
-         creatorGameName: null,
-         companion: bf
-       } : (console.warn(`No achievement ${ff} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       show(xx) {
+         var Ex;
+         this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
```

#### 25. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L466-L508` → after: `L159-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L159-L164) · [Before (L466-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L466-L508)

```diff
-       const Ef = function(ff, tf, If, bf) {
-           const ef = If.filter((ff => bf.unclaimed.includes(ff.key)));
-           let Lf = 0;
-           for (const af of ef) Lf += af.claimXp;
-           const nf = ff => bf.rewardScopes.includes(ff.scope),
-             [Ef] = ef;
-           if (1 === ef.length && Ef.reward && !nf(Ef)) return (0, Bf.I)(ff, tf, Lf, [Ef.reward], Ef.scope);
-           const df = (0, af.k)(ef.map((ff => nf(ff) ? ff.reward : null)));
-           return (0, Bf.I)(ff, tf, Lf, df, null)
-         }(ff, tf, bf, ef),
-         df = Lf && null !== Ef ? ff("achievements:toastToClaim", {
-           what: Ef
-         }) : Ef;
-       if ("backfill" === If.kind) return {
-         name: (0, Bf.C)(ff, tf, If.backfill.scope, If.backfill.keys),
-         happened: null,
- ... (27 more removed lines; see GitHub link above)
+       resize(xx, Ex) {
+         var Hx;
+         this.size = {
+           width: xx,
+           height: Ex
+         }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
```

#### 26. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L510-L516` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L166-L168) · [Before (L510-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L510-L516)

```diff
-       return {
-         name: ff("achievements:toastMoreUnlocked", {
-           count: nf
-         }),
-         happened: null,
-         gains: df,
-         description: null
+       close() {
+         var xx;
+         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
```

#### 27. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L519-L606` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L171) · [Before (L519-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L519-L606)

```diff
- 
-     function Rf(ff, tf) {
-       return "claimed" !== ff.kind && df(ff).some((ff => tf.claimable.includes(ff)))
-     }
- 
-     function Pf(ff) {
-       const tf = function(ff, tf) {
-         const If = df(ff).flatMap((ff => {
-           var If;
-           return tf.claimable.includes(ff) && null !== (If = Af(ff, tf)) && void 0 !== If ? If : []
-         }));
-         return If.length > 0 ? Sf(If).key : null
-       }(ff, nf.achievementClientState.getSnapshot());
-       null !== tf && (0, Of.f)(tf), Lf.c.set({
-         openEverythingMenuName: ef.w
-       })
- ... (72 more removed lines; see GitHub link above)
+     class fx {
```

#### 28. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L608` → after: `L173-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L173-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L173-L180) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L608)

```diff
-         this.options = ff, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), Bx(xx, (xx => {
+           if (this.closed) xx.close();
+           else {
+             this.opened = xx, null !== this.size && xx.resize(...this.size);
+             for (const [Ex, Hx] of this.cosmetics) xx.setCosmetic(Ex, Hx);
+             null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
+           }
+         }))
```

#### 29. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L610-L625` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L182-L183) · [Before (L610-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L610-L625)

```diff
-       attach(ff) {
-         const tf = [ff.onUnlock((ff => {
-           this.push(ff)
-         })), ff.onBackfill((ff => {
-           this.pushBackfill(ff)
-         })), ff.onClaimed((ff => {
-           this.pushClaimed(ff)
-         })), ff.subscribe((() => {
-           !0 === ff.getSnapshot().hidden && this.clear()
-         })), Ef.j.addListener((() => {
-           this.scheduleFeed()
-         }))];
-         return () => {
-           for (const ff of tf) ff();
-           this.clear()
-         }
+       get dev() {
+         return this.opened.dev
```

#### 30. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L627-L628` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L185-L187) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L627-L628)

```diff
-       setHeld(ff) {
-         this.isHeld = ff, this.feed()
+       isReady() {
+         var xx, Ex;
+         return null !== (xx = null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
```

#### 31. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L630-L631` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L189-L191) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L630-L631)

```diff
-       achievementsMenuOpened() {
-         this.pending = [], this.waiting = this.waiting.filter((ff => "claimed" === ff.kind)), Ef.j.hideAchievements((ff => "claimed" !== ff.kind))
+       setCosmetic(xx, Ex) {
+         var Hx;
+         this.cosmetics.set(xx, Ex), null === (Hx = this.opened) || void 0 === Hx || Hx.setCosmetic(xx, Ex)
```

#### 32. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L633-L636` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L193-L195) · [Before (L633-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L633-L636)

```diff
-       push(ff) {
-         this.pending.push(ff), this.flushTimeout ??= setTimeout((() => {
-           this.flushTimeout = null, this.flush()
-         }), 250)
+       setNametag(xx) {
+         var Ex;
+         null === (Ex = this.opened) || void 0 === Ex || Ex.setNametag(xx)
```

#### 33. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L638-L642` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L197-L199) · [Before (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L638-L642)

```diff
-       pushBackfill(ff) {
-         !this.options.isAchievementsMenuOpen() && ff.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "backfill",
-           backfill: ff
-         })
+       playEmote(xx) {
+         var Ex;
+         null === (Ex = this.opened) || void 0 === Ex || Ex.playEmote(xx)
```

#### 34. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L644-L648` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L201-L203) · [Before (L644-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L644-L648)

```diff
-       pushClaimed(ff) {
-         ff.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "claimed",
-           claimed: ff
-         })
+       setArmour(xx) {
+         var Ex;
+         this.armour = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setArmour(xx)
```

#### 35. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L650-L651` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L205-L207) · [Before (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L650-L651)

```diff
-       clear() {
-         null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Ef.j.hideAchievements((() => !0))
+       setParked(xx) {
+         var Ex;
+         this.parked = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setParked(xx)
```

#### 36. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L653-L669` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L209-L211) · [Before (L653-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L653-L669)

```diff
-       flush() {
-         const ff = this.pending.filter((ff => {
-           var tf, If, bf;
-           return this.options.isAnnounceable(ff.key) && (null === (tf = null === (If = (bf = this.options).announcesUnlock) || void 0 === If ? void 0 : If.call(bf, ff.key)) || void 0 === tf || tf)
-         }));
-         if (this.pending = [], !this.options.isAchievementsMenuOpen())
-           for (const tf of ff) {
-             const ff = this.getCards(),
-               If = ff.filter((ff => "unlock" === ff.kind)).length < 3 && !ff.some((ff => "moreUnlocks" === ff.kind));
-             this.enqueue(If ? {
-               kind: "unlock",
-               event: tf
-             } : {
-               kind: "moreUnlocks",
-               events: [tf]
-             })
- ... (1 more removed lines; see GitHub link above)
+       setStill(xx) {
+         var Ex;
+         this.still = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setStill(xx)
```

#### 37. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L671-L672` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L213-L215) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L671-L672)

```diff
-       getCards() {
-         return [...this.getShownCards(), ...this.waiting]
+       setOrbit(xx) {
+         var Ex;
+         null === (Ex = this.opened) || void 0 === Ex || Ex.setOrbit(xx)
```

#### 38. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L674-L675` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L217-L219) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L674-L675)

```diff
-       getShownCards() {
-         return Ef.j.getToasts().flatMap((ff => "achievement" === ff.kind ? [ff.card] : []))
+       resetCamera() {
+         var xx;
+         null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
```

#### 39. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L677-L682` → after: `L221-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L221-L223) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L677-L682)

```diff
-       enqueue(ff) {
-         for (const [tf, If] of this.waiting.entries()) {
-           const bf = sf(If, ff);
-           if (bf) return void(this.waiting[tf] = bf)
-         }
-         this.waiting.push(ff), this.feed()
+       async untilDrawn(xx) {
+         var Ex;
+         await this.ready, await (null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.untilDrawn(xx))
```

#### 40. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L684-L687` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L225-L227) · [Before (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L684-L687)

```diff
-       scheduleFeed() {
-         this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
-           this.isFeedScheduled = !1, this.feed()
-         })))
+       resize() {
+         for (var xx, Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
+         this.size = Hx, null === (xx = this.opened) || void 0 === xx || xx.resize(...Hx)
```

#### 41. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L689-L697` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L229-L231) · [Before (L689-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L689-L697)

```diff
-       feed() {
-         if (!this.isHeld && (this.waiting = this.waiting.filter((ff => !Ef.j.joinAchievement((tf => sf(tf, ff))))), !this.options.isAchievementsMenuOpen()))
-           for (; this.waiting.length > 0 && Ef.j.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
-             const [ff, ...tf] = this.waiting;
-             this.waiting = tf, Ef.j.showAchievement("moreUnlocks" === ff.kind && 1 === ff.events.length ? {
-               kind: "unlock",
-               event: ff.events[0]
-             } : ff)
-           }
+       close() {
+         var xx;
+         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
```

#### 42. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L753-L755` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L235-L236) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L753-L755)

```diff
-       constructor(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = ff, this.now = tf, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       constructor() {
+         this.host = null, this.makeDefault = null
```

#### 43. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L757-L758` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L238-L239) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L757-L758)

```diff
-       get() {
-         return this.rarities
+       setHost(xx) {
+         this.host = xx
```

#### 44. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L760-L762` → after: `L241-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L241-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L241-L247) · [Before (L760-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L760-L762)

```diff
-       subscribe(ff) {
-         return this.listeners.add(ff), () => {
-           this.listeners.delete(ff)
+       setDefaultHost(xx) {
+         this.makeDefault = xx
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 45. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L765-L773` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L251-L252) · [Before (L765-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L765-L773)

```diff
-       load() {
-         const ff = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && ff - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ff, this.fetchRarities().then((ff => {
-           this.mocked || this.set(Lf(ff))
-         }), (ff => {
-           console.error("Failed to load achievement rarities", ff)
-         })).finally((() => {
-           this.fetching = !1
-         })))
+       openMob(xx) {
+         return new ox(this.current().openMob(xx))
```

#### 46. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L775-L776` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L254-L255) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L775-L776)

```diff
-       setMock(ff) {
-         this.mocked = !0, this.set(Lf(ff))
+       openPet(xx) {
+         return new ox(this.current().openPet(xx))
```

#### 47. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L778-L780` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L257-L258) · [Before (L778-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L778-L780)

```diff
-       set(ff) {
-         this.rarities = ff;
-         for (const tf of this.listeners) tf()
+       openMobLineup(xx) {
+         return new ox(this.current().openMobLineup(xx))
```

#### 48. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L782-L995` → after: `L260-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L260-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L260-L267) · [Before (L782-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L782-L995)

```diff
-     }((async () => nf.d.makeSocialApiRequest("/social/get-achievement-rarity", await Ef.userContextManager.getCurrentUserContext())));
- 
-     function Df() {
-       const [ff, tf] = (0, bf.useState)((() => sf.get()));
-       return (0, bf.useEffect)((() => (sf.load(), tf(sf.get()), sf.subscribe((() => {
-         tf(sf.get())
-       })))), []), ff
-     }
-     const zf = (0, bf.createContext)(null);
- 
-     function uf() {
-       const ff = (0, bf.useContext)(zf),
-         {
-           gameState: tf
-         } = (0, af.m)(["gameState"]),
-         {
- ... (198 more removed lines; see GitHub link above)
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(xx, Ex) {
+         return new fx(this.current().openCharacter(xx, Ex))
```

#### 49. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L1007` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L271) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L1007)

```diff
-   42378: (ff, tf, If) => {
+   37555: (xx, Ex, Hx) => {
```

#### 50. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L1009-L1010` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L273-L275) · [Before (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L1009-L1010)

```diff
-       b: () => nf,
-       e: () => Lf
+       c: () => Kx.c,
+       g: () => Bx,
+       k: () => Kx.f
```

#### 51. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L1012-L1018` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L277-L285) · [Before (L1012-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L1012-L1018)

```diff
-     var bf = If(4145);
- 
-     function ef(ff, tf) {
-       let If = 0;
-       for (const Lf in ff.unlocks) {
-         var ef;
-         (null === (ef = (0, bf.o)(Lf)) || void 0 === ef ? void 0 : ef.scope) === tf && If++
+     var Kx = Hx(37564);
+     class rx {
+       constructor(xx) {
+         this.load = xx, this.loaded = null, this.loading = null
+       }
+       run(xx) {
+         return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
+           throw this.loading = null, xx
+         })), this.loading.then(xx))
```

#### 52. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L1022-L1055` → after: `L288-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L288-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L288-L302) · [Before (L1022-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L1022-L1055)

```diff
- 
-     function Lf(ff) {
-       const {
-         creatorSet: tf
-       } = ff, If = [];
-       if (tf) {
-         const {
-           scope: Lf,
-           name: nf
-         } = tf.game, Ef = tf.achievements.map((tf => {
-           const If = (0, bf.i)(Lf, tf.id),
-             ef = Object.hasOwn(ff.unlocks, If) ? ff.unlocks[If] : null,
-             nf = Object.hasOwn(ff.counters, If) ? ff.counters[If] : 0;
-           return {
-             key: If,
-             scope: Lf,
- ... (18 more removed lines; see GitHub link above)
+     class vx {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204) … [truncated]
+       }
+       openMob(xx) {
+         return this.mobScene.run((Ex => Ex.openMobPreview(xx)))
+       }
+       openPet(xx) {
+         return this.mobScene.run((Ex => Ex.openPetPreview(xx)))
+       }
+       openMobLineup(xx) {
+         return this.mobScene.run((Ex => Ex.openMobLineupPreview(xx)))
+       }
+       openCharacter(xx, Ex) {
+         return this.characterScene.run((Hx => Hx.openCharacterPreview(xx, Ex)))
```

#### 53. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L1068-L1075` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L306-L307) · [Before (L1068-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L1068-L1075)

```diff
-     function nf(ff, tf) {
-       const If = (0, bf.o)(tf);
-       if (!If || !(0, bf.m)(If.scope)) return null;
-       const [ef] = Lf(ff), nf = null !== ef && void 0 !== ef && ef.current && ef.scope === If.scope ? ef.achievements.find((ff => ff.key === tf)) : void 0;
-       return nf ? {
-         ...nf,
-         gameName: ef.name
-       } : null
+     function Bx(xx) {
+       return Kx.f.openMobLineup(xx)
```

#### 54. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L1078-L1080` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L311-L313) · [Before (L1078-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L1078-L1080)

```diff
-   37492: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => bf
+   66736: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       FrontlineMvpLineup: () => Tx
```

#### 55. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L1082-L1084` → after: `L315-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L315-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/262.js#L315-L367) · [Before (L1082-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/262.js#L1082-L1084)

```diff
-     const bf = 10
-   },
-   42374: () => {}
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(37555),
+       ox = Hx(40395),
+       fx = Hx(40418),
+       cx = Hx(1482);
+     const Tx = (0, Kx.memo)((function(xx) {
+       let {
+         players: Ex,
+         className: Hx
+       } = xx;
+       const rx = (0, Kx.useRef)(null),
+         Tx = (0, Kx.useMemo)((() => Ex.map((xx => {
+           let {
+             cosmetics: Ex,
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [260, 263];
+ export const ids = [263];
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   52854: (ff, tf, If) => {
+   66742: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L11` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/263.js#L6-L9) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/263.js#L6-L11)

```diff
-       GameAchievementsPanel: () => Af,
-       default: () => Yf
-     });
-     If(40001);
-     var bf = If(77),
-       ef = If(1293),
+       MobPreview: () => px
+     });
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L13-L28` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/263.js#L11-L14) · [Before (L13-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/263.js#L13-L28)

```diff
-       nf = If(1273),
-       Ef = If(40019),
-       af = If(42297),
-       df = If(1379),
-       sf = If(42284),
-       Df = If(1768),
-       zf = If(1686),
-       uf = If(42309),
-       Xf = If(42354),
-       of = (If(42374), If(4147)),
-       Cf = If(40014),
-       wf = If(42334),
-       Uf = If(42346),
-       Jf = If(42358),
-       rf = If(40035),
-       Tf = If(1474);
+       Bx = Hx(40418),
+       ox = Hx(37555),
+       fx = Hx(40395),
+       cx = Hx(1482);
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L32` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/263.js#L21-L23) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/263.js#L32)

```diff
-         view: tf,
+         mobType: Ex,
+         variation: Hx = null,
+         animation: rx = fx.g,
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L35-L41` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/263.js#L26-L34) · [Before (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/263.js#L35-L41)

```diff
-       const {
-         t: bf
-       } = (0, df.B)(), ef = (0, rf.r)(bf, tf);
-       return null !== ef && (0, Tf.jsx)("span", {
-         className: Lf()("AchievementProgressNote", If),
-         title: bf("achievements:progressLimitDetail"),
-         children: ef
+       const px = (0, Kx.useRef)(null),
+         hx = (0, Kx.useMemo)((() => ({
+           mobType: Ex,
+           variation: Hx,
+           animation: rx
+         })), [Ex, Hx, rx]);
+       return (0, Bx.c)(px, Tx, hx), (0, cx.jsx)("div", {
+         className: vx()("MobPreview", ox),
+         ref: px
```

#### 7. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L43-L157` → after: `L36-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L36-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/263.js#L36-L152) · [Before (L43-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/263.js#L43-L157)

```diff
-     }
-     var kf = If(42328);
- 
-     function Kf(ff) {
-       let {
-         view: tf,
-         context: If
-       } = ff;
-       const {
-         t: bf,
-         selectedLanguage: ef
-       } = (0, df.B)(), nf = null === tf.unlockedAt, Ef = (0, rf.h)(bf, tf), af = nf || tf.toClaim ? (0, rf.M)(bf, ef.code, tf.xp) : null, sf = If.rarities.get(tf.key), Df = (0, Uf.j)(bf, ef.code, tf, Date.now()), uf = null === If.claims && tf.scope !== of.bb ? bf("achievements:cl … [truncated]
-         game: (0, rf.u)(bf, tf.scope)
-       }) : bf("achievements:toClaimTag");
-       return (0, Tf.jsxs)("div", {
-         className: Lf()("AchievementRow", (0, wf.g)(tf.difficulty), {
- ... (99 more removed lines; see GitHub link above)
+     }))
+   },
+   40418: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx
+     });
+     var Kx = Hx(76),
+       rx = Hx(5231);
+ 
+     function vx(xx, Ex, Hx) {
+       const vx = (0, Kx.useRef)(null),
+         {
+           width: Bx,
+           height: ox
+         } = (0, rx.d)(xx);
+       (0, Kx.useEffect)((() => {
+ ... (101 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L161-L177` → after: `L156-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L156-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/263.js#L156-L321) · [Before (L161-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/263.js#L161-L177)

```diff
-       let {
-         gameNameWithVariation: If,
-         inEventPanel: bf
-       } = ff;
-       const ef = function(ff) {
-           var tf;
-           return null !== (tf = Ef.g.getAchievementSetsForGame((0, nf.h)(ff, !0))[0]) && void 0 !== tf ? tf : null
-         }(If),
-         Lf = (0, Bf.i)(ef && {
-           achScope: ef.scope
-         }),
-         df = "loaded" === Lf.status ? Lf.response : null;
-       return ef && null !== (null === df || void 0 === df ? void 0 : df.achView) && (0, af.h)(null !== (tf = null === df || void 0 === df ? void 0 : df.achReleasedScopes) && void 0 !== tf ? tf : af.c.releasedSets, ef.scope) ? (0, Tf.jsx)(Af, {
-         set: ef,
-         response: df,
-         inEventPanel: bf
- ... (1 more removed lines; see GitHub link above)
+       return {
+         ...rx.c.store,
+         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
+       }
+     }
+ 
+     function Bx(xx, Ex) {
+       xx instanceof Promise ? xx.then(Ex).catch((xx => {
+         console.error("Couldn't open the preview", xx)
+       })) : Ex(xx)
+     }
+     class ox {
+       constructor(xx) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
+           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
+         }))
+ ... (150 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L181-L258` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/263.js#L325-L327) · [Before (L181-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/263.js#L181-L258)

```diff
-       let {
-         set: tf,
-         response: If,
-         inEventPanel: ef
-       } = ff;
-       const {
-         t: nf,
-         selectedLanguage: Ef
-       } = (0, df.B)(), [of, Cf] = (0, bf.useState)(!1), wf = (0, bf.useMemo)((() => function(ff) {
-         var tf, If, bf, ef, Lf, nf, Ef, df;
-         return (0, sf.e)({
-           hasRecord: null !== ff,
-           releasedScopes: null !== (tf = null === ff || void 0 === ff ? void 0 : ff.achReleasedScopes) && void 0 !== tf ? tf : af.c.releasedSets,
-           scopes: [],
-           rewardScopes: [],
-           unlocks: null !== (If = null === ff || void 0 === ff || null === (bf = ff.achOwnSet) || void 0 === bf ? void 0 : bf.achUnlocks) && void 0 !== If ? If : {},
- ... (62 more removed lines; see GitHub link above)
+       return Kx.f.openMobLineup(xx)
+     }
+     Kx.f.setDefaultHost((() => new vx))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L4)

```diff
-   53206: (ff, tf, If) => {
+   53371: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L6)

```diff
-       CharacterCustomisationUI: () => Jt
+       CharacterPreview: () => Sx
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8-L131` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L8-L17) · [Before (L8-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L8-L131)

```diff
-     var bf = If(77),
-       ef = If(3678),
-       Lf = If(5810),
-       nf = If(5791),
-       Ef = If(1299),
-       af = If(1303),
-       df = If(1293),
-       sf = If.n(df),
-       Df = If(755),
-       zf = If(716),
-       uf = If(709),
-       Xf = If(440),
-       of = If(1379),
-       Cf = If(3019),
-       wf = If(1903),
-       Uf = If(4240),
- ... (108 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(5231),
+       vx = Hx(759),
+       Bx = Hx(4293),
+       ox = Hx(37567),
+       fx = Hx(37555),
+       cx = Hx(5194),
+       Tx = Hx(4631),
+       px = Hx(1524),
+       hx = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L133` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L19) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L133)

```diff
-     function xf(ff) {
+     function Px(xx, Ex, Hx) {
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L135-L136` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L21-L22) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L135-L136)

```diff
-         wornOutfit: tf,
-         onApply: If
+         framing: Kx,
+         owner: rx
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L138-L151` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L24-L33) · [Before (L138-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L138-L151)

```diff
-       const {
-         t: ef
-       } = (0, of.B)(), {
-         accountId: Lf,
-         data: nf
-       } = (0, Pf.h)(Nf, !1), {
-         userContext: af
-       } = (0, Ef.c)();
- 
-       function df(ff) {
-         var If;
-         (0, Jf.c)(null !== (If = Nf.getState().data) && void 0 !== If ? If : [], tf, ff) ? mf.j.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): Nf.save(ff, tf)
+       try {
+         (0, px.logClientErrorFromEveryPage)(Ex, {
+           site: "characterPreview",
+           step: xx,
+           framing: Kx,
+           owner: rx,
+           client: fx.k.client()
+         })
+       } catch (vx) {
+         console.warn("Failed to log the character preview's failure", vx)
```

#### 7. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L228-L260` → after: `L36-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L36-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L36-L63) · [Before (L228-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L228-L260)

```diff
-     var Mf = If(452),
-       Wf = If(1645),
-       qf = If(2939);
- 
-     function gf() {
-       (0, qf.k)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
-     }
- 
-     function pf(ff) {
-       let {
-         JL: tf,
-         rL: If,
- ... (17 more removed lines; see GitHub link above)
+     let Zx = null;
+     const jx = [],
+       Yx = .6 * Math.PI,
+       Sx = (0, Kx.memo)((0, Kx.forwardRef)((function(xx, Ex) {
+         let {
+           onReady: Hx,
+           onDrawn: px,
+           onSetupFailed: Sx,
+           owner: dx = "other",
+           framing: Gx = "player",
+           forcedCosmetics: ux,
+           JB: ax,
+           emotePlaySeq: Rx,
+           turntableFromYaw: tx = null,
+           nametag: Ax
+         } = xx;
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L262-L267` → after: `L65-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L65-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L65-L149) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L262-L267)

```diff
-         if ("youtuber" === ef) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
-             subtitle: {
-               tierRank: bf
+         const Dx = (0, Kx.useRef)(null),
+           Fx = (0, Kx.useRef)({}),
+           Xx = (0, Kx.useRef)({}),
+           [qx, gx] = (0, Kx.useState)(!1),
+           Vx = (0, Kx.useRef)(Hx);
+         Vx.current = Hx;
+         const Ix = (0, Kx.useRef)(px);
+         Ix.current = px;
+         const lx = (0, Kx.useRef)(Sx);
+         lx.current = Sx;
+         const yx = (0, Kx.useRef)(null),
+           Ux = (0, Kx.useRef)(!1),
+           kx = (0, Kx.useRef)(Ax);
+         kx.current = Ax;
+         const Mx = (0, Kx.useRef)(0),
+           Jx = (0, Kx.useRef)(!1),
+ ... (69 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L269-L282` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L151-L164) · [Before (L269-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L269-L282)

```diff
-           },
-           soldRankUnlocks: !1
-         };
-         const Lf = {
-           rank: zf.l[ef].chatTag[0].str
-         };
-         return {
-           title: "homePage:creatorCape",
-           subtitle: tf.some(zf.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: Lf,
-             subtitle: {
-               ...Lf,
-               tierRank: bf
+           }
+         }), [ux, Gx, mx]), (0, Kx.useEffect)((() => {
+           const xx = cx.c.register(dx);
+           let Ex = !0;
+           const Hx = xx => {
+             const Hx = Dx.current,
+               Kx = fx.k.openCharacter(bx.current, Gx);
+             if (Dx.current = Kx, Zx = Kx, Hx) {
+               Hx.close();
+               const {
+                 width: xx,
+                 height: Ex
+               } = wx.current;
+               xx > 0 && Ex > 0 && Kx.resize(xx, Ex)
```

#### 10. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L284-L296` → after: `L166-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L166-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L166-L206) · [Before (L284-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L284-L296)

```diff
-           },
-           soldRankUnlocks: !1
-         }
-       }(bf, ef, af, sf), Uf = Lf && wf;
-       return (0, Zf.jsx)(Wf.j, {
-         className: "RankLockedCosmeticPopup",
-         title: Df,
-         subtitle: Xf,
-         textOpts: Cf,
-         confirm: Uf ? {
-           text: "general:getItNow",
-           onClick: () => {
-             nf(), gf()
+             Xx.current = {}, gx(!1), Kx.ready.then((() => {
+               if (Ex && Dx.current === Kx)
+                 if (gx(!0), xx) {
+                   Kx.resetCamera();
+                   for (const xx of vx.p) {
+                     var Hx;
+                     Kx.setCosmetic(xx, null !== (Hx = Fx.current[xx]) && void 0 !== Hx ? Hx : (0, Bx.d)(xx))
+                   }
+                 } else Vx.current()
+             })).catch((xx => {
+               var Hx;
+               (console.error("Failed to set up the character preview", xx), Ex && Dx.current === Kx) && (Px("setup", xx, ex.current), null === (Hx = lx.current) || void 0 === Hx || Hx.call(lx))
+             }))
+           };
+           Hx(!1);
+           const Kx = {
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L298-L311` → after: `L208-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L208-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L208-L243) · [Before (L298-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L298-L311)

```diff
-         } : {
-           text: "general:ok",
-           onClick: nf
-         },
-         cancel: Uf ? {
-           text: "general:cancel",
-           onClick: nf
-         } : void 0,
-         children: (0, Zf.jsx)("div", {
-           className: "RankLockedCosmeticPicture",
-           children: (0, Zf.jsx)(jf.e, {
-             JL: tf,
-             rL: If
-           })
+           Xx.current = {
+             ...ux
+           }, Jx.current = !0, mx()
+         }), [ux, qx, mx]), (0, Kx.useEffect)((() => {
+           qx && Dx.current.playEmote(null !== ax && void 0 !== ax ? ax : null)
+         }), [ax, Rx, qx]), (0, Kx.useEffect)((() => {
+           qx && 0 === Mx.current && Dx.current.setNametag(null !== Ax && void 0 !== Ax ? Ax : null)
+         }), [Ax, qx]), (0, Kx.useEffect)((() => {
+           if (!qx || null === tx) return;
+           const xx = Dx.current,
+             {
+               pitch: Ex,
+               radius: Hx
+             } = ox.c[Gx];
+           if ((0, Tx.b)()) return xx.setOrbit({
+             yaw: tx + Yx,
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L313-L328` → after: `L245-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L245-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L245-L268) · [Before (L313-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L313-L328)

```diff
-       })
-     }
-     var Ff = If(37501),
-       Hf = If(4217);
- 
-     function ft(ff, tf) {
-       const If = (0, Cf.i)(ff, tf);
-       return void 0 === (null === If || void 0 === If ? void 0 : If.colourGroup) ? null : `${If.cosmeticPack}_${ff}_${If.colourGroup}`
-     }
- 
-     function tt(ff, tf) {
-       const If = new Set,
-         bf = new Set;
-       for (const ef of Object.keys(Cf.e[ff])) {
-         const Lf = ft(ff, ef);
-         null !== Lf && ((0, Hf.p)(ff, ef, tf) ? bf : If).add(Lf)
+       })))
+   },
+   37567: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx
+     });
+     const Kx = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       rx = {
+         ...Kx,
+         radius: 33,
+         target: [0, 3.9, 0]
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L330-L331` → after: `L270-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L270-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L270-L277) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L330-L331)

```diff
-       return new Set([...If].filter((ff => bf.has(ff))))
-     }
+   },
+   37564: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       f: () => cx
+     });
+     var Kx = Hx(1891),
+       rx = Hx(37567);
```

#### 14. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L333` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L279) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L333)

```diff
-     function It(ff, tf, If) {
+     function vx(xx) {
```

#### 15. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L335-L338` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L281-L284) · [Before (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L335-L338)

```diff
-       const ef = (0, Cf.i)(ff, tf);
-       if (void 0 === (null === ef || void 0 === ef ? void 0 : ef.colourGroup)) return null;
-       const Lf = null === (bf = Bf.c[ef.cosmeticPack].colourGroups) || void 0 === bf ? void 0 : bf[ef.colourGroup];
-       return !0 !== (null === Lf || void 0 === Lf ? void 0 : Lf.showSwatchSelector) || If.has(ft(ff, tf)) ? null : Lf
+       return {
+         ...rx.c.store,
+         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L341-L344` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L287-L290) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L341-L344)

```diff
-     function bt(ff, tf, If, bf) {
-       const ef = (0, Cf.l)(ff, tf),
-         Lf = (0, Qf.M)(ff, tf, If);
-       return !(ef.purchasable && !Lf && !bf) && (ef.clientSelectable || Lf)
+     function Bx(xx, Ex) {
+       xx instanceof Promise ? xx.then(Ex).catch((xx => {
+         console.error("Couldn't open the preview", xx)
+       })) : Ex(xx)
```

#### 17. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L346-L354` → after: `L292-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L292-L298) · [Before (L346-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L346-L354)

```diff
- 
-     function et(ff, tf, If, bf) {
-       const ef = tt(ff, tf),
-         Lf = [],
-         nf = Object.keys(Cf.e[ff]).sort(((tf, If) => {
-           var bf, ef, Lf, nf;
-           return (null !== (bf = null === (ef = (0, Cf.i)(ff, tf)) || void 0 === ef ? void 0 : ef.clientIdx) && void 0 !== bf ? bf : 0) - (null !== (Lf = null === (nf = (0, Cf.i)(ff, If)) || void 0 === nf ? void 0 : nf.clientIdx) && void 0 !== Lf ? Lf : 0)
-         }));
-       for (const af of nf) {
+     class ox {
+       constructor(xx) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
+           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
+         }))
+       }
+       show(xx) {
```

#### 18. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L356-L371` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L300) · [Before (L356-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L356-L371)

```diff
-         if (!bt(ff, af, tf, If)) continue;
-         const nf = It(ff, af, ef),
-           df = (0, Cf.h)(af);
-         if (null === nf || !df) {
-           Lf.push({
-             rL: af,
-             hasColours: !1
-           });
-           continue
-         }
-         const sf = (0, Bf.h)(nf.colours),
-           Df = null !== (Ef = bf[ft(ff, af)]) && void 0 !== Ef ? Ef : sf;
-         (null === (0, Cf.i)(ff, `${ff}_${df[0]}_${Df}`) ? sf : Df).toString() === df[1].toString() && Lf.push({
-           rL: af,
-           hasColours: !0
-         })
+         this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
```

#### 19. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L373-L385` → after: `L302-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L302-L307) · [Before (L373-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L373-L385)

```diff
-       return Lf
-     }
-     const Lt = CSS.supports("content-visibility", "auto");
- 
-     function nt(ff, tf, If) {
-       const ef = (0, bf.useRef)(null),
-         Lf = (0, bf.useRef)(new Map),
-         nf = (0, bf.useRef)(null),
-         Ef = (0, bf.useRef)(null),
-         [af, df] = (0, bf.useState)(new Set);
- 
-       function sf() {
-         null !== Ef.current && (cancelAnimationFrame(Ef.current), Ef.current = null)
+       resize(xx, Ex) {
+         var Hx;
+         this.size = {
+           width: xx,
+           height: Ex
+         }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
```

#### 20. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L387-L395` → after: `L309-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L309-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L309-L322) · [Before (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L387-L395)

```diff
- 
-       function Df(ff, tf, If) {
-         if (0 === If) return void(Ef.current = null);
-         const bf = ef.current,
-           Lf = bf.scrollTop;
-         bf.scrollTop += ff.getBoundingClientRect().top - bf.getBoundingClientRect().top;
-         const nf = bf.scrollTop === Lf ? tf + 1 : 0;
-         Ef.current = nf > 2 ? null : requestAnimationFrame((() => {
-           Df(ff, nf, If - 1)
+       close() {
+         var xx;
+         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
+       }
+     }
+     class fx {
+       constructor(xx) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), Bx(xx, (xx => {
+           if (this.closed) xx.close();
+           else {
+             this.opened = xx, null !== this.size && xx.resize(...this.size);
+             for (const [Ex, Hx] of this.cosmetics) xx.setCosmetic(Ex, Hx);
+             null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
+           }
```

#### 21. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L398-L417` → after: `L325-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L325-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L325-L332) · [Before (L398-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L398-L417)

```diff
-       return (0, bf.useEffect)((() => {
-         if (Lt) return;
-         const ff = new Map;
-         for (const [If, bf] of Lf.current) ff.set(bf, If);
-         const tf = new IntersectionObserver((tf => {
-           const If = tf.filter((ff => ff.isIntersecting));
-           If.length > 0 && df((tf => {
-             const bf = new Set(tf);
-             for (const ef of If) bf.add(ff.get(ef.target));
-             return bf
-           }))
-         }), {
-           root: ef.current,
-           rootMargin: "100% 0px"
-         });
-         for (const If of ff.keys()) tf.observe(If);
- ... (4 more removed lines; see GitHub link above)
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var xx, Ex;
+         return null !== (xx = null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
+       }
+       setCosmetic(xx, Ex) {
```

#### 22. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L419-L446` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L334) · [Before (L419-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L419-L446)

```diff
-         const ef = 0 === tf.seq ? ff[0] : ff.includes(tf.tab) ? tf.tab : null !== (bf = nf.current) && void 0 !== bf ? bf : ff[0];
-         nf.current = ef, If(ef);
-         const Ef = Lf.current.get(tf.tab);
-         return 0 !== tf.seq && Ef && Df(Ef, 0, 30), sf
-       }), [tf]), {
-         listRef: ef,
-         listProps: {
-           onScroll: function() {
-             if (null !== Ef.current) return;
-             const tf = ef.current,
-               bf = tf.getBoundingClientRect().top,
-               af = tf.scrollTop + tf.clientHeight >= tf.scrollHeight - 2;
-             let df = ff[0];
-             for (const If of ff) {
-               const ff = Lf.current.get(If);
-               ff && (af || ff.getBoundingClientRect().top <= bf + 48) && (df = If)
- ... (12 more removed lines; see GitHub link above)
+         this.cosmetics.set(xx, Ex), null === (Hx = this.opened) || void 0 === Hx || Hx.setCosmetic(xx, Ex)
```

#### 23. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L448-L696` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L336-L338) · [Before (L448-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L448-L696)

```diff
-     }
-     var Et = If(3025),
-       dt = If(4520),
-       ct = If(1651);
- 
-     function st(ff) {
-       let {
-         emotes: tf,
-         equippedEmoteIds: If,
-         ownedPacks: bf,
-         onUpdateLoadout: ef,
-         onEmoteSelected: Lf,
-         onEquipPreviewSkin: nf
-       } = ff;
-       const {
-         t: Ef
- ... (233 more removed lines; see GitHub link above)
+       setNametag(xx) {
+         var Ex;
+         null === (Ex = this.opened) || void 0 === Ex || Ex.setNametag(xx)
```

#### 24. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L698-L699` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L340) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L698-L699)

```diff
- 
-       function Vt(ff, tf, If) {
+       playEmote(xx) {
```

#### 25. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L701-L712` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L342) · [Before (L701-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L701-L712)

```diff
-         Ut.current = {
-           ...Ut.current,
-           [ff]: tf
-         }, Nf(), If && (0, Ff.d)(hf, [
-           [ff, tf]
-         ]);
-         const ef = (0, Cf.h)(tf),
-           Lf = ft(ff, tf);
-         ef && null !== Lf && dt((ff => ({
-           ...ff,
-           [Lf]: parseInt(ef[1])
-         }))), null !== (bf = rt.current) && void 0 !== bf && bf.isReady() && rt.current.updateCosmetic(ff, tf)
+         null === (Ex = this.opened) || void 0 === Ex || Ex.playEmote(xx)
```

#### 26. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L714-L721` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L344-L346) · [Before (L714-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L714-L721)

```diff
- 
-       function jt(ff) {
-         bt((tf => {
-           const If = {
-             ...tf
-           };
-           return delete If[ff], If
-         }))
+       setArmour(xx) {
+         var Ex;
+         this.armour = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setArmour(xx)
```

#### 27. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L723-L744` → after: `L348-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L348-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L348-L390) · [Before (L723-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L723-L744)

```diff
- 
-       function Rt(ff) {
-         Object.keys(qf).length > 0 && bt({});
-         const tf = (0, Hf.i)(ff, Ut.current, Pt, mt);
-         for (const [If, bf] of tf) Vt(If, bf, !1);
-         tf.length > 0 && (0, Ff.d)(hf, tf)
-       }(0, Tf.c)("cosmeticsUpdated", (ff => {
-         let tf = !1;
-         for (const {
-             local: If,
-             JL: bf,
-             rL: ef
-           }
-           of ff) {
-           if (!If) return;
-           tf = !0, Jt.current || Vt(bf, ef, !1), Nf()
- ... (6 more removed lines; see GitHub link above)
+       setParked(xx) {
+         var Ex;
+         this.parked = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setParked(xx)
+       }
+       setStill(xx) {
+         var Ex;
+         this.still = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setStill(xx)
+       }
+       setOrbit(xx) {
+         var Ex;
+         null === (Ex = this.opened) || void 0 === Ex || Ex.setOrbit(xx)
+       }
+       resetCamera() {
+         var xx;
+         null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L746-L798` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L392) · [Before (L746-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L746-L798)

```diff
-       }), [vf]), (0, bf.useEffect)((() => () => {
-         St()
-       }), []);
-       const Pt = hf.getOwnedCosmeticPacks(),
-         yt = (0, Ct.d)(hf.dailyDrop, Pt),
-         mt = (ff, tf) => (0, Ct.h)(yt, ff, tf),
-         ht = (0, Vf.usePurchasesAllowed)(),
-         vt = (0, bf.useMemo)((() => {
-           const ff = new Map;
-           for (const tf of df) "characters" !== tf && ff.set(tf, et(tf, Pt, ht, Et));
-           return ff
-         }), [df, Pt, ht, Et]),
-         Nt = hf.getPlayerRanks(),
-         Gt = hf === af.NULL_USER_CONTEXT ? "" : hf.getPlayerName(),
-         Zt = null !== (tf = null !== (If = qf.nameColour) && void 0 !== If ? If : hf.getPlayerCosmetics().nameColour) && void 0 !== tf ? tf : zf.d,
-         xt = (0, bf.useMemo)((() => ({
- ... (37 more removed lines; see GitHub link above)
+         return this.host
```

#### 29. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L800-L881` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L394-L395) · [Before (L800-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L800-L881)

```diff
- 
-       function fI(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const bf = tf === Ut.current[ff],
-           ef = qf[ff] === tf,
-           Lf = (0, Hf.p)(ff, tf, Pt),
-           nf = !Lf && (0, Ct.h)(yt, ff, tf),
-           Ef = Lf || nf,
-           af = Ef || bf ? [] : function(ff, tf, If) {
-             if ("cape" === ff) {
-               const {
-                 needsSuperRankPerks: ff,
-                 rank: bf
-               } = zf.k[tf];
-               return [...ff && !(0, uf.c)(If) ? [uf.p.rank] : [], ...void 0 === bf || If.includes(bf) ? [] : [bf]]
-             }
- ... (66 more removed lines; see GitHub link above)
+       openMob(xx) {
+         return new ox(this.current().openMob(xx))
```

#### 30. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L883-L945` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L397-L398) · [Before (L883-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L883-L945)

```diff
- 
-       function tI() {
-         return (0, Zf.jsxs)(Zf.Fragment, {
-           children: [!1, (0, Zf.jsx)(xf, {
-             wornOutfit: (0, Jf.l)(Ut.current),
-             onApply: ff => {
-               Rt(ff)
-             }
-           }), (0, Zf.jsx)("div", {
-             className: "CharacterPresetsGrid",
-             children: it.map((ff => {
-               let [tf, If] = ff;
-               const {
-                 cosmetics: bf
-               } = If, ef = (0, wf.f)(If), Lf = (0, Hf.q)(bf, Pt), nf = !Lf && function(ff, tf) {
-                 return Object.entries(tf).some((tf => {
- ... (47 more removed lines; see GitHub link above)
+       openPet(xx) {
+         return new ox(this.current().openPet(xx))
```

#### 31. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L947-L998` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L400-L401) · [Before (L947-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L947-L998)

```diff
- 
-       function II(ff) {
-         return (0, Zf.jsxs)(Zf.Fragment, {
-           children: [("cape" === ff || "nameColour" === ff) && !(0, uf.c)(Nt) && (0, Zf.jsxs)("div", {
-             className: "CharCustomisationBodyHeader",
-             children: [(0, Zf.jsx)(kf.k, {}), mf((0, kf.v)(Date.now()).unlockWithKey), ht && (0, Zf.jsx)(Of.q, {
-               onClick: () => {
-                 gf()
-               },
-               children: mf("general:getItNow")
-             })]
-           }), "characters" === ff && tI(), "emote" === ff && (0, Zf.jsx)(st, {
-             emotes: vt.get("emote"),
-             equippedEmoteIds: (0, Hf.m)(Ut.current.emote, Pt, mt),
-             ownedPacks: Pt,
-             onUpdateLoadout: ff => {
- ... (36 more removed lines; see GitHub link above)
+       openMobLineup(xx) {
+         return new ox(this.current().openMobLineup(xx))
```

#### 32. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1000-L1071` → after: `L403-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L403-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L403-L412) · [Before (L1000-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L1000-L1071)

```diff
-       return (0, Zf.jsx)("div", {
-         className: "CharCustomisationBody",
-         children: (0, Zf.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: [(0, Zf.jsx)("div", {
-             ref: Tt,
-             className: "CharCustomisPartSelectorWrapper",
-             ...Ot,
-             children: df.map((ff => (0, Zf.jsxs)("section", {
-               ref: Kt(ff),
-               className: sf()("CharCustomisationSection", {
-                 CharCustomisationSectionPending: !kt(ff)
-               }),
-               children: [(0, Zf.jsxs)("h3", {
-                 className: "CharCustomisationSectionHeading SmallTextBold",
-                 children: [(0, Zf.jsx)(Sf.b, {
- ... (56 more removed lines; see GitHub link above)
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(xx, Ex) {
+         return new fx(this.current().openCharacter(xx, Ex))
+       }
+     }
```

#### 33. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1073` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L414) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L1073)

```diff
-   37501: (ff, tf, If) => {
+   37555: (xx, Ex, Hx) => {
```

#### 34. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1075` → after: `L416-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L416-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L416-L418) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L1075)

```diff
-       d: () => nf
+       c: () => Kx.c,
+       g: () => Bx,
+       k: () => Kx.f
```

#### 35. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1077-L1079` → after: `L420-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L420-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L420-L431) · [Before (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L1077-L1079)

```diff
-     var bf = If(2412),
-       ef = If(1827);
-     const Lf = new class {
+     var Kx = Hx(37564);
+     class rx {
+       constructor(xx) {
+         this.load = xx, this.loaded = null, this.loading = null
+       }
+       run(xx) {
+         return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
+           throw this.loading = null, xx
+         })), this.loading.then(xx))
+       }
+     }
+     class vx {
```

#### 36. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1081` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L433) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L1081)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204) … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1083-L1092` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L435-L436) · [Before (L1083-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L1083-L1092)

```diff
-       save(ff, tf) {
-         ff !== this.userContext && this.sendHeld(), this.userContext = ff;
-         for (const [bf, ef] of tf) this.pending.set(bf, ef);
-         if (null !== this.timer) return;
-         const If = this.lastSentAt + 1100 - Date.now();
-         If <= 0 ? this.send(ff) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), If), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+       openMob(xx) {
+         return this.mobScene.run((Ex => Ex.openMobPreview(xx)))
```

#### 38. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1094-L1095` → after: `L438-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L438-L439) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L1094-L1095)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       openPet(xx) {
+         return this.mobScene.run((Ex => Ex.openPetPreview(xx)))
```

#### 39. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1097-L1107` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L441-L442) · [Before (L1097-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L1097-L1107)

```diff
-       send(ff) {
-         const tf = Array.from(this.pending, (ff => {
-           let [tf, If] = ff;
-           return {
-             JL: tf,
-             rL: If
-           }
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), ef.d.updateCosmetics(ff, tf).catch((ff => {
-           console.error("Failed to update cosmetics", ff)
-         }))
+       openMobLineup(xx) {
+         return this.mobScene.run((Ex => Ex.openMobLineupPreview(xx)))
```

#### 40. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1109` → after: `L444-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L444-L447) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L1109)

```diff
-     };
+       openCharacter(xx, Ex) {
+         return this.characterScene.run((Hx => Hx.openCharacterPreview(xx, Ex)))
+       }
+     }
```

#### 41. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L1111-L1118` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/264.js#L449-L450) · [Before (L1111-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/264.js#L1111-L1118)

```diff
-     function nf(ff, tf) {
-       for (const [If, bf] of tf) ff.setPlayerCosmetics(If, bf);
-       if (null === bf.gameBridge.latest("connectedGame").websocketUrl) Lf.save(ff, tf);
-       else
-         for (const [If, ef] of tf) bf.gameBridge.send("updateMyCosmetic", {
-           JL: If,
-           rL: ef
-         })
+     function Bx(xx) {
+       return Kx.f.openMobLineup(xx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L4-L7)

```diff
-   37597: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => ef,
-       f: () => Lf
+   40294: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       GiftOpening: () => BE
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L9-L23` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L8-L27) · [Before (L9-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L9-L23)

```diff
-     var bf = If(5542);
- 
-     function ef() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const ff = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const tf = new BroadcastChannel(bf.i);
-         tf.postMessage({
-           stored: ff
-         }), tf.close()
-       } catch {
-         return null
-       }
-       return ff
-     }
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(1391),
+       ox = Hx(25),
+       fx = Hx(1811),
+       cx = Hx(37567),
+       Tx = Hx(6412),
+       px = Hx(1772),
+       hx = Hx(1700),
+       Px = Hx(3992),
+       Zx = Hx(4537),
+       jx = Hx(3978),
+       Yx = Hx(1326),
+       Sx = Hx(5572),
+       dx = Hx(1482);
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L26-L46` → after: `L30-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L30-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L30-L92) · [Before (L26-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L26-L46)

```diff
-       const tf = "object" === typeof ff && null !== ff ? ff.stored : null;
-       return "string" === typeof tf ? tf : null
-     }
-   },
-   37593: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf,
-       f: () => ef,
-       j: () => Lf
-     });
-     var bf = If(5542);
-     async function ef(ff, tf, If) {
-       let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const Lf = nf(await ff.getItem(bf.f, tf));
-       if (null === Lf || ef()) return null;
-       const Ef = await ff.getItem(bf.g, tf);
- ... (5 more removed lines; see GitHub link above)
+       let {
+         wrap: Ex,
+         className: Hx,
+         rootRef: Kx,
+         bodyRef: rx,
+         lidRef: Bx,
+         seamRef: ox
+       } = xx;
+       const fx = Gx[Ex];
+       return (0, dx.jsxs)("div", {
+         className: vx()("GiftBox", `GiftBoxWrap_${Ex}`, Hx),
+         ref: Kx,
+         children: [(0, dx.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, dx.jsxs)("div", {
+           className: "GiftBoxBody",
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L50-L53` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L99-L109) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L50-L53)

```diff
-     function Lf(ff) {
-       return (0, bf.p)() ? Promise.resolve(null) : ef(ff, !1, (ff => {
-         console.error("Error removing temporary texture pack: ", ff)
-       }), bf.p)
+     function Ax(xx, Ex) {
+       const [Hx] = Ex.cosmeticPacks;
+       return void 0 !== Hx ? (0, tx.h)(Hx) : Ex.superDays > 0 ? xx("paymentHistory:superRankDays", {
+         count: Ex.superDays
+       }) : Ex.hyperDays > 0 ? xx("paymentHistory:hyperRankDays", {
+         count: Ex.hyperDays
+       }) : void 0 !== Ex.seasonPassLevel ? xx("paymentHistory:seasonPassLevel", {
+         level: Ex.seasonPassLevel
+       }) : xx("paymentHistory:premiumCurrency", {
+         count: Ex.premiumCurrency
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L57-L64` → after: `L113-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L113-L120) · [Before (L57-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L57-L64)

```diff
-       if ("object" !== typeof ff || null === ff) return null;
-       const tf = ff.metaData;
-       return "object" !== typeof tf || null === tf || "string" !== typeof tf.id ? null : ff
-     }
-   },
-   54256: (ff, tf, If) => {
-     function bf(ff) {
-       return null === ff.gameSource ? "player" : "customGame"
+       var Ex, Hx;
+       const {
+         t: Kx
+       } = (0, Bx.J)(), rx = (0, Rx.h)(null !== (Ex = xx.message) && void 0 !== Ex ? Ex : "");
+       return null === rx ? null : Kx(rx.key, {
+         name: xx.recipientName,
+         tier: null !== (Hx = xx.tierLabel) && void 0 !== Hx ? Hx : ""
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L75` → after: `L124-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L124-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L124-L145) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L75)

```diff
-       return "" === ff || "string" === typeof ff && ef.test(ff)
+       let {
+         gift: Ex,
+         shown: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, Bx.J)(), rx = bx(Ex);
+       return (0, dx.jsxs)("div", {
+         className: vx()("GiftOpeningCard", {
+           GiftOpeningCardShown: Hx
+         }),
+         children: [(0, dx.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: Ax(Kx, Ex.items)
+         }), null !== rx && (0, dx.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L79-L82` → after: `L149-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L149-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L149-L156) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L79-L82)

```diff
-       return "object" === typeof ff && null !== ff && ("earth" === ff.type || Object.entries(ff).every((ff => {
-         let [tf, If] = ff;
-         return "type" === tf || Lf(If)
-       })))
+       let {
+         gift: Ex
+       } = xx;
+       const Hx = bx(Ex);
+       return null === Hx ? null : (0, dx.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Hx}"`
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L92-L110` → after: `L160-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L160-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L160-L199) · [Before (L92-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L92-L110)

```diff
-       var tf, If;
-       if (ff.includes("\\") || Ef.test(ff)) return !0;
-       const bf = [...ff.matchAll(af)];
-       return bf.length !== (null !== (tf = null === (If = ff.match(df)) || void 0 === If ? void 0 : If.length) && void 0 !== tf ? tf : 0) || !bf.every((ff => {
-         var tf, If, bf;
-         let {
-           groups: ef
-         } = ff;
-         return function(ff) {
-           try {
-             return sf.every((tf => {
-               const If = new URL(ff, tf);
-               return "data:" === If.protocol || Df.has(If.origin) || zf.has(If.href)
-             }))
-           } catch {
-             return !1
- ... (3 more removed lines; see GitHub link above)
+       let {
+         gift: Ex,
+         preview: Hx,
+         analyticsValue: Kx,
+         onReplay: rx,
+         onClose: vx
+       } = xx;
+       const {
+         t: cx
+       } = (0, Bx.J)(), {
+         gameState: Tx
+       } = (0, ox.j)(["gameState"]), Px = !Hx && Ex.items.cosmeticPacks.length > 0 && !(0, ox.g)(Tx);
+       return (0, dx.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [Hx && (0, dx.jsxs)(px.f, {
+           className: "GiftOpeningButton",
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L113-L117` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L219-L220) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L113-L117)

```diff
-     function Xf(ff) {
-       var tf, If, bf, ef, Ef, af, df;
-       const sf = [...Object.values(null !== (tf = ff.textureOverrides) && void 0 !== tf ? tf : {}), ...Object.values(null !== (If = ff.modelOverrides) && void 0 !== If ? If : {})],
-         Df = [...Object.values(null !== (bf = null === (ef = ff.customCss) || void 0 === ef ? void 0 : ef.fontFaces) && void 0 !== bf ? bf : {}), ...Object.values(null !== (Ef = null === (af = ff.customCss) || void 0 === af ? void 0 : af.classStyles) && void 0 !== Ef ? Ef : {})]. … [truncated]
-       return !sf.every(Lf) || !Object.values(null !== (df = ff.skyBoxes) && void 0 !== df ? df : {}).every(nf) || Df.some((ff => "string" === typeof ff && uf(ff)))
+     function gx(xx, Ex) {
+       return "sting" === xx ? Fx[Ex] : Xx[xx]
```

#### 10. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L120-L132` → after: `L223-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L223-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L223-L386) · [Before (L120-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L120-L132)

```diff
-     function of(ff, tf) {
-       if (null === ff || "player" === tf || !Xf(ff)) return ff;
-       const If = {
-         ...ff
-       };
-       return ff.textureOverrides && (If.textureOverrides = wf(ff.textureOverrides, Lf, "texture")), ff.modelOverrides && (If.modelOverrides = wf(ff.modelOverrides, Lf, "model")), ff.skyBoxes && (If.skyBoxes = wf(ff.skyBoxes, nf, "sky")), ff.customCss && (If.customCss = function(f … [truncated]
-         const tf = ff => wf(ff, (ff => "string" === typeof ff && !uf(ff)), "CSS"),
-           {
-             fontFaces: If,
-             classStyles: bf
-           } = Cf(ff) ? ff : {},
-           ef = {};
-         for (const [Lf, nf] of Object.entries(Cf(bf) ? bf : {})) ef[Lf] = tf(nf);
+     function Vx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         Dx.e.play(gx(xx, Ex), qx[xx]).rate(Math.pow(2, 2 * Hx / 12))
+       } catch (Kx) {
+         console.warn("[gift-opening] a sound failed to play", Kx)
+       }
+     }
+     const Ix = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class lx {
+       constructor(xx, Ex) {
+         this.parts = xx, this.options = Ex, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(xx) {
+         this.phase = xx, this.options.onPhase(xx)
+       }
+ ... (148 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L134-L135` → after: `L388-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L388-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L388-L390) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L134-L135)

```diff
-           fontFaces: (Array.isArray(If) ? If : []).map(tf),
-           classStyles: ef
+           x: xx.left + xx.width / 2,
+           y: xx.top + .45 * xx.height,
+           floorY: xx.bottom
```

#### 12. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L137` → after: `L392-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L392-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L392-L551) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L137)

```diff
-       }(ff.customCss)), If
+       }
+       burst(xx) {
+         const {
+           timeline: Ex,
+           tier: Hx,
+           fx: Kx
+         } = this.options;
+         if (this.popped) return;
+         this.popped = !0, this.markOpened();
+         const rx = Ex => Math.max(0, Ex - xx),
+           vx = {
+             duration: 620,
+             easing: Ix
+           };
+         this.animate(this.parts.lid, [{
+           transform: "translateY(-0.36em)"
+ ... (144 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L141` → after: `L601-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L601-L605) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L141)

```diff
-       return "object" === typeof ff && null !== ff && !Array.isArray(ff)
+       const Ex = kx[xx];
+       return {
+         ...Ex,
+         burstAt: Ex.chargeMs + Ex.hitStopMs
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L145-L160` → after: `L614-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L614-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L614-L620) · [Before (L145-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L145-L160)

```diff
-       const bf = Object.entries(Cf(ff) ? ff : {}),
-         ef = bf.filter((ff => {
-           let [, If] = ff;
-           return !tf(If)
-         }));
-       if (ef.length > 0) {
-         const ff = ef.map((ff => {
-           let [tf] = ff;
-           return tf
-         }));
-         console.warn(`Ignoring a custom game texture pack's ${If} files that name another site: ${ff.join(", ")}`)
-       }
-       return Object.fromEntries(bf.filter((ff => {
-         let [, If] = ff;
-         return tf(If)
-       })))
+       const Kx = document.createElement("canvas"),
+         rx = Math.ceil(xx * Ex);
+       Kx.width = rx, Kx.height = rx;
+       const vx = Kx.getContext("2d");
+       return vx && Hx(vx, rx), {
+         image: Kx
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L162-L178` → after: `L622-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L622-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L622-L663) · [Before (L162-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L162-L178)

```diff
-   },
-   54264: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Xf,
-       g: () => Jf,
-       i: () => Uf
-     });
-     var bf = If(743),
-       ef = If(2759),
-       Lf = If(5534),
-       nf = If(5542),
-       Ef = If(37597),
-       af = If(37593),
-       df = If(54256),
-       sf = If(42179),
-       Df = If(42171),
- ... (1 more removed lines; see GitHub link above)
+ 
+     function mx(xx, Ex) {
+       return ex(16, Ex, ((Ex, Hx) => {
+         Ex.fillStyle = xx, Ex.fillRect(.3 * Hx, 0, .4 * Hx, Hx)
+       }))
+     }
+ 
+     function Lx(xx, Ex, Hx) {
+       return ex(14, Hx, ((Hx, Kx) => {
+         Hx.fillStyle = Ex, Hx.fillRect(0, 0, Kx, Kx), Hx.fillStyle = xx, Hx.fillRect(0, 0, Kx, .35 * Kx)
+       }))
+     }
+ 
+     function Ox(xx, Ex) {
+       return ex(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Ex, ((Ex, Hx) => {
+         const Kx = Hx / 2;
+ ... (26 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L180-L181` → after: `L665-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L665-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L665-L696) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L180-L181)

```diff
-       pack: null,
-       gameSource: null
+       classic: {
+         gravity: 1e3,
+         speed: [380, 760],
+         lifeMs: [1e3, 1500],
+         drag: .35,
+         bounce: !1,
+         flutter: !0
+       },
+       blocks: {
+         gravity: 1500,
+         speed: [320, 700],
+         lifeMs: [1100, 1500],
+         drag: .6,
+         bounce: !0,
+         flutter: !1
+       },
+ ... (16 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L184-L185` → after: `L708-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L708-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L708-L719) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L184-L185)

```diff
-       constructor(ff) {
-         this.host = ff, this.ready = void 0, this.state = uf, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       constructor(xx, Ex) {
+         var Hx, Kx, rx;
+         this.canvas = xx, this.options = Ex, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const Ex = Math.min(xx - this.lastAt, 50);
+           this.lastAt = xx, this.spawnLingering(Ex), this.step(Ex), this.draw();
+           const Hx = xx < this.embersUntil || xx < this.rainUntil;
+           this.frame = this.particles.length > 0 || Hx ? requestAnimationFrame(this.zp) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = xx.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Ex.phone ? 1.5 : 2), this.sprites = (Hx = Ex.wrap, Kx = Jx[Ex.tier], rx = this.scale, {
+           burst: ix[Hx](rx),
+           spark: Wx(Kx, rx),
+           rain: [Ox("#ffc83d", rx, 16), mx("#ffc83d", rx), mx("#fff1b8", rx)]
+         }), this.resize()
```

#### 18. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L187-L190` → after: `L721-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L721-L726) · [Before (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L187-L190)

```diff
-       readyWithin(ff) {
-         return Promise.race([this.ready, new Promise((tf => {
-           setTimeout(tf, ff)
-         }))])
+       resize() {
+         const {
+           clientWidth: xx,
+           clientHeight: Ex
+         } = this.canvas;
+         this.canvas.width = Math.round(xx * this.scale), this.canvas.height = Math.round(Ex * this.scale)
```

#### 19. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L192-L193` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L728-L729) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L192-L193)

```diff
-       current() {
-         return this.state
+       count(xx) {
+         return Math.round(this.options.phone ? xx / 2 : xx)
```

#### 20. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L195-L198` → after: `L731-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L731-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L731-L766) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L195-L198)

```diff
-       playerState() {
-         return {
-           pack: this.playerPack,
-           gameSource: null
+       add(xx) {
+         this.particles.push({
+           motion: "fall",
+           vx: 0,
+           VV: 0,
+           gravity: 0,
+           drag: 0,
+           rotation: Math.random() * Math.PI * 2,
+           spin: 0,
+           flutterSpeed: 0,
+           fromX: xx.x,
+           fromY: xx.y,
+           toX: xx.x,
+           toY: xx.y,
+           floorY: 1 / 0,
+           additive: !1,
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L201-L203` → after: `L769-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L769-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L769-L803) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L201-L203)

```diff
-       onPlayerPackChange(ff) {
-         return this.ownListeners.add(ff), () => {
-           this.ownListeners.delete(ff)
+       burst(xx, Ex, Hx, Kx) {
+         const rx = zx[this.options.wrap];
+         for (let vx = 0; vx < this.count(Hx); vx++) {
+           const Hx = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             vx = Nx(rx.speed);
+           this.add({
+             sprite: Cx(this.sprites.burst),
+             x: xx + 30 * (Math.random() - .5),
+             y: Ex,
+             vx: Math.cos(Hx) * vx,
+             VV: Math.sin(Hx) * vx,
+             gravity: rx.gravity,
+             drag: rx.drag,
+             spin: 14 * (Math.random() - .5),
+             flutterSpeed: rx.flutter ? Nx([8, 16]) : 0,
+             size: Nx([.7, 1.15]),
+ ... (19 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L206-L207` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L806-L808) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L206-L207)

```diff
-       isUsingCustomGameTexturePack(ff) {
-         return (0, Df.h)(this.state, ff)
+       linger(xx, Ex, Hx) {
+         const Kx = performance.now();
+         this.embersX = xx, this.embersUntil = Kx + Ex, this.rainUntil = Hx ? Kx + Math.min(Ex, 1800) : 0, this.wake()
```

#### 23. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L209-L210` → after: `L810-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L810-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L810-L838) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L209-L210)

```diff
-       setGamePackConfirm(ff) {
-         this.confirmGamePack = ff
+       spawnLingering(xx) {
+         const {
+           clientWidth: Ex,
+           clientHeight: Hx
+         } = this.canvas, Kx = performance.now(), rx = (Kx < this.embersUntil ? this.count(14) : 0) + (Kx < this.rainUntil ? this.count(50) : 0);
+         for (this.spawnCarry += rx * xx / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Kx < this.rainUntil && Math.random() < .75 ? this.add({
+           sprite: Cx(this.sprites.rain),
+           x: Math.random() * Ex,
+           y: -20,
+           vx: 60 * (Math.random() - .5),
+           VV: Nx([160, 320]),
+           gravity: 500,
+           drag: .2,
+           spin: 8 * (Math.random() - .5),
+           flutterSpeed: Nx([6, 12]),
+           size: Nx([.6, 1]),
+ ... (13 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L212-L217` → after: `L840-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L840-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L840-L842) · [Before (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L212-L217)

```diff
-       subscribe(ff) {
-         return this.listeners.set(ff, null), this.ready.then((() => {
-           this.deliver(ff)
-         })), () => {
-           this.listeners.delete(ff)
-         }
+       clear() {
+         var xx;
+         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (xx = this.context) || void 0 === xx || xx.clearRect(0, 0, this.canvas.width, this.canvas.height)
```

#### 25. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L219-L250` → after: `L844-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L844-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L844-L861) · [Before (L219-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L219-L250)

```diff
-       async setPlayerPack(ff) {
-         const tf = Cf(ff) ? null : ff;
-         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(tf), this.change({
-           pack: tf,
-           gameSource: null
-         }, !1);
-         const If = await this.storePlayerPack(tf);
-         return If && this.announce(), If
-       }
-       async packForGame(ff, tf, If) {
-         let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
-         await this.readyWithin(Math.max(0, (null !== If && void 0 !== If ? If : performance.now() + sf.c) - performance.now()));
-         const Lf = ++this.picks,
-           nf = () => this.Cz || this.picks !== Lf || !ef(),
-           Ef = () => {
-             this.Cz || this.picks !== Lf || ef() || this.usePlayerPack()
- ... (16 more removed lines; see GitHub link above)
+       stop() {
+         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
+       }
+       wake() {
+         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.zp), this.canvas.style.visibility = "visible")
+       }
+       step(xx) {
+         const Ex = xx / 1e3;
+         let Hx = 0;
+         for (const Kx of this.particles)
+           if (Kx.ageMs += xx, !(Kx.ageMs >= Kx.lifeMs)) {
+             if ("converge" === Kx.motion) {
+               const xx = Kx.ageMs / Kx.lifeMs,
+                 Ex = xx * xx * xx;
+               Kx.x = Kx.fromX + (Kx.toX - Kx.fromX) * Ex, Kx.y = Kx.fromY + (Kx.toY - Kx.fromY) * Ex
+             } else {
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L253-L289` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L883) · [Before (L253-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L253-L289)

```diff
-         }(2e4);
-         try {
-           const ff = await Promise.race([tf.packKey(af), Xf.passed]);
-           if (null !== ff && this.onGamePack && this.state.gameSource === ff) return void Ef();
-           if (null !== ff && ff === this.skippedKey) return void(this.Cz || this.picks !== Lf || this.usePlayerPack());
-           Df = null === ff ? null : await Promise.race([of(af, ff, tf), Xf.passed])
-         } catch (Uf) {
-           const ff = !this.Cz && this.picks === Lf && this.holdsOtherGamePack(af);
-           this.host.warn(`the texture pack of ${af} didn't load: ${ff?"the player's own shows":"the pack in play stays"}`, Uf), ff && this.usePlayerPack(), Ef(), uf = {
-             error: Uf
-           }
-         } finally {
-           Xf.clear()
-         }
-         if (null !== uf) return void(nf() || this.isUsingCustomGameTexturePack(af) || !await this.retryAfterFailure(af, uf.error) || nf() || await this.packForGame(ff, tf, void 0, ef));
-         if (nf()) return void Ef();
- ... (21 more removed lines; see GitHub link above)
+           xx.globalAlpha = 1, xx.globalCompositeOperation = "source-over"
```

#### 27. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L292` → after: `L886-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L886-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L886-L907) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L292)

```diff
-       async retryAfterFailure(ff, tf) {
+     }
+     var xE = Hx(3960),
+       EE = Hx(1884),
+       HE = Hx(1891),
+       KE = Hx(3052);
+     var rE = Hx(4631);
+     const vE = 5e3;
+ 
+     function BE(xx) {
+       let {
+         request: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, Bx.J)(), {
+         userContext: rx
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L294-L299` → after: `L909-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L909-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L909-L965) · [Before (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L294-L299)

```diff
-         const bf = null === (If = this.confirmGamePack) || void 0 === If ? void 0 : If.failed;
-         if (void 0 === bf) return !1;
-         try {
-           return await bf(ff, tf)
-         } catch (tf) {
-           return this.host.warn(`the texture pack failure prompt of ${ff} failed: the pack is skipped`, tf), !1
+         const Hx = yx.l.find((Ex => Ex.id === xx));
+         return null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.id) && void 0 !== Ex ? Ex : "classic"
+       }(Gx.wrap), bx = (Fx = Gx.gems) >= Ux[3] ? 3 : Fx >= Ux[2] ? 2 : 1;
+       var Fx;
+       const Xx = `${Ax}:t${bx}`,
+         [qx] = (0, Kx.useState)((() => function(xx, Ex) {
+           const [Hx] = xx.cosmeticPacks;
+           let Kx = null;
+           if ((0, xE.d)(xx) ? Kx = "rank" : void 0 === Hx && xx.premiumCurrency > 0 && (Kx = "gems"), void 0 === Hx) return {
+             cosmetics: Ex,
+             badge: Kx
+           };
+           const rx = (0, EE.d)(Hx),
+             vx = void 0 === rx ? void 0 : HE.b[rx];
+           if (void 0 !== vx) return {
+             cosmetics: vx.cosmetics,
+ ... (41 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L301-L311` → after: `L967-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L967-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L967-L1169) · [Before (L301-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L301-L311)

```diff
-       }
-       async readPlayerPack() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (null !== ff && this.ownAnnouncements.delete(ff)) return;
-         await this.ready;
-         const tf = this.ownChanges;
-         let If;
-         try {
-           If = await this.host.store.getItem(nf.e, !0)
-         } catch (ef) {
-           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", ef)
+       }), []), (0, Kx.useEffect)((() => {
+         const xx = (0, rE.b)(),
+           Hx = Nx.canvas.current,
+           Kx = Hx && !xx ? new sx(Hx, {
+             wrap: Ax,
+             tier: bx,
+             phone: tx
+           }) : null,
+           rx = () => {
+             null === Kx || void 0 === Kx || Kx.resize()
+           };
+         window.addEventListener("resize", rx),
+           function(xx) {
+             for (const Ex of ["wobble", "pop", "sparkle", "sting"]) Dx.e.preload(gx(Ex, xx))
+           }(bx), Ix("arrive");
+         const vx = new lx({
+ ... (187 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L320-L321` → after: `L1172-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1172-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L1172-L1229) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L320-L321)

```diff
-       joinedWithout() {
-         this.picks++
+   },
+   40309: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => rx
+     });
+     var Kx = Hx(3130);
+ 
+     function rx(xx) {
+       return xx === (0, Kx.e)().XM ? (0, Kx.e)().gM : xx
+     }
+   },
+   40301: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Qx
+     });
+     var Kx = Hx(12032),
+ ... (42 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L323-L324` → after: `L1231-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1231-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L1231-L1295) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L323-L324)

```diff
-       dispose() {
-         this.Cz = !0, this.listeners.clear()
+       play() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const Ex = this._howl.play(Bx.d);
+         xx && this._howl.loop(!0, Ex);
+         let Hx = 1;
+         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Ex);
+         const Kx = {
+           stop: () => {
+             var xx;
+             return null === (xx = this.liveHowl()) || void 0 === xx || xx.stop(Ex), Kx
+           },
+           fade: (xx, Hx, rx) => {
+             var vx;
+             return null === (vx = this.liveHowl()) || void 0 === vx || vx.fade(xx, Hx, rx, Ex), Kx
+           },
+           rate: xx => {
+ ... (49 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L326-L347` → after: `L1297-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1297-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L1297-L1305) · [Before (L326-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L326-L347)

```diff
-       async readStored() {
-         const {
-           store: ff,
-           warn: tf
-         } = this.host;
-         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, af.f)(ff, !0, (ff => {
-           tf("the custom game's texture pack wasn't removed from storage", ff)
-         })).then((ff => {
-           this.takeOneShot(ff)
-         }), (ff => {
-           tf("the custom game's texture pack didn't read: the player's own shows", ff)
-         })), ff.getItem(nf.e, !0).then((ff => {
-           this.takeStoredOwn(ff)
-         }), (ff => {
-           tf("the stored texture pack didn't read: the default pack shows", ff), this.takeStoredOwn(null)
-         }))]), this.update()
- ... (6 more removed lines; see GitHub link above)
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, Bx.e)(this._howl, (() => {
+           this._unloaded = !0
```

#### 33. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L350-L352` → after: `L1308-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1308-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L1308-L1327) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L350-L352)

```diff
-       takeStoredOwn(ff) {
-         if (this.playerPicked || this.Cz) return;
-         if (this.ownChanges++, this.setOwn(wf(ff)), this.onGamePack) return;
+       setGlobalVolume(xx) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", xx), this._howl.volume(xx)
+       }
+       _setPannerAttr(xx) {
+         let {
+           id: Ex,
+           coneInnerAngle: Hx = 360,
+           coneOuterAngle: Kx = 360,
+           coneOuterGain: rx = 0,
+           distanceModel: vx = "inverse",
+           maxDistance: Bx = 1e3,
+           panningModel: ox = "HRTF",
+           refDistance: fx = Px.d,
+           rolloffFactor: cx = 1
+         } = xx;
+         const Tx = this.liveHowl();
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L354-L355` → after: `L1329-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1329-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L1329-L1336) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L354-L355)

```diff
-           pack: this.playerPack,
-           gameSource: null
+           coneInnerAngle: Hx,
+           coneOuterAngle: Kx,
+           coneOuterGain: rx,
+           distanceModel: vx,
+           maxDistance: Bx,
+           panningModel: ox,
+           refDistance: fx,
+           rolloffFactor: cx
```

#### 35. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L357-L386` → after: `L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L1338) · [Before (L357-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L357-L386)

```diff
-         0 === this.changes ? this.state = tf : this.change(tf, !1)
-       }
-       async update() {
-         const ff = this.playerPack,
-           tf = null === ff || void 0 === ff ? void 0 : ff.metaData.id;
-         if (!ff || !tf || !this.host.fetchLatest || tf === ef.b || tf === ef.m.CUSTOM) return;
-         const If = ef.n[tf];
-         if (void 0 === If || ff.metaData.version >= If) return;
-         let bf;
-         try {
-           bf = wf(await this.host.fetchLatest(tf))
-         } catch (Lf) {
-           return void this.host.warn(`texture pack ${tf} didn't update to version ${If}`, Lf)
-         }
-         null === bf || this.Cz || this.playerPack !== ff || (this.ownChanges++, this.setOwn(bf), this.onGamePack || this.change({
-           pack: bf,
- ... (14 more removed lines; see GitHub link above)
+         Tx.pannerAttr(px, Ex)
```

#### 36. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L388-L399` → after: `L1340-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1340-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L1340-L1346) · [Before (L388-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L388-L399)

```diff
-       usePlayerPack() {
-         this.onGamePack && this.change({
-           pack: this.playerPack,
-           gameSource: null
-         }, !1)
-       }
-       async storePlayerPack(ff) {
-         try {
-           return null === ff ? (await this.host.store.removeItem(nf.e), !0) : await this.host.store.setItem(nf.e, ff)
-         } catch (tf) {
-           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", tf), !1
-         }
+     }
+     const Qx = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Yx.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zx.l.subscribe("appManagerUpdated|soundVolume", (xx => {
+           const Ex = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const Hx of Ex) Hx.setGlobalVolume(xx)
+         }))
```

#### 37. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L401-L404` → after: `L1348-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1348-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L1348-L1360) · [Before (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L401-L404)

```diff
-       change(ff, tf) {
-         if (!this.Cz) {
-           this.changes++, this.onGamePack = tf, this.state = ff;
-           for (const ff of [...this.listeners.keys()]) this.deliver(ff)
+       play(xx, Ex) {
+         var Hx;
+         let vx, Bx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Hx = (0, hx.e)()) || void 0 === Hx ? void 0 : Hx.gM,
+           ox = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Px.b,
+           fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Px.d,
+           Tx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var Zx;
+         (0, hx.e)() ? vx = !!Array.isArray(Bx) || (0, cx.e)(Bx) !== (null === (Zx = (0, hx.e)()) || void 0 === Zx ? void 0 : Zx.gM): vx = !1;
+         const jx = (0, Kx.k)(xx),
+           Sx = this.loadSound(vx ? this.spatialSounds : this.stereoSounds, xx);
+         if (!vx) {
+           const xx = Sx.play(Tx);
+           return xx.setRelativeVolume(Ex), xx
```
