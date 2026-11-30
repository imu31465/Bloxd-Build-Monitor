# Changed — Bundle Modifications Report (Part 018 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `18 / 76` (**269** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 33. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L403-L447` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L603-L604) · [Before (L403-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L403-L447)

```diff
-       serialize() {
-         const WW = mW.d.Serialize(this);
-         let iW;
-         for (iW in WW.customType = "BABYLON.ShaderMaterial", WW.uniqueId = this.uniqueId, WW.options = this._options, WW.shaderPath = this._shaderPath, WW.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, WW.stencil = this.stencil.serialize(), WW.textures = {}, this._texture … [truncated]
-         for (iW in WW.textureArrays = {}, this._textureArrays) {
-           WW.textureArrays[iW] = [];
-           const OW = this._textureArrays[iW];
-           for (let mW = 0; mW < OW.length; mW++) WW.textureArrays[iW].push(OW[mW].serialize())
-         }
-         for (iW in WW.ints = {}, this._ints) WW.ints[iW] = this._ints[iW];
-         for (iW in WW.uints = {}, this._uints) WW.uints[iW] = this._uints[iW];
-         for (iW in WW.floats = {}, this._floats) WW.floats[iW] = this._floats[iW];
-         for (iW in WW.floatsArrays = {}, this._floatsArrays) WW.floatsArrays[iW] = this._floatsArrays[iW];
-         for (iW in WW.colors3 = {}, this._colors3) {
-           const OW = this._colors3[iW];
-           WW.colors3[iW] = [OW.r, OW.g, OW.b]
- ... (29 more removed lines; see GitHub link above)
+       static CreateRGBATexture(CC, DC, lC, oC, PC) {
+         return new aC(CC, DC, lC, oC, 5, PC, !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5], arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3, arguments.length > 8 && void 0 !== … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L450-L569` → after: `L607-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L607-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/299.js#L607-L620) · [Before (L450-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/299.js#L450-L569)

```diff
- 
-     function kW(WW, iW, OW) {
-       const EW = mW.d.Parse((() => new UW(WW.name, iW, WW.shaderPath, WW.options, WW.storeEffectOnSubMeshes)), WW, iW, OW);
-       let PW;
-       for (PW in WW.stencil && EW.stencil.parse(WW.stencil, iW, OW), WW.textures) EW.setTexture(PW, LW.h.Parse(WW.textures[PW], iW, OW));
-       for (PW in WW.textureArrays) {
-         const mW = WW.textureArrays[PW],
-           NW = [];
-         for (let WW = 0; WW < mW.length; WW++) NW.push(LW.h.Parse(mW[WW], iW, OW));
-         EW.setTextureArray(PW, NW)
-       }
-       for (PW in WW.ints) EW.setInt(PW, WW.ints[PW]);
-       for (PW in WW.uints) EW.setUInt(PW, WW.uints[PW]);
-       for (PW in WW.floats) EW.setFloat(PW, WW.floats[PW]);
-       for (PW in WW.floatsArrays) EW.setFloats(PW, WW.floatsArrays[PW]);
-       for (PW in WW.colors3) {
- ... (104 more removed lines; see GitHub link above)
+   },
+   43476: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC.e
+     });
+     var oC = lC(42899);
+     (0, oC.g)()
+   },
+   42639: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC.e
+     });
+     var oC = lC(42644);
+     (0, oC.b)()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L6)

```diff
-   42e3: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       default: () => dO
+   42747: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => SC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L74` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L15) · [Before (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L74)

```diff
-     var mW = OW(62),
-       EW = OW(1089),
-       NW = OW.n(EW);
-     const PW = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       LW = 3e3;
- 
-     function cW(WW) {
-       return WW.down && WW.inPlay && !WW.bound
-     }
- 
-     function wW(WW, iW) {
-       let OW = 0,
-         mW = WW.length;
-       for (; OW < mW;) {
-         const EW = OW + mW >> 1;
-         WW[EW].atMs <= iW ? OW = EW + 1 : mW = EW
- ... (51 more removed lines; see GitHub link above)
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39144),
+       AC = lC(42752),
+       KC = lC(42781),
+       LC = lC(42726),
+       vC = lC(42651);
+     let bC = (() => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L76-L163` → after: `L17-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L17-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L17-L41) · [Before (L76-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L76-L163)

```diff
-       const OW = xW[WW];
-       if (void 0 !== OW) return OW;
-       const mW = null !== (iW = /^(?:Key|Digit)(.)$/.exec(WW)) && void 0 !== iW ? iW : /^Numpad(.+)$/.exec(WW);
-       return null !== mW ? WW.startsWith("Numpad") ? `Num ${mW[1]}` : mW[1] : WW
-     }
-     const AW = 250,
-       bW = 60;
-     var jW = OW(1283);
-     const UW = 6;
- 
-     function kW(WW) {
-       const iW = Math.max(0, Math.floor(WW / 1e3)),
-         OW = Math.floor(iW / 3600),
-         mW = Math.floor(iW % 3600 / 60),
-         EW = String(iW % 60).padStart(2, "0");
-       return OW > 0 ? `${OW}:${String(mW).padStart(2,"0")}:${EW}` : `${mW}:${EW}`
- ... (72 more removed lines; see GitHub link above)
+       let DC, lC, AC, KC, bC, cC, hC, kC, QC, rC, yC, iC = [],
+         XC = [],
+         RC = [],
+         EC = [],
+         xC = [],
+         nC = [],
+         wC = [],
+         uC = [],
+         jC = [],
+         SC = [],
+         BC = [],
+         sC = [],
+         ZC = [],
+         UC = [],
+         TC = [],
+         dC = [],
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L165-L200` → after: `L43-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L43-L55) · [Before (L165-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L165-L200)

```diff
-       }), []);
-       const nW = (0, mW.useMemo)((() => 0 === YW ? null : function(WW, iW, OW) {
-           const mW = Math.max(1, Math.min(OW, Math.floor(iW.durationMs / AW))),
-             EW = iW.durationMs / mW,
-             NW = new Array(mW).fill(0);
-           for (const PW of WW) iW.contains(PW.atMs) && NW[Math.min(mW - 1, Math.floor(iW.toPosition(PW.atMs) / EW))]++;
-           return {
-             bucketMs: EW,
-             fps: NW.map((WW => 0 === WW ? null : 1e3 * WW / EW))
-           }
-         }(OW, xW, Math.round(YW))), [OW, xW, YW]),
-         uW = iW.lowFps,
-         oW = (0, mW.useMemo)((() => null === nW ? null : (WW, iW, OW, mW) => {
-           ! function(WW, iW, OW, mW, EW, NW) {
-             WW.clearRect(0, 0, OW, mW);
-             const PW = OW / iW.fps.length;
- ... (20 more removed lines; see GitHub link above)
+         attachControl(CC) {
+           CC = vC.j.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.YV(), this._engine = this._scene.eQ(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+             this._keys.length = 0
+           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((DC => {
+             const lC = DC.event;
+             if (!lC.metaKey)
+               if (DC.type === LC.b.KEYDOWN) {
+                 if (-1 !== this.keysUp.indexOf(lC.keyCode) || -1 !== this.keysDown.indexOf(lC.keyCode) || -1 !== this.keysLeft.indexOf(lC.keyCode) || -1 !== this.keysRight.indexOf(lC.keyCode) || -1 !== this.keysUpward.indexOf(lC.keyCode) || -1 !== this.keysDownward.indexOf(lC.key … [truncated]
+                   -1 === this._keys.indexOf(lC.keyCode) && this._keys.push(lC.keyCode), CC || lC.preventDefault()
+                 }
+               } else if (-1 !== this.keysUp.indexOf(lC.keyCode) || -1 !== this.keysDown.indexOf(lC.keyCode) || -1 !== this.keysLeft.indexOf(lC.keyCode) || -1 !== this.keysRight.indexOf(lC.keyCode) || -1 !== this.keysUpward.indexOf(lC.keyCode) || -1 !== this.keysDownward.indexOf(l … [truncated]
+               const DC = this._keys.indexOf(lC.keyCode);
+               DC >= 0 && this._keys.splice(DC, 1), CC || lC.preventDefault()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L202-L204` → after: `L57-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L57-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L57-L71) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L202-L204)

```diff
-             return {
-               presses: EW,
-               unbound: NW
+           })))
+         }
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const CC = this.camera,
+               DC = CC.movement.input,
+               lC = DC.getEntry("keyboard", "translate"),
+               oC = DC.getEntry("keyboard", "rotate"),
+               aC = oC?.sensitivity ?? 1,
+               AC = CC._localDirection.ZDC(0, 0, 0);
+             for (let PC = 0; PC < this._keys.length; PC++) {
+               const DC = this._keys[PC]; - 1 !== this.keysLeft.indexOf(DC) ? AC.x -= 1 : -1 !== this.keysUp.indexOf(DC) ? AC.z += 1 : -1 !== this.keysRight.indexOf(DC) ? AC.x += 1 : -1 !== this.keysDown.indexOf(DC) ? AC.z -= 1 : -1 !== this.keysUpward.indexOf(DC) ? AC.y += 1 : -1 … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L206-L243` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L73-L75) · [Before (L206-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L206-L243)

```diff
-           }(EW.keys, xW, Math.max(1, Math.round(YW)));
-           return (iW, OW, mW, EW) => {
-             ! function(WW, iW, OW, mW, EW) {
-               WW.clearRect(0, 0, OW, mW);
-               const NW = OW / iW.presses.length;
-               iW.presses.forEach(((OW, PW) => {
-                 if (0 === OW) return;
-                 const LW = iW.unbound[PW] > 0;
-                 WW.globalAlpha = LW ? 1 : Math.min(1, .35 + .15 * OW), WW.fillStyle = LW ? EW.unbound : EW.presses, WW.fillRect(PW * NW, 0, Math.max(LW ? 2 : 1, NW), mW)
-               })), WW.globalAlpha = 1
-             }(iW, WW, OW, mW, {
-               presses: sW(EW, "--brv-key-press"),
-               unbound: sW(EW, "--brv-key-unbound")
-             })
-           }
-         }), [EW, xW, YW]),
- ... (22 more removed lines; see GitHub link above)
+             if (lC && (0 !== AC.x || 0 !== AC.y || 0 !== AC.z)) {
+               const DC = CC._computeLocalCameraSpeed() * (lC.sensitivity ?? 1);
+               AC.normalize().scaleInPlace(DC), CC.YV().useRightHandedSystem && (AC.z *= -1), CC.getViewMatrix().invertToRef(CC._cameraTransformMatrix), PC.k.TransformNormalToRef(AC, CC._cameraTransformMatrix, CC._transformedDirection), CC.cameraDirection.addInPlace(CC._transforme … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L255-L320` → after: `L78-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L78-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L78-L103) · [Before (L255-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L255-L320)

```diff
-         },
-         VW = null === TW || 0 === YW ? null : {
-           px: TW,
-           positionMs: Math.max(0, Math.min(YW, TW)) / YW * HW
-         },
-         pW = null === VW || null === nW ? null : function(WW, iW) {
-           const OW = Math.max(0, Math.min(WW.fps.length - 1, Math.floor(iW / WW.bucketMs))),
-             mW = WW.fps[OW];
-           return null === mW ? null : Math.round(mW)
-         }(nW, VW.positionMs),
-         fW = null !== VW && wW.some((WW => VW.px >= gW(WW.startMs) && VW.px < gW(WW.endMs))),
-         CW = null === VW ? void 0 : NW.find((WW => {
-           var iW;
-           return VW.px >= gW(WW.atMs) - UW && VW.px <= gW(null !== (iW = WW.endMs) && void 0 !== iW ? iW : WW.atMs) + UW
-         })),
-         XW = null === VW ? void 0 : eW.find((WW => VW.px >= gW(WW.startMs) - UW && VW.px <= gW(WW.endMs) + UW));
- ... (50 more removed lines; see GitHub link above)
+         }
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
+         }
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const CC = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * CC
+         }
+       }, (() => {
+         const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L347-L370` → after: `L106-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L106-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L106-L241) · [Before (L347-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L347-L370)

```diff
-           children: [kW(VW.positionMs), null !== pW && ` \xb7 ${tW.fps(pW)}`, void 0 !== CW && ` \xb7 ${MW(CW,tW)}`, fW && ` \xb7 ${tW.videoGap}`, void 0 !== XW && ` \xb7 ${tW.unboundKeys((BW=XW.keys,BW.map((WW=>{let[iW,OW]=WW;return OW>1?`${lW(iW)} \xd7${OW}`:lW(iW)})).join(", " … [truncated]
-         })]
-       });
-       var BW
-     }
-     var YW = OW(5378),
-       yW = OW(1172),
-       TW = OW(5268),
-       JW = OW(1383),
-       hW = OW(1532),
-       HW = OW(1391),
-       nW = OW(7488),
-       uW = OW(6007),
-       oW = OW(5998);
-     const dW = [.5, 1, 2, 4, 8, 16];
-     var eW = OW(42009);
- ... (8 more removed lines; see GitHub link above)
+           metadata: PC
+         }, iC, XC), (0, oC.g)(null, null, lC, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "keysUpward" in CC,
+             get: CC => CC.keysUpward,
+             set: (CC, DC) => {
+               CC.keysUpward = DC
+             }
+           },
+           metadata: PC
+         }, RC, EC), (0, oC.g)(null, null, AC, {
+           kind: "field",
+ ... (120 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L372-L393` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L243-L261) · [Before (L372-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L372-L393)

```diff
-       }
-       return OW
-     }
-     class gW {
-       constructor(WW) {
-         this.kj = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.kj = vW(WW), this.positionStarts = [];
-         let iW = 0;
-         for (const OW of this.kj) this.positionStarts.push(iW), iW += OW.endMs - OW.startMs;
-         this.durationMs = iW
-       }
-       get startMs() {
-         var WW, iW;
-         return null !== (WW = null === (iW = this.kj[0]) || void 0 === iW ? void 0 : iW.startMs) && void 0 !== WW ? WW : 0
-       }
-       get endMs() {
-         var WW, iW;
- ... (6 more removed lines; see GitHub link above)
+       })(), CC
+     })();
+     KC.b.FreeCameraKeyboardMoveInput = bC;
+     var cC = lC(39174),
+       hC = lC(42724);
+     let kC = (() => {
+       var CC;
+       let DC, lC, PC = [],
+         AC = [],
+         KC = [],
+         LC = [];
+       return CC = class {
+         _applyPointerRotation(CC, DC) {
+           this._pointerConditions.button = this._currentActiveButton;
+           const lC = this.camera.movement.input.resolveInteraction("pointer", this._pointerConditions);
+           if (!lC || "rotate" !== lC.interaction) return;
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L395-L409` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L263-L265) · [Before (L395-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L395-L409)

```diff
-         return this.durationMs
-       }
-       toTime(WW) {
-         const iW = Math.max(0, Math.min(this.durationMs, WW));
-         for (let OW = this.kj.length - 1; OW >= 0; OW--)
-           if (iW >= this.positionStarts[OW]) return this.kj[OW].startMs + (iW - this.positionStarts[OW]);
-         return this.startMs
-       }
-       contains(WW) {
-         return this.kj.some((iW => WW >= iW.startMs && WW < iW.endMs))
-       }
-       nextPlayableTime(WW) {
-         for (const iW of this.kj) {
-           if (WW < iW.startMs) return iW.startMs;
-           if (WW < iW.endMs) return WW
+         constructor() {
+           let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = CC, this.buttons = (0, oC.k)(this, PC, [0, 1, 2]), this.angularSensibility = ((0, oC.k)(this, AC), (0, oC.k)(this, KC, 2e3)), this._pointerInput = (0, oC.k)(this, LC), this._previousPosition = null, this.onPointerMovedObservable = new cC.c, this._all … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L411-L478` → after: `L267-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L267-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L267-L310) · [Before (L411-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L411-L478)

```diff
-         return null
-       }
-     }
- 
-     function DW(WW) {
-       return [...WW].sort(((WW, iW) => WW.startMs - iW.startMs))
-     }
- 
-     function VW(WW, iW) {
-       let OW = 1 / 0,
-         mW = -1 / 0;
-       const EW = WW => {
-         OW = Math.min(OW, WW), mW = Math.max(mW, WW)
-       };
-       for (const NW of [...WW.videoSegments, ...WW.telemetryChunks]) EW(NW.startMs), EW(NW.endMs);
-       for (const NW of WW.domEvents) EW(iW.toEpoch(NW.timestamp));
- ... (52 more removed lines; see GitHub link above)
+         attachControl(CC) {
+           CC = vC.j.BackCompatCameraNoPreventDefault(arguments);
+           const DC = this.camera.eQ(),
+             lC = DC.getInputElement();
+           this._pointerInput || (this._pointerInput = oC => {
+             const aC = oC.event,
+               PC = "touch" === aC.pointerType;
+             if (!this.touchEnabled && PC) return;
+             if (oC.type !== hC.c.POINTERMOVE && -1 === this.buttons.indexOf(aC.button)) return;
+             const AC = aC.target;
+             if (oC.type === hC.c.POINTERDOWN) {
+               if (PC && -1 !== this._activePointerId || !PC && -1 !== this._currentActiveButton) return;
+               this._activePointerId = aC.pointerId;
+               try {
+                 AC?.setPointerCapture(aC.pointerId)
+               } catch (KC) {} - 1 === this._currentActiveButton && (this._currentActiveButton = aC.button), this._previousPosition = {
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L480-L494` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L312-L313) · [Before (L480-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L480-L494)

```diff
-         this.samples.sort(((WW, iW) => WW.domMs - iW.domMs))
-       }
-       toEpoch(WW) {
-         return WW + this.offsetAtDom(WW)
-       }
-       toDom(WW) {
-         return WW - this.offsetAtDom(WW)
-       }
-       offsetAtDom(WW) {
-         var iW, OW;
-         let mW = 0,
-           EW = this.samples.length - 1;
-         for (; mW < EW;) {
-           const iW = Math.ceil((mW + EW) / 2);
-           this.samples[iW].domMs <= WW ? mW = iW : EW = iW - 1
+         onContextMenu(CC) {
+           CC.preventDefault()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L496-L522` → after: `L315-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L315-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L315-L323) · [Before (L496-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L496-L522)

```diff
-         return null !== (iW = null === (OW = this.samples[mW]) || void 0 === OW ? void 0 : OW.offsetMs) && void 0 !== iW ? iW : 0
-       }
-     }
-     const XW = new Set([eW.h.MouseMove, eW.h.MouseInteraction, eW.h.Scroll, eW.h.Input, eW.h.TouchMove, eW.h.Drag]),
-       BW = "bloxd-active",
-       qW = "player_death",
-       RW = "error",
-       GW = {
-         $exception: "error",
-         [RW]: "error",
-         death: "death",
-         [qW]: "death"
-       };
- 
-     function IW(WW, iW, OW) {
-       return function(WW, iW) {
- ... (11 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._observer) {
+             if (this.camera.YV()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const CC = this.camera.eQ().getInputElement();
+               CC && CC.removeEventListener("contextmenu", this._contextMenuBind)
+             }
+             this.onPointerMovedObservable && this.onPointerMovedObservable.clear(), this._observer = null, this._onMouseMove = null, this._previousPosition = null
+           }
+           this._activePointerId = -1, this._currentActiveButton = -1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L524-L532` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L325-L326) · [Before (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L524-L532)

```diff
-         return OW
-       }(function(WW) {
-         const iW = [];
-         for (const OW of WW) {
-           const WW = iW.at(-1);
-           void 0 !== WW && OW.atMs - WW.endMs <= 5e3 ? WW.endMs = OW.atMs : iW.push({
-             startMs: OW.atMs,
-             endMs: OW.atMs
-           })
+         getClassName() {
+           return "FreeCameraMouseInput"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L534-L610` → after: `L328-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L328-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L328-L363) · [Before (L534-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L534-L610)

```diff
-         return iW
-       }(WW), vW([...iW, ...OW])).filter((WW => WW.endMs - WW.startMs >= 1e3))
-     }
- 
-     function aW(WW) {
-       var iW, OW, mW;
-       return WW.type === eW.e.IncrementalSnapshot ? XW.has(null !== (OW = null === (mW = WW.data) || void 0 === mW ? void 0 : mW.source) && void 0 !== OW ? OW : -1) : WW.type === eW.e.Custom && (null === (iW = WW.data) || void 0 === iW ? void 0 : iW.tag) === BW
-     }
- 
-     function rW(WW, iW) {
-       const OW = [];
-       for (const PW of WW)
-         if (PW.type === eW.e.Custom) {
-           var mW;
-           const WW = null === (mW = PW.data) || void 0 === mW ? void 0 : mW.tag,
-             EW = void 0 === WW ? void 0 : GW[WW];
- ... (61 more removed lines; see GitHub link above)
+         getSimpleName() {
+           return "mouse"
+         }
+       }, (() => {
+         const vC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DC = [(0, aC.J)()], lC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
+           kind: "field",
+           name: "buttons",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "buttons" in CC,
+             get: CC => CC.buttons,
+             set: (CC, DC) => {
+               CC.buttons = DC
+             }
+ ... (20 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L612-L689` → after: `L365-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L365-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L365-L379) · [Before (L612-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L612-L689)

```diff
-       }
-       get(WW) {
-         const iW = this.getFresh(WW);
-         return null !== iW ? iW : null === this.source || this.unavailable.has(WW) || this.failedFetches > 0 ? "failed" : "pending"
-       }
-       needs(WW) {
-         return null === this.getFresh(WW) && !this.unavailable.has(WW)
-       }
-       request(WW) {
-         if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
-         const iW = WW.filter((WW => this.needs(WW)));
-         iW.length > 0 && this.fetch(this.source, iW.slice(0, this.source.maxSequences))
-       }
-       destroy() {
-         this.destroyed = !0
-       }
- ... (62 more removed lines; see GitHub link above)
+       })(), CC
+     })();
+     KC.b.FreeCameraMouseInput = kC;
+     var QC = lC(42730);
+     let rC = (() => {
+       var CC;
+       let DC, lC, PC, AC = [],
+         KC = [],
+         LC = [],
+         bC = [],
+         kC = [],
+         rC = [];
+       return CC = class {
+         constructor() {
+           this.wheelPrecisionX = (0, oC.k)(this, AC, 3), this.wheelPrecisionY = ((0, oC.k)(this, KC), (0, oC.k)(this, LC, 3)), this.wheelPrecisionZ = ((0, oC.k)(this, bC), (0, oC.k)(this, kC, 3)), this.onChangedObservable = ((0, oC.k)(this, rC), new cC.c), this._wheelDeltaX = 0,  … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L691-L696` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L381-L387) · [Before (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L691-L696)

```diff
-       }
-       replaceUrls(WW) {
-         this.urls.reset(mi(WW));
-         for (const iW of this.chunks) {
-           const OW = WW.find((WW => WW.startMs === iW.chunk.startMs && WW.endMs === iW.chunk.endMs));
-           void 0 !== OW && (iW.chunk = OW, "failed" === iW.status && (iW.status = "idle"))
+         attachControl(CC) {
+           CC = vC.j.BackCompatCameraNoPreventDefault(arguments), this._wheel = DC => {
+             if (DC.type !== hC.c.POINTERWHEEL) return;
+             const lC = DC.event,
+               oC = lC.deltaMode === QC.d.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+             this._wheelDeltaX += this.wheelPrecisionX * oC * lC.deltaX / this._normalize, this._wheelDeltaY -= this.wheelPrecisionY * oC * lC.deltaY / this._normalize, this._wheelDeltaZ += this.wheelPrecisionZ * oC * lC.deltaZ / this._normalize, lC.preventDefault && (CC || lC.pre … [truncated]
+           }, this._observer = this.camera.YV()._inputManager._addCameraPointerObserver(this._wheel, hC.c.POINTERWHEEL)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L698-L730` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L389-L390) · [Before (L698-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L698-L730)

```diff
-       }
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
-       }
-       getUrl(WW) {
-         var iW;
-         if (void 0 === WW.sequence) return null !== (iW = WW.url) && void 0 !== iW ? iW : null;
-         const OW = this.urls.get(WW.sequence);
-         return "string" === typeof OW ? null : OW.url
-       }
-       startLoad(WW, iW, OW) {
-         WW.status = "loading", WW.attempts++, this.loading++, OW(iW).then((iW => {
-           this.destroyed || (WW.status = "loaded", WW.telemetry = iW, this.merge(), this.onLoaded())
-         })).catch((iW => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${WW.chunk.startMs}-${WW.chunk.endMs}.`, iW), WW.status = WW.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
- ... (17 more removed lines; see GitHub link above)
+         detachControl() {
+           this._observer && (this.camera.YV()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L732-L748` → after: `L392-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L392-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L392-L416) · [Before (L732-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L732-L748)

```diff
-         const OW = WW.map((WW => function(WW, iW) {
-           const OW = WW.actions.at(-1);
-           if (void 0 === OW || 0 === OW.bits) return WW;
-           return {
-             ...WW,
-             actions: [...WW.actions, {
-               atMs: iW,
-               bits: 0
-             }]
-           }
-         }(ii(WW.telemetry), WW.endMs)));
-         this.merged = ii(OW), this.hidden = OW.flatMap(((iW, OW) => function(WW, iW) {
-           const OW = [];
-           let mW = null;
-           for (const {
-               atMs: EW,
- ... (1 more removed lines; see GitHub link above)
+         checkInputs() {
+           this.onChangedObservable.notifyObservers({
+             wheelDeltaX: this._wheelDeltaX,
+             wheelDeltaY: this._wheelDeltaY,
+             wheelDeltaZ: this._wheelDeltaZ
+           }), this._wheelDeltaX = 0, this._wheelDeltaY = 0, this._wheelDeltaZ = 0
+         }
+         getClassName() {
+           return "BaseCameraMouseWheelInput"
+         }
+         getSimpleName() {
+           return "mousewheel"
+         }
+       }, (() => {
+         const vC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DC = [(0, aC.J)()], lC = [(0, aC.J)()], PC = [(0, aC.J)()], (0, oC.g)(null, null, DC, {
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L750-L856` → after: `L418-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L418-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L418-L429) · [Before (L750-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L750-L856)

```diff
-             of WW.events) "hidden" === NW && null === mW ? mW = EW : "visible" === NW && null !== mW && (OW.push({
-             startMs: mW,
-             endMs: EW
-           }), mW = null);
-           return null !== mW && OW.push({
-             startMs: mW,
-             endMs: iW
-           }), vW(OW)
-         }(iW, WW[OW].endMs)))
-       }
-     }
- 
-     function ii(WW) {
-       return {
-         inputRecorded: WW.some((WW => WW.keys.length > 0)),
-         frames: WW.flatMap((WW => WW.frames)),
- ... (91 more removed lines; see GitHub link above)
+           },
+           metadata: vC
+         }, AC, KC), (0, oC.g)(null, null, lC, {
+           kind: "field",
+           name: "wheelPrecisionY",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "wheelPrecisionY" in CC,
+             get: CC => CC.wheelPrecisionY,
+             set: (CC, DC) => {
+               CC.wheelPrecisionY = DC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L858-L875` → after: `L431-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L431-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L431-L442) · [Before (L858-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L858-L875)

```diff
-           }
-           return vW(EW).filter((WW => WW.endMs - WW.startMs >= mW))
-         }(this.activityTimes, iW, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(WW) {
-           const {
-             timeline: iW
-           } = WW;
-           return [...rW(WW.domEvents, WW.domClock), ...WW.telemetry.events.filter((WW => {
-             let {
-               event: iW
-             } = WW;
-             return "contextLost" === iW
-           })).map((WW => {
-             let {
-               atMs: iW
-             } = WW;
-             return {
- ... (2 more removed lines; see GitHub link above)
+           },
+           metadata: vC
+         }, LC, bC), (0, oC.g)(null, null, PC, {
+           kind: "field",
+           name: "wheelPrecisionZ",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "wheelPrecisionZ" in CC,
+             get: CC => CC.wheelPrecisionZ,
+             set: (CC, DC) => {
+               CC.wheelPrecisionZ = DC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L877-L888` → after: `L444-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L444-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L444-L450) · [Before (L877-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L877-L888)

```diff
-           })), ...WW.hidden.map((WW => ({
-             kind: "hidden",
-             atMs: WW.startMs,
-             endMs: WW.endMs
-           }))), ...WW.extraMarkers].filter((WW => WW.atMs >= iW.startMs && WW.atMs <= iW.endMs && (iW.contains(WW.atMs) || iW.contains(WW.atMs - 1)))).sort(((WW, iW) => WW.atMs - iW.atMs))
-         }({
-           domEvents: this.data.domEvents,
-           domClock: this.domClock,
-           telemetry: WW,
-           extraMarkers: this.data.markers,
-           hidden: iW,
-           timeline: this.timeline
+           },
+           metadata: vC
+         }, kC, rC), vC && Object.defineProperty(CC, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: vC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L890-L906` → after: `L452-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L452-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L452-L464) · [Before (L890-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L890-L906)

```diff
-       }
-     }
- 
-     function Pi(WW) {
-       return iW => WW >= iW.startMs && WW < iW.endMs
-     }
-     class Li {
-       constructor() {
-         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
-           handler: (WW, iW, OW) => {
-             let {
-               replayer: mW
-             } = OW;
-             this.record(WW), iW && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
-               this.settleQueued = !1, this.settle(mW)
-             })))
- ... (1 more removed lines; see GitHub link above)
+       })(), CC
+     })();
+     var yC;
+     ! function(CC) {
+       CC[CC.MoveRelative = 0] = "MoveRelative", CC[CC.RotateRelative = 1] = "RotateRelative", CC[CC.MoveScene = 2] = "MoveScene"
+     }(yC || (yC = {}));
+     let iC = (() => {
+       var CC;
+       let DC, lC, AC, KC, LC, vC, bC, cC, hC, kC = rC,
+         QC = [];
+       return CC = class extends kC {
+         constructor() {
+           super(...arguments), this.camera = (0, oC.k)(this, QC), this._moveRelative = PC.k.Zero(), this._rotateRelative = PC.k.Zero(), this._moveScene = PC.k.Zero(), this._wheelXAction = yC.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = yC.MoveRelative, thi … [truncated]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L908-L933` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L466-L467) · [Before (L908-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L908-L933)

```diff
-       }
-       settle(WW) {
-         const iW = WW.iframe.contentDocument;
-         if (null === iW || void 0 === iW || !iW.documentElement.classList.contains("rrweb-paused")) return;
-         const OW = WW.getMetaData().startTime + WW.getCurrentTime();
-         ! function(WW, iW, OW, mW) {
-           for (const EW of WW) {
-             const WW = EW.effect,
-               NW = OW.get(iW.getId(WW.target)),
-               PW = void 0 === NW ? 1 / 0 : mW - NW,
-               LW = Math.min(Math.max(PW, Number(EW.currentTime)), Number(WW.getComputedTiming().endTime));
-             Number.isFinite(LW) && (EW.currentTime = LW)
-           }
-         }(iW.getAnimations(), WW.getMirror(), this.addedAt, OW)
-       }
-       record(WW) {
- ... (10 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L935-L1020` → after: `L469-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L469-L470) · [Before (L935-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L935-L1020)

```diff
-       }
-     }
-     const ci = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
-       wi = new Set(["srcset", "imagesrcset"]),
-       ti = new Set(["to", "from", "by", "values"]),
-       Zi = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
-       xi = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
-       li = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
-       Ai = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
-       bi = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
-       ji = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
-       Ui = /^data:image\/(?!svg)/i,
-       ki = "about:invalid";
- 
-     function si(WW, iW) {
-       let {
- ... (70 more removed lines; see GitHub link above)
+         set wheelXMoveRelative(CC) {
+           null === CC && this._wheelXAction !== yC.MoveRelative || (this._wheelXAction = yC.MoveRelative, this._wheelXActionCoordinate = CC)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1022-L1073` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L472-L473) · [Before (L1022-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1022-L1073)

```diff
-         return ci.has(mW) ? si(iW, OW) ? iW : null : "_csstext" === mW ? yi(iW, OW) : li.test(iW) ? Yi(iW, OW) : iW
-       }
-       if (Array.isArray(iW)) return iW.map((WW => Ti("", WW, OW)));
-       if (null !== iW && "object" === typeof iW) {
-         const mW = "style" === WW.toLowerCase(),
-           EW = {};
-         for (const [WW, PW] of Object.entries(iW)) EW[WW] = Ti(mW ? "" : WW, PW, OW);
-         const {
-           id: NW
-         } = EW;
-         if ("number" === typeof NW && OW.styleTextIds.has(NW))
-           for (const WW of ["textContent", "value"]) {
-             const iW = EW[WW];
-             "string" === typeof iW && (EW[WW] = yi(iW, OW))
-           }
-         return EW
- ... (36 more removed lines; see GitHub link above)
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== yC.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1075-L1089` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L475-L476) · [Before (L1075-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1075-L1089)

```diff
-         of OW) "number" === typeof NW && iW.has(NW) && mW.add(EW);
-       return mW
-     }
-     const ni = {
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
+         set wheelYMoveRelative(CC) {
+           null === CC && this._wheelYAction !== yC.MoveRelative || (this._wheelYAction = yC.MoveRelative, this._wheelYActionCoordinate = CC)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1091-L1135` → after: `L478-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L478-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L478-L546) · [Before (L1091-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1091-L1135)

```diff
-       },
-       ui = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
-       },
-       oi = "(min-width: 0px)",
-       di = "(not (min-width: 0px))",
-       ei = /@media\b[^{;]*/gi,
-       vi = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       gi = new Set(["_cssText", "rule", "replace", "replaceSync"]);
- 
-     function Di(WW, iW) {
-       return WW.replace(ei, (WW => WW.replace(vi, ((WW, OW, mW) => {
-         const EW = OW.toLowerCase(),
- ... (29 more removed lines; see GitHub link above)
+         get wheelYMoveRelative() {
+           return this._wheelYAction !== yC.MoveRelative ? null : this._wheelYActionCoordinate
+         }
+         set wheelZMoveRelative(CC) {
+           null === CC && this._wheelZAction !== yC.MoveRelative || (this._wheelZAction = yC.MoveRelative, this._wheelZActionCoordinate = CC)
+         }
+         get wheelZMoveRelative() {
+           return this._wheelZAction !== yC.MoveRelative ? null : this._wheelZActionCoordinate
+         }
+         set wheelXRotateRelative(CC) {
+           null === CC && this._wheelXAction !== yC.RotateRelative || (this._wheelXAction = yC.RotateRelative, this._wheelXActionCoordinate = CC)
+         }
+         get wheelXRotateRelative() {
+           return this._wheelXAction !== yC.RotateRelative ? null : this._wheelXActionCoordinate
+         }
+         set wheelYRotateRelative(CC) {
+ ... (53 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1137-L1161` → after: `L548-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L548-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L548-L556) · [Before (L1137-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1137-L1161)

```diff
-       }
-       return OW
-     }
- 
-     function Ci(WW, iW, OW) {
-       var mW;
-       if ("string" === typeof WW) return null !== OW.pointer && gi.has(iW) ? Di(WW, OW.pointer) : WW;
-       if (Array.isArray(WW)) {
-         let iW = !1;
-         const mW = WW.map((WW => {
-           const mW = Ci(WW, "", OW);
-           return iW ||= mW !== WW, mW
-         }));
-         return iW ? mW : WW
-       }
-       if (null === WW || "object" !== typeof WW) return WW;
- ... (9 more removed lines; see GitHub link above)
+           switch (lC) {
+             case 0:
+               oC.set(CC, 0, 0);
+               break;
+             case 1:
+               oC.set(0, CC, 0);
+               break;
+             case 2:
+               oC.set(0, 0, CC)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1164-L1202` → after: `L559-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L559-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L559-L569) · [Before (L1164-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1164-L1202)

```diff
-       }(WW, OW);
-       let NW = null;
-       for (const [LW, cW] of Object.entries(EW)) {
-         const WW = Ci(cW, LW, OW);
-         WW !== cW && (NW ??= {
-           ...EW
-         }, NW[LW] = WW)
-       }
-       const {
-         id: PW
-       } = EW;
-       if (null !== OW.pointer && "number" === typeof PW && OW.styleTextIds.has(PW))
-         for (const LW of ["textContent", "value"]) {
-           const WW = EW[LW],
-             iW = "string" === typeof WW ? Di(WW, OW.pointer) : WW;
-           iW !== WW && (NW ??= {
- ... (23 more removed lines; see GitHub link above)
+       }, (() => {
+         const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(kC[Symbol.metadata] ?? null) : void 0;
+         DC = [(0, aC.J)()], lC = [(0, aC.J)()], AC = [(0, aC.J)()], KC = [(0, aC.J)()], LC = [(0, aC.J)()], vC = [(0, aC.J)()], bC = [(0, aC.J)()], cC = [(0, aC.J)()], hC = [(0, aC.J)()], (0, oC.g)(CC, null, DC, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "wheelXMoveRelative" in CC,
+             set: (CC, DC) => {
+               CC.wheelXMoveRelative = DC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1204-L1272` → after: `L571-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L571-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L571-L581) · [Before (L1204-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1204-L1272)

```diff
-           }))
-         }(function(WW, iW) {
-           const OW = {
-             hosts: iW,
-             styleTextIds: Hi(WW)
-           };
-           return WW.map((WW => WW.type === eW.e.Meta ? WW : {
-             ...WW,
-             data: Ti("data", WW.data, OW)
-           }))
-         }(iW, NW), OW);
-         return new Ri(WW, cW, mW, EW, PW, LW)
-       }
-       constructor(WW, iW, OW, mW, EW, NW) {
-         var PW, LW, cW, wW;
-         this.domClock = OW, this.canvasSelectors = mW, this.videoLayer = EW, this.replayer = void 0, this.pausedAnimations = new Li, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (PW = n … [truncated]
- ... (53 more removed lines; see GitHub link above)
+           },
+           metadata: PC
+         }, null, QC), (0, oC.g)(CC, null, lC, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "wheelYMoveRelative" in CC,
+             set: (CC, DC) => {
+               CC.wheelYMoveRelative = DC
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1274-L1322` → after: `L583-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L583-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L583-L593) · [Before (L1274-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1274-L1322)

```diff
-             return null
-           }(WW, this.canvasSelectors),
-           OW = this.videoLayer.element;
-         null !== iW ? (OW.previousSibling !== iW && iW.after(OW), OW.style.display = "", OW.style.left = `${iW.offsetLeft}px`, OW.style.top = `${iW.offsetTop}px`, OW.style.width = `${iW.offsetWidth}px`, OW.style.height = `${iW.offsetHeight}px`) : OW.style.display = "none"
-       }
-     }
-     const Gi = {
-       width: 1280,
-       height: 720
-     };
-     class Ii {
-       constructor(WW, iW) {
-         this.root = WW, this.onViewportChanged = iW, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", WW.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
-           this.fit()
-         })), this.resizeObserver.observe(WW)
-       }
- ... (33 more removed lines; see GitHub link above)
+           },
+           metadata: PC
+         }, null, QC), (0, oC.g)(CC, null, AC, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "wheelZMoveRelative" in CC,
+             set: (CC, DC) => {
+               CC.wheelZMoveRelative = DC
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1324-L1353` → after: `L595-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L595-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L595-L687) · [Before (L1324-L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1324-L1353)

```diff
-           }(WW)) && void 0 !== iW ? iW : []
-         })))
-       }
-       get(WW) {
-         return this.urls.get(WW)
-       }
-       update(WW, iW, OW) {
-         this.urls.request(function(WW, iW, OW, mW) {
-           return WW.filter((WW => WW.endMs > iW && WW.startMs < iW + OW && mW(WW.sequence))).map((WW => WW.sequence))
-         }(WW, iW, 12e4 * Math.max(1, OW), (WW => this.urls.needs(WW))))
-       }
-       destroy() {
-         this.urls.destroy()
-       }
-     }
-     async function ri(WW, iW, OW) {
- ... (14 more removed lines; see GitHub link above)
+           },
+           metadata: PC
+         }, null, QC), (0, oC.g)(CC, null, KC, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "wheelXRotateRelative" in CC,
+             set: (CC, DC) => {
+               CC.wheelXRotateRelative = DC
+             }
+           },
+           metadata: PC
+         }, null, QC), (0, oC.g)(CC, null, LC, {
+           kind: "setter",
+ ... (77 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1355-L1413` → after: `L689-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L689-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L689-L713) · [Before (L1355-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1355-L1413)

```diff
-       })()))), mW.slice(0, EW)
-     }
- 
-     function zi(WW) {
-       const iW = [];
-       let OW = 0;
-       for (const tW of WW) iW.push(OW), OW += tW.byteLength;
-       let mW = 0;
-       const EW = OW => {
-           for (; iW[mW] > OW;) mW--;
-           for (; mW + 1 < iW.length && iW[mW + 1] <= OW;) mW++;
-           return WW[mW][OW - iW[mW]]
-         },
-         NW = WW => EW(WW) * 2 ** 24 + 65536 * EW(WW + 1) + 256 * EW(WW + 2) + EW(WW + 3);
-       let PW = 0,
-         LW = !1,
- ... (43 more removed lines; see GitHub link above)
+         attachControl(CC) {
+           CC = vC.j.BackCompatCameraNoPreventDefault(arguments);
+           let DC = null;
+           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
+               this._offsetX = null, this._offsetY = null
+             }, this._pointerInput = lC => {
+               const oC = lC.event,
+                 aC = "mouse" === oC.pointerType || this._isSafari && "undefined" === typeof oC.pointerType;
+               if (this.allowMouse || !aC)
+                 if (lC.type === hC.c.POINTERDOWN) {
+                   if (CC || oC.preventDefault(), this._pointerPressed.push(oC.pointerId), 1 !== this._pointerPressed.length) return;
+                   DC = {
+                     x: oC.clientX,
+                     y: oC.clientY
+                   }
+                 } else if (lC.type === hC.c.POINTERUP) {
+ ... (9 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1415-L1453` → after: `L715-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L715-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L715-L718) · [Before (L1415-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1415-L1453)

```diff
-               return OW
-             }(iW, OW), {
-               type: "video/mp4"
-             })
-           }(mW);
-         return null !== EW && mW.length === iW.length && this.remember(WO(WW, iW.length), EW), EW
-       }
-       remember(WW, iW) {
-         this.blobs.delete(WW), this.blobs.set(WW, iW), this.blobs.size > this.aZ && this.blobs.delete(this.blobs.keys().next().value)
-       }
-     }
- 
-     function WO(WW, iW) {
-       return `${WW}/${iW}`
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+             }), this._observer = this.camera.YV()._inputManager._addCameraPointerObserver(this._pointerInput, hC.c.POINTERDOWN | hC.c.POINTERUP | hC.c.POINTERMOVE), this._onLostFocus) {
+             const CC = this.camera.eQ().getInputElement();
+             CC && CC.addEventListener("blur", this._onLostFocus)
+           }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1455-L1490` → after: `L720-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L720-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L720-L727) · [Before (L1455-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1455-L1490)

```diff
-       }
-       return null
-     }
- 
-     function mO(WW, iW) {
-       return (iW - WW.startMs) / 1e3
-     }
- 
-     function EO(WW) {
-       return Math.max(.4, .1 * WW)
-     }
- 
-     function NO(WW) {
-       return Math.max(.0625, Math.min(16, WW))
-     }
-     class PO {
- ... (20 more removed lines; see GitHub link above)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.YV()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const CC = this.camera.eQ().getInputElement();
+               CC && CC.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1492-L1520` → after: `L729-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L729-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L729-L747) · [Before (L1492-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1492-L1520)

```diff
-       }
-       failedAt(WW) {
-         const iW = OO(this.segments, WW);
-         return null !== iW && this.failed.has(iW.sequence)
-       }
-       replaceSegments(WW, iW) {
-         for (const OW of this.slots.values()) this.release(OW);
-         this.slots.clear(), this.failed.clear(), this.segments = iO(WW), this.segmentUrls.reset(this.segments), this.still = iW
-       }
-       update(WW) {
-         var iW, OW;
-         this.segmentUrls.update(this.segments, WW, this.clock.speed);
-         const mW = OO(this.segments, WW),
-           EW = function(WW, iW) {
-             const OW = WW.find((WW => WW.startMs > iW));
-             return void 0 === OW ? null : OW.startMs - iW <= ("parts" in OW ? 15e3 : 8e3) ? OW : null
- ... (13 more removed lines; see GitHub link above)
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const CC = this.camera,
+             DC = CC.movement.input,
+             lC = DC.getEntry("touch", "rotate"),
+             oC = DC.getEntry("touch", "translate"),
+             aC = CC._calculateHandednessMultiplier(),
+             AC = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (lC) {
+             const DC = lC.sensitivity ?? 1 / this.touchAngularSensibility;
+             CC.cameraRotation.y = this._offsetX * aC * DC, AC && (CC.cameraRotation.x = -this._offsetY * aC * DC)
+           }
+           if (!AC && oC) {
+             const DC = CC._computeLocalCameraSpeed(),
+               lC = oC.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1522-L1536` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L749-L750) · [Before (L1522-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1522-L1536)

```diff
-       }
-       getSyncStats() {
-         const {
-           frames: WW,
-           sumAbsDriftMs: iW,
-           maxAbsDriftMs: OW,
-           withinOneFrame: mW,
-           seeks: EW
-         } = this.stats;
-         return {
-           frames: WW,
-           meanAbsDriftMs: 0 === WW ? 0 : iW / WW,
-           maxAbsDriftMs: OW,
-           withinOneFrame: 0 === WW ? 1 : mW / WW,
-           seeks: EW
+         getClassName() {
+           return "FreeCameraTouchInput"
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1538-L1545` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L752-L753) · [Before (L1538-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1538-L1545)

```diff
-       }
-       resetSyncStats() {
-         this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
-           withinOneFrame: 0,
-           seeks: 0
+         getSimpleName() {
+           return "touch"
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1548-L1553` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L797-L798) · [Before (L1548-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1548-L1553)

```diff
-       noteClockJump() {
-         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
-       }
-       destroy() {
-         for (const WW of this.slots.values()) this.release(WW);
-         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
+       addKeyboard() {
+         return this.add(new bC), this
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1555-L1605` → after: `L800-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L800-L802) · [Before (L1555-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1555-L1605)

```diff
-       sync(WW, iW) {
-         const {
-           video: OW
-         } = WW;
-         if (OW.seeking) return;
-         const {
-           playing: mW,
-           speed: EW
-         } = this.clock, NW = mW && EW < 16, PW = function(WW) {
-           let {
-             targetS: iW,
-             currentS: OW,
-             playing: mW,
-             speed: EW,
-             frameDurationS: NW
-           } = WW;
- ... (35 more removed lines; see GitHub link above)
+       addMouse() {
+         let CC = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new kC(CC), this.add(this._mouseInput)), this
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1607-L1632` → after: `L804-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L804-L805) · [Before (L1607-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1607-L1632)

```diff
-       getSlot(WW) {
-         const iW = this.slots.get(WW.sequence);
-         if (void 0 !== iW) return iW;
-         const OW = "parts" in WW ? this.blobs.get(WW.sequence, WW.parts) : null,
-           mW = null === OW ? this.segmentUrls.get(WW.sequence) : null;
-         if ("pending" === mW) return null;
-         if ("failed" === mW) return this.failed.has(WW.sequence) || (console.error(`Replay video segment ${WW.sequence} has no URLs to load.`), this.markFailed(WW)), null;
-         const EW = document.createElement("video");
-         EW.className = "brv-video", EW.muted = !0, EW.playsInline = !0, EW.preload = "auto", EW.disablePictureInPicture = !0;
-         const NW = {
-           segment: WW,
-           video: EW,
-           seekStartedWallMs: null,
-           objectUrl: null,
-           abort: new AbortController
-         };
- ... (10 more removed lines; see GitHub link above)
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1634-L1639` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L807-L808) · [Before (L1634-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1634-L1639)

```diff
-       loadParts(WW, iW) {
-         this.blobs.load(WW.segment.sequence, iW, WW.abort.signal).then((iW => {
-           if (this.slots.get(WW.segment.sequence) === WW) return null === iW ? (console.error(`Replay video segment ${WW.segment.sequence} has no playable parts.`), void this.markFailed(WW.segment)) : void this.playBlob(WW, iW)
-         }), (iW => {
-           this.slots.get(WW.segment.sequence) === WW && (console.error(`Replay video segment ${WW.segment.sequence} failed to load.`, iW), this.markFailed(WW.segment))
-         }))
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new iC, this.add(this._mouseWheelInput)), this
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1641-L1642` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L810-L811) · [Before (L1641-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1641-L1642)

```diff
-       playBlob(WW, iW) {
-         WW.objectUrl = URL.createObjectURL(iW), WW.video.src = WW.objectUrl
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1644-L1645` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L813-L814) · [Before (L1644-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1644-L1645)

```diff
-       markFailed(WW) {
-         this.failed.add(WW.sequence), this.onLoadFailed()
+       addTouch() {
+         return this.add(new XC), this
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1647-L1651` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L816-L817) · [Before (L1647-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1647-L1651)

```diff
-       showStill(WW) {
-         const iW = null !== WW && WW.url !== this.failedStillUrl ? WW : null;
-         null !== iW && this.stillImage.getAttribute("src") !== iW.url && (this.stillImage.src = iW.url);
-         const OW = null !== iW && this.stillImage.complete && this.stillImage.naturalWidth > 0;
-         OW !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", OW), this.stillShown = OW)
+       clear() {
+         super.clear(), this._mouseInput = null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1653` → after: `L819-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L819-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L819-L822) · [Before (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1653)

```diff
-       show(WW) {
+     }(RC = wC.prototype).addDeviceOrientation ?? (RC.addDeviceOrientation = (0, nC.i)("FreeCameraInputsManager", "addDeviceOrientation")), (EC = wC.prototype).addVirtualJoystick ?? (EC.addVirtualJoystick = (0, nC.i)("FreeCameraInputsManager", "addVirtualJoystick")), (xC = wC.prot … [truncated]
+     var uC = lC(42421),
+       jC = lC(39182);
+     let SC = (() => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1655-L1679` → after: `L824-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L824-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L824-L836) · [Before (L1655-L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1655-L1679)

```diff
-         this.shown !== WW && (null === (iW = this.shown) || void 0 === iW || iW.video.classList.remove("brv-video-shown"), null === WW || void 0 === WW || WW.video.classList.add("brv-video-shown"), this.shown = WW)
-       }
-       evictExcept(WW) {
-         for (const [iW, OW] of this.slots) WW.includes(OW.segment) || (this.release(OW), this.slots.delete(iW))
-       }
-       release(WW) {
-         this.shown === WW && (this.shown = null), WW.abort.abort(), WW.video.pause(), WW.video.removeAttribute("src"), WW.video.load(), WW.video.remove(), null !== WW.objectUrl && URL.revokeObjectURL(WW.objectUrl)
-       }
-       watchFrames(WW) {
-         const {
-           video: iW
-         } = WW;
-         if ("function" !== typeof iW.requestVideoFrameCallback) return;
-         const OW = (mW, EW) => {
-           if (!this.slots.has(WW.segment.sequence)) return;
-           const NW = iW.ownerDocument.defaultView,
- ... (9 more removed lines; see GitHub link above)
+         let DC, lC, KC, LC, bC = AC.f,
+           cC = [],
+           hC = [],
+           kC = [],
+           QC = [],
+           rC = [],
+           yC = [],
+           iC = [],
+           XC = [];
+         return CC = class extends bC {
+           get angularSensibility() {
+             const CC = this.inputs.attached.mouse;
+             return CC ? CC.angularSensibility : 0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1681-L1715` → after: `L838-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L838-L840) · [Before (L1681-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1681-L1715)

```diff
-           this.lastPresented = {
-             slot: WW,
-             mediaTimeS: EW.mediaTime,
-             clockMediaTimeS: LW
-           }, iW.requestVideoFrameCallback(OW)
-         };
-         iW.requestVideoFrameCallback(OW)
-       }
-     }
-     const LO = 1 / 30,
-       cO = ["#noa-canvas", "#noa-container"];
-     class wO {
-       constructor(WW, iW) {
-         var OW, mW, EW, NW, PW, LW, cW, wW;
-         let tW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
- ... (19 more removed lines; see GitHub link above)
+           set angularSensibility(CC) {
+             const DC = this.inputs.attached.mouse;
+             DC && (DC.angularSensibility = CC)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L1717-L2356` → after: `L842-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L842-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L842-L844) · [Before (L1717-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L1717-L2356)

```diff
-         }), this.urlRefresher = new FW(null !== (PW = tW.refreshUrls) && void 0 !== PW ? PW : null, (WW => {
-           this.videoLayer.replaceSegments(DW(WW.videoSegments), WW.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(WW.telemetryChunks)
-         })), this.clock = new pW(this.timeline.startMs, ZW), this.stage = new Ii(WW, (() => {
-           var WW;
-           null === (WW = this.domLayer) || void 0 === WW || WW.invalidateCanvasRect()
-         })), this.videoLayer = new PO(DW(iW.videoSegments), iW.still, this.clock, LO, ZW, null !== (LW = tW.segmentUrls) && void 0 !== LW ? LW : null, (() => {
-           this.urlRefresher.request()
-         })), this.domLayer = Ri.create(this.stage.element, iW.domEvents, iW.recordedPointer, xW, null !== (cW = tW.canvasSelectors) && void 0 !== cW ? cW : cO, null !== (wW = tW.resourceHosts) && void 0 !== wW ? wW : [], this.videoLayer, (WW => {
-           this.stage.setViewport(WW)
-         })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.hZ()
-       }
-       get markers() {
-         return this.annotations.markers
-       }
-       get inactiveRanges() {
-         return this.annotations.inactiveRanges
- ... (624 more removed lines; see GitHub link above)
+           get keysUp() {
+             const CC = this.inputs.attached.keyboard;
+             return CC ? CC.keysUp : []
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L2358-L2526` → after: `L846-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L846-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L846-L848) · [Before (L2358-L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L2358-L2526)

```diff
-         })).catch((iW => {
-           console.error("Failed to load studio replay", iW), WW || cW({
-             status: "error",
-             message: (0, nW.m)(iW, PW("studio:replayLoadFailed"))
-           })
-         })), () => {
-           WW = !0
-         }
-       }), [iW, OW, wW]), "loading" === LW.status ? (0, jW.jsx)("div", {
-         className: "StudioReplaysMessage",
-         children: (0, jW.jsx)(JW.d, {})
-       }) : "preparing" === LW.status ? (0, jW.jsxs)("div", {
-         className: "StudioReplaysMessage",
-         children: [(0, jW.jsx)(JW.d, {}), PW("studio:replayPreparing")]
-       }) : "error" === LW.status ? (0, jW.jsxs)("div", {
-         className: "StudioReplaysMessage",
- ... (153 more removed lines; see GitHub link above)
+           set keysUp(CC) {
+             const DC = this.inputs.attached.keyboard;
+             DC && (DC.keysUp = CC)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L2528-L2581` → after: `L850-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L850-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L850-L982) · [Before (L2528-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L2528-L2581)

```diff
-         }), [WW]), EW
-       }(EW, PW), [wW, tW] = (0, TW.q)(), ZW = (0, nW.D)(wW.get(hO)), xW = (0, nW.C)(wW.get(HO)), lW = wW.get(JO), AW = "loaded" === cW.status ? (0, nW.d)(cW.value.recordings, ZW, xW) : [], bW = "loaded" === cW.status ? (0, nW.I)(cW.value.recordings, AW, lW) : [], UW = null !== (i … [truncated]
- 
-       function dW(WW) {
-         WW === kW && WW === UW || (oW.current = null, YW.current = !0, KW(!0), sW(WW), tW((iW => {
-           (0, TW.j)(iW, JO, WW)
-         }), {
-           push: !0
-         }))
-       }
- 
-       function eW(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         UW !== kW && (oW.current = UW), tW((OW => {
-           (0, TW.j)(OW, JO, UW), (0, TW.j)(OW, hO, (0, nW.i)(WW)), iW && (0, TW.j)(OW, HO, null)
-         }))
- ... (38 more removed lines; see GitHub link above)
+           get keysUpward() {
+             const CC = this.inputs.attached.keyboard;
+             return CC ? CC.keysUpward : []
+           }
+           set keysUpward(CC) {
+             const DC = this.inputs.attached.keyboard;
+             DC && (DC.keysUpward = CC)
+           }
+           get keysDown() {
+             const CC = this.inputs.attached.keyboard;
+             return CC ? CC.keysDown : []
+           }
+           set keysDown(CC) {
+             const DC = this.inputs.attached.keyboard;
+             DC && (DC.keysDown = CC)
+           }
+ ... (117 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L2583-L2593` → after: `L984-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L984-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L984-L995) · [Before (L2583-L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L2583-L2593)

```diff
-             children: [LW("studio:replaysFilterEndedAt", {
-               minutes: (0, uW.y)(xW.minute, xW.orLonger ? xW.minute : 1 / 0)
-             }), (0, jW.jsx)(HW.c, {
-               name: "xmark"
-             })]
-           }), DW.map((WW => (0, jW.jsx)(hW.Z, {
-             active: ZW.includes(WW),
-             onClick: () => {
-               ! function(WW) {
-                 eW(ZW.includes(WW) ? ZW.filter((iW => iW !== WW)) : [...ZW, WW])
-               }(WW)
+             metadata: PC
+           }, cC, hC), (0, oC.g)(null, null, lC, {
+             kind: "field",
+             name: "ellipsoidOffset",
+             static: !1,
+             private: !1,
+             access: {
+               has: CC => "ellipsoidOffset" in CC,
+               get: CC => CC.ellipsoidOffset,
+               set: (CC, DC) => {
+                 CC.ellipsoidOffset = DC
+               }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L2595-L2618` → after: `L997-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L997-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L997-L1007) · [Before (L2595-L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L2595-L2618)

```diff
-             children: LW(nO[WW])
-           }, WW))), gW > 0 && (0, jW.jsx)("span", {
-             className: "StudioReplaysQuota",
-             children: LW("studio:replaysQuota", {
-               count: gW
-             })
-           })]
-         }), (0, jW.jsxs)("div", {
-           className: "StudioReplaysBody",
-           children: [(0, jW.jsxs)("div", {
-             className: "StudioReplaysList",
-             children: [0 === AW.length && (0, jW.jsxs)("div", {
-               className: "StudioReplaysListEmpty",
-               children: [LW("studio:replaysNoMatch"), (0, jW.jsx)(hW.Z, {
-                 onClick: () => {
-                   eW([], !0)
- ... (8 more removed lines; see GitHub link above)
+             metadata: PC
+           }, kC, QC), (0, oC.g)(null, null, KC, {
+             kind: "field",
+             name: "checkCollisions",
+             static: !1,
+             private: !1,
+             access: {
+               has: CC => "checkCollisions" in CC,
+               get: CC => CC.checkCollisions,
+               set: (CC, DC) => {
+                 CC.checkCollisions = DC
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L2620-L2633` → after: `L1009-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L1009-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L1009-L1020) · [Before (L2620-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L2620-L2633)

```diff
-             }, WW.recordingId)))]
-           }), null !== UW && (0, jW.jsxs)("div", {
-             ref: SW,
-             className: NW()("StudioReplayViewer", {
-               StudioReplayViewerWaiting: VW
-             }),
-             children: [!VW && (0, jW.jsx)(yO, {
-               gameAnalyticsId: EW,
-               recordingId: UW,
-               userContext: PW,
-               autoPlay: MW
-             }, UW), VW && (0, jW.jsx)(TO, {
-               onPlay: () => {
-                 dW(UW)
+             },
+             metadata: PC
+           }, rC, yC), (0, oC.g)(null, null, LC, {
+             kind: "field",
+             name: "applyGravity",
+             static: !1,
+             private: !1,
+             access: {
+               has: CC => "applyGravity" in CC,
+               get: CC => CC.applyGravity,
+               set: (CC, DC) => {
+                 CC.applyGravity = DC
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L2635-L2639` → after: `L1022-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L1022-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/300.js#L1022-L1033) · [Before (L2635-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/300.js#L2635-L2639)

```diff
-             })]
-           })]
-         })]
-       })
-     }
+             },
+             metadata: PC
+           }, iC, XC), PC && Object.defineProperty(CC, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: PC
+           })
+         })(), CC
+       })(),
+       BC = !1;
+     BC || (BC = !0, (0, jC.f)("BABYLON.FreeCamera", SC))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (94 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L5)

```diff
-   42009: (WW, iW, OW) => {
+   42801: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L7-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L6) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L7-L9)

```diff
-       e: () => uP,
-       h: () => oP,
-       k: () => tc
+       e: () => hC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L11-L71` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L17) · [Before (L11-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L11-L71)

```diff
-     var mW, EW = Object.defineProperty,
-       NW = (WW, iW, OW) => ((WW, iW, OW) => iW in WW ? EW(WW, iW, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: OW
-       }) : WW[iW] = OW)(WW, "symbol" !== typeof iW ? iW + "" : iW, OW),
-       PW = Object.defineProperty,
-       LW = (WW, iW, OW) => ((WW, iW, OW) => iW in WW ? PW(WW, iW, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: OW
-       }) : WW[iW] = OW)(WW, "symbol" !== typeof iW ? iW + "" : iW, OW),
-       cW = (WW => (WW[WW.Document = 0] = "Document", WW[WW.DocumentType = 1] = "DocumentType", WW[WW.Element = 2] = "Element", WW[WW.Text = 3] = "Text", WW[WW.CDATA = 4] = "CDATA", WW[WW.Comment = 5] = "Comment", WW))(cW || {});
-     const wW = {
- ... (45 more removed lines; see GitHub link above)
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39144),
+       AC = lC(39268),
+       KC = lC(42763),
+       LC = lC(42694),
+       vC = lC(39182),
+       bC = lC(42744),
+       cC = lC(42557);
+     let hC = (() => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L73-L153` → after: `L19-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L19-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L19-L125) · [Before (L73-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L73-L153)

```diff
-       const NW = null == (mW = AW[WW]) ? void 0 : mW[OW];
-       if (NW) return NW.call(iW);
-       const PW = lW(WW),
-         LW = null == (EW = Object.getOwnPropertyDescriptor(PW, OW)) ? void 0 : EW.get;
-       return LW ? ((AW[WW] || (AW[WW] = {}))[OW] = LW, LW.call(iW)) : iW[OW]
-     }
-     const jW = {};
- 
-     function UW(WW, iW, OW) {
-       const mW = `${WW}.${String(OW)}`;
-       if (jW[mW]) return jW[mW].bind(iW);
-       const EW = lW(WW)[OW];
-       return "function" !== typeof EW ? iW[OW] : (jW[mW] = EW, EW.bind(iW))
-     }
-     let kW = Date.now;
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (kW = () => (new Date).getTime());
- ... (65 more removed lines; see GitHub link above)
+       let lC, hC, kC, QC, rC, yC, iC, XC, RC, EC, xC, nC, wC, uC = KC.c,
+         jC = [],
+         SC = [],
+         BC = [],
+         sC = [],
+         ZC = [],
+         UC = [],
+         TC = [],
+         dC = [],
+         MC = [],
+         IC = [],
+         eC = [],
+         qC = [],
+         tC = [],
+         FC = [],
+         JC = [],
+ ... (91 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L155-L156` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L127) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L155-L156)

```diff
-         } catch {
-           return () => {}
+           KC ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L158-L203` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L129-L130) · [Before (L158-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L158-L203)

```diff
-       }
-     };
- 
-     function MW(WW) {
-       return WW.nodeType === WW.ELEMENT_NODE
-     }
- 
-     function KW(WW) {
-       const iW = WW && "host" in WW && "mode" in WW && sW.host(WW) || null;
-       return Boolean(iW && "shadowRoot" in iW && sW.shadowRoot(iW) === WW)
-     }
- 
-     function SW(WW) {
-       return "[object ShadowRoot]" === Object.prototype.toString.call(WW)
-     }
- 
- ... (30 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Light"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L205-L252` → after: `L132-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L132-L136) · [Before (L205-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L205-L252)

```diff
-         return WW.styleSheet.href ? DW(iW, WW.styleSheet.href) : iW
-       } {
-         let OW = WW.cssText;
-         return function(WW) {
-           return "selectorText" in WW
-         }(WW) && WW.selectorText.includes(":") && (OW = function(WW) {
-           const iW = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
-           return WW.replace(iW, "$1\\$2")
-         }(OW)), iW ? DW(OW, iW) : OW
-       }
-     }
-     class TW {
-       constructor() {
-         LW(this, "idNodeMap", new Map), LW(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(WW) {
- ... (32 more removed lines; see GitHub link above)
+         toString(CC) {
+           let DC = "Name: " + this.name;
+           if (DC += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
+             for (let lC = 0; lC < this.animations.length; lC++) DC += ", animation[0]: " + this.animations[lC].toString(CC);
+           return DC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L254-L374` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L138-L139) · [Before (L254-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L254-L374)

```diff
-         this.idNodeMap.set(WW, iW)
-       }
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
-       }
-     }
- 
-     function JW() {
-       return new TW
-     }
- 
-     function hW(WW) {
-       let {
-         element: iW,
-         maskInputOptions: OW,
-         tagName: mW,
- ... (105 more removed lines; see GitHub link above)
+         _syncParentEnabledState() {
+           super._syncParentEnabledState(), this.jT() || this._resyncMeshes()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L376-L414` → after: `L141-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L141-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L141-L255) · [Before (L376-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L376-L414)

```diff
-         return EW.push(WW), EW
-       }(WW, iW).join("/* rr_split */")
-     }
-     let BW = 1;
-     const qW = new RegExp("[^a-z0-9-_:]");
- 
-     function RW() {
-       return BW++
-     }
-     let GW, IW;
-     const aW = /^[^ \t\n\r\u000c]+/,
-       rW = /^[, \t\n\r\u000c]+/;
-     const zW = new WeakMap;
- 
-     function FW(WW, iW) {
-       return iW && "" !== iW.trim() ? Wi(WW, iW) : iW
- ... (23 more removed lines; see GitHub link above)
+         fn(CC) {
+           super.fn(CC), this._resyncMeshes()
+         }
+         getShadowGenerator() {
+           let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           return null === this._shadowGenerators ? null : this._shadowGenerators.get(CC) ?? null
+         }
+         getShadowGenerators() {
+           return this._shadowGenerators
+         }
+         getAbsolutePosition() {
+           return PC.k.Zero()
+         }
+         canAffectMesh(CC) {
+           return !CC || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(CC)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(CC)) && ((0 === this.includeOnlyWithLayerMask | … [truncated]
+         }
+ ... (99 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L416-L428` → after: `L257-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L257-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L257-L275) · [Before (L416-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L416-L428)

```diff
-         const EW = [];
-         for (; mW(rW), !(OW >= iW.length);) {
-           let NW = mW(aW);
-           if ("," === NW.slice(-1)) NW = FW(WW, NW.substring(0, NW.length - 1)), EW.push(NW);
-           else {
-             let mW = "";
-             NW = FW(WW, NW);
-             let PW = !1;
-             for (;;) {
-               const WW = iW.charAt(OW);
-               if ("" === WW) {
-                 EW.push((NW + mW).trim());
-                 break
+         _computePhotometricScale() {
+           this._photometricScale = this._getPhotometricScale(), this.YV().resetCachedMaterial()
+         }
+         _getPhotometricScale() {
+           let DC = 0;
+           const lC = this.getTypeID();
+           let oC = this.intensityMode;
+           switch (oC === CC.INTENSITYMODE_AUTOMATIC && (oC = lC === CC.LIGHTTYPEID_DIRECTIONALLIGHT ? CC.INTENSITYMODE_ILLUMINANCE : CC.INTENSITYMODE_LUMINOUSINTENSITY), lC) {
+             case CC.LIGHTTYPEID_POINTLIGHT:
+             case CC.LIGHTTYPEID_SPOTLIGHT:
+               switch (oC) {
+                 case CC.INTENSITYMODE_LUMINOUSPOWER:
+                   DC = 1 / (4 * Math.PI);
+                   break;
+                 case CC.INTENSITYMODE_LUMINOUSINTENSITY:
+                   DC = 1;
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L430-L433` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L277-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L277-L286) · [Before (L430-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L430-L433)

```diff
-               if (PW) ")" === WW && (PW = !1);
-               else {
-                 if ("," === WW) {
-                   OW += 1, EW.push((NW + mW).trim());
+               break;
+             case CC.LIGHTTYPEID_DIRECTIONALLIGHT:
+               switch (oC) {
+                 case CC.INTENSITYMODE_ILLUMINANCE:
+                   DC = 1;
+                   break;
+                 case CC.INTENSITYMODE_LUMINANCE: {
+                   let CC = this.radius;
+                   CC = Math.max(CC, .001);
+                   DC = 2 * Math.PI * (1 - Math.cos(CC));
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L438-L439` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L290-L293) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L438-L439)

```diff
-               mW += WW, OW += 1
-             }
+               break;
+             case CC.LIGHTTYPEID_HEMISPHERICLIGHT:
+             case CC.LIGHTTYPEID_RECT_AREALIGHT:
+               DC = 1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L442-L554` → after: `L297-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L297-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L297-L348) · [Before (L442-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L442-L554)

```diff
-         return EW.join(", ")
-       }(WW, mW) : "style" === OW ? DW(mW, Wi(WW)) : "object" === iW && "data" === OW ? FW(WW, mW) : mW : mW
-     }
- 
-     function Oi(WW, iW, OW) {
-       return ["video", "audio"].includes(WW) && "autoplay" === HW(iW)
-     }
- 
-     function mi(WW, iW, OW) {
-       if (!WW) return !1;
-       if (WW.nodeType !== WW.ELEMENT_NODE) return !!OW && mi(sW.parentNode(WW), iW, OW);
-       for (let mW = WW.classList.length; mW--;) {
-         const OW = WW.classList[mW];
-         if (iW.test(OW)) return !0
-       }
-       return !!OW && mi(sW.parentNode(WW), iW, OW)
- ... (97 more removed lines; see GitHub link above)
+         _reorderLightsInScene() {
+           const CC = this.YV();
+           0 != this._renderPriority && (CC.requireLightSorting = !0), this.YV().sortLightsByPriority()
+         }
+         areLightTexturesReady() {
+           return !0
+         }
+         _isReady() {
+           return !0
+         }
+       }, DC = new WeakMap, (() => {
+         const DC = "function" === typeof Symbol && Symbol.metadata ? Object.create(uC[Symbol.metadata] ?? null) : void 0;
+         lC = [(0, aC.l)()], hC = [(0, aC.l)()], kC = [(0, aC.J)()], QC = [(0, aC.J)()], rC = [(0, aC.J)()], yC = [(0, aC.J)()], iC = [(0, aC.J)()], XC = [(0, aC.J)()], RC = [(0, aC.e)("_reorderLightsInScene")], EC = [(0, aC.J)("shadowEnabled")], xC = [(0, aC.J)("excludeWithLayerM … [truncated]
+           kind: "getter",
+           name: "range",
+           static: !1,
+ ... (36 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L556-L559` → after: `L350-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L350-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L350-L361) · [Before (L556-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L556-L559)

```diff
-             if ("link" === jW && NW) {
-               const iW = Array.from(OW.styleSheets).find((iW => iW.href === WW.href));
-               let mW = null;
-               iW && (mW = YW(iW)), mW && (delete UW.rel, delete UW.href, UW._cssText = mW)
+           },
+           metadata: DC
+         }, qC, tC), (0, oC.g)(null, null, lC, {
+           kind: "field",
+           name: "diffuse",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "diffuse" in CC,
+             get: CC => CC.diffuse,
+             set: (CC, DC) => {
+               CC.diffuse = DC
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L561-L563` → after: `L363-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L363-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L363-L374) · [Before (L561-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L561-L563)

```diff
-             if ("style" === jW && WW.sheet) {
-               let iW = YW(WW.sheet);
-               iW && (WW.childNodes.length > 1 && (iW = XW(iW, WW)), UW._cssText = iW)
+           },
+           metadata: DC
+         }, SC, BC), (0, oC.g)(null, null, hC, {
+           kind: "field",
+           name: "specular",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "specular" in CC,
+             get: CC => CC.specular,
+             set: (CC, DC) => {
+               CC.specular = DC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L565-L575` → after: `L376-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L376-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L376-L387) · [Before (L565-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L565-L575)

```diff
-             if (["input", "textarea", "select"].includes(jW)) {
-               const iW = WW.value,
-                 OW = WW.checked;
-               "radio" !== UW.type && "checkbox" !== UW.type && "submit" !== UW.type && "button" !== UW.type && iW ? UW.value = hW({
-                 element: WW,
-                 type: uW(WW),
-                 tagName: jW,
-                 value: iW,
-                 maskInputOptions: PW,
-                 maskInputFn: LW
-               }) : OW && (UW.checked = OW)
+           },
+           metadata: DC
+         }, sC, ZC), (0, oC.g)(null, null, kC, {
+           kind: "field",
+           name: "falloffType",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "falloffType" in CC,
+             get: CC => CC.falloffType,
+             set: (CC, DC) => {
+               CC.falloffType = DC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L577-L595` → after: `L389-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L389-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L389-L400) · [Before (L577-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L577-L595)

```diff
-             "option" === jW && (WW.selected && !PW.select ? UW.selected = !0 : delete UW.selected);
-             "dialog" === jW && WW.open && (UW.rr_open_mode = WW.matches("dialog:modal") ? "modal" : "non-modal");
-             if ("canvas" === jW && ZW)
-               if ("2d" === WW.__context)(function(WW) {
-                 const iW = WW.getContext("2d");
-                 if (!iW) return !0;
-                 for (let OW = 0; OW < WW.width; OW += 50)
-                   for (let mW = 0; mW < WW.height; mW += 50) {
-                     const EW = iW.getImageData,
-                       NW = nW in EW ? EW[nW] : EW;
-                     if (new Uint32Array(NW.call(iW, OW, mW, Math.min(50, WW.width - OW), Math.min(50, WW.height - mW)).data.buffer).some((WW => 0 !== WW))) return !1
-                   }
-                 return !0
-               })(WW) || (UW.rr_dataURL = WW.toDataURL(wW.type, wW.quality));
-               else if (!("__context" in WW)) {
-               const iW = WW.toDataURL(wW.type, wW.quality),
- ... (3 more removed lines; see GitHub link above)
+           },
+           metadata: DC
+         }, UC, TC), (0, oC.g)(null, null, QC, {
+           kind: "field",
+           name: "intensity",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "intensity" in CC,
+             get: CC => CC.intensity,
+             set: (CC, DC) => {
+               CC.intensity = DC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L597-L612` → after: `L402-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L402-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L402-L413) · [Before (L597-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L597-L612)

```diff
-             if ("img" === jW && tW) {
-               GW || (GW = OW.createElement("canvas"), IW = GW.getContext("2d"));
-               const iW = WW,
-                 mW = iW.currentSrc || iW.getAttribute("src") || "<unknown-src>",
-                 EW = iW.crossOrigin,
-                 NW = () => {
-                   iW.removeEventListener("load", NW);
-                   try {
-                     GW.width = iW.naturalWidth, GW.height = iW.naturalHeight, IW.drawImage(iW, 0, 0), UW.rr_dataURL = GW.toDataURL(wW.type, wW.quality)
-                   } catch (WW) {
-                     if ("anonymous" !== iW.crossOrigin) return iW.crossOrigin = "anonymous", void(iW.complete && 0 !== iW.naturalWidth ? NW() : iW.addEventListener("load", NW));
-                     console.warn(`Cannot inline img src=${mW}! Error: ${WW}`)
-                   }
-                   "anonymous" === iW.crossOrigin && (EW ? UW.crossOrigin = EW : iW.removeAttribute("crossorigin"))
-                 };
-               iW.complete && 0 !== iW.naturalWidth ? NW() : iW.addEventListener("load", NW)
+           },
+           metadata: DC
+         }, dC, MC), (0, oC.g)(null, null, XC, {
+           kind: "field",
+           name: "_renderPriority",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "_renderPriority" in CC,
+             get: CC => CC._renderPriority,
+             set: (CC, DC) => {
+               CC._renderPriority = DC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L614-L616` → after: `L415-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L415-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L415-L426) · [Before (L614-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L614-L616)

```diff
-             if (["audio", "video"].includes(jW)) {
-               const iW = UW;
-               iW.rr_mediaState = WW.paused ? "paused" : "played", iW.rr_mediaCurrentTime = WW.currentTime, iW.rr_mediaPlaybackRate = WW.playbackRate, iW.rr_mediaMuted = WW.muted, iW.rr_mediaLoop = WW.loop, iW.rr_mediaVolume = WW.volume
+           },
+           metadata: DC
+         }, IC, eC), (0, oC.g)(null, null, EC, {
+           kind: "field",
+           name: "_shadowEnabled",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "_shadowEnabled" in CC,
+             get: CC => CC._shadowEnabled,
+             set: (CC, DC) => {
+               CC._shadowEnabled = DC
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L618-L628` → after: `L428-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L428-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L428-L439) · [Before (L618-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L618-L628)

```diff
-             lW || (WW.scrollLeft && (UW.rr_scrollLeft = WW.scrollLeft), WW.scrollTop && (UW.rr_scrollTop = WW.scrollTop));
-             if (bW) {
-               const {
-                 width: iW,
-                 height: OW
-               } = WW.getBoundingClientRect();
-               UW = {
-                 class: UW.class,
-                 rr_width: `${iW}px`,
-                 rr_height: `${OW}px`
-               }
+           },
+           metadata: DC
+         }, FC, JC), (0, oC.g)(null, null, xC, {
+           kind: "field",
+           name: "_excludeWithLayerMask",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "_excludeWithLayerMask" in CC,
+             get: CC => CC._excludeWithLayerMask,
+             set: (CC, DC) => {
+               CC._excludeWithLayerMask = DC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L630-L643` → after: `L441-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L441-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L441-L452) · [Before (L630-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L630-L643)

```diff
-             "iframe" !== jW || xW(UW.src) || (WW.contentDocument || (UW.rr_src = UW.src), delete UW.src);
-             let sW;
-             try {
-               customElements.get(jW) && (sW = !0)
-             } catch (MW) {}
-             return {
-               type: cW.Element,
-               tagName: jW,
-               attributes: UW,
-               childNodes: [],
-               isSVG: QW(WW) || void 0,
-               needBlock: bW,
-               rootId: AW,
-               isCustom: sW
+           },
+           metadata: DC
+         }, OC, VC), (0, oC.g)(null, null, nC, {
+           kind: "field",
+           name: "_includeOnlyWithLayerMask",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "_includeOnlyWithLayerMask" in CC,
+             get: CC => CC._includeOnlyWithLayerMask,
+             set: (CC, DC) => {
+               CC._includeOnlyWithLayerMask = DC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L645-L675` → after: `L454-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L454-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L454-L465) · [Before (L645-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L645-L675)

```diff
-           }(WW, {
-             doc: OW,
-             blockClass: EW,
-             blockSelector: NW,
-             inlineStylesheet: LW,
-             maskInputOptions: wW,
-             maskInputFn: ZW,
-             dataURLOptions: xW,
-             inlineImages: lW,
-             recordCanvas: AW,
-             keepIframeSrcFn: bW,
-             newlyAddedElement: jW,
-             rootId: kW
-           });
-         case WW.TEXT_NODE:
-           return function(WW, iW) {
- ... (15 more removed lines; see GitHub link above)
+           },
+           metadata: DC
+         }, HC, WC), (0, oC.g)(null, null, wC, {
+           kind: "field",
+           name: "_lightmapMode",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "_lightmapMode" in CC,
+             get: CC => CC._lightmapMode,
+             set: (CC, DC) => {
+               CC._lightmapMode = DC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L677-L693` → after: `L467-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L467-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L467-L491) · [Before (L677-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L677-L693)

```diff
-           }(WW, {
-             doc: OW,
-             needsMask: PW,
-             maskTextFn: tW,
-             rootId: kW,
-             cssCaptured: UW
-           });
-         case WW.CDATA_SECTION_NODE:
-           return {
-             type: cW.CDATA, textContent: "", rootId: kW
-           };
-         case WW.COMMENT_NODE:
-           return {
-             type: cW.Comment, textContent: sW.textContent(WW) || "", rootId: kW
-           };
-         default:
- ... (1 more removed lines; see GitHub link above)
+           },
+           metadata: DC
+         }, mC, fC), DC && Object.defineProperty(CC, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: DC
+         })
+       })(), CC.FALLOFF_DEFAULT = bC.e.FALLOFF_DEFAULT, CC.FALLOFF_PHYSICAL = bC.e.FALLOFF_PHYSICAL, CC.FALLOFF_GLTF = bC.e.FALLOFF_GLTF, CC.FALLOFF_STANDARD = bC.e.FALLOFF_STANDARD, CC.LIGHTMAP_DEFAULT = bC.e.LIGHTMAP_DEFAULT, CC.LIGHTMAP_SPECULAR = bC.e.LIGHTMAP_SPECULAR, CC.LIG … [truncated]
+     })()
+   },
+   42763: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => cC
+     });
+     var oC = lC(42530),
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L696-L831` → after: `L494-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L494-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L494-L508) · [Before (L696-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L696-L831)

```diff
- 
-     function Pi(WW) {
-       return void 0 === WW || null === WW ? "" : WW.toLowerCase()
-     }
- 
-     function Li(WW) {
-       return !0 === WW || "all" === WW ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === WW,
- ... (120 more removed lines; see GitHub link above)
+     let cC = (() => {
+       var CC;
+       let DC, lC, cC, hC, kC, QC = [],
+         rC = [],
+         yC = [],
+         iC = [],
+         XC = [],
+         RC = [],
+         EC = [],
+         xC = [],
+         nC = [],
+         wC = [];
+       return CC = class {
+         static AddNodeConstructor(CC, DC) {
+           this._NodeConstructors[CC] = DC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L833-L848` → after: `L510-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L510-L512) · [Before (L833-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L833-L848)

```diff
-         let KW = null;
-         if (MW(WW) && (KW = sW.shadowRoot(WW)))
-           for (const WW of Array.from(sW.childNodes(KW))) {
-             const OW = ci(WW, iW);
-             OW && (SW(KW) && (OW.isShadow = !0), gW.childNodes.push(OW))
-           }
-       }
-       const VW = sW.parentNode(WW);
-       return VW && KW(VW) && SW(VW) && (gW.isShadow = !0), gW.type === cW.Element && "iframe" === gW.tagName && function(WW, iW, OW) {
-         const mW = WW.contentWindow;
-         if (!mW) return;
-         let EW, NW = !1;
-         try {
-           EW = mW.document.readyState
-         } catch (LW) {
-           return
+         static Construct(CC, DC, lC, oC) {
+           const aC = this._NodeConstructors[CC];
+           return aC ? aC(DC, lC, oC) : null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L850-L856` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L514-L515) · [Before (L850-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L850-L856)

```diff
-         if ("complete" !== EW) {
-           const mW = setTimeout((() => {
-             NW || (iW(), NW = !0)
-           }), OW);
-           return void WW.addEventListener("load", (() => {
-             clearTimeout(mW), NW = !0, iW()
-           }))
+         set accessibilityTag(CC) {
+           this._accessibilityTag = CC, this.onAccessibilityTagChangedObservable.notifyObservers(CC)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L858-L889` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L517-L518) · [Before (L858-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L858-L889)

```diff
-         const PW = "about:blank";
-         if (mW.location.href !== PW || WW.src === PW || "" === WW.src) return setTimeout(iW, 0), WW.addEventListener("load", iW);
-         WW.addEventListener("load", iW)
-       }(WW, (() => {
-         const iW = WW.contentDocument;
-         if (iW && YW) {
-           const OW = ci(iW, {
-             doc: iW,
-             mirror: mW,
-             blockClass: EW,
-             blockSelector: NW,
-             needsMask: uW,
-             maskTextClass: PW,
-             maskTextSelector: LW,
-             skipChild: !1,
-             inlineStylesheet: tW,
- ... (16 more removed lines; see GitHub link above)
+         get accessibilityTag() {
+           return this._accessibilityTag
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L891-L896` → after: `L520-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L520-L521) · [Before (L891-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L891-L896)

```diff
-       }), yW), gW.type === cW.Element && "link" === gW.tagName && "string" === typeof gW.attributes.rel && ("stylesheet" === gW.attributes.rel || "preload" === gW.attributes.rel && "string" === typeof gW.attributes.href && "css" === oW(gW.attributes.href)) && function(WW, iW, OW) … [truncated]
-         let mW, EW = !1;
-         try {
-           mW = WW.sheet
-         } catch (PW) {
-           return
+         get doNotSerialize() {
+           return !!this._nodeDataStorage._doNotSerialize || !!this._parentNode && this._parentNode.doNotSerialize
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L898-L932` → after: `L523-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L523-L524) · [Before (L898-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L898-L932)

```diff
-         if (mW) return;
-         const NW = setTimeout((() => {
-           EW || (iW(), EW = !0)
-         }), OW);
-         WW.addEventListener("load", (() => {
-           clearTimeout(NW), EW = !0, iW()
-         }))
-       }(WW, (() => {
-         if (TW) {
-           const iW = ci(WW, {
-             doc: OW,
-             mirror: mW,
-             blockClass: EW,
-             blockSelector: NW,
-             needsMask: uW,
-             maskTextClass: PW,
- ... (19 more removed lines; see GitHub link above)
+         set doNotSerialize(CC) {
+           this._nodeDataStorage._doNotSerialize = CC
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L934-L956` → after: `L526-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L526-L527) · [Before (L934-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L934-L956)

```diff
-       }), JW), gW
-     }
-     const wi = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
-       ti = {
-         postcssPlugin: "postcss-custom-selectors",
-         prepare: () => ({
-           postcssPlugin: "postcss-custom-selectors",
-           AtRule: function(WW) {
-             WW.params.match(wi) && (WW.params = WW.params.replace(wi, "$1-$2"))
-           }
-         })
-       },
-       Zi = {
-         postcssPlugin: "postcss-hover-classes",
-         prepare: function() {
-           const WW = [];
- ... (7 more removed lines; see GitHub link above)
+         jT() {
+           return this._nodeDataStorage._isDisposed
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L958-L1020` → after: `L529-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L529-L533) · [Before (L958-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L958-L1020)

```diff
-       };
- 
-     function xi(WW) {
-       return WW && WW.__esModule && Object.prototype.hasOwnProperty.call(WW, "default") ? WW.default : WW
-     }
- 
-     function li(WW) {
-       if (WW.__esModule) return WW;
-       var iW = WW.default;
-       if ("function" == typeof iW) {
-         var OW = function WW() {
-           return this instanceof WW ? Reflect.construct(iW, arguments, this.constructor) : iW.apply(this, arguments)
-         };
-         OW.prototype = iW.prototype
-       } else OW = {};
-       return Object.defineProperty(OW, "__esModule", {
- ... (47 more removed lines; see GitHub link above)
+         set parent(CC) {
+           if (this._parentNode === CC) return;
+           const DC = this._parentNode;
+           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
+             const DC = this._parentNode._children.indexOf(this); - 1 !== DC && this._parentNode._children.splice(DC, 1), CC || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1022-L1040` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L535) · [Before (L1022-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1022-L1040)

```diff
-         };
-       return bi.exports = iW(), bi.exports.createColors = iW, bi.exports
-     }
-     const Ui = li(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var ki, si;
- 
-     function Mi() {
-       if (si) return ki;
-       si = 1;
-       let WW = ji(),
-         iW = Ui;
- ... (3 more removed lines; see GitHub link above)
+           this._parentNode = CC, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), DC || this._removeFromSceneRootNodes()), this … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1042-L1043` → after: `L537-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L537-L538) · [Before (L1042-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1042-L1043)

```diff
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         get parent() {
+           return this._parentNode
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1045-L1069` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L540-L541) · [Before (L1045-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1045-L1069)

```diff
-         showSourceCode(OW) {
-           if (!this.source) return "";
-           let mW = this.source;
-           null == OW && (OW = WW.isColorSupported), iW && OW && (mW = iW(mW));
-           let EW, NW, PW = mW.split(/\r?\n/),
-             LW = Math.max(this.line - 3, 0),
-             cW = Math.min(this.line + 2, PW.length),
-             wW = String(cW).length;
-           if (OW) {
-             let {
-               bold: iW,
-               gray: OW,
-               red: mW
-             } = WW.createColors(!0);
-             EW = WW => iW(mW(WW)), NW = WW => OW(WW)
-           } else EW = NW = WW => WW;
- ... (9 more removed lines; see GitHub link above)
+         get inheritVisibility() {
+           return this._nodeDataStorage._inheritVisibility
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1071-L1073` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L543-L544) · [Before (L1071-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1071-L1073)

```diff
-         toString() {
-           let WW = this.showSourceCode();
-           return WW && (WW = "\n\n" + WW + "\n"), this.name + ": " + this.message + WW
+         set inheritVisibility(CC) {
+           this._nodeDataStorage._inheritVisibility = CC
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1075-L1103` → after: `L546-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L546-L547) · [Before (L1075-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1075-L1103)

```diff
-       }
-       return ki = OW, OW.default = OW, ki
-     }
-     var Ki, Si, Yi, yi, Ti, Ji, Hi, ni, ui, oi, di, ei, vi, gi, Di, Vi, fi, Ci, Xi, Bi, qi, Ri, Gi, Ii, ai, ri, zi, Fi, Qi, WO, iO, OO, mO, EO, NO, PO, LO, cO, wO, tO, ZO, xO, lO, AO, bO, jO, UO, kO, sO, MO, KO, SO, YO, yO = {};
- 
-     function TO() {
-       return Ki || (Ki = 1, yO.isClean = Symbol("isClean"), yO.my = Symbol("my")), yO
-     }
- 
-     function JO() {
-       if (Yi) return Si;
-       Yi = 1;
-       const WW = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
- ... (13 more removed lines; see GitHub link above)
+         get isVisible() {
+           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1105-L1112` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L549-L550) · [Before (L1105-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1105-L1112)

```diff
-         atrule(WW, iW) {
-           let OW = "@" + WW.name,
-             mW = WW.params ? this.rawValue(WW, "params") : "";
-           if ("undefined" !== typeof WW.raws.afterName ? OW += WW.raws.afterName : mW && (OW += " "), WW.nodes) this.block(WW, OW + mW);
-           else {
-             let EW = (WW.raws.between || "") + (iW ? ";" : "");
-             this.builder(OW + mW + EW, WW)
-           }
+         set isVisible(CC) {
+           this._nodeDataStorage._isVisible = CC
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1114-L1125` → after: `L552-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L552-L553) · [Before (L1114-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1114-L1125)

```diff
-         beforeAfter(WW, iW) {
-           let OW;
-           OW = "decl" === WW.type ? this.raw(WW, null, "beforeDecl") : "comment" === WW.type ? this.raw(WW, null, "beforeComment") : "before" === iW ? this.raw(WW, null, "beforeRule") : this.raw(WW, null, "beforeClose");
-           let mW = WW.parent,
-             EW = 0;
-           for (; mW && "root" !== mW.type;) EW += 1, mW = mW.parent;
-           if (OW.includes("\n")) {
-             let iW = this.raw(WW, null, "indent");
-             if (iW.length)
-               for (let WW = 0; WW < EW; WW++) OW += iW
-           }
-           return OW
+         _serializeAsParent(CC) {
+           CC.parentId = this.uniqueId
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1127-L1129` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L555-L556) · [Before (L1127-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1127-L1129)

```diff
-         block(WW, iW) {
-           let OW, mW = this.raw(WW, "between", "beforeOpen");
-           this.builder(iW + mW + "{", WW, "start"), WW.nodes && WW.nodes.length ? (this.body(WW), OW = this.raw(WW, "after")) : OW = this.raw(WW, "after", "emptyBody"), OW && this.builder(OW), this.builder("}", WW, "end")
+         _addToSceneRootNodes() {
+           -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1131-L1138` → after: `L558-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L558-L562) · [Before (L1131-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1131-L1138)

```diff
-         body(WW) {
-           let iW = WW.nodes.length - 1;
-           for (; iW > 0 && "comment" === WW.nodes[iW].type;) iW -= 1;
-           let OW = this.raw(WW, "semicolon");
-           for (let mW = 0; mW < WW.nodes.length; mW++) {
-             let EW = WW.nodes[mW],
-               NW = this.raw(EW, "before");
-             NW && this.builder(NW), this.stringify(EW, iW !== mW || OW)
+         _removeFromSceneRootNodes() {
+           if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
+             const CC = this._scene.rootNodes,
+               DC = CC.length - 1;
+             CC[this._nodeDataStorage._sceneRootNodesIndex] = CC[DC], CC[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1141-L1144` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L565-L566) · [Before (L1141-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1141-L1144)

```diff
-         comment(WW) {
-           let iW = this.raw(WW, "left", "commentLeft"),
-             OW = this.raw(WW, "right", "commentRight");
-           this.builder("/*" + iW + WW.text + OW + "*/", WW)
+         get animationPropertiesOverride() {
+           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1146-L1149` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L568-L569) · [Before (L1146-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1146-L1149)

```diff
-         decl(WW, iW) {
-           let OW = this.raw(WW, "between", "colon"),
-             mW = WW.prop + OW + this.rawValue(WW, "value");
-           WW.important && (mW += WW.raws.important || " !important"), iW && (mW += ";"), this.builder(mW, WW)
+         set animationPropertiesOverride(CC) {
+           this._animationPropertiesOverride = CC
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1151-L1152` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L571-L572) · [Before (L1151-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1151-L1152)

```diff
-         document(WW) {
-           this.body(WW)
+         getClassName() {
+           return "Node"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1154-L1173` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L574-L575) · [Before (L1154-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1154-L1173)

```diff
-         raw(iW, OW, mW) {
-           let EW;
-           if (mW || (mW = OW), OW && (EW = iW.raws[OW], "undefined" !== typeof EW)) return EW;
-           let NW = iW.parent;
-           if ("before" === mW) {
-             if (!NW || "root" === NW.type && NW.first === iW) return "";
-             if (NW && "document" === NW.type) return ""
-           }
-           if (!NW) return WW[mW];
-           let PW = iW.root();
-           if (PW.rawCache || (PW.rawCache = {}), "undefined" !== typeof PW.rawCache[mW]) return PW.rawCache[mW];
-           if ("before" === mW || "after" === mW) return this.beforeAfter(iW, mW);
-           {
-             let WW = "raw" + ((LW = mW)[0].toUpperCase() + LW.slice(1));
-             this[WW] ? EW = this[WW](PW, iW) : PW.walk((WW => {
-               if (EW = WW.raws[OW], "undefined" !== typeof EW) return !1
- ... (4 more removed lines; see GitHub link above)
+         set onDispose(CC) {
+           this._onDisposeObserver && this.DH.remove(this._onDisposeObserver), this._onDisposeObserver = this.DH.add(CC)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1175-L1179` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L577-L578) · [Before (L1175-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1175-L1179)

```diff
-         rawBeforeClose(WW) {
-           let iW;
-           return WW.walk((WW => {
-             if (WW.nodes && WW.nodes.length > 0 && "undefined" !== typeof WW.raws.after) return iW = WW.raws.after, iW.includes("\n") && (iW = iW.replace(/[^\n]+$/, "")), !1
-           })), iW && (iW = iW.replace(/\S/g, "")), iW
+         get onEnabledStateChangedObservable() {
+           return this._nodeDataStorage._onEnabledStateChangedObservable
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1181-L1185` → after: `L580-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L580-L582) · [Before (L1181-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1181-L1185)

```diff
-         rawBeforeComment(WW, iW) {
-           let OW;
-           return WW.walkComments((WW => {
-             if ("undefined" !== typeof WW.raws.before) return OW = WW.raws.before, OW.includes("\n") && (OW = OW.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof OW ? OW = this.raw(iW, null, "beforeDecl") : OW && (OW = OW.replace(/\S/g, "")), OW
+         get onEffectiveEnabledStateChangedObservable() {
+           var CC;
+           return (CC = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (CC._onEffectiveEnabledStateChangedObservable = new AC.c)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1187-L1191` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L584-L585) · [Before (L1187-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1187-L1191)

```diff
-         rawBeforeDecl(WW, iW) {
-           let OW;
-           return WW.walkDecls((WW => {
-             if ("undefined" !== typeof WW.raws.before) return OW = WW.raws.before, OW.includes("\n") && (OW = OW.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof OW ? OW = this.raw(iW, null, "beforeRule") : OW && (OW = OW.replace(/\S/g, "")), OW
+         get onClonedObservable() {
+           return this._nodeDataStorage._onClonedObservable
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1193-L1197` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L587-L590) · [Before (L1193-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1193-L1197)

```diff
-         rawBeforeOpen(WW) {
-           let iW;
-           return WW.walk((WW => {
-             if ("decl" !== WW.type && (iW = WW.raws.between, "undefined" !== typeof iW)) return !1
-           })), iW
+         constructor(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+           this._isDirty = !1, this._nodeDataStorage = new bC, this.name = (0, oC.k)(this, QC, void 0), this.id = ((0, oC.k)(this, rC), (0, oC.k)(this, yC, void 0)), this.uniqueId = ((0, oC.k)(this, iC), (0, oC.k)(this, XC, void 0)), this.state = ((0, oC.k)(this, RC), (0, oC.k)(th … [truncated]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1199-L1203` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L592-L593) · [Before (L1199-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1199-L1203)

```diff
-         rawBeforeRule(WW) {
-           let iW;
-           return WW.walk((OW => {
-             if (OW.nodes && (OW.parent !== WW || WW.first !== OW) && "undefined" !== typeof OW.raws.before) return iW = OW.raws.before, iW.includes("\n") && (iW = iW.replace(/[^\n]+$/, "")), !1
-           })), iW && (iW = iW.replace(/\S/g, "")), iW
+         YV() {
+           return this._scene
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1205-L1209` → after: `L595-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L595-L596) · [Before (L1205-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1205-L1209)

```diff
-         rawColon(WW) {
-           let iW;
-           return WW.walkDecls((WW => {
-             if ("undefined" !== typeof WW.raws.between) return iW = WW.raws.between.replace(/[^\s:]/g, ""), !1
-           })), iW
+         eQ() {
+           return this._scene.eQ()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1211-L1215` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L598-L602) · [Before (L1211-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1211-L1215)

```diff
-         rawEmptyBody(WW) {
-           let iW;
-           return WW.walk((WW => {
-             if (WW.nodes && 0 === WW.nodes.length && (iW = WW.raws.after, "undefined" !== typeof iW)) return !1
-           })), iW
+         addBehavior(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           return -1 !== this._behaviors.indexOf(CC) || (CC.init(), this._scene.isLoading && !DC ? this._scene.onDataLoadedObservable.addOnce((() => {
+             this._behaviors.includes(CC) && CC.attach(this)
+           })) : CC.attach(this), this._behaviors.push(CC)), this
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1217-L1226` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L604-L606) · [Before (L1217-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1217-L1226)

```diff
-         rawIndent(WW) {
-           if (WW.raws.indent) return WW.raws.indent;
-           let iW;
-           return WW.walk((OW => {
-             let mW = OW.parent;
-             if (mW && mW !== WW && mW.parent && mW.parent === WW && "undefined" !== typeof OW.raws.before) {
-               let WW = OW.raws.before.split("\n");
-               return iW = WW[WW.length - 1], iW = iW.replace(/\S/g, ""), !1
-             }
-           })), iW
+         removeBehavior(CC) {
+           const DC = this._behaviors.indexOf(CC);
+           return -1 === DC || (this._behaviors.splice(DC, 1), CC.detach()), this
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1228-L1232` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L608-L609) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1228-L1232)

```diff
-         rawSemicolon(WW) {
-           let iW;
-           return WW.walk((WW => {
-             if (WW.nodes && WW.nodes.length && "decl" === WW.last.type && (iW = WW.raws.semicolon, "undefined" !== typeof iW)) return !1
-           })), iW
+         get behaviors() {
+           return this._behaviors
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1234-L1237` → after: `L611-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L611-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L611-L614) · [Before (L1234-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1234-L1237)

```diff
-         rawValue(WW, iW) {
-           let OW = WW[iW],
-             mW = WW.raws[iW];
-           return mW && mW.value === OW ? mW.raw : OW
+         getBehaviorByName(CC) {
+           for (const DC of this._behaviors)
+             if (DC.name === CC) return DC;
+           return null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1239-L1240` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L616-L617) · [Before (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1239-L1240)

```diff
-         root(WW) {
-           this.body(WW), WW.raws.after && this.builder(WW.raws.after)
+         getWorldMatrix() {
+           return this._currentRenderId !== this._scene.getRenderId() && this.computeWorldMatrix(), this._worldMatrix
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1242-L1243` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L619-L620) · [Before (L1242-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1242-L1243)

```diff
-         rule(WW) {
-           this.block(WW, this.rawValue(WW, "selector")), WW.raws.ownSemicolon && this.builder(WW.raws.ownSemicolon, WW, "end")
+         _getWorldMatrixDeterminant() {
+           return this._worldMatrixDeterminantIsDirty && (this._worldMatrixDeterminantIsDirty = !1, this._worldMatrixDeterminant = this._worldMatrix.determinant()), this._worldMatrixDeterminant
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1245-L1247` → after: `L622-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L622-L623) · [Before (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1245-L1247)

```diff
-         stringify(WW, iW) {
-           if (!this[WW.type]) throw new Error("Unknown AST node type " + WW.type + ". Maybe you need to change PostCSS stringifier.");
-           this[WW.type](WW, iW)
+         get worldMatrixFromCache() {
+           return this._worldMatrix
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1249-L1279` → after: `L625-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L625-L626) · [Before (L1249-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1249-L1279)

```diff
-       }
-       return Si = iW, iW.default = iW, Si
-     }
- 
-     function hO() {
-       if (Ti) return yi;
-       Ti = 1;
-       let WW = JO();
- 
-       function iW(iW, OW) {
-         new WW(OW).stringify(iW)
-       }
-       return yi = iW, iW.default = iW, yi
-     }
- 
-     function HO() {
- ... (15 more removed lines; see GitHub link above)
+         _initCache() {
+           this._cache = {}
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1281-L1291` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L628-L629) · [Before (L1281-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1281-L1291)

```diff
-         return OW
-       }
-       class PW {
-         constructor() {
-           let OW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[WW] = !1, this[iW] = !0;
-           for (let WW in OW)
-             if ("nodes" === WW) {
-               this.nodes = [];
-               for (let iW of OW[WW]) "function" === typeof iW.clone ? this.append(iW.clone()) : this.append(iW)
-             } else this[WW] = OW[WW]
+         updateCache(CC) {
+           !CC && this.isSynchronized() || this._updateCache()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1293-L1298` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L631-L632) · [Before (L1293-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1293-L1298)

```diff
-         addToError(WW) {
-           if (WW.postcssNode = this, WW.stack && this.source && /\n\s{4}at /.test(WW.stack)) {
-             let iW = this.source;
-             WW.stack = WW.stack.replace(/\n\s{4}at /, `$&${iW.input.from}:${iW.start.line}:${iW.start.column}$&`)
-           }
-           return WW
+         _getActionManagerForTrigger(CC) {
+           return this.parent ? this.parent._getActionManagerForTrigger(CC, !1) : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1300-L1301` → after: `L634-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L634-L636) · [Before (L1300-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1300-L1301)

```diff
-         after(WW) {
-           return this.parent.insertAfter(this, WW), this
+         _updateCache(CC) {}
+         _isSynchronized() {
+           return !0
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1303-L1306` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L638-L639) · [Before (L1303-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1303-L1306)

```diff
-         assign() {
-           let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let iW in WW) this[iW] = WW[iW];
-           return this
+         _markSyncedWithParent() {
+           this._parentNode && (this._parentUpdateId = this._parentNode._childUpdateId)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1308-L1309` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L641-L642) · [Before (L1308-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1308-L1309)

```diff
-         before(WW) {
-           return this.parent.insertBefore(this, WW), this
+         isSynchronizedWithParent() {
+           return !this._parentNode || !this._parentNode._isDirty && this._parentUpdateId === this._parentNode._childUpdateId && this._parentNode.isSynchronized()
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1311-L1312` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L644-L645) · [Before (L1311-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1311-L1312)

```diff
-         cleanRaws(WW) {
-           delete this.raws.before, delete this.raws.after, WW || delete this.raws.between
+         isSynchronized() {
+           return !(this._parentNode && !this.isSynchronizedWithParent()) && this._isSynchronized()
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1314-L1318` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L647-L648) · [Before (L1314-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1314-L1318)

```diff
-         clone() {
-           let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             iW = NW(this);
-           for (let OW in WW) iW[OW] = WW[OW];
-           return iW
+         isReady() {
+           return this._nodeDataStorage._isReady
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1320-L1323` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L650-L651) · [Before (L1320-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1320-L1323)

```diff
-         cloneAfter() {
-           let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             iW = this.clone(WW);
-           return this.parent.insertAfter(this, iW), iW
+         RoC(CC) {
+           return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1325-L1328` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L653-L654) · [Before (L1325-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1325-L1328)

```diff
-         cloneBefore() {
-           let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             iW = this.clone(WW);
-           return this.parent.insertBefore(this, iW), iW
+         isEnabled() {
+           return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1330-L1345` → after: `L656-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L656-L658) · [Before (L1330-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1330-L1345)

```diff
-         error(WW) {
-           let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: OW,
-               start: mW
-             } = this.rangeBy(iW);
-             return this.source.input.error(WW, {
-               column: mW.column,
-               line: mW.line
-             }, {
-               column: OW.column,
-               line: OW.line
-             }, iW)
-           }
-           return new OW(WW)
+         _hasEffectiveEnabledStateObservers() {
+           const CC = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
+           return !!CC && CC.hasObservers()
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1347-L1350` → after: `L660-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L660-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L660-L667) · [Before (L1347-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1347-L1350)

```diff
-         getProxyProcessor() {
-           return {
-             get: (WW, iW) => "proxyOf" === iW ? WW : "root" === iW ? () => WW.root().toProxy() : WW[iW],
-             set: (WW, iW, OW) => (WW[iW] === OW || (WW[iW] = OW, "prop" !== iW && "value" !== iW && "name" !== iW && "params" !== iW && "important" !== iW && "text" !== iW || WW.markDirty()), !0)
+         _syncParentEnabledState() {
+           const CC = this._hasEffectiveEnabledStateObservers(),
+             DC = CC ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
+             for (const lC of this._children) lC._syncParentEnabledState();
+           if (CC) {
+             const CC = this.isEnabled();
+             CC !== DC && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(CC)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1353-L1357` → after: `L670-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L670-L676) · [Before (L1353-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1353-L1357)

```diff
-         markDirty() {
-           if (this[WW]) {
-             this[WW] = !1;
-             let iW = this;
-             for (; iW = iW.parent;) iW[WW] = !1
+         fn(CC) {
+           if (this._nodeDataStorage._isEnabled === CC) return;
+           const DC = this._hasEffectiveEnabledStateObservers(),
+             lC = DC ? this.isEnabled() : null;
+           if (this._nodeDataStorage._isEnabled = CC, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(CC), DC) {
+             const CC = this.isEnabled();
+             CC !== lC && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(CC)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1360-L1363` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L679-L680) · [Before (L1360-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1360-L1363)

```diff
-         next() {
-           if (!this.parent) return;
-           let WW = this.parent.index(this);
-           return this.parent.nodes[WW + 1]
+         isDescendantOf(CC) {
+           return !!this.parent && (this.parent === CC || this.parent.isDescendantOf(CC))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1365-L1381` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L682-L689) · [Before (L1365-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1365-L1381)

```diff
-         positionBy(WW, iW) {
-           let OW = this.source.start;
-           if (WW.index) OW = this.positionInside(WW.index, iW);
-           else if (WW.word) {
-             let mW = (iW = this.toString()).indexOf(WW.word); - 1 !== mW && (OW = this.positionInside(mW, iW))
-           }
-           return OW
-         }
-         positionInside(WW, iW) {
-           let OW = iW || this.toString(),
-             mW = this.source.start.column,
-             EW = this.source.start.line;
-           for (let NW = 0; NW < WW; NW++) "\n" === OW[NW] ? (mW = 1, EW += 1) : mW += 1;
-           return {
-             column: mW,
-             line: EW
- ... (1 more removed lines; see GitHub link above)
+         _getDescendants(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             lC = arguments.length > 2 ? arguments[2] : void 0;
+           if (this._children)
+             for (let oC = 0; oC < this._children.length; oC++) {
+               const aC = this._children[oC];
+               lC && !lC(aC) || CC.push(aC), DC || aC._getDescendants(CC, !1, lC)
+             }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1383-L1386` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L691-L693) · [Before (L1383-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1383-L1386)

```diff
-         prev() {
-           if (!this.parent) return;
-           let WW = this.parent.index(this);
-           return this.parent.nodes[WW - 1]
+         getDescendants(CC, DC) {
+           const lC = [];
+           return this._getDescendants(lC, CC, DC), lC
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1388-L1416` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L695-L697) · [Before (L1388-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1388-L1416)

```diff
-         rangeBy(WW) {
-           let iW = {
-               column: this.source.start.column,
-               line: this.source.start.line
-             },
-             OW = this.source.end ? {
-               column: this.source.end.column + 1,
-               line: this.source.end.line
-             } : {
-               column: iW.column + 1,
-               line: iW.line
-             };
-           if (WW.word) {
-             let mW = this.toString(),
-               EW = mW.indexOf(WW.word); - 1 !== EW && (iW = this.positionInside(EW, mW), OW = this.positionInside(EW + WW.word.length, mW))
-           } else WW.start ? iW = {
- ... (13 more removed lines; see GitHub link above)
+         getChildMeshes(CC, DC) {
+           const lC = [];
+           return this._getDescendants(lC, CC, (CC => (!DC || DC(CC)) && void 0 !== CC.cullingStrategy)), lC
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1418-L1419` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L699-L701) · [Before (L1418-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1418-L1419)

```diff
-         raw(WW, iW) {
-           return (new mW).raw(this, WW, iW)
+         getChildren(CC) {
+           let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return this.getDescendants(DC, CC)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1421-L1422` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L703-L704) · [Before (L1421-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1421-L1422)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         _setReady(CC) {
+           CC !== this._nodeDataStorage._isReady && (CC ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1424-L1430` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L706-L709) · [Before (L1424-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1424-L1430)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let mW = this,
-               EW = !1;
-             for (var WW = arguments.length, iW = new Array(WW), OW = 0; OW < WW; OW++) iW[OW] = arguments[OW];
-             for (let WW of iW) WW === this ? EW = !0 : EW ? (this.parent.insertAfter(mW, WW), mW = WW) : this.parent.insertBefore(mW, WW);
-             EW || this.remove()
+         getAnimationByName(CC) {
+           for (let DC = 0; DC < this.animations.length; DC++) {
+             const lC = this.animations[DC];
+             if (lC.name === CC) return lC
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1432-L1437` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L711) · [Before (L1432-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1432-L1437)

```diff
-           return this
-         }
-         root() {
-           let WW = this;
-           for (; WW.parent && "document" !== WW.parent.type;) WW = WW.parent;
-           return WW
+           return null
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1439-L1457` → after: `L713-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L713-L716) · [Before (L1439-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1439-L1457)

```diff
-         toJSON(WW, iW) {
-           let OW = {},
-             mW = null == iW;
-           iW = iW || new Map;
-           let EW = 0;
-           for (let NW in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, NW)) continue;
-             if ("parent" === NW || "proxyCache" === NW) continue;
-             let WW = this[NW];
-             if (Array.isArray(WW)) OW[NW] = WW.map((WW => "object" === typeof WW && WW.toJSON ? WW.toJSON(null, iW) : WW));
-             else if ("object" === typeof WW && WW.toJSON) OW[NW] = WW.toJSON(null, iW);
-             else if ("source" === NW) {
-               let mW = iW.get(WW.input);
-               null == mW && (mW = EW, iW.set(WW.input, EW), EW++), OW[NW] = {
-                 end: WW.end,
-                 inputId: mW,
- ... (3 more removed lines; see GitHub link above)
+         createAnimationRange(DC, lC, oC) {
+           if (!this._ranges[DC]) {
+             this._ranges[DC] = CC._AnimationRangeFactory(DC, lC, oC);
+             for (let CC = 0, aC = this.animations.length; CC < aC; CC++) this.animations[CC] && this.animations[CC].createRange(DC, lC, oC)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1479-L1495` → after: `L719-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L719-L722) · [Before (L1479-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1479-L1495)

```diff
-         get proxyOf() {
-           return this
-         }
-       }
-       return Ji = PW, PW.default = PW, Ji
-     }
- 
-     function nO() {
-       if (ui) return ni;
-       ui = 1;
-       let WW = HO();
-       class iW extends WW {
-         constructor(WW) {
-           WW && "undefined" !== typeof WW.value && "string" !== typeof WW.value && (WW = {
-             ...WW,
-             value: String(WW.value)
- ... (1 more removed lines; see GitHub link above)
+         deleteAnimationRange(CC) {
+           let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           for (let lC = 0, oC = this.animations.length; lC < oC; lC++) this.animations[lC] && this.animations[lC].deleteRange(CC, DC);
+           this._ranges[CC] = null
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1497-L1498` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L724-L725) · [Before (L1497-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1497-L1498)

```diff
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+         getAnimationRange(CC) {
+           return this._ranges[CC] || null
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1500-L1520` → after: `L727-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L727-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L727-L734) · [Before (L1500-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1500-L1520)

```diff
-       }
-       return ni = iW, iW.default = iW, ni
-     }
- 
-     function uO() {
-       if (di) return oi;
-       di = 1;
-       return oi = {
-         nanoid: function() {
-           let WW = "",
-             iW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; iW--;) WW += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return WW
-         },
-         customAlphabet: function(WW) {
-           let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
- ... (5 more removed lines; see GitHub link above)
+         clone(DC, lC, oC) {
+           const aC = vC.e.Clone((() => new CC(DC, this.YV())), this);
+           if (lC && (aC.parent = lC), !oC) {
+             const CC = this.getDescendants(!0);
+             for (let lC = 0; lC < CC.length; lC++) {
+               const oC = CC[lC];
+               oC.clone(DC + "." + oC.name, aC)
+             }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1523-L1561` → after: `L738-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L738-L742) · [Before (L1523-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1523-L1561)

```diff
-       }, oi
-     }
- 
-     function oO() {
-       if (vi) return ei;
-       vi = 1;
-       let {
-         SourceMapConsumer: WW,
-         SourceMapGenerator: iW
-       } = Ui, {
-         existsSync: OW,
-         readFileSync: mW
-       } = Ui, {
-         dirname: EW,
-         join: NW
-       } = Ui;
- ... (23 more removed lines; see GitHub link above)
+         getAnimationRanges() {
+           const CC = [];
+           let DC;
+           for (DC in this._ranges) CC.push(this._ranges[DC]);
+           return CC
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1563-L1568` → after: `L744-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L744-L746) · [Before (L1563-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1563-L1568)

```diff
-         loadAnnotation(WW) {
-           let iW = WW.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!iW) return;
-           let OW = WW.lastIndexOf(iW.pop()),
-             mW = WW.indexOf("*/", OW);
-           OW > -1 && mW > -1 && (this.annotation = this.getAnnotationURL(WW.substring(OW, mW)))
+         beginAnimation(CC, DC, lC, oC) {
+           const aC = this.getAnimationRange(CC);
+           return aC ? this._scene.beginAnimation(this, aC.from, aC.to, DC, lC, oC) : null
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1570-L1571` → after: `L748-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L748-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L748-L756) · [Before (L1570-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1570-L1571)

```diff
-         loadFile(WW) {
-           if (this.root = EW(WW), OW(WW)) return this.mapFile = WW, mW(WW, "utf-8").toString().trim()
+         serializeAnimationRanges() {
+           const CC = [];
+           for (const DC in this._ranges) {
+             const lC = this._ranges[DC];
+             if (!lC) continue;
+             const oC = {};
+             oC.name = DC, oC.from = lC.from, oC.to = lC.to, CC.push(oC)
+           }
+           return CC
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1573-L1574` → after: `L758-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L758-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L758-L786) · [Before (L1573-L1574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1573-L1574)

```diff
-         loadMap(OW, mW) {
-           if (!1 === mW) return !1;
+         computeWorldMatrix(CC) {
+           return this._worldMatrix || (this._worldMatrix = aC.d.Identity()), this._worldMatrix
+         }
+         dispose(CC) {
+           let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._nodeDataStorage._isDisposed = !0, !CC) {
+             const lC = this.getDescendants(!0);
+             for (const oC of lC) oC.dispose(CC, DC)
+           }
+           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.DH.notifyObservers(this), this.DH.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
+           for (const lC of this._behaviors) lC.detach();
+           this._behaviors.length = 0, this.metadata = null
+         }
+         static ParseAnimationRanges(CC, DC, lC) {
+           if (DC.Ey)
+             for (let oC = 0; oC < DC.Ey.length; oC++) {
+ ... (13 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1576-L1594` → after: `L788-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L788-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L788-L796) · [Before (L1576-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1576-L1594)

```diff
-             if ("string" === typeof mW) return mW;
-             if ("function" !== typeof mW) {
-               if (mW instanceof WW) return iW.fromSourceMap(mW).toString();
-               if (mW instanceof iW) return mW.toString();
-               if (this.isMap(mW)) return JSON.stringify(mW);
-               throw new Error("Unsupported previous source map format: " + mW.toString())
-             } {
-               let WW = mW(OW);
-               if (WW) {
-                 let iW = this.loadFile(WW);
-                 if (!iW) throw new Error("Unable to load previous source map: " + WW.toString());
-                 return iW
-               }
-             }
-           } else {
-             if (this.inline) return this.decodeInline(this.annotation);
- ... (3 more removed lines; see GitHub link above)
+             const lC = this.getDescendants(!1);
+             for (const PC of lC) {
+               const lC = PC;
+               if (lC.computeWorldMatrix(!0), oC && !oC(lC)) continue;
+               if (!lC.cW || 0 === lC.getTotalVertices()) continue;
+               const AC = lC.cW().boundingBox,
+                 KC = AC.minimumWorld,
+                 LC = AC.maximumWorld;
+               aC.k.CheckExtends(KC, CC, DC), aC.k.CheckExtends(LC, CC, DC)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L1597-L9685` → after: `L799-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L799-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L799-L815) · [Before (L1597-L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L1597-L9685)

```diff
-         }
-         startWith(WW, iW) {
-           return !!WW && WW.substr(0, iW.length) === iW
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
-         }
-       }
-       return ei = PW, PW.default = PW, ei
-     }
- 
-     function dO() {
-       if (Di) return gi;
-       Di = 1;
-       let {
-         SourceMapConsumer: WW,
- ... (8073 more removed lines; see GitHub link above)
+           return {
+             min: CC,
+             max: DC
+           }
+         }
+       }, (() => {
+         const aC = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         DC = [(0, PC.J)()], lC = [(0, PC.J)()], cC = [(0, PC.J)()], hC = [(0, PC.J)()], kC = [(0, PC.J)()], (0, oC.g)(null, null, DC, {
+           kind: "field",
+           name: "name",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "name" in CC,
+             get: CC => CC.name,
+             set: (CC, DC) => {
+ ... (1 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L9688-L9705` → after: `L818-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L818-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L818-L828) · [Before (L9688-L9705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L9688-L9705)

```diff
-           paused: {
-             on: {
-               PLAY: {
-                 target: "playing",
-                 actions: ["recordTimeOffset", "play"]
-               },
-               CAST_EVENT: {
-                 target: "paused",
-                 actions: "castEvent"
-               },
-               TO_LIVE: {
-                 target: "live",
-                 actions: ["startLive"]
-               },
-               ADD_EVENT: {
-                 target: "paused",
- ... (2 more removed lines; see GitHub link above)
+           metadata: aC
+         }, QC, rC), (0, oC.g)(null, null, lC, {
+           kind: "field",
+           name: "id",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "id" in CC,
+             get: CC => CC.id,
+             set: (CC, DC) => {
+               CC.id = DC
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L9708-L9731` → after: `L831-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L831-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L831-L841) · [Before (L9708-L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L9708-L9731)

```diff
-           live: {
-             on: {
-               ADD_EVENT: {
-                 target: "live",
-                 actions: ["addEvent"]
-               },
-               CAST_EVENT: {
-                 target: "live",
-                 actions: ["castEvent"]
-               }
-             }
-           }
-         }
-       }, {
-         actions: {
-           castEvent: fL({
- ... (8 more removed lines; see GitHub link above)
+           metadata: aC
+         }, yC, iC), (0, oC.g)(null, null, cC, {
+           kind: "field",
+           name: "uniqueId",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "uniqueId" in CC,
+             get: CC => CC.uniqueId,
+             set: (CC, DC) => {
+               CC.uniqueId = DC
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L9767-L9951` → after: `L844-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L844-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L844-L854) · [Before (L9767-L9951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L9767-L9951)

```diff
-           pause(WW) {
-             WW.timer.clear()
-           },
-           resetLastPlayedEvent: fL((WW => ({
-             ...WW,
-             lastPlayedEvent: null
-           }))),
-           startLive: fL({
-             baselineTime: (WW, iW) => (WW.timer.start(), "TO_LIVE" === iW.type && iW.payload.baselineTime ? iW.payload.baselineTime : Date.now())
-           }),
-           addEvent: fL(((WW, iW) => {
-             const {
-               baselineTime: mW,
-               timer: EW,
-               events: NW
-             } = WW;
- ... (169 more removed lines; see GitHub link above)
+           metadata: aC
+         }, XC, RC), (0, oC.g)(null, null, hC, {
+           kind: "field",
+           name: "state",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "state" in CC,
+             get: CC => CC.state,
+             set: (CC, DC) => {
+               CC.state = DC
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L10136-L10220` → after: `L857-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L857-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L857-L867) · [Before (L10136-L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L10136-L10220)

```diff
-           emit: function(iW, OW) {
-             var mW = WW.get(iW);
-             mW && mW.slice().map((function(WW) {
-               WW(OW)
-             })), (mW = WW.get("*")) && mW.slice().map((function(WW) {
-               WW(iW, OW)
-             }))
-           }
-         }
-       },
-       Lc = "[replayer]",
-       cc = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
- ... (69 more removed lines; see GitHub link above)
+           metadata: aC
+         }, EC, xC), (0, oC.g)(null, null, kC, {
+           kind: "field",
+           name: "metadata",
+           static: !1,
+           private: !1,
+           access: {
+             has: CC => "metadata" in CC,
+             get: CC => CC.metadata,
+             set: (CC, DC) => {
+               CC.metadata = DC
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L10343-L10485` → after: `L870-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L870-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L870-L875) · [Before (L10343-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L10343-L10485)

```diff
-           initial: "normal",
-           states: {
-             normal: {
-               on: {
-                 FAST_FORWARD: {
-                   target: "skipping",
-                   actions: ["recordSpeed", "setSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
-               }
-             },
-             skipping: {
-               on: {
- ... (127 more removed lines; see GitHub link above)
+           metadata: aC
+         }, nC, wC), aC && Object.defineProperty(CC, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: aC
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L10487-L11248` → after: `L877-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/301.js#L877-L880) · [Before (L10487-L11248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/301.js#L10487-L11248)

```diff
-       }
-       addEvent(WW) {
-         const iW = this.config.unpackFn ? this.config.unpackFn(WW) : WW;
-         wc(iW) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: iW
-           }
-         })))
-       }
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
-       }
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
-       }
- ... (746 more removed lines; see GitHub link above)
+       })(), CC._AnimationRangeFactory = (CC, DC, lC) => {
+         throw (0, LC.l)("AnimationRange")
+       }, CC._NodeConstructors = {}, CC
+     })()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L5-L24` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/302.js#L4-L6) · [Before (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/302.js#L5-L24)

```diff
-   42026: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       FirebaseError: () => mW.d,
-       SDK_VERSION: () => mW.f,
-       _DEFAULT_ENTRY_NAME: () => mW.j,
-       MmW: () => mW.n,
-       _addOrOverwriteComponent: () => mW.p,
-       _apps: () => mW.r,
-       _clearComponents: () => mW.v,
-       _components: () => mW.x,
-       _getProvider: () => mW.B,
-       _registerComponent: () => mW.E,
-       _removeServiceInstance: () => mW.F,
-       deleteApp: () => mW.J,
-       getApp: () => mW.N,
-       getApps: () => mW.K,
- ... (4 more removed lines; see GitHub link above)
+   43429: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => JC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L26-L27` → after: `L8-L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L8-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/302.js#L8-L2236) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/302.js#L26-L27)

```diff
-     var mW = OW(42035);
-     (0, mW.V)("firebase", "9.23.0", "app")
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39174),
+       AC = lC(39144),
+       KC = lC(39177),
+       LC = lC(42763),
+       vC = lC(42942),
+       bC = lC(42724),
+       cC = lC(42430),
+       hC = lC(39147);
+     class kC {
+       constructor() {
+         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+       }
+       get name() {
+         return "AutoRotation"
+ ... (2213 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L5)

```diff
-   42041: (WW, iW, OW) => {
+   42930: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L7-L30` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L6) · [Before (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L7-L30)

```diff
-       $: () => HW,
-       C: () => JW,
-       F: () => uW,
-       G: () => ZW,
-       H: () => tW,
-       I: () => xW,
-       J: () => fW,
-       L: () => AW,
-       O: () => jW,
-       P: () => TW,
-       R: () => kW,
-       U: () => sW,
-       X: () => bW,
-       Y: () => UW,
-       Z: () => nW,
-       bb: () => MW,
- ... (8 more removed lines; see GitHub link above)
+       d: () => aC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L32-L125` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L8-L17) · [Before (L32-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L32-L125)

```diff
-     const mW = function(WW) {
-         const iW = [];
-         let OW = 0;
-         for (let mW = 0; mW < WW.length; mW++) {
-           let EW = WW.charCodeAt(mW);
-           EW < 128 ? iW[OW++] = EW : EW < 2048 ? (iW[OW++] = EW >> 6 | 192, iW[OW++] = 63 & EW | 128) : 55296 === (64512 & EW) && mW + 1 < WW.length && 56320 === (64512 & WW.charCodeAt(mW + 1)) ? (EW = 65536 + ((1023 & EW) << 10) + (1023 & WW.charCodeAt(++mW)), iW[OW++] = EW >> 1 … [truncated]
-         }
-         return iW
-       },
-       EW = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (78 more removed lines; see GitHub link above)
+     var oC = lC(42543);
+ 
+     function aC(CC) {
+       return class extends CC {
+         constructor() {
+           super(...arguments);
+           const CC = new.target;
+           if (!CC[Symbol.metadata]) {
+             const DC = Object.getPrototypeOf(CC)?.[Symbol.metadata];
+             CC[Symbol.metadata] = DC ? Object.create(DC) : {}
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L128-L144` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L25-L26) · [Before (L128-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L128-L144)

```diff
-       };
-     class NW extends Error {
-       constructor() {
-         super(...arguments), this.name = "DecodeBase64StringError"
-       }
-     }
-     const PW = function(WW) {
-         return function(WW) {
-           const iW = mW(WW);
-           return EW.encodeByteArray(iW, !0)
-         }(WW).replace(/\./g, "")
-       },
-       LW = function(WW) {
-         try {
-           return EW.decodeString(WW, !0)
-         } catch (iW) {
- ... (1 more removed lines; see GitHub link above)
+         get imageProcessingConfiguration() {
+           return this._imageProcessingConfiguration
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L146-L170` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L28-L29) · [Before (L146-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L146-L170)

```diff
-         return null
-       };
-     const cW = () => function() {
-         if ("undefined" !== typeof self) return self;
-         if ("undefined" !== typeof window) return window;
-         if ("undefined" !== typeof OW.g) return OW.g;
-         throw new Error("Unable to locate global object.")
-       }().__FIREBASE_DEFAULTS__,
-       wW = () => {
-         try {
-           return cW() || (() => {
-             if ("undefined" === typeof process) return
-           })() || (() => {
-             if ("undefined" === typeof document) return;
-             let WW;
-             try {
- ... (9 more removed lines; see GitHub link above)
+         set imageProcessingConfiguration(CC) {
+           this._attachImageProcessingConfiguration(CC), this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L172-L193` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L31-L34) · [Before (L172-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L172-L193)

```diff
-       },
-       tW = WW => {
-         var iW, OW;
-         return null === (OW = null === (iW = wW()) || void 0 === iW ? void 0 : iW.emulatorHosts) || void 0 === OW ? void 0 : OW[WW]
-       },
-       ZW = () => {
-         var WW;
-         return null === (WW = wW()) || void 0 === WW ? void 0 : WW.config
-       },
-       xW = WW => {
-         var iW;
-         return null === (iW = wW()) || void 0 === iW ? void 0 : iW[`_${WW}`]
-       };
-     class lW {
-       constructor() {
-         this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((WW, iW) => {
- ... (6 more removed lines; see GitHub link above)
+         _attachImageProcessingConfiguration(CC) {
+           CC !== this._imageProcessingConfiguration && (this._imageProcessingConfiguration && this._imageProcessingObserver && this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver), !CC && this.YV ? this._imageProcessingConfiguration = this.Y … [truncated]
+             this._markAllSubMeshesAsImageProcessingDirty && this._markAllSubMeshesAsImageProcessingDirty()
+           }))))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L195-L243` → after: `L36-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L36-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L36-L76) · [Before (L195-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L195-L243)

```diff
-       }
-     }
- 
-     function AW() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
-     }
- 
-     function bW() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(AW())
-     }
- 
-     function jW() {
-       const WW = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof WW && void 0 !== WW.id
-     }
- 
- ... (33 more removed lines; see GitHub link above)
+         get cameraColorCurvesEnabled() {
+           return this.imageProcessingConfiguration.colorCurvesEnabled
+         }
+         set cameraColorCurvesEnabled(CC) {
+           this.imageProcessingConfiguration.colorCurvesEnabled = CC
+         }
+         get cameraColorGradingEnabled() {
+           return this.imageProcessingConfiguration.colorGradingEnabled
+         }
+         set cameraColorGradingEnabled(CC) {
+           this.imageProcessingConfiguration.colorGradingEnabled = CC
+         }
+         get cameraToneMappingEnabled() {
+           return this._imageProcessingConfiguration.toneMappingEnabled
+         }
+         set cameraToneMappingEnabled(CC) {
+ ... (25 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L312-L316` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L89-L91) · [Before (L312-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L312-L316)

```diff
-       const iW = {};
-       return WW.replace(/^\?/, "").split("&").forEach((WW => {
-         if (WW) {
-           const [OW, mW] = WW.split("=");
-           iW[decodeURIComponent(OW)] = decodeURIComponent(mW)
+       return class extends CC {
+         constructor() {
+           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L410-L412` → after: `L95-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L95-L98) · [Before (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L410-L412)

```diff
- 
-     function fW(WW) {
-       return WW && WW._delegate ? WW._delegate : WW
+     class PC extends oC.c {
+       constructor() {
+         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L415` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L101) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L415)

```diff
-   42035: (WW, iW, OW) => {
+   42897: (CC, DC, lC) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L417-L434` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L103) · [Before (L417-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L417-L434)

```diff
-       d: () => NW.k,
-       f: () => Zi,
-       j: () => FW,
-       n: () => Oi,
-       p: () => mi,
-       r: () => Wi,
-       v: () => Li,
-       x: () => ii,
-       B: () => Ni,
-       E: () => Ei,
-       F: () => Pi,
-       J: () => bi,
-       N: () => li,
-       K: () => Ai,
-       R: () => xi,
-       S: () => Ui,
- ... (2 more removed lines; see GitHub link above)
+       b: () => cC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L436-L468` → after: `L105-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L105-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L105-L114) · [Before (L436-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L436-L468)

```diff
-     var mW = OW(42038),
-       EW = OW(42043),
-       NW = OW(42041);
-     let PW, LW;
-     const cW = new WeakMap,
-       wW = new WeakMap,
-       tW = new WeakMap,
-       ZW = new WeakMap,
-       xW = new WeakMap;
-     let lW = {
-       get(WW, iW, OW) {
-         if (WW instanceof IDBTransaction) {
-           if ("done" === iW) return wW.get(WW);
-           if ("objectStoreNames" === iW) return WW.objectStoreNames || tW.get(WW);
-           if ("store" === iW) return OW.objectStoreNames[1] ? void 0 : OW.objectStore(OW.objectStoreNames[0])
-         }
- ... (17 more removed lines; see GitHub link above)
+     var oC = lC(42530),
+       aC = lC(42843),
+       PC = lC(42534),
+       AC = lC(42888),
+       KC = lC(42837),
+       LC = lC(42899),
+       vC = lC(42873);
+     class bC extends KC.c {
+       constructor() {
+         super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L471-L538` → after: `L117-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L117-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L117-L299) · [Before (L471-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L471-L538)

```diff
- 
-     function bW(WW) {
-       return "function" === typeof WW ? AW(WW) : (WW instanceof IDBTransaction && function(WW) {
-         if (wW.has(WW)) return;
-         const iW = new Promise(((iW, OW) => {
-           const mW = () => {
-               WW.removeEventListener("complete", EW), WW.removeEventListener("error", NW), WW.removeEventListener("abort", NW)
-             },
-             EW = () => {
-               iW(), mW()
-             },
-             NW = () => {
-               OW(WW.error || new DOMException("AbortError", "AbortError")), mW()
-             };
-           WW.addEventListener("complete", EW), WW.addEventListener("error", NW), WW.addEventListener("abort", NW)
-         }));
- ... (52 more removed lines; see GitHub link above)
+     let cC = (() => {
+       var CC, DC, lC, KC;
+       let cC, hC, kC, QC, rC, yC, iC = LC.e,
+         XC = [],
+         RC = [],
+         EC = [],
+         xC = [],
+         nC = [],
+         wC = [],
+         uC = [],
+         jC = [],
+         SC = [],
+         BC = [],
+         sC = [],
+         ZC = [];
+       return CC = class extends iC {
+ ... (167 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L541` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L302-L303) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L541)

```diff
-         this.container = WW
+         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
+           for (const DC in CC) Object.prototype.hasOwnProperty.call(CC, DC) && this._setDefaultValue(DC)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L543-L553` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L305-L306) · [Before (L543-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L543-L553)

```diff
-       getPlatformInfoString() {
-         return this.container.getProviders().map((WW => {
-           if (function(WW) {
-               const iW = WW.getComponent();
-               return "VERSION" === (null === iW || void 0 === iW ? void 0 : iW.type)
-             }(WW)) {
-             const iW = WW.getImmediate();
-             return `${iW.library}/${iW.version}`
-           }
-           return null
-         })).filter((WW => WW)).join(" ")
+       get isDirty() {
+         return this._isDirty
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L555-L619` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L308-L309) · [Before (L555-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L555-L619)

```diff
-     }
-     const YW = "@firebase/app",
-       yW = "0.9.13",
-       TW = new EW.f("@firebase/app"),
-       JW = "@firebase/app-compat",
-       hW = "@firebase/analytics-compat",
-       HW = "@firebase/analytics",
-       nW = "@firebase/app-check-compat",
-       uW = "@firebase/app-check",
-       oW = "@firebase/auth",
-       dW = "@firebase/auth-compat",
-       eW = "@firebase/database",
-       vW = "@firebase/database-compat",
-       gW = "@firebase/functions",
-       DW = "@firebase/functions-compat",
-       VW = "@firebase/installations",
- ... (49 more removed lines; see GitHub link above)
+       markAsProcessed() {
+         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L621-L666` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L311-L312) · [Before (L621-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L621-L666)

```diff
-     }
- 
-     function mi(WW, iW) {
-       WW.container.addOrOverwriteComponent(iW)
-     }
- 
-     function Ei(WW) {
-       const iW = WW.name;
-       if (ii.has(iW)) return TW.debug(`There were multiple attempts to register component ${iW}.`), !1;
-       ii.set(iW, WW);
-       for (const OW of Wi.values()) Oi(OW, WW);
-       return !0
-     }
- 
-     function Ni(WW, iW) {
-       const OW = WW.container.getProvider("heartbeat").getImmediate({
- ... (30 more removed lines; see GitHub link above)
+       markAsUnprocessed() {
+         this._isDirty = !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L668-L669` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L314-L315) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L668-L669)

```diff
-       get automaticDataCollectionEnabled() {
-         return this.checkDestroyed(), this._automaticDataCollectionEnabled
+       markAllAsDirty() {
+         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L671-L672` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L317-L318) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L671-L672)

```diff
-       set automaticDataCollectionEnabled(WW) {
-         this.checkDestroyed(), this._automaticDataCollectionEnabled = WW
+       markAsImageProcessingDirty() {
+         this._areImageProcessingDirty = !0, this._isDirty = !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L674-L675` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L320-L322) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L674-L675)

```diff
-       get name() {
-         return this.checkDestroyed(), this._name
+       markAsLightDirty() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || CC, this._isDirty = !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L677-L678` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L324-L325) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L677-L678)

```diff
-       get options() {
-         return this.checkDestroyed(), this._options
+       markAsAttributesDirty() {
+         this._areAttributesDirty = !0, this._isDirty = !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L680-L681` → after: `L327-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L327-L328) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L680-L681)

```diff
-       get config() {
-         return this.checkDestroyed(), this._config
+       markAsTexturesDirty() {
+         this._areTexturesDirty = !0, this._isDirty = !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L683-L684` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L330-L331) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L683-L684)

```diff
-       get container() {
-         return this._container
+       markAsFresnelDirty() {
+         this._areFresnelDirty = !0, this._isDirty = !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L686-L687` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L333-L334) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L686-L687)

```diff
-       get isDeleted() {
-         return this._isDeleted
+       markAsMiscDirty() {
+         this._areMiscDirty = !0, this._isDirty = !0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L689-L690` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L336-L337) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L689-L690)

```diff
-       set isDeleted(WW) {
-         this._isDeleted = WW
+       markAsPrePassDirty() {
+         this._arePrePassDirty = !0, this._isDirty = !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L692-L695` → after: `L339-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L339-L343) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L692-L695)

```diff
-       checkDestroyed() {
-         if (this.isDeleted) throw wi.create("app-deleted", {
-           appName: this._name
-         })
+       rebuild() {
+         this._keys.length = 0;
+         for (const CC of Object.keys(this)) "_" !== CC[0] && this._keys.push(CC);
+         if (this._externalProperties)
+           for (const CC in this._externalProperties) - 1 === this._keys.indexOf(CC) && this._keys.push(CC)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L697-L705` → after: `L345-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L345-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L345-L349) · [Before (L697-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L697-L705)

```diff
-     }
-     const Zi = "9.23.0";
- 
-     function xi(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         OW = WW;
-       if ("object" !== typeof iW) {
-         iW = {
-           name: iW
+       isEqual(CC) {
+         if (this._keys.length !== CC._keys.length) return !1;
+         for (let DC = 0; DC < this._keys.length; DC++) {
+           const lC = this._keys[DC];
+           if (this[lC] !== CC[lC]) return !1
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L708-L722` → after: `L353-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L353-L358) · [Before (L708-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L708-L722)

```diff
-       const EW = Object.assign({
-           name: FW,
-           automaticDataCollectionEnabled: !1
-         }, iW),
-         PW = EW.name;
-       if ("string" !== typeof PW || !PW) throw wi.create("bad-app-name", {
-         appName: String(PW)
-       });
-       if (OW || (OW = (0, NW.G)()), !OW) throw wi.create("no-options");
-       const LW = Wi.get(PW);
-       if (LW) {
-         if ((0, NW.C)(OW, LW.options) && (0, NW.C)(EW, LW.config)) return LW;
-         throw wi.create("duplicate-app", {
-           appName: PW
-         })
+       cloneTo(CC) {
+         this._keys.length !== CC._keys.length && (CC._keys = this._keys.slice(0));
+         for (let DC = 0; DC < this._keys.length; DC++) {
+           const lC = this._keys[DC];
+           CC[lC] = this[lC]
+         }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L724-L756` → after: `L360-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L360-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L360-L391) · [Before (L724-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L724-L756)

```diff
-       const cW = new mW.e(PW);
-       for (const mW of ii.values()) cW.zD(mW);
-       const wW = new ti(OW, EW, cW);
-       return Wi.set(PW, wW), wW
-     }
- 
-     function li() {
-       let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : FW;
-       const iW = Wi.get(WW);
-       if (!iW && WW === FW && (0, NW.G)()) return xi();
-       if (!iW) throw wi.create("no-app", {
-         appName: WW
-       });
-       return iW
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+       reset() {
+         for (const CC of this._keys) this._setDefaultValue(CC)
+       }
+       _setDefaultValue(CC) {
+         const DC = this._externalProperties?.[CC]?.type ?? typeof this[CC],
+           lC = this._externalProperties?.[CC]?.default;
+         switch (DC) {
+           case "number":
+             this[CC] = lC ?? 0;
+             break;
+           case "string":
+             this[CC] = lC ?? "";
+             break;
+           default:
+             this[CC] = lC ?? !1
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L765-L770` → after: `L404-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L404-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L404-L407) · [Before (L765-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L765-L770)

```diff
-       if (null !== WW && "function" !== typeof WW) throw wi.create("invalid-log-argument");
-       (0, EW.m)(WW, iW)
-     }
- 
-     function ki(WW) {
-       (0, EW.i)(WW)
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
+       const oC = DC(CC);
+       if (!Number.isInteger(oC) || oC < 0 || oC > lC) throw new Error(`Invalid geometry object ID ${oC} for mesh "${CC.name}". Object IDs must be integers between 0 and 0x${lC.toString(16).toUpperCase()}.`);
+       return oC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L775-L792` → after: `L410-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L410-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L410-L443) · [Before (L775-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L775-L792)

```diff
-     function Ki() {
-       return Mi || (Mi = function(WW, iW) {
-         let {
-           blocked: OW,
-           upgrade: mW,
-           blocking: EW,
-           terminated: NW
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const PW = indexedDB.open(WW, iW),
-           LW = jW(PW);
-         return mW && PW.addEventListener("upgradeneeded", (WW => {
-           mW(jW(PW.result), WW.oldVersion, WW.newVersion, jW(PW.transaction), WW)
-         })), OW && PW.addEventListener("blocked", (WW => OW(WW.oldVersion, WW.newVersion, WW))), LW.then((WW => {
-           NW && WW.addEventListener("close", (() => NW())), EW && WW.addEventListener("versionchange", (WW => EW(WW.oldVersion, WW.newVersion, WW)))
-         })).catch((() => {})), LW
-       }("firebase-heartbeat-database", 1, {
- ... (2 more removed lines; see GitHub link above)
+     function AC(CC, DC) {
+       const lC = DC(CC);
+       if (!Number.isInteger(lC) || lC < 0 || lC > 255 || 0 !== lC && 0 === (63 & lC)) throw new Error(`Invalid geometry mesh-blending tag ${lC} for mesh "${CC.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
+       return lC
+     }! function(CC) {
+       CC[CC.Zero = 0] = "Zero", CC[CC.One = 1] = "One", CC[CC.MaxViewZ = 2] = "MaxViewZ", CC[CC.NoClear = 3] = "NoClear"
+     }(oC || (oC = {}));
+     class KC {
+       static CreateConfiguration(CC) {
+         return KC._Configurations[CC] = {
+           defines: {},
+           previousWorldMatrices: {},
+           previousViewProjection: aC.d.Zero(),
+           currentViewProjection: aC.d.Zero(),
+           previousBones: {},
+           lastUpdateFrameId: -1,
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L794-L811` → after: `L445-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L445-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L445-L522) · [Before (L794-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L794-L811)

```diff
-       }).catch((WW => {
-         throw wi.create("idb-open", {
-           originalErrorMessage: WW.message
-         })
-       }))), Mi
-     }
-     async function Si(WW, iW) {
-       try {
-         const OW = (await Ki()).transaction(si, "readwrite"),
-           mW = OW.objectStore(si);
-         await mW.put(iW, Yi(WW)), await OW.done
-       } catch (OW) {
-         if (OW instanceof NW.k) TW.warn(OW.message);
-         else {
-           const WW = wi.create("idb-set", {
-             originalErrorMessage: null === OW || void 0 === OW ? void 0 : OW.message
- ... (2 more removed lines; see GitHub link above)
+         oC.objectIdIsRedFormat && (aC += "#define PREPASS_OBJECT_ID_R8\n"), oC._defines = aC + `#define SCENE_MRT_COUNT ${DC.length}\n`
+       }
+       static _PrepareStringDefines(CC, DC) {
+         const lC = KC._Configurations[CC];
+         return !!lC?._defines && (DC.push(lC._defines), !0)
+       }
+       static _BindAttachmentsForEffect(CC, DC) {
+         const lC = KC._Configurations[CC.currentRenderPassId];
+         return !lC?._attachments || (CC.bindAttachments(DC._multiTarget ? lC._attachments : lC._colorAttachments), DC._multiTarget || void 0 !== lC.defines.PREPASS_COLOR_INDEX)
+       }
+       static _RestoreAttachments(CC) {
+         const DC = KC._Configurations[CC.currentRenderPassId];
+         DC?._colorAttachments && CC.bindAttachments(DC._colorAttachments)
+       }
+       static _BindColorAttachments(CC) {
+         const DC = KC._Configurations[CC.currentRenderPassId];
+ ... (62 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L815-L818` → after: `L526-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L526-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L526-L639) · [Before (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L815-L818)

```diff
- 
-     function Yi(WW) {
-       return `${WW.name}!${WW.options.appId}`
-     }
+     KC.GeometryTextureDescriptions = [{
+       type: 0,
+       name: "IrradianceLegacy",
+       clearType: 0,
+       define: "PREPASS_IRRADIANCE_LEGACY",
+       defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
+     }, {
+       type: 1,
+       name: "WorldPosition",
+       clearType: 0,
+       define: "PREPASS_POSITION",
+       defineIndex: "PREPASS_POSITION_INDEX"
+     }, {
+       type: 2,
+       name: "Velocity",
+       clearType: 0,
+ ... (98 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L821-L823` → after: `L642-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L642-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L642-L664) · [Before (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L821-L823)

```diff
-         this.container = WW, this._heartbeatsCache = null;
-         const iW = this.container.getProvider("app").getImmediate();
-         this.Tb = new Ji(iW), this._heartbeatsCachePromise = this.Tb.read().then((WW => (this._heartbeatsCache = WW, WW)))
+         this._plugins = [], this._activePlugins = [], this._activePluginsForExtraEvents = [], this._material = CC, this._scene = CC.YV(), this._engine = this._scene.eQ()
+       }
+       _addPlugin(CC) {
+         for (let oC = 0; oC < this._plugins.length; ++oC)
+           if (this._plugins[oC].name === CC.name) return !1;
+         if (this._material._uniformBufferLayoutBuilt && (this._material.resetDrawCache(), this._material._createUniformBuffer()), !CC.isCompatible(this._material.shaderLanguage)) throw `The plugin "${CC.name}" can't be added to the material "${this._material.name}" because the pl … [truncated]
+         const DC = CC.getClassName();
+         LC._MaterialPluginClassToMainDefine[DC] || (LC._MaterialPluginClassToMainDefine[DC] = "MATERIALPLUGIN_" + ++LC._MaterialPluginCounter), this._material._callbackPluginEventGeneric = (CC, DC) => this._handlePluginEvent(CC, DC), this._plugins.push(CC), this._plugins.sort(((C … [truncated]
+         const lC = {};
+         lC[LC._MaterialPluginClassToMainDefine[DC]] = {
+           type: "boolean",
+           default: !0
+         };
+         for (const oC of this._plugins) oC.collectDefines(lC), this._collectPointNames("vertex", oC.getCustomCode("vertex", this._material.shaderLanguage)), this._collectPointNames("fragment", oC.getCustomCode("fragment", this._material.shaderLanguage));
+         return this._defineNamesFromPlugins = lC, !0
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L825-L834` → after: `L666-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L666-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L666-L669) · [Before (L825-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L825-L834)

```diff
-       async triggerHeartbeat() {
-         const WW = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
-           iW = Ti();
-         if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== iW && !this._heartbeatsCache.heartbeats.some((WW => WW.date === iW))) return this._heartbeatsCache.heartbeats.push({
-           date: iW,
-           agent: WW
-         }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((WW => {
-           const iW = new Date(WW.date).valueOf();
-           return Date.now() - iW <= 2592e6
-         })), this.Tb.overwrite(this._heartbeatsCache)
+       _handlePluginEventIsReadyForSubMesh(CC) {
+         let DC = !0;
+         for (const lC of this._activePlugins) DC = DC && lC.isReadyForSubMesh(CC.defines, this._scene, this._engine, CC.subMesh);
+         CC.isReadyForSubMesh = DC
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L836-L871` → after: `L671-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L671-L672) · [Before (L836-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L836-L871)

```diff
-       async getHeartbeatsHeader() {
-         if (null === this._heartbeatsCache && await this._heartbeatsCachePromise, null === this._heartbeatsCache || 0 === this._heartbeatsCache.heartbeats.length) return "";
-         const WW = Ti(),
-           {
-             heartbeatsToSend: iW,
-             unsentEntries: OW
-           } = function(WW) {
-             let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1024;
-             const OW = [];
-             let mW = WW.slice();
-             for (const EW of WW) {
-               const WW = OW.find((WW => WW.agent === EW.agent));
-               if (WW) {
-                 if (WW.dates.push(EW.date), Hi(OW) > iW) {
-                   WW.dates.pop();
-                   break
- ... (20 more removed lines; see GitHub link above)
+       _handlePluginEventPrepareDefinesBeforeAttributes(CC) {
+         for (const DC of this._activePlugins) DC.prepareDefinesBeforeAttributes(CC.defines, this._scene, CC.mesh)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L873-L880` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L674-L675) · [Before (L873-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L873-L880)

```diff
-     }
- 
-     function Ti() {
-       return (new Date).toISOString().substring(0, 10)
-     }
-     class Ji {
-       constructor(WW) {
-         this.app = WW, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       _handlePluginEventPrepareDefines(CC) {
+         for (const DC of this._activePlugins) DC.prepareDefines(CC.defines, this._scene, CC.mesh)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L882-L883` → after: `L677-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L677-L678) · [Before (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L882-L883)

```diff
-       async runIndexedDBEnvironmentCheck() {
-         return !!(0, NW.U)() && (0, NW.bb)().then((() => !0)).catch((() => !1))
+       _handlePluginEventHardBindForSubMesh(CC) {
+         for (const DC of this._activePluginsForExtraEvents) DC.hardBindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, CC.subMesh)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L885-L897` → after: `L680-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L680-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L680-L754) · [Before (L885-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L885-L897)

```diff
-       async read() {
-         if (await this._canUseIndexedDBPromise) {
-           return await async function(WW) {
-             try {
-               const iW = await Ki();
-               return await iW.transaction(si).objectStore(si).get(Yi(WW))
-             } catch (iW) {
-               if (iW instanceof NW.k) TW.warn(iW.message);
-               else {
-                 const WW = wi.create("idb-get", {
-                   originalErrorMessage: null === iW || void 0 === iW ? void 0 : iW.message
-                 });
-                 TW.warn(WW.message)
+       _handlePluginEventBindForSubMesh(CC) {
+         for (const DC of this._activePlugins) DC.bindForSubMesh(this._material._uniformBuffer, this._scene, this._engine, CC.subMesh)
+       }
+       _handlePluginEventHasRenderTargetTextures(CC) {
+         let DC = !1;
+         for (const lC of this._activePluginsForExtraEvents)
+           if (DC = lC.hasRenderTargetTextures(), DC) break;
+         CC.hasRenderTargetTextures = DC
+       }
+       _handlePluginEventFillRenderTargetTextures(CC) {
+         for (const DC of this._activePluginsForExtraEvents) DC.fillRenderTargetTextures(CC.renderTargets)
+       }
+       _handlePluginEvent(CC, DC) {
+         switch (CC) {
+           case 512: {
+             const CC = DC;
+ ... (59 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L900-L901` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L758) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L900-L901)

```diff
-           }(this.app) || {
-             heartbeats: []
+             break
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L908-L916` → after: `L762-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L762-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L762-L764) · [Before (L908-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L908-L916)

```diff
-       async overwrite(WW) {
-         var iW;
-         if (await this._canUseIndexedDBPromise) {
-           const OW = await this.read();
-           return Si(this.app, {
-             lastSentHeartbeatDate: null !== (iW = WW.lastSentHeartbeatDate) && void 0 !== iW ? iW : OW.lastSentHeartbeatDate,
-             heartbeats: WW.heartbeats
-           })
-         }
+       _collectPointNames(CC, DC) {
+         if (DC)
+           for (const lC in DC) this._codeInjectionPoints[CC] || (this._codeInjectionPoints[CC] = {}), this._codeInjectionPoints[CC][lC] = !0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L918-L925` → after: `L766-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L766-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L766-L817) · [Before (L918-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L918-L925)

```diff
-       async add(WW) {
-         var iW;
-         if (await this._canUseIndexedDBPromise) {
-           const OW = await this.read();
-           return Si(this.app, {
-             lastSentHeartbeatDate: null !== (iW = WW.lastSentHeartbeatDate) && void 0 !== iW ? iW : OW.lastSentHeartbeatDate,
-             heartbeats: [...OW.heartbeats, ...WW.heartbeats]
-           })
+       _injectCustomCode(CC, DC) {
+         return (lC, oC) => {
+           DC && (oC = DC(lC, oC)), this._uboDeclaration && (oC = oC.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (oC = oC.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
+           const aC = this._codeInjectionPoints?.[lC];
+           if (!aC) return oC;
+           let LC = null;
+           for (let DC in aC) {
+             let aC = "";
+             for (const oC of this._activePlugins) {
+               const KC = this._material.shaderLanguage;
+               let vC = oC.getCustomCode(lC, KC)?.[DC];
+               vC && (oC.resolveIncludes && (null === LC && (LC = {
+                 defines: [],
+                 indexParameters: CC.indexParameters,
+                 isFragment: !1,
+                 shouldUseHighPrecisionShader: this._engine._shouldUseHighPrecisionShader,
+ ... (36 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L930-L934` → after: `L823-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L823-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L823-L973) · [Before (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L930-L934)

```diff
-     function Hi(WW) {
-       return (0, NW.q)(JSON.stringify({
-         version: 2,
-         heartbeats: WW
-       })).length
+     function vC(CC, DC) {
+       return CC.replace(/\$(\d+)/g, ((CC, lC) => {
+         const oC = Number(lC);
+         return oC < DC.length ? DC[oC] : ""
+       }))
+     }
+     var bC = lC(42557),
+       cC = lC(39182);
+     let hC = (() => {
+         var CC;
+         let DC, lC, PC, AC, KC = [],
+           vC = [],
+           cC = [],
+           hC = [],
+           kC = [],
+           QC = [],
+ ... (135 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L939` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L976) · [Before (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L939)

```diff
-   42038: (WW, iW, OW) => {
+   42821: (CC, DC, lC) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L941-L942` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L978) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L941-L942)

```diff
-       e: () => LW,
-       h: () => EW
+       b: () => oC
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L964-L1039` → after: `L981-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L981-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L981-L982) · [Before (L964-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L964-L1039)

```diff
-       constructor(WW, iW) {
-         this.name = WW, this.container = iW, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
-       }
-       get(WW) {
-         const iW = this.normalizeInstanceIdentifier(WW);
-         if (!this.instancesDeferred.has(iW)) {
-           const WW = new mW.d;
-           if (this.instancesDeferred.set(iW, WW), this.isInitialized(iW) || this.shouldAutoInitialize()) try {
-             const OW = this.getOrInitializeService({
-               instanceIdentifier: iW
-             });
-             OW && WW.resolve(OW)
-           } catch (OW) {}
-         }
-         return this.instancesDeferred.get(iW).promise
-       }
- ... (60 more removed lines; see GitHub link above)
+       constructor() {
+         this.previousWorldMatrices = {}, this.previousBones = {}
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1041-L1055` → after: `L984-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L984-L985) · [Before (L1041-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L1041-L1055)

```diff
-       initialize() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const {
-           options: iW = {}
-         } = WW, OW = this.normalizeInstanceIdentifier(WW.instanceIdentifier);
-         if (this.isInitialized(OW)) throw Error(`${this.name}(${OW}) has already been initialized`);
-         if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
-         const mW = this.getOrInitializeService({
-           instanceIdentifier: OW,
-           options: iW
-         });
-         for (const [EW, NW] of this.instancesDeferred.entries()) {
-           OW === this.normalizeInstanceIdentifier(EW) && NW.resolve(mW)
-         }
-         return mW
+       static AddUniforms(CC) {
+         CC.push("previousWorld", "previousViewProjection", "mPreviousBones")
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1057-L1064` → after: `L987-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L987-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L987-L992) · [Before (L1057-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L1057-L1064)

```diff
-       uZ(WW, iW) {
-         var OW;
-         const mW = this.normalizeInstanceIdentifier(iW),
-           EW = null !== (OW = this.onInitCallbacks.get(mW)) && void 0 !== OW ? OW : new Set;
-         EW.add(WW), this.onInitCallbacks.set(mW, EW);
-         const NW = this.instances.get(mW);
-         return NW && WW(NW, mW), () => {
-           EW.delete(WW)
+       static AddSamplers(CC) {}
+       bindForSubMesh(CC, DC, lC, oC, aC) {
+         if (DC.prePassRenderer && DC.prePassRenderer.enabled && DC.prePassRenderer.currentRTisSceneRT && (-1 !== DC.prePassRenderer.getIndex(2) || -1 !== DC.prePassRenderer.getIndex(11))) {
+           this.previousWorldMatrices[lC.uniqueId] || (this.previousWorldMatrices[lC.uniqueId] = oC.clone()), this.previousViewProjection || (this.previousViewProjection = DC.getTransformMatrix().clone(), this.currentViewProjection = DC.getTransformMatrix().clone());
+           const aC = DC.eQ();
+           this.currentViewProjection.updateFlag !== DC.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = aC.frameId, this.previousViewProjection.mF(this.currentViewProjection), this.currentViewProjection.mF(DC.getTransformMatrix())) : this._lastUpdateFrameId !== aC.fra … [truncated]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1096-L1114` → after: `L996-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L996-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L996-L1002) · [Before (L1096-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L1096-L1114)

```diff
-     class LW {
-       constructor(WW) {
-         this.name = WW, this.providers = new Map
-       }
-       zD(WW) {
-         const iW = this.getProvider(WW.name);
-         if (iW.isComponentSet()) throw new Error(`Component ${WW.name} has already been registered with ${this.name}`);
-         iW.setComponent(WW)
-       }
-       addOrOverwriteComponent(WW) {
-         this.getProvider(WW.name).isComponentSet() && this.providers.delete(WW.name), this.zD(WW)
-       }
-       getProvider(WW) {
-         if (this.providers.has(WW)) return this.providers.get(WW);
-         const iW = new PW(WW, this);
-         return this.providers.set(WW, iW), iW
- ... (3 more removed lines; see GitHub link above)
+   },
+   42923: (CC, DC, lC) => {
+     function oC(CC) {
+       return class extends CC {
+         constructor() {
+           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
+         }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1118` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L1016) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L1118)

```diff
-   42043: (WW, iW, OW) => {
+   42814: (CC, DC, lC) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1121-L1123` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L1019) · [Before (L1121-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L1121-L1123)

```diff
-       f: () => wW,
-       i: () => tW,
-       m: () => ZW
+       f: () => MC
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1125-L1129` → after: `L1021-L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1021-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L1021-L1046) · [Before (L1125-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L1125-L1129)

```diff
-     const mW = [];
-     var EW;
-     ! function(WW) {
-       WW[WW.DEBUG = 0] = "DEBUG", WW[WW.VERBOSE = 1] = "VERBOSE", WW[WW.INFO = 2] = "INFO", WW[WW.WARN = 3] = "WARN", WW[WW.ERROR = 4] = "ERROR", WW[WW.SILENT = 5] = "SILENT"
-     }(EW || (EW = {}));
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(42669),
+       AC = lC(42644),
+       KC = lC(39268),
+       LC = lC(42704),
+       vC = lC(42821),
+       bC = lC(42828),
+       cC = lC(42676),
+       hC = lC(42843),
+       kC = lC(42837),
+       QC = lC(42890),
+       rC = lC(42888),
+       yC = lC(42892),
+       iC = lC(42897),
+       XC = lC(42880),
+ ... (10 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1131-L1154` → after: `L1048-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1048-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L1048-L1052) · [Before (L1131-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L1131-L1154)

```diff
-         debug: EW.DEBUG,
-         verbose: EW.VERBOSE,
-         info: EW.INFO,
-         warn: EW.WARN,
-         error: EW.ERROR,
-         silent: EW.SILENT
-       },
-       PW = EW.INFO,
-       LW = {
-         [EW.DEBUG]: "log",
-         [EW.VERBOSE]: "log",
-         [EW.INFO]: "info",
-         [EW.WARN]: "warn",
-         [EW.ERROR]: "error"
-       },
-       cW = function(WW, iW) {
- ... (8 more removed lines; see GitHub link above)
+       effect: null,
+       subMesh: null
+     };
+     class UC extends((0, jC.c)((0, uC.e)(kC.c))) {}
+     class TC extends((0, bC.c)(UC)) {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1156-L1199` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L1054) · [Before (L1156-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L1156-L1199)

```diff
-         this.name = WW, this._logLevel = PW, this._logHandler = cW, this._userLogHandler = null, mW.push(this)
-       }
-       get logLevel() {
-         return this._logLevel
-       }
-       set logLevel(WW) {
-         if (!(WW in EW)) throw new TypeError(`Invalid value "${WW}" assigned to \`logLevel\``);
-         this._logLevel = WW
-       }
-       setLogLevel(WW) {
-         this._logLevel = "string" === typeof WW ? NW[WW] : WW
-       }
-       get logHandler() {
-         return this._logHandler
-       }
-       set logHandler(WW) {
- ... (28 more removed lines; see GitHub link above)
+         super(CC), this.DIFFUSE = !1, this.DIFFUSEDIRECTUV = 0, this.BAKED_VERTEX_ANIMATION_TEXTURE = !1, this.AMBIENT = !1, this.AMBIENTDIRECTUV = 0, this.OPACITY = !1, this.OPACITYDIRECTUV = 0, this.OPACITYRGB = !1, this.REFLECTION = !1, this.EMISSIVE = !1, this.EMISSIVEDIRECTU … [truncated]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1204-L1206` → after: `L2683-L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R2683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L2683-L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L2683-L2687) · [Before (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L1204-L1206)

```diff
-       mW.forEach((iW => {
-         iW.setLogLevel(WW)
-       }))
+       return class extends CC {
+         constructor() {
+           super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
+         }
+       }
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1208-L1230` → after: `L2689-L2706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R2689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L2689-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/303.js#L2689-L2706) · [Before (L1208-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/303.js#L1208-L1230)

```diff
- 
-     function ZW(WW, iW) {
-       for (const OW of mW) {
-         let mW = null;
-         iW && iW.level && (mW = NW[iW.level]), OW.userLogHandler = null === WW ? null : function(iW, OW) {
-           for (var NW = arguments.length, PW = new Array(NW > 2 ? NW - 2 : 0), LW = 2; LW < NW; LW++) PW[LW - 2] = arguments[LW];
-           const cW = PW.map((WW => {
-             if (null == WW) return null;
-             if ("string" === typeof WW) return WW;
-             if ("number" === typeof WW || "boolean" === typeof WW) return WW.toString();
-             if (WW instanceof Error) return WW.message;
-             try {
-               return JSON.stringify(WW)
-             } catch (iW) {
-               return null
-             }
- ... (7 more removed lines; see GitHub link above)
+     lC.d(DC, {
+       e: () => oC
+     })
+   },
+   42905: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC
+     });
+     class oC {
+       constructor(CC, DC) {
+         this._webGL = {
+           load: CC,
+           loaded: !1,
+           loadPromise: null
+         }, this._webGPU = {
+           load: DC,
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L5-L18)

```diff
-   42045: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       getAnalytics: () => ai,
-       getGoogleAnalyticsClientId: () => Qi,
-       initializeAnalytics: () => ri,
-       isSupported: () => zi,
-       logEvent: () => EO,
-       setAnalyticsCollectionEnabled: () => OO,
-       setConsent: () => NO,
-       setCurrentScreen: () => Fi,
-       setDefaultEventParameters: () => mO,
-       setUserId: () => WO,
-       setUserProperties: () => iO,
-       settings: () => Gi
+   42852: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => oC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L20-L37` → after: `L8-L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L8-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L8-L1765) · [Before (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L20-L37)

```diff
-     var mW = OW(42035),
-       EW = OW(42043),
-       NW = OW(42041),
-       PW = OW(42038);
-     let LW, cW;
-     const wW = new WeakMap,
-       tW = new WeakMap,
-       ZW = new WeakMap,
-       xW = new WeakMap,
-       lW = new WeakMap;
-     let AW = {
-       get(WW, iW, OW) {
-         if (WW instanceof IDBTransaction) {
-           if ("done" === iW) return tW.get(WW);
-           if ("objectStoreNames" === iW) return WW.objectStoreNames || ZW.get(WW);
-           if ("store" === iW) return OW.objectStoreNames[1] ? void 0 : OW.objectStore(OW.objectStoreNames[0])
- ... (2 more removed lines; see GitHub link above)
+     class oC {
+       constructor(CC, DC, lC) {
+         this.bu = CC, this.bv = DC, this.distance = lC, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
+       }
+     }
+   },
+   42858: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(39150),
+       aC = lC(39144),
+       PC = lC(39147);
+     class AC {
+       constructor(CC, DC, lC) {
+         this.vectors = (0, oC.d)(8, aC.k.Zero), this.center = aC.k.Zero(), this.centerWorld = aC.k.Zero(), this.extendSize = aC.k.Zero(), this.extendSizeWorld = aC.k.Zero(), this.directions = (0, oC.d)(3, aC.k.Zero), this.vectorsWorld = (0, oC.d)(8, aC.k.Zero), this.minimumWorld  … [truncated]
+ ... (1742 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L39-L41` → after: `L1767-L1774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1767-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1767-L1774) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L39-L41)

```diff
-       set: (WW, iW, OW) => (WW[iW] = OW, !0),
-       has: (WW, iW) => WW instanceof IDBTransaction && ("done" === iW || "store" === iW) || iW in WW
-     };
+       bC = {
+         NUM_MORPH_INFLUENCERS: 0,
+         NORMAL: !1,
+         TANGENT: !1,
+         UV: !1,
+         UV2: !1,
+         COLOR: !1
+       };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L43-L54` → after: `L1776-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1776-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1776-L1778) · [Before (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L43-L54)

```diff
-     function bW(WW) {
-       return WW !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (cW || (cW = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(WW) ? function() {
-         for (var iW = arguments.length, OW = new Array(iW), mW = 0; mW < iW; mW++) OW[mW] = arguments[mW];
-         return WW.apply(kW(this), OW), UW(wW.get(this))
-       } : function() {
-         for (var iW = arguments.length, OW = new Array(iW), mW = 0; mW < iW; mW++) OW[mW] = arguments[mW];
-         return UW(WW.apply(kW(this), OW))
-       } : function(iW) {
-         for (var OW = arguments.length, mW = new Array(OW > 1 ? OW - 1 : 0), EW = 1; EW < OW; EW++) mW[EW - 1] = arguments[EW];
-         const NW = WW.call(kW(this), iW, ...mW);
-         return ZW.set(NW, iW.sort ? iW.sort() : [iW]), UW(NW)
-       }
+     function cC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       lC && CC.fogEnabled && (!DC || DC.applyFog) && 0 !== CC.fogMode && (lC.setFloat4("vFogInfos", CC.fogMode, CC.fogStart, CC.fogEnd, CC.fogDensity), oC ? (CC.fogColor.toLinearSpaceToRef(vC, CC.eQ().useExactSrgbConversions), lC.setColor3("vFogColor", vC)) : lC.setColor3("vFogCo … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L57-L74` → after: `L1781-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1781-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1781-L1800) · [Before (L57-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L57-L74)

```diff
-     function jW(WW) {
-       return "function" === typeof WW ? bW(WW) : (WW instanceof IDBTransaction && function(WW) {
-         if (tW.has(WW)) return;
-         const iW = new Promise(((iW, OW) => {
-           const mW = () => {
-               WW.removeEventListener("complete", EW), WW.removeEventListener("error", NW), WW.removeEventListener("abort", NW)
-             },
-             EW = () => {
-               iW(), mW()
-             },
-             NW = () => {
-               OW(WW.error || new DOMException("AbortError", "AbortError")), mW()
-             };
-           WW.addEventListener("complete", EW), WW.addEventListener("error", NW), WW.addEventListener("abort", NW)
-         }));
-         tW.set(WW, iW)
- ... (2 more removed lines; see GitHub link above)
+     function hC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
+       const cC = CC.numMaxInfluencers || CC.numInfluencers;
+       return cC <= 0 ? 0 : (DC.push("#define MORPHTARGETS"), CC.hasPositions && DC.push("#define MORPHTARGETTEXTURE_HASPOSITIONS"), CC.hasNormals && DC.push("#define MORPHTARGETTEXTURE_HASNORMALS"), CC.hasTangents && DC.push("#define MORPHTARGETTEXTURE_HASTANGENTS"), CC.hasUVs && … [truncated]
+     }
+ 
+     function kC(CC, DC, lC) {
+       let PC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+       const AC = lC.NUM_MORPH_INFLUENCERS;
+       if (AC > 0 && aC.b.LastCreatedEngine) {
+         const KC = aC.b.LastCreatedEngine.getCaps().maxVertexAttribs,
+           LC = DC.morphTargetManager;
+         if (LC?.isUsingTextureForTargets) return;
+         const vC = LC && LC.supportsPositions && PC,
+           bC = LC && LC.supportsNormals && lC.NORMAL,
+           cC = LC && LC.supportsTangents && lC.TANGENT,
+           hC = LC && LC.supportsUVs && lC.UV1,
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L78-L97` → after: `L1804-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1804-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1804-L1805) · [Before (L78-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L78-L97)

```diff
-       if (WW instanceof IDBRequest) return function(WW) {
-         const iW = new Promise(((iW, OW) => {
-           const mW = () => {
-               WW.removeEventListener("success", EW), WW.removeEventListener("error", NW)
-             },
-             EW = () => {
-               iW(UW(WW.result)), mW()
-             },
-             NW = () => {
-               OW(WW.error), mW()
-             };
-           WW.addEventListener("success", EW), WW.addEventListener("error", NW)
-         }));
-         return iW.then((iW => {
-           iW instanceof IDBCursor && wW.set(iW, WW)
-         })).catch((() => {})), lW.set(iW, WW), iW
- ... (4 more removed lines; see GitHub link above)
+       let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       CC.push("world0"), CC.push("world1"), CC.push("world2"), CC.push("world3"), DC && (CC.push("previousWorld0"), CC.push("previousWorld1"), CC.push("previousWorld2"), CC.push("previousWorld3"))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L105-L117` → after: `L1809-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1809-L1810) · [Before (L105-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L105-L117)

```diff
-       if (!(WW instanceof IDBDatabase) || iW in WW || "string" !== typeof iW) return;
-       if (KW.get(iW)) return KW.get(iW);
-       const OW = iW.replace(/FromIndex$/, ""),
-         mW = iW !== OW,
-         EW = MW.includes(OW);
-       if (!(OW in (mW ? IDBIndex : IDBObjectStore).prototype) || !EW && !sW.includes(OW)) return;
-       const NW = async function(WW) {
-         const iW = this.transaction(WW, EW ? "readwrite" : "readonly");
-         let NW = iW.store;
-         for (var PW = arguments.length, LW = new Array(PW > 1 ? PW - 1 : 0), cW = 1; cW < PW; cW++) LW[cW - 1] = arguments[cW];
-         return mW && (NW = NW.index(LW.shift())), (await Promise.all([NW[OW](...LW), EW && iW.done]))[0]
-       };
-       return KW.set(iW, NW), NW
+       const lC = CC.morphTargetManager;
+       CC && lC && DC.setFloatArray("morphTargetInfluences", lC.influences)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L140-L141` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1813-L1814) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L140-L141)

```diff
-     function oW(WW) {
-       return WW instanceof NW.k && WW.code.includes("request-failed")
+     function yC(CC, DC) {
+       DC.bindToEffect(CC, "Scene")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L144-L148` → after: `L1817-L1845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1817-L1845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1817-L1845) · [Before (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L144-L148)

```diff
-     function dW(WW) {
-       let {
-         projectId: iW
-       } = WW;
-       return `https://firebaseinstallations.googleapis.com/v1/projects/${iW}/installations`
+     function iC(CC, DC, lC, oC) {
+       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         vC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         bC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
+         cC = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+         hC = arguments.length > 11 && void 0 !== arguments[11] ? arguments[11] : 0;
+       if (CC.texturesEnabled && aC && KC.d.ReflectionTextureEnabled) {
+         if (lC.QDC("reflectionMatrix", aC.getReflectionTextureMatrix()), lC.updateFloat2("vReflectionInfos", aC.level * CC.iblIntensity, hC), LC && aC.boundingBoxSize) {
+           const CC = aC;
+           lC.updateVector3("vReflectionPosition", CC.boundingBoxPosition), lC.updateVector3("vReflectionSize", CC.boundingBoxSize)
+         }
+         if (PC) {
+           const CC = aC.getSize().width;
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L151-L158` → after: `L1848-L1855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1848-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1848-L1855) · [Before (L151-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L151-L158)

```diff
-     function eW(WW) {
-       return {
-         token: WW.token,
-         requestStatus: 2,
-         expiresIn: (iW = WW.expiresIn, Number(iW.replace("s", "000"))),
-         creationTime: Date.now()
-       };
-       var iW
+     function XC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (oC && KC.d.ReflectionTextureEnabled) {
+         DC.LODBASEDMICROSFURACE ? lC.setTexture("reflectionSampler", oC) : (lC.setTexture("reflectionSampler", oC._lodTextureMid || oC), lC.setTexture("reflectionSamplerLow", oC._lodTextureLow || oC), lC.setTexture("reflectionSamplerHigh", oC._lodTextureHigh || oC)), DC.USEIRRADI … [truncated]
+         const PC = CC.iblCdfGenerator;
+         aC && PC && lC.setTexture("icdfSampler", PC.getIcdfTexture())
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L160-L167` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1857-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1857-L1859) · [Before (L160-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L160-L167)

```diff
-     async function vW(WW, iW) {
-       const OW = (await iW.json()).error;
-       return uW.create("request-failed", {
-         requestName: WW,
-         serverCode: OW.code,
-         serverMessage: OW.message,
-         serverStatus: OW.status
-       })
+ 
+     function RC(CC, DC, lC) {
+       DC._needUVs = !0, DC[lC] = !0, CC.optimizeUVAllocation && CC.getTextureMatrix().isIdentityAs3x2() ? (DC[lC + "DIRECTUV"] = CC.coordinatesIndex + 1, DC["MAINUV" + (CC.coordinatesIndex + 1)] = !0) : DC[lC + "DIRECTUV"] = 0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L170-L178` → after: `L1862-L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1862-L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1862-L1864) · [Before (L170-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L170-L178)

```diff
-     function gW(WW) {
-       let {
-         apiKey: iW
-       } = WW;
-       return new Headers({
-         "Content-Type": "application/json",
-         Accept: "application/json",
-         "x-goog-api-key": iW
-       })
+     function EC(CC, DC, lC) {
+       const oC = CC.getTextureMatrix();
+       DC.QDC(lC + "Matrix", oC)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L181-L188` → after: `L1867-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1867-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1867-L1868) · [Before (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L181-L188)

```diff
-     function DW(WW, iW) {
-       let {
-         refreshToken: OW
-       } = iW;
-       const mW = gW(WW);
-       return mW.append("Authorization", function(WW) {
-         return `${hW} ${WW}`
-       }(OW)), mW
+     function xC(CC, DC, lC) {
+       lC.BAKED_VERTEX_ANIMATION_TEXTURE && lC.INSTANCES && CC.push("bakedVertexAnimationSettingsInstanced")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L190-L192` → after: `L1870-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1870-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1870-L1882) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L190-L192)

```diff
-     async function VW(WW) {
-       const iW = await WW();
-       return iW.status >= 500 && iW.status < 600 ? WW() : iW
+ 
+     function nC(CC, DC, lC) {
+       var oC;
+       if (DC && CC && (CC.computeBonesUsingShaders && DC._bonesComputationForcedToCPU && (CC.computeBonesUsingShaders = !1), CC.useBones && CC.computeBonesUsingShaders && CC.skeleton)) {
+         const aC = CC.skeleton;
+         if (aC.isUsingTextureForMatrices && DC.getUniformIndex("boneTextureInfo") > -1) {
+           const lC = aC.getTransformMatrixTexture(CC);
+           DC.setTexture("boneSampler", lC), DC.setFloat2("boneTextureInfo", aC._textureWidth, aC._textureHeight)
+         } else {
+           const PC = aC.getTransformMatrices(CC);
+           PC && (DC.setMatrices("mBones", PC), lC && CC.YV().prePassRenderer && CC.YV().prePassRenderer.getIndex(2) && (lC.previousBones[CC.uniqueId] || (lC.previousBones[CC.uniqueId] = PC.slice()), DC.setMatrices("mPreviousBones", lC.previousBones[CC.uniqueId]), oC = PC, lC.prev … [truncated]
+         }
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L195-L198` → after: `L1885-L1887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1885-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1885-L1887) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L195-L198)

```diff
-     function pW(WW) {
-       return new Promise((iW => {
-         setTimeout(iW, WW)
-       }))
+     function wC(CC, DC, lC, oC, aC) {
+       let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       CC._bindLight(DC, lC, oC, aC, PC)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L200` → after: `L1889-L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1889-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1889-L1890) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L200)

```diff
-     const fW = /^[cdef][\w-]{21}$/;
+     const uC = 4,
+       jC = new WeakMap;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L202-L213` → after: `L1892-L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1892-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1892-L1896) · [Before (L202-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L202-L213)

```diff
-     function CW() {
-       try {
-         const WW = new Uint8Array(17);
-         (self.crypto || self.msCrypto).getRandomValues(WW), WW[0] = 112 + WW[0] % 16;
-         const iW = function(WW) {
-           const iW = (OW = WW, btoa(String.fromCharCode(...OW)).replace(/\+/g, "-").replace(/\//g, "_"));
-           var OW;
-           return iW.substr(0, 22)
-         }(WW);
-         return fW.test(iW) ? iW : ""
-       } catch (WW) {
-         return ""
+     function SC(CC, DC, lC, oC) {
+       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
+       const PC = Math.min(DC.lightSources.length, aC);
+       for (let AC = 0; AC < PC; AC++) {
+         wC(DC.lightSources[AC], AC, CC, lC, "boolean" === typeof oC ? oC : oC.SPECULARTERM, DC.receiveShadows)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L217-L218` → after: `L1900-L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1900-L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1900-L1901) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L217-L218)

```diff
-     function XW(WW) {
-       return `${WW.appName}!${WW.appId}`
+     function BC(CC, DC, lC, oC) {
+       lC.NUM_BONE_INFLUENCERS > 0 && (oC.addCPUSkinningFallback(0, DC), CC.push("matricesIndices"), CC.push("matricesWeights"), lC.NUM_BONE_INFLUENCERS > 4 && (CC.push("matricesIndicesExtra"), CC.push("matricesWeightsExtra")))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L223-L232` → after: `L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1905) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L223-L232)

```diff
-       const OW = XW(WW);
-       RW(OW, iW),
-         function(WW, iW) {
-           const OW = IW();
-           OW && OW.postMessage({
-             key: WW,
-             fid: iW
-           });
-           aW()
-         }(OW, iW)
+       (DC.INSTANCES || DC.THIN_INSTANCES) && QC(CC, !!DC.PREPASS_VELOCITY), DC.INSTANCESCOLOR && CC.push("instanceColor")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L236-L238` → after: `L1909-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1909-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1909-L1913) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L236-L238)

```diff
-       const OW = BW.get(WW);
-       if (OW)
-         for (const mW of OW) mW(iW)
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
+         oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         aC = 0;
+       for (let PC = 0; PC < lC && CC["LIGHT" + PC]; PC++) PC > 0 && (aC = oC + PC, DC.addFallback(aC, "LIGHT" + PC)), CC.SHADOWS || (CC["SHADOW" + PC] && DC.addFallback(oC, "SHADOW" + PC), CC["SHADOWPCF" + PC] && DC.addFallback(oC, "SHADOWPCF" + PC), CC["SHADOWPCSS" + PC] && DC.a … [truncated]
+       return aC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L242-L245` → after: `L1916-L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1916-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1916-L1928) · [Before (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L242-L245)

```diff
-     function IW() {
-       return !GW && "BroadcastChannel" in self && (GW = new BroadcastChannel("[Firebase] FID Change"), GW.onmessage = WW => {
-         RW(WW.data.key, WW.data.fid)
-       }), GW
+     function UC(CC, DC, lC, oC, aC, PC, AC) {
+       let KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         vC = arguments.length > 9 ? arguments[9] : void 0,
+         bC = arguments.length > 10 ? arguments[10] : void 0;
+       if (AC._areMiscDirty) {
+         AC.LOGARITHMICDEPTH = lC, AC.POINTSIZE = oC, AC.FOG = aC && function(CC, DC) {
+           return DC.fogEnabled && CC.applyFog && 0 !== DC.fogMode
+         }(CC, DC), AC.NONUNIFORMSCALING = CC.nonUniformScaling, AC.ALPHATEST = PC, AC.DECAL_AFTER_DETAIL = KC, AC.USE_VERTEX_PULLING = LC, AC.RIGHT_HANDED = DC.useRightHandedSystem;
+         const cC = LC ? vC?.geometry?.getIndexBuffer() : null,
+           hC = !!vC && vC.isUnIndexed;
+         AC.VERTEX_PULLING_USE_INDEX_BUFFER = !!cC && !hC, AC.VERTEX_PULLING_INDEX_BUFFER_32BITS = !(!cC || hC) && cC.is32Bits, AC.VERTEXOUTPUT_INVARIANT = !!bC
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L248-L249` → after: `L1931-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1931-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1931-L1938) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L248-L249)

```diff
-     function aW() {
-       0 === BW.size && GW && (GW.close(), GW = null)
+     function TC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (!CC.lightsEnabled || oC) return !0;
+       const aC = DC.lightSources,
+         PC = Math.min(aC.length, lC);
+       for (let AC = 0; AC < PC; AC++)
+         if (!aC[AC].areLightTexturesReady()) return !1;
+       return !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L254-L285` → after: `L1941-L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1941-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1941-L1973) · [Before (L254-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L254-L285)

```diff
-     function FW() {
-       return zW || (zW = function(WW, iW) {
-         let {
-           blocked: OW,
-           upgrade: mW,
-           blocking: EW,
-           terminated: NW
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const PW = indexedDB.open(WW, iW),
-           LW = UW(PW);
-         return mW && PW.addEventListener("upgradeneeded", (WW => {
-           mW(UW(PW.result), WW.oldVersion, WW.newVersion, UW(PW.transaction))
-         })), OW && PW.addEventListener("blocked", (() => OW())), LW.then((WW => {
-           NW && WW.addEventListener("close", (() => NW())), EW && WW.addEventListener("versionchange", (() => EW()))
-         })).catch((() => {})), LW
-       }("firebase-installations-database", 1, {
- ... (16 more removed lines; see GitHub link above)
+     function dC(CC, DC, lC, aC) {
+       let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
+         AC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (!lC._areLightsDirty) return lC._needNormals;
+       const KC = PC;
+       PC = function(CC, DC) {
+         const lC = CC.eQ().getCaps().maxUniformBuffersPerShaderStage;
+         if (null == lC) return DC;
+         const oC = Math.max(lC - uC, 1);
+         return Math.min(DC, oC)
+       }(CC, PC);
+       let LC = 0;
+       const vC = {
+         needNormals: lC._needNormals,
+         needRebuild: !1,
+         lightmapMode: !1,
+ ... (17 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L287-L293` → after: `L1975-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L1975-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L1975-L2014) · [Before (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L287-L293)

```diff
-     async function ii(WW, iW) {
-       const OW = XW(WW),
-         mW = (await FW()).transaction(rW, "readwrite"),
-         EW = mW.objectStore(rW),
-         NW = await EW.get(OW),
-         PW = iW(NW);
-       return void 0 === PW ? await EW.delete(OW) : await EW.put(PW, OW), await mW.done, !PW || NW && NW.fid === PW.fid || qW(WW, PW.fid), PW
+ 
+     function MC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 8,
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       if (DC && KC.d.ReflectionTextureEnabled) {
+         if (!DC.isReadyOrNotBlocking()) return !1;
+         lC._needNormals = !0, lC.REFLECTION = !0, lC.GAMMAREFLECTION = DC.gammaSpace, lC.RGBDREFLECTION = DC.isRGBD, lC.LODINREFLECTIONALPHA = DC.lodLevelInAlpha, lC.LINEARSPECULARREFLECTION = DC.linearSpecularLOD, lC.USEIRRADIANCEMAP = !1, lC.LODBASEDMICROSFURACE = CC.eQ().getCa … [truncated]
+         const AC = CC.eQ();
+         switch (oC && aC > 0 ? (lC.NUM_SAMPLES = "" + aC, AC._features.needTypeSuffixInShaderConstants && (lC.NUM_SAMPLES = lC.NUM_SAMPLES + "u"), lC.REALTIME_FILTERING = !0, CC.iblCdfGenerator && (lC.IBL_CDF_FILTERING = !0)) : lC.REALTIME_FILTERING = !1, lC.INVERTCUBICMAP = 6 == … [truncated]
+           case 0:
+             lC.REFLECTIONMAP_EXPLICIT = !0;
+             break;
+           case 2:
+             lC.REFLECTIONMAP_PLANAR = !0;
+             break;
+ ... (24 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L295-L385` → after: `L2016-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2016-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2016-L2026) · [Before (L295-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L295-L385)

```diff
-     async function Oi(WW) {
-       let iW;
-       const OW = await ii(WW.appConfig, (OW => {
-         const mW = function(WW) {
-             const iW = WW || {
-               fid: CW(),
-               registrationStatus: 0
-             };
-             return Ni(iW)
-           }(OW),
-           EW = function(WW, iW) {
-             if (0 === iW.registrationStatus) {
-               if (!navigator.onLine) {
-                 return {
-                   installationEntry: iW,
-                   registrationPromise: Promise.reject(uW.create("app-offline"))
- ... (75 more removed lines; see GitHub link above)
+ 
+     function IC(CC, DC, lC, oC, aC, AC, KC) {
+       switch (KC.needNormals = !0, void 0 === aC["LIGHT" + oC] && (KC.needRebuild = !0), aC["LIGHT" + oC] = !0, aC["SPOTLIGHT" + oC] = !1, aC["HEMILIGHT" + oC] = !1, aC["POINTLIGHT" + oC] = !1, aC["DIRLIGHT" + oC] = !1, aC["AREALIGHT" + oC] = !1, aC["CLUSTLIGHT" + oC] = !1, lC.pr … [truncated]
+         case PC.e.FALLOFF_GLTF:
+           aC["LIGHT_FALLOFF_GLTF" + oC] = !0;
+           break;
+         case PC.e.FALLOFF_PHYSICAL:
+           aC["LIGHT_FALLOFF_PHYSICAL" + oC] = !0;
+           break;
+         case PC.e.FALLOFF_STANDARD:
+           aC["LIGHT_FALLOFF_STANDARD" + oC] = !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L387-L396` → after: `L2028-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2028-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2028-L2033) · [Before (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L387-L396)

```diff
-     }
-     async function mi(WW) {
-       let iW = await Ei(WW.appConfig);
-       for (; 1 === iW.registrationStatus;) await pW(100), iW = await Ei(WW.appConfig);
-       if (0 === iW.registrationStatus) {
-         const {
-           installationEntry: iW,
-           registrationPromise: OW
-         } = await Oi(WW);
-         return OW || iW
+       if (AC && !lC.specular.equalsFloats(0, 0, 0) && (KC.specularEnabled = !0), aC["SHADOW" + oC] = !1, aC["SHADOWCSM" + oC] = !1, aC["SHADOWCSMDEBUG" + oC] = !1, aC["SHADOWCSMNUM_CASCADES" + oC] = !1, aC["SHADOWCSMUSESHADOWMAXZ" + oC] = !1, aC["SHADOWCSMNOBLEND" + oC] = !1, aC[ … [truncated]
+         const DC = lC.getShadowGenerator(CC.activeCamera) ?? lC.getShadowGenerator();
+         if (DC) {
+           const CC = DC.getShadowMap();
+           CC && CC.renderList && CC.renderList.length > 0 && (KC.shadowEnabled = !0, DC.prepareDefines(aC, oC))
+         }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L398` → after: `L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2035) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L398)

```diff
-       return iW
+       lC.lightmapMode != PC.e.LIGHTMAP_DEFAULT ? (KC.lightmapMode = !0, aC["LIGHTMAPEXCLUDED" + oC] = !0, aC["LIGHTMAPNOSPECULAR" + oC] = lC.lightmapMode == PC.e.LIGHTMAP_SHADOWSONLY) : (aC["LIGHTMAPEXCLUDED" + oC] = !1, aC["LIGHTMAPNOSPECULAR" + oC] = !1)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L401-L405` → after: `L2038-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2038-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2038-L2052) · [Before (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L401-L405)

```diff
-     function Ei(WW) {
-       return ii(WW, (WW => {
-         if (!WW) throw uW.create("installation-not-found");
-         return Ni(WW)
-       }))
+     function eC(CC, DC, lC, oC, aC) {
+       let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         LC = function(CC, DC) {
+           let lC = !1;
+           if (CC.activeCamera) {
+             const oC = DC.CAMERA_ORTHOGRAPHIC ? 1 : 0,
+               aC = DC.CAMERA_PERSPECTIVE ? 1 : 0,
+               PC = 1 === CC.activeCamera.mode ? 1 : 0,
+               AC = 0 === CC.activeCamera.mode ? 1 : 0;
+             (oC ^ PC || aC ^ AC) && (DC.CAMERA_ORTHOGRAPHIC = 1 === PC, DC.CAMERA_PERSPECTIVE = 1 === AC, lC = !0)
+           }
+           return lC
+         }(CC, oC);
+       !1 !== PC && (LC = (0, AC.d)(lC, CC, oC)), oC.DEPTHPREPASS !== !DC.getColorWrite() && (oC.DEPTHPREPASS = !oC.DEPTHPREPASS, LC = !0), oC.INSTANCES !== aC && (oC.INSTANCES = aC, LC = !0), oC.THIN_INSTANCES !== KC && (oC.THIN_INSTANCES = KC, LC = !0), LC && oC.markAsUnprocesse … [truncated]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L408-L429` → after: `L2059-L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2059-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2059-L2065) · [Before (L408-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L408-L429)

```diff
-     function Ni(WW) {
-       return 1 === (iW = WW).registrationStatus && iW.registrationTime + TW < Date.now() ? {
-         fid: WW.fid,
-         registrationStatus: 0
-       } : WW;
-       var iW
-     }
-     async function Pi(WW, iW) {
-       let {
-         appConfig: OW,
-         heartbeatServiceProvider: mW
-       } = WW;
-       const EW = function(WW, iW) {
-           let {
-             fid: OW
-           } = iW;
- ... (6 more removed lines; see GitHub link above)
+     function OC(CC, DC, lC, aC) {
+       let PC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         AC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+         KC = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       if (!DC._areAttributesDirty && DC._needNormals === DC._normals && DC._needUVs === DC._uvs) return !1;
+       DC._normals = DC._needNormals, DC._uvs = DC._needUVs, DC.NORMAL = DC._needNormals && CC.isVerticesDataPresent("normal"), DC._needNormals && CC.isVerticesDataPresent("tangent") && (DC.TANGENT = !0);
+       for (let oC = 1; oC <= 6; ++oC) DC["UV" + oC] = !!DC._needUVs && CC.isVerticesDataPresent(`uv${1===oC?"":oC}`);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L431-L432` → after: `L2067-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2067-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2067-L2068) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L431-L432)

```diff
-         const WW = await PW.getHeartbeatsHeader();
-         WW && NW.append("x-firebase-client", WW)
+         const lC = CC.useVertexColors && CC.isVerticesDataPresent("color");
+         DC.VERTEXCOLOR = lC, DC.VERTEXALPHA = CC.hasVertexAlpha && lC && AC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L434-L437` → after: `L2070-L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2070-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2070-L2094) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L434-L437)

```diff
-       const LW = {
-           installation: {
-             sdkVersion: JW,
-             appId: OW.appId
+       return CC.isVerticesDataPresent("instanceColor") && (CC.ELC || CC.hasThinInstances) && (DC.INSTANCESCOLOR = !0), aC && function(CC, DC) {
+         if (CC.useBones && CC.computeBonesUsingShaders && CC.skeleton) {
+           DC.NUM_BONE_INFLUENCERS = CC.numBoneInfluencers;
+           const lC = void 0 !== DC.BONETEXTURE;
+           if (CC.skeleton.isUsingTextureForMatrices && lC) DC.BONETEXTURE = !0;
+           else {
+             DC.BonesPerMesh = CC.skeleton.bones.length + 1, DC.BONETEXTURE = !lC && void 0;
+             const aC = CC.YV(),
+               PC = aC.prePassRenderer;
+             if (PC && PC.enabled) {
+               const lC = -1 === PC.excludedSkinnedMesh.indexOf(CC);
+               DC.BONES_VELOCITY_ENABLED = lC
+             }
+             const AC = !0 === DC.MULTIVIEW,
+               KC = 2 * DC.BonesPerMesh + (AC ? 1 : 0);
+             if (FC.get(CC.skeleton) !== KC) {
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L439-L449` → after: `L2096-L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2096-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2096-L2103) · [Before (L439-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L439-L449)

```diff
-         },
-         cW = {
-           method: "POST",
-           headers: NW,
-           body: JSON.stringify(LW)
-         },
-         wW = await VW((() => fetch(EW, cW)));
-       if (wW.ok) {
-         return eW(await wW.json())
-       }
-       throw await vW("Generate Auth Token", wW)
+         } else DC.NUM_BONE_INFLUENCERS = 0, DC.BonesPerMesh = 0, void 0 !== DC.BONETEXTURE && (DC.BONETEXTURE = !1)
+       }(CC, DC), PC && function(CC, DC) {
+         const lC = CC.morphTargetManager;
+         lC ? (DC.MORPHTARGETS_UV = lC.supportsUVs && DC.UV1, DC.MORPHTARGETS_UV2 = lC.supportsUV2s && DC.UV2, DC.MORPHTARGETS_TANGENT = lC.supportsTangents && DC.TANGENT, DC.MORPHTARGETS_NORMAL = lC.supportsNormals && DC.NORMAL, DC.MORPHTARGETS_POSITION = lC.supportsPositions, DC … [truncated]
+       }(CC, DC), KC && function(CC, DC) {
+         const lC = CC.bakedVertexAnimationManager;
+         DC.BAKED_VERTEX_ANIMATION_TEXTURE = !(!lC || !lC.isEnabled)
+       }(CC, DC), !0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L451-L500` → after: `L2105-L2110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2105-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2105-L2110) · [Before (L451-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L451-L500)

```diff
-     async function Li(WW) {
-       let iW, OW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const mW = await ii(WW.appConfig, (mW => {
-         if (!wi(mW)) throw uW.create("not-registered");
-         const EW = mW.authToken;
-         if (!OW && function(WW) {
-             return 2 === WW.requestStatus && ! function(WW) {
-               const iW = Date.now();
-               return iW < WW.creationTime || WW.creationTime + WW.expiresIn < iW + HW
-             }(WW)
-           }(EW)) return mW;
-         if (1 === EW.requestStatus) return iW = async function(WW, iW) {
-           let OW = await ci(WW.appConfig);
-           for (; 1 === OW.authToken.requestStatus;) await pW(100), OW = await ci(WW.appConfig);
-           const mW = OW.authToken;
-           return 0 === mW.requestStatus ? Li(WW, iW) : mW
- ... (34 more removed lines; see GitHub link above)
+ 
+     function VC(CC, DC) {
+       if (CC.activeCamera) {
+         const lC = DC.MULTIVIEW;
+         DC.MULTIVIEW = null !== CC.activeCamera.outputRenderTarget && CC.activeCamera.outputRenderTarget.getViewCount() > 1, DC.MULTIVIEW != lC && DC.markAsUnprocessed()
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L503-L513` → after: `L2113-L2116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2113-L2116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2113-L2116) · [Before (L503-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L503-L513)

```diff
-     function ci(WW) {
-       return ii(WW, (WW => {
-         if (!wi(WW)) throw uW.create("not-registered");
-         const iW = WW.authToken;
-         return 1 === (OW = iW).requestStatus && OW.requestTime + TW < Date.now() ? Object.assign(Object.assign({}, WW), {
-           authToken: {
-             requestStatus: 0
-           }
-         }) : WW;
-         var OW
-       }))
+     function HC(CC, DC, lC) {
+       const oC = DC.ORDER_INDEPENDENT_TRANSPARENCY,
+         aC = DC.ORDER_INDEPENDENT_TRANSPARENCY_16BITS;
+       DC.ORDER_INDEPENDENT_TRANSPARENCY = CC.useOrderIndependentTransparency && lC, DC.ORDER_INDEPENDENT_TRANSPARENCY_16BITS = !CC.eQ().getCaps().textureFloatLinearFiltering, oC === DC.ORDER_INDEPENDENT_TRANSPARENCY && aC === DC.ORDER_INDEPENDENT_TRANSPARENCY_16BITS || DC.markAsU … [truncated]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L516-L517` → after: `L2119-L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2119-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2119-L2180) · [Before (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L516-L517)

```diff
-     function wi(WW) {
-       return void 0 !== WW && 2 === WW.registrationStatus
+     function WC(CC, DC, lC) {
+       const oC = DC.PREPASS;
+       if (!DC._arePrePassDirty) return;
+       const aC = [{
+         type: 1,
+         define: "PREPASS_POSITION",
+         index: "PREPASS_POSITION_INDEX"
+       }, {
+         type: 9,
+         define: "PREPASS_LOCAL_POSITION",
+         index: "PREPASS_LOCAL_POSITION_INDEX"
+       }, {
+         type: 2,
+         define: "PREPASS_VELOCITY",
+         index: "PREPASS_VELOCITY_INDEX"
+       }, {
+ ... (46 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L519-L528` → after: `L2182-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2182-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2182-L2190) · [Before (L519-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L519-L528)

```diff
-     async function ti(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const OW = WW;
-       await async function(WW) {
-         const {
-           registrationPromise: iW
-         } = await Oi(WW);
-         iW && await iW
-       }(OW);
-       return (await Li(OW, iW)).token
+ 
+     function mC(CC, DC, lC, oC) {
+       let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         AC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         KC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         LC = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+         vC = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
+       aC && aC.push("Light" + CC), PC || (DC.push("vLightData" + CC, "vLightDiffuse" + CC, "vLightSpecular" + CC, "vLightDirection" + CC, "vLightWidth" + CC, "vLightHeight" + CC, "vLightFalloff" + CC, "vLightGround" + CC, "vSliceData" + CC, "vSliceRanges" + CC, "lightMatrix" + CC … [truncated]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L531-L534` → after: `L2193-L2207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2193-L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2193-L2207) · [Before (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L531-L534)

```diff
-     function Zi(WW) {
-       return uW.create("missing-app-config-values", {
-         valueName: WW
-       })
+     function fC(CC, DC, lC) {
+       const oC = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
+       lC && oC.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
+       DC.push("reflectionSampler", "reflectionSamplerLow", "reflectionSamplerHigh", "irradianceSampler", "icdfSampler")
+     }
+ 
+     function GC(CC, DC, lC) {
+       let oC, aC, PC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
+         AC = null;
+       if (CC.uniformsNames) {
+         const KC = CC;
+         oC = KC.uniformsNames, aC = KC.uniformBuffersNames, DC = KC.samplers, lC = KC.defines, PC = KC.maxSimultaneousLights || 0, AC = KC.shaderLanguage ?? null
+       } else oC = CC, DC || (DC = []);
+       for (let KC = 0; KC < PC && lC["LIGHT" + KC]; KC++) mC(KC, oC, DC, lC["PROJECTEDLIGHTTEXTURE" + KC], aC, !1, lC["IESLIGHTTEXTURE" + KC], lC["CLUSTLIGHT" + KC], lC["RECTAREALIGHTEMISSIONTEXTURE" + KC], 1 === AC);
+       lC.NUM_MORPH_INFLUENCERS && (oC.push("morphTargetInfluences"), oC.push("morphTargetCount")), lC.BAKED_VERTEX_ANIMATION_TEXTURE && (oC.push("bakedVertexAnimationSettings"), oC.push("bakedVertexAnimationTextureSizeInverted"), oC.push("bakedVertexAnimationTime"), DC.push("bake … [truncated]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L595-L599` → after: `L2211-L2259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2211-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2211-L2259) · [Before (L595-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L595-L599)

```diff
-       if (!WW.startsWith(ji)) {
-         const iW = si.create("invalid-gtag-resource", {
-           gtagURL: WW
-         });
-         return Ui.warn(iW.message), ""
+       let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       CC.addUniform("vReflectionInfos", 2), CC.addUniform("reflectionMatrix", 16), DC && CC.addUniform("vReflectionMicrosurfaceInfos", 3), lC && (CC.addUniform("vReflectionPosition", 3), CC.addUniform("vReflectionSize", 3)), oC && (CC.addUniform("vReflectionFilteringInfo", 2), CC … [truncated]
+     }
+   },
+   42890: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => PC
+     });
+     var oC = lC(39144),
+       aC = lC(42843);
+     class PC extends aC.b {
+       constructor(CC, DC) {
+ ... (33 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L605` → after: `L2271-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2271-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2271-L2297) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L605)

```diff
-       return Promise.all(WW.map((WW => WW.catch((WW => WW)))))
+       const DC = CC.getVertexBuffers();
+       if (!DC) return null;
+       let lC = oC.get(CC);
+       if (lC) {
+         let CC = !1;
+         for (const oC in DC)
+           if (!lC.has(oC)) {
+             CC = !0;
+             break
+           } if (!CC) return lC
+       } else lC = new Map, oC.set(CC, lC);
+       for (const oC in DC) {
+         const CC = DC[oC];
+         if (CC) {
+           const DC = CC.byteOffset,
+             aC = CC.byteStride,
+ ... (11 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L609-L617` → after: `L2301-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2301-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2301-L2304) · [Before (L609-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L609-L617)

```diff
-       const OW = function(WW, iW) {
-           let OW;
-           return window.trustedTypes && (OW = window.trustedTypes.createPolicy(WW, iW)), OW
-         }("firebase-js-sdk-policy", {
-           createScriptURL: Mi
-         }),
-         mW = document.createElement("script"),
-         EW = `${ji}?l=${WW}&id=${iW}`;
-       mW.src = OW ? null === OW || void 0 === OW ? void 0 : OW.createScriptURL(EW) : EW, mW.async = !0, document.head.appendChild(mW)
+       DC.forEach(((DC, lC) => {
+         const oC = `vp_${lC}_info`;
+         CC.setFloat4(oC, DC.offset, DC.stride, DC.type, DC.normalized ? 1 : 0)
+       }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L621-L675` → after: `L2372-L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2372-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2372-L2377) · [Before (L621-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L621-L675)

```diff
-       return async function(EW) {
-         try {
-           for (var NW = arguments.length, PW = new Array(NW > 1 ? NW - 1 : 0), LW = 1; LW < NW; LW++) PW[LW - 1] = arguments[LW];
-           if ("event" === EW) {
-             const [mW, EW] = PW;
-             await async function(WW, iW, OW, mW, EW) {
-               try {
-                 let NW = [];
-                 if (EW && EW.send_to) {
-                   let WW = EW.send_to;
-                   Array.isArray(WW) || (WW = [WW]);
-                   const mW = await Ki(OW);
-                   for (const OW of WW) {
-                     const WW = mW.find((WW => WW.measurementId === OW)),
-                       EW = WW && iW[WW.appId];
-                     if (!EW) {
- ... (39 more removed lines; see GitHub link above)
+       let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const KC = new aC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         LC = new aC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return AC.extractMinAndMaxIndexed(CC, DC, lC, oC, KC, LC), PC && (KC.x -= KC.x * PC.x + PC.y, KC.y -= KC.y * PC.x + PC.y, KC.z -= KC.z * PC.x + PC.y, LC.x += LC.x * PC.x + PC.y, LC.y += LC.y * PC.x + PC.y, LC.z += LC.z * PC.x + PC.y), {
+         minimum: KC,
+         maximum: LC
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L678-L682` → after: `L2380-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2380-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2380-L2388) · [Before (L678-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L678-L682)

```diff
-     const yi = new class {
-       constructor() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-           iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
-         this.throttleMetadata = WW, this.intervalMillis = iW
+ 
+     function LC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+         PC = arguments.length > 4 ? arguments[4] : void 0;
+       const KC = new aC.k(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         LC = new aC.k(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+       return PC || (PC = 3), AC.extractMinAndMax(CC, DC, lC, PC, KC, LC), oC && (KC.x -= KC.x * oC.x + oC.y, KC.y -= KC.y * oC.x + oC.y, KC.z -= KC.z * oC.x + oC.y, LC.x += LC.x * oC.x + oC.y, LC.y += LC.y * oC.x + oC.y, LC.z += LC.z * oC.x + oC.y), {
+         minimum: KC,
+         maximum: LC
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L684-L685` → after: `L2390-L2405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2390-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2390-L2405) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L684-L685)

```diff
-       getThrottleMetadata(WW) {
-         return this.throttleMetadata[WW]
+     }
+   },
+   42848: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => bC
+     });
+     var oC, aC = lC(42704),
+       PC = lC(42852),
+       AC = lC(42854),
+       KC = lC(42862),
+       LC = lC(42871),
+       vC = lC(42405);
+     class bC {
+       get materialDefines() {
+         const CC = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
+         return "string" === typeof CC ? null : CC
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L687-L688` → after: `L2407-L2408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2407-L2408) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L687-L688)

```diff
-       setThrottleMetadata(WW, iW) {
-         this.throttleMetadata[WW] = iW
+       set materialDefines(CC) {
+         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = CC
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L690-L691` → after: `L2410-L2414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2410-L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2410-L2414) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L690-L691)

```diff
-       deleteThrottleMetadata(WW) {
-         delete this.throttleMetadata[WW]
+       _getDrawWrapper(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         CC = CC ?? this._engine.currentRenderPassId;
+         let lC = this._drawWrappers[CC];
+         return !lC && DC && (this._drawWrappers[CC] = lC = new LC.b(this._mesh.YV().eQ())), lC
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L693-L795` → after: `L2416-L2483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2416-L2483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2416-L2483) · [Before (L693-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L693-L795)

```diff
-     };
- 
-     function Ti(WW) {
-       return new Headers({
-         Accept: "application/json",
-         "x-goog-api-key": WW
-       })
-     }
-     async function Ji(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yi,
-         OW = arguments.length > 2 ? arguments[2] : void 0;
-       const {
-         appId: mW,
-         apiKey: EW,
-         measurementId: NW
-       } = WW.options;
- ... (87 more removed lines; see GitHub link above)
+       _removeDrawWrapper(CC) {
+         let DC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[CC]?.dispose(DC), this._drawWrappers[CC] = void 0
+       }
+       get effect() {
+         return this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.effect : this._getDrawWrapper()?.effect ?? null
+       }
+       get _drawWrapper() {
+         return this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)
+       }
+       get _drawWrapperOverride() {
+         return this._mainDrawWrapperOverride
+       }
+       _setMainDrawWrapperOverride(CC) {
+         this._mainDrawWrapperOverride = CC
+       }
+ ... (52 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L797` → after: `L2485-L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2485-L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2485-L2497) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L797)

```diff
-         const mW = 503 === Number(null === (LW = null === iW || void 0 === iW ? void 0 : iW.customData) || void 0 === LW ? void 0 : LW.httpStatus) ? (0, NW.u)(EW, PW.intervalMillis, 30) : (0, NW.u)(EW, PW.intervalMillis),
+         return DC
+       }
+       _isMultiMaterial(CC) {
+         return void 0 !== CC.getSubMaterial
+       }
+       refreshBoundingInfo() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
+         if (CC || (CC = this._renderingMesh.getVerticesData(aC.l.PositionKind)), !CC) return this._boundingInfo = this._mesh.cW(), this;
+         const DC = this._renderingMesh.VaC();
+         let lC;
+         if (0 === this.indexStart && this.indexCount === DC.length) {
+           const CC = this._renderingMesh.cW();
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L799-L802` → after: `L2499-L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2499-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2499-L2503) · [Before (L799-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L799-L802)

```diff
-             throttleEndTimeMillis: Date.now() + mW,
-             backoffCount: EW + 1
-           };
-         return PW.setThrottleMetadata(cW, ZW), Ui.debug(`Calling attemptFetch again in ${mW} millis`), Hi(WW, ZW, OW, PW)
+             minimum: CC.minimum.clone(),
+             maximum: CC.maximum.clone()
+           }
+         } else lC = (0, KC.d)(CC, DC, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
+         return this._boundingInfo ? this._boundingInfo.reConstruct(lC.minimum, lC.maximum) : this._boundingInfo = new AC.d(lC.minimum, lC.maximum), this
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L804-L807` → after: `L2505-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2505-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2505-L2506) · [Before (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L804-L807)

```diff
-     }
-     class ni {
-       constructor() {
-         this.listeners = []
+       _checkCollision(CC) {
+         return this.cW()._checkCollision(CC)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L809-L810` → after: `L2508-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2508-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2508-L2510) · [Before (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L809-L810)

```diff
-       addEventListener(WW) {
-         this.listeners.push(WW)
+       updateBoundingInfo(CC) {
+         let DC = this.cW();
+         return DC || (this.refreshBoundingInfo(), DC = this.cW()), DC && DC.update(CC), this
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L812-L813` → after: `L2512-L2514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2512-L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2512-L2514) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L812-L813)

```diff
-       abort() {
-         this.listeners.forEach((WW => WW()))
+       isInFrustum(CC) {
+         const DC = this.cW();
+         return !!DC && DC.isInFrustum(CC, this._mesh.cullingStrategy)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L815-L840` → after: `L2516-L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2516-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2516-L2532) · [Before (L815-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L815-L840)

```diff
-     }
-     let ui, oi;
- 
-     function di(WW) {
-       oi = WW
-     }
- 
-     function ei(WW) {
-       ui = WW
-     }
-     async function vi(WW, iW, OW, mW, EW, PW, LW) {
-       var cW;
-       const wW = Ji(WW);
-       wW.then((iW => {
-         OW[iW.measurementId] = iW.appId, WW.options.measurementId && iW.measurementId !== WW.options.measurementId && Ui.warn(`The measurement ID in the local Firebase config (${WW.options.measurementId}) does not match the measurement ID fetched from the server (${iW.measurement … [truncated]
-       })).catch((WW => Ui.error(WW))), iW.push(wW);
- ... (10 more removed lines; see GitHub link above)
+       isCompletelyInFrustum(CC) {
+         const DC = this.cW();
+         return !!DC && DC.isCompletelyInFrustum(CC)
+       }
+       render(CC) {
+         return this._renderingMesh.render(this, CC, this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : void 0), this
+       }
+       _getLinesIndexBuffer(CC, DC) {
+         if (!this._linesIndexBuffer) {
+           const lC = 6 * Math.floor(this.indexCount / 3),
+             oC = this.verticesStart + this.verticesCount > 65535 ? new Uint32Array(lC) : new Uint16Array(lC);
+           let aC = 0;
+           if (0 === CC.length)
+             for (let CC = this.indexStart; CC < this.indexStart + this.indexCount; CC += 3) oC[aC++] = CC, oC[aC++] = CC + 1, oC[aC++] = CC + 1, oC[aC++] = CC + 2, oC[aC++] = CC + 2, oC[aC++] = CC;
+           else
+             for (let DC = this.indexStart; DC < this.indexStart + this.indexCount; DC += 3) oC[aC++] = CC[DC], oC[aC++] = CC[DC + 1], oC[aC++] = CC[DC + 1], oC[aC++] = CC[DC + 2], oC[aC++] = CC[DC + 2], oC[aC++] = CC[DC];
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L842-L855` → after: `L2534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2534) · [Before (L842-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L842-L855)

```diff
-         return !0
-       }().then((WW => WW ? mW.getId() : void 0)), [ZW, xW] = await Promise.all([wW, tW]);
-       (function(WW) {
-         const iW = window.document.getElementsByTagName("script");
-         for (const OW of Object.values(iW))
-           if (OW.src && OW.src.includes(ji) && OW.src.includes(WW)) return OW;
-         return null
-       })(PW) || Si(PW, ZW.measurementId), oi && (EW("consent", "default", oi), di(void 0)), EW("js", new Date);
-       const lW = null !== (cW = null === LW || void 0 === LW ? void 0 : LW.config) && void 0 !== cW ? cW : {};
-       return lW.origin = "firebase", lW.update = !0, null != xW && (lW.firebase_id = xW), EW("config", ZW.measurementId, lW), ui && (EW("set", ui), ei(void 0)), ZW.measurementId
-     }
-     class gi {
-       constructor(WW) {
-         this.app = WW
+         return this._linesIndexBuffer
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L857-L858` → after: `L2536-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2536-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2536-L2538) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L857-L858)

```diff
-       _delete() {
-         return delete Di[this.app.options.appId], Promise.resolve()
+       canIntersects(CC) {
+         const DC = this.cW();
+         return !!DC && CC.intersectsBox(DC.boundingBox)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L860-L908` → after: `L2540-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2540-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2540-L2596) · [Before (L860-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L860-L908)

```diff
-     }
-     let Di = {},
-       Vi = [];
-     const fi = {};
-     let Ci, Xi, Bi = "dataLayer",
-       qi = "gtag",
-       Ri = !1;
- 
-     function Gi(WW) {
-       if (Ri) throw si.create("already-initialized");
-       WW.dataLayerName && (Bi = WW.dataLayerName), WW.gtagName && (qi = WW.gtagName)
-     }
- 
-     function Ii(WW, iW, OW) {
-       ! function() {
-         const WW = [];
- ... (33 more removed lines; see GitHub link above)
+       intersects(CC, DC, lC, oC, aC) {
+         const PC = this.OQ();
+         if (!PC) return null;
+         let AC = 3,
+           KC = !1;
+         switch (PC.fillMode) {
+           case 3:
+           case 5:
+           case 6:
+           case 8:
+             return null;
+           case 7:
+             AC = 1, KC = !0
+         }
+         return 4 === PC.fillMode ? lC.length ? this._intersectLines(CC, DC, lC, this._mesh.intersectionThreshold, oC) : this._intersectUnIndexedLines(CC, DC, lC, this._mesh.intersectionThreshold, oC) : !lC.length && this._mesh._unIndexed ? this._intersectUnIndexedTriangles(CC, DC … [truncated]
+       }
+ ... (41 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L910-L911` → after: `L2598-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2598-L2599) · [Before (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L910-L911)

```diff
-         }(Di, Vi, fi, Bi, qi);
-         Xi = WW, Ci = iW, Ri = !0
+         }
+         return KC
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L913-L943` → after: `L2601-L2614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2601-L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2601-L2614) · [Before (L913-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L913-L943)

```diff
-       Di[mW] = vi(WW, Vi, fi, iW, Ci, Bi, OW);
-       return new gi(WW)
-     }
- 
-     function ai() {
-       let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mW.N)();
-       WW = (0, NW.J)(WW);
-       const iW = (0, mW.B)(WW, bi);
-       return iW.isInitialized() ? iW.getImmediate() : ri(WW)
-     }
- 
-     function ri(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const OW = (0, mW.B)(WW, bi);
-       if (OW.isInitialized()) {
-         const WW = OW.getImmediate();
- ... (15 more removed lines; see GitHub link above)
+       _intersectUnIndexedTriangles(CC, DC, lC, oC, aC) {
+         let PC = null;
+         for (let AC = this.verticesStart; AC < this.verticesStart + this.verticesCount; AC += 3) {
+           const lC = DC[AC],
+             KC = DC[AC + 1],
+             LC = DC[AC + 2];
+           if (aC && !aC(lC, KC, LC, CC, -1, -1, -1)) continue;
+           const vC = CC.intersectsTriangle(lC, KC, LC);
+           if (vC) {
+             if (vC.distance < 0) continue;
+             if ((oC || !PC || vC.distance < PC.distance) && (PC = vC, PC.faceId = AC / 3, oC)) break
+           }
+         }
+         return PC
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L945-L986` → after: `L2616-L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2616-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2616-L2624) · [Before (L945-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L945-L986)

```diff
-     }
- 
-     function Fi(WW, iW, OW) {
-       WW = (0, NW.J)(WW), async function(WW, iW, OW, mW) {
-         if (mW && mW.global) return WW("set", {
-           screen_name: OW
-         }), Promise.resolve();
-         WW("config", await iW, {
-           update: !0,
-           screen_name: OW
-         })
-       }(Xi, Di[WW.app.options.appId], iW, OW).catch((WW => Ui.error(WW)))
-     }
-     async function Qi(WW) {
-       return WW = (0, NW.J)(WW), async function(WW, iW) {
-         const OW = await iW;
- ... (26 more removed lines; see GitHub link above)
+       _rebuild() {
+         this._linesIndexBuffer && (this._linesIndexBuffer = null)
+       }
+       clone(CC, DC) {
+         const lC = new bC(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, CC, DC, !1);
+         if (!this.IsGlobal) {
+           const CC = this.cW();
+           if (!CC) return lC;
+           lC._boundingInfo = new AC.d(CC.minimum, CC.maximum)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L988-L1013` → after: `L2626-L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2626-L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/304.js#L2626-L2644) · [Before (L988-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/304.js#L988-L1013)

```diff
-         WW("config", await iW, {
-           update: !0,
-           user_properties: OW
-         })
-       }(Xi, Di[WW.app.options.appId], iW, OW).catch((WW => Ui.error(WW)))
-     }
- 
-     function OO(WW, iW) {
-       WW = (0, NW.J)(WW), async function(WW, iW) {
-         const OW = await WW;
-         window[`ga-disable-${OW}`] = !iW
-       }(Di[WW.app.options.appId], iW).catch((WW => Ui.error(WW)))
-     }
- 
-     function mO(WW) {
-       Xi ? Xi("set", WW) : ei(WW)
- ... (10 more removed lines; see GitHub link above)
+         return lC
+       }
+       dispose() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._linesIndexBuffer && (this._mesh.YV().eQ()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
+         const DC = this._mesh.PU.indexOf(this);
+         this._mesh.PU.splice(DC, 1), this.resetDrawCache(void 0, CC)
+       }
+       getClassName() {
+         return "SubMesh"
+       }
+       static CreateFromIndices(CC, DC, lC, oC, aC) {
+         let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           AC = Number.MAX_VALUE,
+           KC = -Number.MAX_VALUE;
+         const LC = (aC || oC).VaC();
+ ... (3 more added lines; see GitHub link above)
```
