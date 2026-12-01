# Changed — Bundle Modifications Report (Part 023 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `23 / 73` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/632.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/632.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e)

#### 2. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L82-L85` → after: `L2302-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2302-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2302-L2304) · [Before (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L82-L85)

```diff
-       return Promise.all(hx)
-     }
-     async function Tx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
-       return await new Promise(((ox, ix) => {
+ 
+       function Oe(ee, Me, Pe) {
+         let Be = Pe;
```

#### 3. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L87-L98` → after: `L2306-L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2306-L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2306-L2335) · [Before (L87-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L87-L98)

```diff
-           const Ox = Hx.createTexture(null, !0, !0, null, 1, null, (xx => {
-             ix(xx)
-           }), xx);
-           rx?.onEffectCreatedObservable.addOnce((Jx => {
-             Jx.executeWhenCompiled((() => {
-               rx.externalTextureSamplerBinding = !0, rx.onApply = rx => {
-                 rx._bindTexture("textureSampler", Ox), rx.setFloat2("scale", 1, Hx._features.needsInvertingBitmap && xx instanceof ImageBitmap ? -1 : 1)
-               }, Hx.scenes.length && (Hx.scenes[0].postProcessManager.directRender([rx], Sx, !0, hx, cx), Hx.restoreDefaultFramebuffer(), Ox.dispose(), URL.revokeObjectURL(Kx), ox())
-             }))
-           }))
-         } else {
-           if (Hx._uploadImageToTexture(Dx, xx, hx, cx), Jx) {
+           let Pe = 0;
+           for (const fe of ee) Be = Me(Be, fe, Pe), Pe++
+         }
+         return Be
+       }
+ 
+       function Re(ee, Me, Pe) {
+         const Be = [];
+         RB.assertEqual(ee.length, Me.length);
+         for (let fe = 0; fe < ee.length; fe++) Be.push(Pe(ee[fe], Me[fe], fe));
+         return Be
+       }
+ 
+       function ue(ee, Me) {
+         if (ee.length <= 1) return ee;
+         const Pe = [];
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L100` → after: `L2337-L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2337-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2337-L2397) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L100)

```diff
-             Ox && Hx._uploadImageToTexture(Ox._texture, xx, hx, 0)
+             if (Me(Pe, Be)) return Pe
+           }
+       }
+ 
+       function re(ee, Me, Pe) {
+         if (void 0 !== ee)
+           for (let Be = Pe ?? ee.length - 1; Be >= 0; Be--) {
+             const Pe = ee[Be];
+             if (Me(Pe, Be)) return Pe
+           }
+       }
+ 
+       function Ie(ee, Me, Pe) {
+         if (void 0 === ee) return -1;
+         for (let Be = Pe ?? 0; Be < ee.length; Be++)
+           if (Me(ee[Be], Be)) return Be;
+ ... (45 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L104-L160` → after: `L2400-L2435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2400-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2400-L2435) · [Before (L104-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L104-L160)

```diff
-       }))
-     }
-     async function ax(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ix;
-       const rx = xx.rj();
-       xx.format = 5, xx.type = 0, xx.generateMipMaps = !0, xx._cachedAnisotropicFilteringLevel = null, rx.updateTextureSamplingMode(3, xx), await zx(xx, Hx, !0, Ox), xx.isReady = !0
-     }
-     async function Px(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ix,
-         Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       const hx = xx.rj(),
-         cx = new Jx.c(hx, 5),
-         Sx = new tx.d(hx, cx);
-       xx._irradianceTexture = Sx, Sx._dominantDirection = Kx, cx.isCube = !0, cx.format = 5, cx.type = 0, cx.generateMipMaps = !0, cx._cachedAnisotropicFilteringLevel = null, cx.generateMipMaps = !0, cx.width = Ox, cx.height = Ox, hx.updateTextureSamplingMode(3, cx), await zx(cx, … [truncated]
-     }
-     async function zx(xx, Hx, Kx) {
- ... (41 more removed lines; see GitHub link above)
+         return ee
+       }
+ 
+       function ae(ee, Me) {
+         let Pe = 0;
+         for (let Be = 0; Be < ee.length; Be++) Me(ee[Be], Be, ee) && (ee[Pe] = ee[Be], Pe++);
+         ee.length = Pe
+       }
+ 
+       function oe(ee) {
+         ee.length = 0
+       }
+ 
+       function we(ee, Me) {
+         let Pe;
+         if (void 0 !== ee) {
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L164-L188` → after: `L2448-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2448-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2448-L2482) · [Before (L164-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L164-L188)

```diff
-       const zx = [];
-       for (let Ox = 0; Ox < Hx.length; Ox++)
-         for (let rx = 0; rx < 6; rx++) {
-           const Kx = Hx[Ox][rx],
-             hx = (0, ox.m)(Kx),
-             Jx = new Blob([hx], {
-               type: cx
-             }),
-             tx = URL.createObjectURL(Jx);
-           let Sx;
-           if (Xx._features.forceBitmapOverHTMLImageElement) Sx = Xx.createImageBitmap(Jx, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           }).then((async Hx => await Tx(Hx, Xx, Ix, Nx, tx, rx, Ox, jx, fx, Ax, xx)));
-           else {
-             const Hx = new Image;
- ... (9 more removed lines; see GitHub link above)
+ 
+       function Ge(ee, Me) {
+         let Pe;
+         if (void 0 !== ee)
+           for (let Be = 0; Be < ee.length; Be++) {
+             const fe = Me(ee[Be], Be);
+             fe && (Pe = PP(fe) ? UM(Pe, fe) : QM(Pe, fe))
+           }
+         return Pe ?? ge
+       }
+ 
+       function Ve(ee, Me) {
+         const Pe = [];
+         if (void 0 !== ee)
+           for (let Be = 0; Be < ee.length; Be++) {
+             const fe = Me(ee[Be], Be);
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L192` → after: `L2494-L2528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2494-L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2494-L2528) · [Before (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L192)

```diff
-       if (await Promise.all(zx), Hx.length < Dx) {
+         return Pe
+       }
+ 
+       function We(ee, Me) {
+         const Pe = [];
+         if (void 0 !== ee)
+           for (let Be = 0; Be < ee.length; Be++) {
+             const fe = Me(ee[Be], Be);
+             void 0 !== fe && Pe.push(fe)
+           }
+         return Pe
+       }
+ 
+       function* Ye(ee, Me) {
+         for (const Pe of ee) {
+           const ee = Me(Pe);
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L194-L204` → after: `L2530-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2530-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2530-L2564) · [Before (L194-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L194-L204)

```diff
-         const rx = Math.pow(2, Dx - 1 - Hx.length),
-           Kx = rx * rx * 4;
-         switch (xx.type) {
-           case 0:
-             Ox = new Uint8Array(Kx);
-             break;
-           case 2:
-             Ox = new Uint16Array(Kx);
-             break;
-           case 1:
-             Ox = new Float32Array(Kx)
+         if (void 0 !== ee) {
+           Be = [];
+           const fe = ee.length;
+           let Ee, Ne, Qe = 0,
+             Fe = 0;
+           for (; Qe < fe;) {
+             for (; Fe < fe;) {
+               if (Ne = Me(ee[Fe], Fe), 0 === Fe) Ee = Ne;
+               else if (Ne !== Ee) break;
+               Fe++
+             }
+             if (Qe < Fe) {
+               const Me = Pe(ee.slice(Qe, Fe), Ee, Qe, Fe);
+               Me && Be.push(Me), Qe = Fe
+             }
+             Ee = Ne, Fe++
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L206-L207` → after: `L2566-L2576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2566-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2566-L2576) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L206-L207)

```diff
-         for (let hx = Hx.length; hx < Dx; hx++)
-           for (let Hx = 0; Hx < 6; Hx++) Xx._uploadArrayBufferViewToTexture(Ax?.texture || xx, Ox, Hx, hx)
+         return !1
+       }
+ 
+       function ce(ee, Me, Pe) {
+         let Be;
+         for (let fe = 0; fe < ee.length; fe++) Me(ee[fe]) ? Be = void 0 === Be ? fe : Be : void 0 !== Be && (Pe(Be, fe), Be = void 0);
+         void 0 !== Be && Pe(Be, ee.length)
+       }
+ 
+       function je(ee, Me) {
+         return void 0 === Me || 0 === Me.length ? ee : void 0 === ee || 0 === ee.length ? Me : [...ee, ...Me]
```

#### 10. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L209-L211` → after: `L2578-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2578-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2578-L2580) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L209-L211)

```diff
-       if (Ax) {
-         const Hx = xx._irradianceTexture;
-         xx._irradianceTexture = null, Xx._releaseTexture(xx), Ax._swapAndDie(xx), xx._irradianceTexture = Hx
+ 
+       function se(ee, Me) {
+         return Me
```

#### 11. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L216-L225` → after: `L2583-L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2583-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2583-L2584) · [Before (L216-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L216-L225)

```diff
-     function Wx(xx, Hx) {
-       const Ox = (Hx = jx(Hx)).irradiance;
-       if (!Ox) return;
-       const rx = new cx.g;
-       Kx.n.FromArrayToRef(Ox.x, 0, rx.x), Kx.n.FromArrayToRef(Ox.y, 0, rx.y), Kx.n.FromArrayToRef(Ox.z, 0, rx.z), Kx.n.FromArrayToRef(Ox.xx, 0, rx.xx), Kx.n.FromArrayToRef(Ox.yy, 0, rx.yy), Kx.n.FromArrayToRef(Ox.zz, 0, rx.zz), Kx.n.FromArrayToRef(Ox.yz, 0, rx.yz), Kx.n.FromArray … [truncated]
-     }
-     var Yx = Ox(55223);
-     class Fx {
-       constructor() {
-         this.supportCascades = !1
+       function he(ee) {
+         return ee.map(se)
```

#### 12. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L227-L228` → after: `L2586-L2587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2586-L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2586-L2587) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L227-L228)

```diff
-       loadCubeData(xx, Hx, Ox, rx, Kx) {
-         if (Array.isArray(xx)) return;
+ 
+       function te(ee, Me, Pe) {
```

#### 13. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L230-L334` → after: `L2589-L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2589-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2589-L2607) · [Before (L230-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L230-L334)

```diff
-         if (hx) {
-           Hx.width = hx.width, Hx.height = hx.width;
-           try {
-             (0, Yx.e)(), Wx(Hx, hx), fx(Hx, xx, hx).then((() => {
-               Hx.isReady = !0, Hx.onLoadedObservable.notifyObservers(Hx), Hx.onLoadedObservable.clear(), rx && rx()
-             }), (xx => {
-               Kx?.("Can not upload environment levels", xx)
-             }))
-           } catch (cx) {
-             Kx?.("Can not upload environment file", cx)
-           }
-         } else Kx && Kx("Can not parse the environment file", null)
-       }
-       loadData() {
-         throw ".env not supported in 2d."
-       }
- ... (89 more removed lines; see GitHub link above)
+         ! function(ee, Me, Pe) {
+           Me.sort(((Me, Be) => Pe(ee[Me], ee[Be]) || bP(Me, Be)))
+         }(ee, Be, Pe);
+         let fe = ee[Be[0]];
+         const Ee = [Be[0]];
+         for (let Ne = 1; Ne < Be.length; Ne++) {
+           const Pe = Be[Ne],
+             Qe = ee[Pe];
+           Me(fe, Qe) || (Ee.push(Pe), fe = Qe)
+         }
+         return Ee.sort(), Ee.map((Me => ee[Me]))
+       }
+ 
+       function eM(ee, Me, Pe) {
+         return 0 === ee.length ? [] : 1 === ee.length ? ee.slice() : Pe ? te(ee, Me, Pe) : function(ee, Me) {
+           const Pe = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L336-L337` → after: `L2609-L2611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2609-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2609-L2611) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L336-L337)

```diff
-       static _AreaElement(xx, Hx) {
-         return Math.atan2(xx * Hx, Math.sqrt(xx * xx + Hx * Hx + 1))
+ 
+       function MM() {
+         return []
```

#### 15. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L339-L356` → after: `L2613-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2613-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2613-L2640) · [Before (L339-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L339-L356)

```diff
-       static _DownsampleFace(xx, Hx, Ox, rx) {
-         const Kx = xx instanceof Float32Array ? xx : Float32Array.from(xx),
-           hx = Ox * Ox * rx,
-           cx = new Float32Array(hx),
-           Jx = Hx / Ox,
-           tx = 1 / (Jx * Jx);
-         for (let Dx = 0; Dx < Ox; Dx++) {
-           const xx = Math.floor(Dx * Jx),
-             hx = Math.floor((Dx + 1) * Jx);
-           for (let Sx = 0; Sx < Ox; Sx++) {
-             const ox = Math.floor(Sx * Jx),
-               ix = Math.floor((Sx + 1) * Jx),
-               Xx = (Dx * Ox + Sx) * rx;
-             for (let Ox = 0; Ox < rx; Ox++) {
-               let Jx = 0;
-               for (let cx = xx; cx < hx; cx++)
- ... (2 more removed lines; see GitHub link above)
+ 
+       function PM(ee, Me, Pe, Be, fe) {
+         if (0 === ee.length) return ee.push(Me), !0;
+         const Ee = AM(ee, Me, kP, Pe);
+         if (Ee < 0) {
+           if (Be && !fe) {
+             const Pe = ~Ee;
+             if (Pe > 0 && Be(Me, ee[Pe - 1])) return !1;
+             if (Pe < ee.length && Be(Me, ee[Pe])) return ee.splice(Pe, 1, Me), !0
+           }
+           return ee.splice(~Ee, 0, Me), !0
+         }
+         return !!fe && (ee.splice(Ee, 0, Me), !0)
+       }
+ 
+       function BM(ee, Me, Pe) {
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L365-L376` → after: `L2684-L2792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2684-L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2684-L2792) · [Before (L365-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L365-L376)

```diff
-       static ConvertCubeMapToSphericalPolynomial(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const Ox = Hx > 0 ? this._NearestPow2Floor(Hx) : 0;
-         if (Ox > 0 && xx.size > Ox) {
-           const Hx = 5 === xx.format ? 4 : 3,
-             rx = ["right", "left", "up", "down", "front", "back"],
-             Kx = {};
-           for (const hx of rx) Kx[hx] = this._DownsampleFace(xx[hx], xx.size, Ox, Hx);
-           xx = {
-             ...xx,
-             ...Kx,
-             size: Ox
+ 
+       function QM(ee, Me) {
+         return void 0 === Me ? ee : void 0 === ee ? [Me] : (ee.push(Me), ee)
+       }
+ 
+       function FM(ee, Me) {
+         return void 0 === ee ? Me : void 0 === Me ? ee : PP(ee) ? PP(Me) ? je(ee, Me) : QM(ee, Me) : PP(Me) ? QM(Me, ee) : [ee, Me]
+       }
+ 
+       function gM(ee, Me) {
+         return Me < 0 ? ee.length + Me : Me
+       }
+ 
+       function UM(ee, Me, Pe, Be) {
+         if (void 0 === Me || 0 === Me.length) return ee;
+         if (void 0 === ee) return Me.slice(Pe, Be);
+ ... (93 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L379-L457` → after: `L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2795) · [Before (L379-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L379-L457)

```diff
-         const rx = new hx.d;
-         let tx = 0;
-         const Sx = 2 / xx.size,
-           Dx = Sx,
-           ox = .5 * Sx,
-           ix = ox - 1;
-         for (let hx = 0; hx < 6; hx++) {
-           const Hx = this._FileFaces[hx],
-             Ox = xx[Hx.name];
-           let Xx = ix;
-           const Ix = 5 === xx.format ? 4 : 3;
-           for (let hx = 0; hx < xx.size; hx++) {
-             let jx = ix;
-             for (let Dx = 0; Dx < xx.size; Dx++) {
-               const ix = Hx.worldAxisForFileX.scale(jx).add(Hx.worldAxisForFileY.scale(Xx)).add(Hx.worldAxisForNormal);
-               ix.normalize();
- ... (63 more removed lines; see GitHub link above)
+         return ~Ee
```

#### 18. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L459-L461` → after: `L2797-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L2797-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L2797-L125584) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L459-L461)

```diff
-       static async EncodeTextureToRGBD(xx, Hx) {
-         let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         return Hx.rj().isWebGPU ? await Ox.e(667).then((() => Ox(65622))) : await Ox.e(649).then((() => Ox(65618))), await (0, Kx.e)("rgbdEncode", xx, Hx, rx, 1, 5)
+ 
+       function oM(ee, Me, Pe, Be, fe) {
+         if (ee && ee.length > 0) {
+           const Ee = ee.length;
+           if (Ee > 0) {
+             let Ne = void 0 === Be || Be < 0 ? 0 : Be;
+             const Qe = void 0 === fe || Ne + fe > Ee - 1 ? Ee - 1 : Ne + fe;
+             let Fe;
+             for (arguments.length <= 2 ? (Fe = ee[Ne], Ne++) : Fe = Pe; Ne <= Qe;) Fe = Me(Fe, ee[Ne], Ne), Ne++;
+             return Fe
+           }
+         }
+         return Pe
+       }
+       var wM = Object.prototype.hasOwnProperty;
+ 
+ ... (122772 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/632.js` (Changed code · before: `L463` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258eR125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a2b9aad4a3cd7429c342970921be0dbec6ad80d04a87e808789fa385c96a258e) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/632.js#L125586) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/632.js#L463)

```diff
-     }
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/633.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/633.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813)

#### 1. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/633.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/633.js#L4-L6)

```diff
-   55157: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       _IESTextureLoader: () => Jx
+   55168: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       collectImportedWorldCodePluginNames: () => ge
```

#### 2. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/633.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/633.js#L8)

```diff
-     var rx = Ox(39472);
+     var Be = Pe(3527),
+       fe = Pe(39316),
+       Ee = Pe(55076),
+       Ne = Pe.n(Ee);
```

#### 3. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L11` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/633.js#L14-L22) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/633.js#L11)

```diff
-       return xx.split(" ").filter((xx => "" !== xx)).map((xx => parseFloat(xx)))
+       return Ne().isImportDeclaration(ee) && Ne().isStringLiteral(ee.moduleSpecifier) && function(ee) {
+         const Me = ee.importClause;
+         if (!Me) return !0;
+         if (Me.isTypeOnly) return !1;
+         const Pe = Me.namedBindings;
+         return !(Pe && !Ne().isNamespaceImport(Pe)) || !!Me.name || Pe.elements.some((ee => !ee.isTypeOnly))
+       }(ee) || Ne().isExportDeclaration(ee) && ee.moduleSpecifier && Ne().isStringLiteral(ee.moduleSpecifier) && function(ee) {
+         return !ee.isTypeOnly && (!ee.exportClause || !Ne().isNamedExports(ee.exportClause) || 0 === ee.exportClause.elements.length || ee.exportClause.elements.some((ee => !ee.isTypeOnly)))
+       }(ee) ? ee.moduleSpecifier.text : Ne().isImportEqualsDeclaration(ee) && !ee.isTypeOnly && Ne().isExternalModuleReference(ee.moduleReference) && ee.moduleReference.expression && Ne().isStringLiteral(ee.moduleReference.expression) ? ee.moduleReference.expression.text : Ne().i … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L15-L18` → after: `L26-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L26-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/633.js#L26-L37) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/633.js#L15-L18)

```diff
-       for (; Ox.length !== Hx;) {
-         const Hx = Kx(xx.lines[xx.index++]);
-         Ox.push(...Hx)
-       }
+       if (!Me.startsWith("./") && !Me.startsWith("../")) return;
+       const fe = ((ee.includes("/") ? ee.slice(0, ee.lastIndexOf("/") + 1) : "") + Me).split("/"),
+         Ee = [];
+       for (const Be of fe)
+         if ("" !== Be && "." !== Be)
+           if (".." !== Be) Ee.push(Be);
+           else {
+             if (0 === Ee.length) return;
+             Ee.pop()
+           } const Ne = Ee.join("/");
+       for (const Qe of [Ne, `${Ne}.ts`, `${Ne}.js`])
+         if (Qe in Pe && !(0, Be.p)(Qe)) return Qe
```

#### 5. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L21-L44` → after: `L40-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L40-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/633.js#L40-L63) · [Before (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/633.js#L21-L44)

```diff
-     function cx(xx, Hx, Ox) {
-       let Kx = 0,
-         hx = 0,
-         cx = 0,
-         Jx = 0,
-         tx = 0,
-         Sx = 0;
-       for (let rx = 0; rx < xx.numberOfHorizontalAngles - 1; rx++)
-         if (Ox < xx.horizontalAngles[rx + 1] || rx === xx.numberOfHorizontalAngles - 2) {
-           hx = rx, cx = xx.horizontalAngles[rx], Jx = xx.horizontalAngles[rx + 1];
-           break
-         } for (let rx = 0; rx < xx.numberOfVerticalAngles - 1; rx++)
-         if (Hx < xx.verticalAngles[rx + 1] || rx === xx.numberOfVerticalAngles - 2) {
-           Kx = rx, tx = xx.verticalAngles[rx], Sx = xx.verticalAngles[rx + 1];
-           break
-         } const Dx = Jx - cx,
- ... (8 more removed lines; see GitHub link above)
+     function ge(ee) {
+       const Me = new Set,
+         Pe = (0, fe.e)(ee);
+       if (!Pe) return [];
+       const Be = [Pe],
+         Ee = new Set;
+       for (; Be.length > 0;) {
+         const Pe = Be.pop();
+         if (!Pe || Ee.has(Pe)) continue;
+         Ee.add(Pe);
+         const ge = Ne().createSourceFile(Pe, ee[Pe], Ne().ScriptTarget.Latest, !1),
+           Ue = ge => {
+             const Ke = Qe(ge),
+               ke = Ke ? (0, fe.x)(Ke) : null;
+             if (ke) Me.add(ke);
+             else if (Ke) {
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L46-L100` → after: `L65-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/633.js#L65-L69) · [Before (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/633.js#L46-L100)

```diff
-     class Jx {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData() {
-         throw ".ies not supported in Cube."
-       }
-       loadData(xx, Hx, Ox) {
-         const rx = function(xx) {
-           const Hx = {
-               lines: new TextDecoder("utf-8").decode(xx).split("\n"),
-               index: 0
-             },
-             Ox = {
-               version: Hx.lines[0],
-               candelaValues: [],
- ... (39 more removed lines; see GitHub link above)
+   },
+   55108: ee => {
+     function Me(ee) {
+       var Me = new Error("Cannot find module '" + ee + "'");
+       throw Me.code = "MODULE_NOT_FOUND", Me
```

#### 7. `bundles/bloxd.io/chunks/js/633.js` (Changed code · before: `L102` → after: `L71-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a15fd59e96c156f9d3eb5b7b91324b2a0a32a061c4bd237e03c0772e413f2813) · [After (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/633.js#L71-L79) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/633.js#L102)

```diff
-   }
+     Me.keys = () => [], Me.resolve = Me, Me.id = 55108, ee.exports = Me
+   },
+   55099: () => {},
+   55087: () => {},
+   55117: () => {},
+   55091: () => {},
+   55089: () => {},
+   55079: () => {},
+   55101: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/634.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/634.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4)

#### 1. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/634.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/634.js#L4)

```diff
-   55166: (xx, Hx, Ox) => {
+   55139: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/634.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/634.js#L6)

```diff
-       _BasisTextureLoader: () => fx
+       default: () => Ie
```

#### 3. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L8-L11` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/634.js#L8-L18) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/634.js#L8-L11)

```diff
-     var rx, Kx = Ox(42853),
-       hx = Ox(41066),
-       cx = Ox(43225),
-       Jx = Ox(42540);
+     var Be = Pe(59),
+       fe = Pe(5871),
+       Ee = Pe(1951),
+       Ne = Pe(1251),
+       Qe = Pe.n(Ne),
+       Fe = Pe(1702),
+       ge = Pe(1355),
+       Ue = Pe(5847),
+       Ke = Pe(5856),
+       ke = Pe(5864),
+       ie = Pe(1456);
```

#### 4. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L13-L23` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/634.js#L20-L23) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/634.js#L13-L23)

```diff
-     function tx() {
-       const xx = 0,
-         Hx = 1,
-         Ox = 2,
-         rx = 3,
-         Kx = 6,
-         hx = 8,
-         cx = 9,
-         Jx = 10,
-         tx = 14;
-       let Sx = null;
+     function de(ee) {
+       return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+     Ue.d.registerLanguage("javascript", Ke.b), Ue.d.registerLanguage("typescript", ke.c);
```

#### 5. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L25-L42` → after: `L25-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L25-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/634.js#L25-L154) · [Before (L25-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/634.js#L25-L42)

```diff
-       function Dx(xx, Hx, Ox, rx, Kx) {
-         const hx = xx.getImageTranscodedSizeInBytes(Hx, Ox, rx);
-         let cx = new Uint8Array(hx);
-         if (!xx.transcodeImage(cx, Hx, Ox, rx, 1, 0)) return null;
-         if (Kx) {
-           cx = function(xx, Hx, Ox, rx) {
-             const Kx = new Uint16Array(4),
-               hx = new Uint16Array(Ox * rx),
-               cx = Ox / 4,
-               Jx = rx / 4;
-             for (let tx = 0; tx < Jx; tx++)
-               for (let rx = 0; rx < cx; rx++) {
-                 const Jx = Hx + 8 * (tx * cx + rx);
-                 Kx[0] = xx[Jx] | xx[Jx + 1] << 8, Kx[1] = xx[Jx + 2] | xx[Jx + 3] << 8, Kx[2] = (2 * (31 & Kx[0]) + 1 * (31 & Kx[1])) / 3 | (2 * (2016 & Kx[0]) + 1 * (2016 & Kx[1])) / 3 & 2016 | (2 * (63488 & Kx[0]) + 1 * (63488 & Kx[1])) / 3 & 63488, Kx[3] = (2 * (31 & Kx[1]) +  … [truncated]
-                 for (let Hx = 0; Hx < 4; Hx++) {
-                   const cx = xx[Jx + 4 + Hx];
- ... (2 more removed lines; see GitHub link above)
+     function me(ee, Me) {
+       const Pe = de(ee).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${Me}" title="${Pe}" aria-label="${Pe}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+     }
+ 
+     function Oe(ee, Me) {
+       const Pe = [],
+         Be = ee.toLowerCase(),
+         fe = Me.toLowerCase();
+       let Ee = 0;
+       for (; Ee < ee.length;) {
+         const Ne = Be.indexOf(fe, Ee);
+         if (-1 === Ne) {
+           Pe.push(ee.slice(Ee));
+           break
+         }
+ ... (114 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L46-L57` → after: `L170-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L170-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/634.js#L170-L230) · [Before (L46-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/634.js#L46-L57)

```diff
-           }(cx, 0, xx.getImageWidth(Hx, Ox) + 3 & -4, xx.getImageHeight(Hx, Ox) + 3 & -4)
-         }
-         return cx
-       }
-       onmessage = ox => {
-         if ("init" === ox.data.action) {
-           if (ox.data.url) try {
-             importScripts(ox.data.url)
-           } catch (ix) {
-             postMessage({
-               action: "error",
-               error: ix
+           }(se.id, se.content, te, ce ? Je : void 0) : ""), [se, te, ce, Je]);
+         (0, Be.useEffect)((() => {
+           const ee = we.current;
+           if (!ee) return;
+           const Me = ee => {
+             var Me, Pe, Be, fe, Ee;
+             const Ne = null === (Me = (Pe = ee.target).closest) || void 0 === Me ? void 0 : Me.call(Pe, ".DocsCopyButton");
+             if (!Ne) return;
+             ee.preventDefault(), ee.stopPropagation();
+             const Qe = null !== (Be = null === (fe = Ne.parentElement) || void 0 === fe || null === (Ee = fe.querySelector("code")) || void 0 === Ee ? void 0 : Ee.textContent) && void 0 !== Be ? Be : "";
+             navigator.clipboard.writeText(Qe.trimEnd()).then((() => {
+               Ne.classList.add("Copied"), setTimeout((() => {
+                 Ne.classList.remove("Copied")
+               }), 1500)
+             })).catch((ee => {
+               console.warn("Could not copy documentation code", ee)
+ ... (45 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L60-L65` → after: `L257-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L257-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/634.js#L257-L277) · [Before (L60-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/634.js#L60-L65)

```diff
-           Sx || (Sx = BASIS({
-             wasmBinary: ox.data.wasmBinary
-           })), null !== Sx && Sx.then((xx => {
-             BASIS = xx, xx.initializeBasis(), postMessage({
-               action: "init"
-             })
+         }), [NM, QM]);
+         const gM = (0, Be.useCallback)((ee => {
+           if (ee) {
+             const [Me, Pe] = ee.slice(1).split("-");
+             Pe && (xe.current = {
+               docId: Me,
+               subsection: Pe
+             }), Me && fM(Me)
+           }
+         }), [fM]);
+         (0, Be.useEffect)((() => {
+           const ee = xe.current;
+           ee && Ae === ee.docId && (setTimeout((() => {
+             EM(ee.subsection)
+           }), 0), xe.current = null)
+         })), (0, Be.useEffect)((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L67-L129` → after: `L279-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L279-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/634.js#L279-L420) · [Before (L67-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/634.js#L67-L129)

```diff
-         } else if ("transcode" === ox.data.action) {
-           const Sx = ox.data.config,
-             ix = ox.data.imageData,
-             Xx = new BASIS.BasisFile(ix),
-             Ix = function(xx) {
-               const Hx = xx.getHasAlpha(),
-                 Ox = xx.getNumImages(),
-                 rx = [];
-               for (let Kx = 0; Kx < Ox; Kx++) {
-                 const Hx = {
-                     levels: []
-                   },
-                   Ox = xx.getNumLevels(Kx);
-                 for (let rx = 0; rx < Ox; rx++) {
-                   const Ox = {
-                     width: xx.getImageWidth(Kx, rx),
- ... (47 more removed lines; see GitHub link above)
+         }), [Ae, gM]);
+         const UM = Object.values(re).find((ee => (null === ee || void 0 === ee ? void 0 : ee.pageStep) === He));
+         return (0, ie.jsx)(Ze.e, {
+           tutorial: "docsOverview",
+           step: null !== (Ie = null === UM || void 0 === UM ? void 0 : UM.pageStep) && void 0 !== Ie ? Ie : "docsPanel",
+           text: he(null !== (De = null === UM || void 0 === UM ? void 0 : UM.pageText) && void 0 !== De ? De : "codeEditor:tutorialDocsPanel"),
+           enabled: ne,
+           placement: "left",
+           onPrevious: UM ? void 0 : ve,
+           children: (0, ie.jsxs)("div", {
+             className: "DocsPanel",
+             ref: oe,
+             children: [(0, ie.jsx)("div", {
+               className: "DocsPanelHeader",
+               "data-panel-drag": !0,
+               children: (0, ie.jsx)("span", {
+ ... (126 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/634.js` (Changed code · before: `L131-L181` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c0e7994ee028a8a5e743069a0bf1f02b20d3ed0fdf2be2ec85ec07504f103fb4) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/634.js#L422) · [Before (L131-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/634.js#L131-L181)

```diff
-         }
-       }
-     }! function(xx) {
-       xx[xx.cTFETC1 = 0] = "cTFETC1", xx[xx.cTFETC2 = 1] = "cTFETC2", xx[xx.cTFBC1 = 2] = "cTFBC1", xx[xx.cTFBC3 = 3] = "cTFBC3", xx[xx.cTFBC4 = 4] = "cTFBC4", xx[xx.cTFBC5 = 5] = "cTFBC5", xx[xx.cTFBC7 = 6] = "cTFBC7", xx[xx.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", xx[xx.cTFPVR … [truncated]
-     }(rx || (rx = {}));
-     const Sx = {
-       JSModuleURL: `${Kx.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${Kx.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let Dx = null,
-       ox = null,
-       ix = 0;
-     const Xx = async () => (Dx || (Dx = new Promise(((xx, Hx) => {
-       ox ? xx(ox) : Kx.h.LoadFileAsync(Kx.h.GetBabylonScriptURL(Sx.WasmModuleURL)).then((Ox => {
-         if ("function" !== typeof URL) return Hx("Basis transcoder requires an environment with a URL constructor");
-         const rx = URL.createObjectURL(new Blob([`(${tx})()`], {
- ... (35 more removed lines; see GitHub link above)
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/635.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/635.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97)

#### 1. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L4-L936` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/635.js#L4) · [Before (L4-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/635.js#L4-L936)

```diff
-   55208: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Ax
-     });
-     var rx = Ox(39463),
-       Kx = Ox(39428),
-       hx = Ox(43225),
-       cx = Ox(42918),
-       Jx = Ox(42651),
-       tx = Ox(41066),
-       Sx = Ox(42898),
-       Dx = Ox(42924),
-       ox = Ox(39444),
-       ix = Ox(42610),
-       Xx = Ox(42867),
-       Ix = Ox(42968);
- ... (917 more removed lines; see GitHub link above)
+   55157: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L938-L944` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/635.js#L6) · [Before (L938-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/635.js#L938-L944)

```diff
-       Dispose: () => fx,
-       DumpData: () => Ax,
-       DumpDataAsync: () => Nx,
-       DumpFramebuffer: () => jx,
-       DumpTools: () => Tx,
-       EncodeImageAsync: () => Ix,
-       RegisterDumpTools: () => Px
+       openSeasonPassRewardsCreditedPopup: () => Ne
```

#### 3. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L946-L1077` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/635.js#L8-L10) · [Before (L946-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/635.js#L946-L1077)

```diff
-     var rx = Ox(42735),
-       Kx = Ox(55188),
-       hx = Ox(42853),
-       cx = Ox(39472),
-       Jx = Ox(39456),
-       tx = Ox(41066),
-       Sx = Ox(42804),
-       Dx = Ox(42738);
-     let ox = null;
-     async function ix() {
-       return ox || (ox = async function() {
-         const xx = Jx.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         xx instanceof OffscreenCanvas && tx.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: Hx
-         } = await Promise.resolve().then((() => Ox(42556)));
- ... (116 more removed lines; see GitHub link above)
+     var Be = Pe(1605),
+       fe = Pe(1612),
+       Ee = Pe(1456);
```

#### 4. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L1079-L1165` → after: `L12-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/635.js#L12-L20) · [Before (L1079-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/635.js#L1079-L1165)

```diff
-     function Px() {
-       if (ax) return;
-       ax = !0;
-       hx.h.DumpData = Ax, hx.h.DumpDataAsync = Nx, hx.h.DumpFramebuffer = jx
-     }
-   },
-   55201: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Xx,
-       h: () => Ix,
-       j: () => jx
-     });
-     var rx = Ox(43225),
-       Kx = Ox(55208),
-       hx = Ox(42735),
-       cx = Ox(55181),
- ... (71 more removed lines; see GitHub link above)
+     function Ne(ee) {
+       Be.NotificationProvider.showCustomPopup({
+         body: Me => (0, Ee.jsx)(fe.j, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: Me
```

#### 5. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L1167-L1529` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/635.js#L22-L25) · [Before (L1167-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/635.js#L1167-L1529)

```diff
-           metadata: Kx
-         }, null, rx), Kx && Object.defineProperty(xx, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Kx
-         })
-       })()
-     })();
-     var ox = Ox(39472),
-       ix = Ox(42819);
- 
-     function Xx(xx, Hx, Ox, rx, Kx, hx, Jx, tx) {
-       const Sx = Hx.rj();
-       return Hx.isReady = !1, Kx = Kx ?? Hx.samplingMode, rx = rx ?? Hx.type, hx = hx ?? Hx.format, Jx = Jx ?? Hx.width, tx = tx ?? Hx.height, -1 === rx && (rx = 0), new Promise((Dx => {
-         const ox = new cx.c("postprocess", xx, null, null, 1, null, Kx, Sx, !1, void 0, rx, void 0, null, !1, hx);
- ... (347 more removed lines; see GitHub link above)
+           children: (0, Ee.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: ee.map((ee => {
+               let {
```

#### 6. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L1531-L1936` → after: `L27-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/635.js#L27-L32) · [Before (L1531-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/635.js#L1531-L1936)

```diff
-                 useShaderStore: !0,
-                 useAsPostProcess: !0,
-                 fragmentShader: Ox,
-                 engine: ix || Dx?.qL().rj(),
-                 uniforms: Jx,
-                 samplers: tx,
-                 uniformBuffers: ux,
-                 defines: jx,
-                 vertexUrl: fx,
-                 indexParameters: Tx,
-                 blockCompilation: !0,
-                 shaderLanguage: zx,
-                 extraInitializations: void 0
-               }), this.name = Hx, this.onEffectCreatedObservable = this._effectWrapper.onEffectCreatedObservable, null != Dx ? (this.Dxx = Dx, this._scene = Dx.qL(), Dx.attachPostProcess(this), this._engine = this._scene.rj(), this._scene.addPostProcess(this), this.uniqueId = thi … [truncated]
-               this._webGPUReady = 1 === this._shaderLanguage;
-               const Hx = [];
- ... (390 more removed lines; see GitHub link above)
+                 amount: Pe
+               } = ee;
+               return (0, Ee.jsx)("li", {
+                 children: `+${Pe.toLocaleString()} ${Me}`
+               }, Me)
+             }))
```

#### 7. `bundles/bloxd.io/chunks/js/635.js` (Changed code · before: `L1938-L2018` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-766dd1232ee6bdc71ac8177389e2df200ddcc34ae6dffb383173caf216df4c97) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/635.js#L34-L36) · [Before (L1938-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/635.js#L1938-L2018)

```diff
-         })(), xx
-       })(),
-       jx = !1;
- 
-     function Nx() {
-       jx || (jx = !0, ox.d.prototype.setTextureFromPostProcess = function(xx, Hx, Ox) {
-         let rx = null;
-         Hx && (Hx._forcedOutputTexture ? rx = Hx._forcedOutputTexture : Hx._textures.data[Hx._currentRenderTextureInd] && (rx = Hx._textures.data[Hx._currentRenderTextureInd])), this._bindTexture(xx, rx?.texture ?? null, Ox)
-       }, ox.d.prototype.setTextureFromPostProcessOutput = function(xx, Hx, Ox) {
-         this._bindTexture(xx, Hx?._outputTexture?.texture ?? null, Ox)
-       }, Jx.e.prototype.setTextureFromPostProcess = function(xx, Hx) {
-         this._engine.setTextureFromPostProcess(this._samplers[xx], Hx, xx)
-       }, Jx.e.prototype.setTextureFromPostProcessOutput = function(xx, Hx) {
-         this._engine.setTextureFromPostProcessOutput(this._samplers[xx], Hx, xx)
-       }, (0, Dx.f)("BABYLON.PostProcess", Ix))
-     }
- ... (65 more removed lines; see GitHub link above)
+         }),
+         unlockPointerKey: "seasonPassRewardsCredited"
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/636.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/636.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98)

#### 1. `bundles/bloxd.io/chunks/js/636.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/636.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/636.js#L4)

```diff
-   55226: (xx, Hx, Ox) => {
+   55162: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/636.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/636.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/636.js#L6)

```diff
-       _HDRTextureLoader: () => Dx
+       openRankBenefitPopup: () => be
```

#### 3. `bundles/bloxd.io/chunks/js/636.js` (Changed code · before: `L8-L75` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/636.js#L8-L27) · [Before (L8-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/636.js#L8-L75)

```diff
-     var rx = Ox(39428);
-     class Kx {
-       static ConvertPanoramaToCubemap(xx, Hx, Ox, rx) {
-         let Kx, hx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           cx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!xx) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (xx.length != Hx * Ox * 3) {
-           if (xx.length != Hx * Ox * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           Kx = 4
-         } else Kx = 3;
-         return {
-           front: this.CreateCubemapTexture(rx, this.FACE_FRONT, xx, Hx, Ox, hx, cx, Kx),
-           back: this.CreateCubemapTexture(rx, this.FACE_BACK, xx, Hx, Ox, hx, cx, Kx),
-           left: this.CreateCubemapTexture(rx, this.FACE_LEFT, xx, Hx, Ox, hx, cx, Kx),
-           right: this.CreateCubemapTexture(rx, this.FACE_RIGHT, xx, Hx, Ox, hx, cx, Kx),
-           up: this.CreateCubemapTexture(rx, this.FACE_UP, xx, Hx, Ox, hx, cx, Kx),
- ... (52 more removed lines; see GitHub link above)
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(59),
+       Ne = Pe(638),
+       Qe = Pe(1824),
+       Fe = Pe(3419),
+       ge = Pe(3168),
+       Ue = Pe(1355),
+       Ke = Pe(1605),
+       ke = Pe(1612),
+       ie = Pe(3491),
+       de = Pe(1702),
+       me = Pe(1272),
+       Oe = Pe(36192),
+       Re = Pe(36142),
+       ue = Pe(2381),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/636.js` (Changed code · before: `L77-L86` → after: `L29-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98) · [After (L29-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/636.js#L29-L101) · [Before (L77-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/636.js#L77-L86)

```diff
-     function hx(xx, Hx, Ox, rx, Kx, hx) {
-       Kx > 0 ? (Kx = function(xx, Hx) {
-         return Hx > 1023 ? xx * Math.pow(2, 1023) * Math.pow(2, Hx - 1023) : Hx < -1074 ? xx * Math.pow(2, -1074) * Math.pow(2, Hx + 1074) : xx * Math.pow(2, Hx)
-       }(1, Kx - 136), xx[hx + 0] = Hx * Kx, xx[hx + 1] = Ox * Kx, xx[hx + 2] = rx * Kx) : (xx[hx + 0] = 0, xx[hx + 1] = 0, xx[hx + 2] = 0)
-     }
- 
-     function cx(xx, Hx) {
-       let Ox, rx = "";
-       for (let Kx = Hx; Kx < xx.length - Hx && (Ox = String.fromCharCode(xx[Kx]), "\n" != Ox); Kx++) rx += Ox;
-       return rx
+     function De(ee) {
+       var Me, Pe;
+       let {
+         popup: Be,
+         closePopup: Ke
+       } = ee;
+       const {
+         t: re
+       } = (0, Ue.A)(), {
+         userContext: De
+       } = (0, me.c)(), be = (0, Re.g)(), ve = De.getPlayerRanks().includes(Ne.f.rank), ne = (0, Ee.useRef)(ve), [Ae, ae] = (0, Ee.useState)(ge.subscriptionsSold), oe = be && (0, ge.subscriptionsSold)() && Ae, we = null !== (Me = Be.noteKey) && void 0 !== Me ? Me : be ? function(e … [truncated]
+         return "homes" !== ee.benefit ? null : "rankBenefit:homeLockedTitle" === ee.titleKey ? "rankBenefit:homeLockedHint" : ee.lapsed ? "rankBenefit:homesOverHint" : "rankBenefit:homesHint"
+       }(Be) : null, Je = be && (0, Qe.k)(Ne.f.id, Date.now()), Xe = be ? oe || !Je ? "cancel" : "content" : "confirm";
+       return (0, Ee.useEffect)((() => {
+         ve && !ne.current && Ke(), ne.current = ve
+       }), [ve, Ke]), (0, Se.jsxs)(ke.j, {
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/636.js` (Changed code · before: `L90-L171` → after: `L105-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5499ef327aa1a75430195ac04ad6db946544f4f8cb6ed95d246fb015d32bad98) · [After (L105-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/636.js#L105-L115) · [Before (L90-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/636.js#L90-L171)

```diff
-       let Hx = cx(xx, 0);
-       if ("#" != Hx[0] || "?" != Hx[1]) throw "Bad HDR Format.";
-       let Ox = !1,
-         rx = !1,
-         Kx = 0;
-       do {
-         Kx += Hx.length + 1, Hx = cx(xx, Kx), "FORMAT=32-bit_rle_rgbe" == Hx ? rx = !0 : 0 == Hx.length && (Ox = !0)
-       } while (!Ox);
-       if (!rx) throw "HDR Bad header format, unsupported FORMAT";
-       Kx += Hx.length + 1, Hx = cx(xx, Kx);
-       const hx = /^-Y (.*) \+X (.*)$/g.exec(Hx);
-       if (!hx || hx.length < 3) throw "HDR Bad header format, no size";
-       const Jx = parseInt(hx[2]),
-         tx = parseInt(hx[1]);
-       if (Jx < 8 || Jx > 32767) throw "HDR Bad header format, unsupported size";
-       return Kx += Hx.length + 1, {
- ... (66 more removed lines; see GitHub link above)
+       if (re || ee.onlyWhereSold && !(0, Re.e)()) return;
+       re = !0;
+       Ke.NotificationProvider.showCustomPopup({
+         body: Me => (0, Se.jsx)(De, {
+           popup: ee,
+           closePopup: Me
+         }),
+         unlockPointerKey: "rankBenefitPopup"
+       }).getResult().finally((() => {
+         re = !1
+       }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/637.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/637.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544)

#### 1. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/637.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/637.js#L4-L6)

```diff
-   55234: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       _KTXTextureLoader: () => Ix
+   55171: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       ensureLocalBloxdTypes: () => Re
```

#### 2. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L8-L51` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/637.js#L8-L17) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/637.js#L8-L51)

```diff
-     var rx = Ox(41066);
-     class Kx {
-       constructor(xx, Hx) {
-         if (this.data = xx, this.isInvalid = !1, !Kx.IsValid(xx)) return this.isInvalid = !0, void rx.d.Error("texture missing KTX identifier");
-         const Ox = Uint32Array.BYTES_PER_ELEMENT,
-           hx = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Ox),
-           cx = 67305985 === hx.getUint32(0, !0);
-         return this.glType = hx.getUint32(1 * Ox, cx), this.glTypeSize = hx.getUint32(2 * Ox, cx), this.glFormat = hx.getUint32(3 * Ox, cx), this.glInternalFormat = hx.getUint32(4 * Ox, cx), this.glBaseInternalFormat = hx.getUint32(5 * Ox, cx), this.pixelWidth = hx.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(xx, Hx) {
-         switch (this.loadType) {
-           case Kx.COMPRESSED_2D:
-             this._upload2DCompressedLevels(xx, Hx);
-           case Kx.TEX_2D:
-           case Kx.COMPRESSED_3D:
-           case Kx.TEX_3D:
- ... (28 more removed lines; see GitHub link above)
+     var Be = Pe(5899),
+       fe = Pe(55052),
+       Ee = Pe(55049),
+       Ne = Pe(39311),
+       Qe = Pe(39316),
+       Fe = Pe(39330);
+     const ge = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 3. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L53-L55` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/637.js#L19-L20) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/637.js#L53-L55)

```diff
-     function Dx(xx, Hx) {
-       const Ox = Hx?.jsDecoderModule || KTX2DECODER;
-       xx && (xx.wasmBaseUrl && (Ox.Transcoder.WasmBaseUrl = xx.wasmBaseUrl), xx.wasmUASTCToASTC && (Ox.LiteTranscoder_UASTC_ASTC.WasmModuleURL = xx.wasmUASTCToASTC), xx.wasmUASTCToBC7 && (Ox.LiteTranscoder_UASTC_BC7.WasmModuleURL = xx.wasmUASTCToBC7), xx.wasmUASTCToRGBA_UNORM &&  … [truncated]
+     function Ue(ee) {
+       return ee.replace(/^\//, "")
```

#### 4. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L59-L94` → after: `L24-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L24-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/637.js#L24-L42) · [Before (L59-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/637.js#L59-L94)

```diff
-       let Hx;
-       "undefined" === typeof xx && "undefined" !== typeof KTX2DECODER && (xx = KTX2DECODER), onmessage = Ox => {
-         if (Ox.data) switch (Ox.data.action) {
-           case "init": {
-             const rx = Ox.data.urls;
-             rx && (rx.jsDecoderModule && "undefined" === typeof xx && (importScripts(rx.jsDecoderModule), xx = KTX2DECODER), Dx(rx)), Ox.data.wasmBinaries && Dx(void 0, {
-               ...Ox.data.wasmBinaries,
-               jsDecoderModule: xx
-             }), Hx = new xx.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             xx.KTX2Decoder.DefaultDecoderOptions = Ox.data.options;
-             break;
- ... (20 more removed lines; see GitHub link above)
+       return Ue((0, Qe.z)(ee.name, "")).replace(/\/$/, "")
+     }
+ 
+     function ke(ee) {
+       return ee.typesVfsPath.slice(ee.typesVfsPath.lastIndexOf("/") + 1)
+     }
+ 
+     function ie(ee) {
+       return JSON.stringify({
+         name: ee.specifier,
+         types: ke(ee)
+       }, null, "\t") + "\n"
+     }
+     async function de(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const Pe = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L96-L107` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/637.js#L44-L59) · [Before (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/637.js#L96-L107)

```diff
-     }! function(xx) {
-       xx[xx.ETC1S = 0] = "ETC1S", xx[xx.UASTC4x4 = 1] = "UASTC4x4", xx[xx.RGBA32 = 2] = "RGBA32"
-     }(hx || (hx = {})),
-     function(xx) {
-       xx[xx.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", xx[xx.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", xx[xx.BC7_RGBA = 1] = "BC7_RGBA", xx[xx.BC3_RGBA = 2] = "BC3_RGBA", xx[xx.BC1_RGB = 3] = "BC1_RGB", xx[xx.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", xx[xx.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(cx || (cx = {})),
-     function(xx) {
-       xx[xx.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", xx[xx.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", xx[xx.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", xx[xx.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(Jx || (Jx = {}));
-     class ix {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
+       return Pe
+     }
+     async function me(ee, Me, Pe) {
+       const Be = Ke(Me),
+         fe = await (0, Fe.m)(ee, Be);
+       if (!fe) return;
+       const Ee = new Set([ke(Me), "package.json"]);
+       if (Pe)
+         for (const Fe of Object.keys(Me.files)) Ee.add(Fe);
+       const Ne = await de(fe),
+         Qe = new Set;
+       for (const Ke of Ne) {
+         if (Ee.has(Ke)) continue;
+         await (0, Fe.A)(ee, `${Be}/${Ke}`);
+         const Me = Ke.split("/");
+         for (let ee = 1; ee < Me.length; ee++) Qe.add(Me.slice(0, ee).join("/"))
```

#### 6. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L109-L241` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/637.js#L61-L66) · [Before (L109-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/637.js#L109-L241)

```diff
-       static _Initialize(xx) {
-         if (ix._WorkerPoolPromise || ix._DecoderModulePromise) return;
-         const Hx = {
-           wasmBaseUrl: Sx.h.ScriptBaseUrl,
-           jsDecoderModule: Sx.h.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
-           wasmUASTCToASTC: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
-           wasmUASTCToBC7: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
-           wasmUASTCToRGBA_UNORM: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
-           wasmUASTCToRGBA_SRGB: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
-           wasmUASTCToR8_UNORM: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
-           wasmUASTCToRG8_UNORM: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
-           jsMSCTranscoder: Sx.h.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
-           wasmMSCTranscoder: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
-           wasmZSTDDecoder: Sx.h.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
-         };
-         xx && "function" === typeof Worker && "undefined" !== typeof URL ? ix._WorkerPoolPromise = new Promise((Ox => {
- ... (117 more removed lines; see GitHub link above)
+       const ge = [...Qe].sort(((ee, Me) => Me.split("/").length - ee.split("/").length));
+       for (const Ke of ge) try {
+         await (0, Fe.A)(ee, `${Be}/${Ke}`)
+       } catch (Ue) {
+         if (Ue instanceof DOMException && "InvalidModificationError" === Ue.name) continue;
+         throw Ue
```

#### 7. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L246-L290` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/637.js#L71-L94) · [Before (L246-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/637.js#L246-L290)

```diff
-       switch (xx) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
-           return 37808;
-         case 37841:
- ... (29 more removed lines; see GitHub link above)
+       const Me = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const Be of Object.values(Ne.e)) Me[Be.specifier] = [`.${Be.typesVfsPath}`];
+       const Pe = [];
+       for (const Be of ee)
+         for (const ee of Object.keys(Be.files)) Pe.push(Ue((0, Qe.z)(Be.name, ee)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L292-L407` → after: `L96-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/637.js#L96-L105) · [Before (L292-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/637.js#L292-L407)

```diff
-     ix.URLConfig = {
-       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
-       wasmUASTCToASTC: null,
-       wasmUASTCToBC7: null,
-       wasmUASTCToRGBA_UNORM: null,
-       wasmUASTCToRGBA_SRGB: null,
-       wasmUASTCToR8_UNORM: null,
-       wasmUASTCToRG8_UNORM: null,
-       jsMSCTranscoder: null,
-       wasmMSCTranscoder: null,
-       wasmZSTDDecoder: null
-     }, ix.DefaultNumWorkers = ix.GetDefaultNumWorkers(), ix.DefaultDecoderOptions = new class {
-       constructor() {
-         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
-       }
-       get isDirty() {
- ... (100 more removed lines; see GitHub link above)
+     async function Re(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const Pe = new Set(Me.map((ee => ee.name))),
+         ke = Object.values(Ne.e).flatMap((Me => {
+           const Be = Ue(Me.typesVfsPath),
+             fe = `${Ke(Me)}/package.json`;
+           return [...Pe.has(Me.name) ? Object.entries(Me.files).map((Pe => {
+             let [Be, fe] = Pe;
+             return (0, Fe.F)(ee, Ue((0, Qe.z)(Me.name, Be)), fe)
+           })) : [], (0, Fe.F)(ee, Be, Me.types), (0, Fe.F)(ee, fe, ie(Me))]
```

#### 9. `bundles/bloxd.io/chunks/js/637.js` (Changed code · before: `L409-L457` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83333122b0cb097ae6da3d535b1213886967a1281a3417b9a019f84ee1cf7544) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/637.js#L107) · [Before (L409-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/637.js#L409-L457)

```diff
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(xx) {
-         this._executeOnIdleWorker(xx) || this._pendingActions.push(xx)
-       }
-       _executeOnIdleWorker(xx) {
-         for (const Hx of this._workerInfos)
-           if (Hx.idle) return this._execute(Hx, xx), !0;
-         return !1
-       }
-       _execute(xx, Hx) {
-         xx.idle = !1, xx.workerPromise.then((Ox => {
-           Hx(Ox, (() => {
-             const Hx = this._pendingActions.shift();
-             Hx ? this._execute(xx, Hx) : xx.idle = !0
-           }))
- ... (33 more removed lines; see GitHub link above)
+       await Promise.all([(0, Fe.F)(ee, "node_modules/@bloxd/index.d.ts", Be.default), (0, Fe.F)(ee, "node_modules/@bloxd/globals.d.ts", Ee.c), (0, Fe.F)(ee, "node_modules/@bloxd/lib.d.ts", fe.c), (0, Fe.F)(ee, "node_modules/@bloxd/package.json", ge), (0, Fe.F)(ee, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/638.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/638.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074)

#### 1. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/638.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/638.js#L4)

```diff
-   55246: (xx, Hx, Ox) => {
+   55307: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/638.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/638.js#L6)

```diff
-       _TGATextureLoader: () => Jx
+       installImageBitmapTextureLoader: () => ge
```

#### 3. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L8-L25` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/638.js#L8-L10) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/638.js#L8-L25)

```diff
-     var rx = Ox(41066);
- 
-     function Kx(xx) {
-       let Hx = 0;
-       return {
-         id_length: xx[Hx++],
-         colormap_type: xx[Hx++],
-         image_type: xx[Hx++],
-         colormap_index: xx[Hx++] | xx[Hx++] << 8,
-         colormap_length: xx[Hx++] | xx[Hx++] << 8,
-         colormap_size: xx[Hx++],
-         origin: [xx[Hx++] | xx[Hx++] << 8, xx[Hx++] | xx[Hx++] << 8],
-         width: xx[Hx++] | xx[Hx++] << 8,
-         height: xx[Hx++] | xx[Hx++] << 8,
-         pixel_size: xx[Hx++],
-         flags: xx[17]
- ... (2 more removed lines; see GitHub link above)
+     var Be = Pe(42889),
+       fe = Pe(55312),
+       Ee = Pe(4656);
```

#### 4. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L28-L49` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/638.js#L13-L17) · [Before (L28-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/638.js#L28-L49)

```diff
-       if (Hx.length < 19) return void rx.d.Error("Unable to load TGA file - Not enough data to contain header");
-       let Ox = 18;
-       const hx = Kx(Hx);
-       if (hx.id_length + Ox > Hx.length) return void rx.d.Error("Unable to load TGA file - Not enough data");
-       Ox += hx.id_length;
-       let Jx, tx = !1,
-         Sx = !1,
-         Dx = !1;
-       switch (hx.image_type) {
-         case 9:
-           tx = !0;
-         case 1:
-           Sx = !0;
-           break;
-         case 10:
-           tx = !0;
- ... (6 more removed lines; see GitHub link above)
+       if ("string" === typeof ee) {
+         const Pe = (0, Ee.h)(ee);
+         return Pe ? new Blob([(0, Ee.c)(Pe.base64)], {
+           type: Pe.mimeType || Me
+         }) : null
```

#### 5. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L51-L81` → after: `L19-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/638.js#L19-L30) · [Before (L51-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/638.js#L51-L81)

```diff
-       const ox = hx.pixel_size >> 3,
-         ix = hx.width * hx.height * ox;
-       let Xx, Ix, jx, Nx, Ax, fx, Tx;
-       if (Sx && (Xx = Hx.subarray(Ox, Ox += hx.colormap_length * (hx.colormap_size >> 3))), tx) {
-         let xx, rx, Kx;
-         Jx = new Uint8Array(ix);
-         let hx = 0;
-         const cx = new Uint8Array(ox);
-         for (; Ox < ix && hx < ix;)
-           if (xx = Hx[Ox++], rx = 1 + (127 & xx), 128 & xx) {
-             for (Kx = 0; Kx < ox; ++Kx) cx[Kx] = Hx[Ox++];
-             for (Kx = 0; Kx < rx; ++Kx) Jx.set(cx, hx + Kx * ox);
-             hx += ox * rx
-           } else {
-             for (rx *= ox, Kx = 0; Kx < rx; ++Kx) Jx[hx + Kx] = Hx[Ox++];
-             hx += rx
- ... (15 more removed lines; see GitHub link above)
+       return ee instanceof Blob ? ee : new Blob([ee], {
+         type: Me
+       })
+     }
+     const Qe = function(ee, Me, Pe, Be) {
+       let Ee, Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
+         Fe = arguments.length > 5 ? arguments[5] : void 0,
+         ge = arguments.length > 6 ? arguments[6] : void 0;
+       try {
+         Ee = Ne(ee, Qe)
+       } catch {
+         Ee = null
```

#### 6. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L83-L85` → after: `L32-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/638.js#L32-L63) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/638.js#L83-L85)

```diff
-       const ax = "_getImageData" + (Dx ? "Grey" : "") + hx.pixel_size + "bits",
-         Px = cx[ax](hx, Xx, Jx, jx, Ax, fx, Ix, Nx, Tx);
-       xx.rj()._uploadDataToTextureDirectly(xx, Px)
+       return Ee ? (createImageBitmap(Ee, {
+         premultiplyAlpha: "none",
+         colorSpaceConversion: "none",
+         ...Fe
+       }).then((ee => {
+         Me(ee)
+       }), (() => {
+         (0, fe.e)(ee, Me, Pe, Be, Qe, Fe, ge)
+       })), null) : (0, fe.e)(ee, Me, Pe, Be, Qe, Fe, ge)
+     };
+     let Fe = "idle";
+ 
+     function ge() {
+       "idle" === Fe && "function" === typeof createImageBitmap && (Fe = "pending", async function() {
+         const ee = document.createElement("canvas");
+         ee.width = 1, ee.height = 2;
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/638.js` (Changed code · before: `L87-L172` → after: `L65-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f836eb2a1be3cfcaaa11ee6cddafb6611eb62ffcce02acac9bdd5fac17fc074) · [After (L65-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/638.js#L65-L72) · [Before (L87-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/638.js#L87-L172)

```diff
-     const cx = {
-       GetTGAHeader: Kx,
-       UploadContent: hx,
-       _getImageData8bits: function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
-         const Sx = Ox,
-           Dx = Hx,
-           ox = xx.width,
-           ix = xx.height;
-         let Xx, Ix, jx, Nx = 0;
-         const Ax = new Uint8Array(ox * ix * 4);
-         for (jx = rx; jx !== hx; jx += Kx)
-           for (Ix = cx; Ix !== tx; Ix += Jx, Nx++) Xx = Sx[Nx], Ax[4 * (Ix + ox * jx) + 3] = 255, Ax[4 * (Ix + ox * jx) + 2] = Dx[3 * Xx + 0], Ax[4 * (Ix + ox * jx) + 1] = Dx[3 * Xx + 1], Ax[4 * (Ix + ox * jx) + 0] = Dx[3 * Xx + 2];
-         return Ax
-       },
-       _getImageData16bits: function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
-         const Sx = Ox,
- ... (70 more removed lines; see GitHub link above)
+   },
+   55312: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Be.i,
+       e: () => Be.n
+     });
+     var Be = Pe(43056);
+     (0, Be.r)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/639.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/639.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af)

#### 1. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L4-L7)

```diff
-   55248: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       ReadExrDataAsync: () => oH,
-       _ExrTextureLoader: () => DH
+   55391: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ee
```

#### 2. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L9-L26` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L8-L9) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L9-L26)

```diff
-     var rx = Ox(41066),
-       Kx = Ox(39472),
-       hx = Ox(42819);
-     const cx = 4,
-       Jx = 4,
-       tx = 1,
-       Sx = 2,
-       Dx = 8,
-       ox = 65536,
-       ix = ox >> 3,
-       Xx = 14,
-       Ix = 65537,
-       jx = 1 << Xx,
-       Nx = jx - 1,
-       Ax = 59,
-       fx = 63,
- ... (2 more removed lines; see GitHub link above)
+     var Be = Pe(55381),
+       fe = Pe(55394);
```

#### 3. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L28-L33` → after: `L11-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L11-L20) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L28-L33)

```diff
-     function zx(xx, Hx) {
-       const Ox = new Uint8Array(xx);
-       let rx = 0;
-       for (; 0 != Ox[Hx.value + rx];) rx += 1;
-       const Kx = (new TextDecoder).decode(Ox.slice(Hx.value, Hx.value + rx));
-       return Hx.value = Hx.value + rx + 1, Kx
+     function Ee(ee) {
+       (0, fe.c)(ee), (0, Be.m)(ee);
+       const Me = ee._surfaces;
+       for (const Pe of Me) Pe._renderingContexts.length = 0, Pe._ro?.disconnect(), Pe._context.unconfigure();
+       Me.length = 0;
+       try {
+         ee._disposeManagedResources?.(), ee._disposeStorageBuffers?.()
+       } finally {
+         ee._device.destroy()
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L36-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L37-L38) · [Before (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L36-L38)

```diff
-     function Wx(xx, Hx) {
-       const Ox = xx.getInt32(Hx.value, !0);
-       return Hx.value += cx, Ox
+     function Ne(ee) {
+       return "clientWidth" in ee
```

#### 5. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L41-L43` → after: `L42-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L42-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L42-L77) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L41-L43)

```diff
-     function Yx(xx, Hx) {
-       const Ox = xx.getUint32(Hx.value, !0);
-       return Hx.value += cx, Ox
+     function Fe(ee, Me, Pe) {
+       const Fe = Me.getContext("webgpu");
+       Fe || (0, Be.d)(54), Ne(Me) && Me.setAttribute("data-engine", fe);
+       const ge = Pe?.format ?? navigator.gpu.getPreferredCanvasFormat(),
+         Ue = Pe?.srgb ? (Ke = ge).endsWith("-srgb") ? Ke : `${Ke}-srgb` : ge;
+       var Ke;
+       const ke = Pe?.alphaMode ?? "opaque";
+       Fe.configure({
+         device: ee._device,
+         format: ge,
+         alphaMode: ke,
+         viewFormats: [Ue]
+       });
+       const ie = 1 === Pe?.msaaSamples ? 1 : 4,
+         de = (0, Ee.b)({
+           lbl: "swapchain",
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L46-L48` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L80-L85) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L46-L48)

```diff
-     function Fx(xx, Hx) {
-       const Ox = xx.getUint8(Hx.value);
-       return Hx.value += tx, Ox
+     function ge(ee) {
+       const Me = ee._context.getCurrentTexture(),
+         Pe = ee.scRT;
+       Pe._colorTexture = Me, Pe._colorView = Me.createView({
+         format: ee.format
+       }), Pe._width = Me.width, Pe._height = Me.height
```

#### 7. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L51-L53` → after: `L88-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L88-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L88-L95) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L51-L53)

```diff
-     function ux(xx, Hx) {
-       const Ox = xx.getUint16(Hx.value, !0);
-       return Hx.value += Sx, Ox
+     function Ue(ee) {
+       const Me = ee.canvas;
+       if (!Ne(Me)) return;
+       const Pe = ee._w ?? Me.clientWidth,
+         Be = ee._h ?? Me.clientHeight;
+       if (!(Pe > 0 && Be > 0)) return;
+       const fe = Math.min(globalThis.devicePixelRatio || 1, ee.maxDevicePixelRatio);
+       Ke(ee, Pe * fe | 0, Be * fe | 0)
```

#### 8. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L56-L58` → after: `L98-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L98-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L98-L105) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L56-L58)

```diff
-     function dx(xx, Hx) {
-       const Ox = xx[Hx.value];
-       return Hx.value += tx, Ox
+     function Ke(ee, Me, Pe) {
+       const Be = ee.canvas,
+         fe = 0 | Me,
+         Ee = 0 | Pe;
+       if (fe > 0 && Ee > 0 && (fe !== Be.width || Ee !== Be.height)) {
+         Be.width = fe, Be.height = Ee, ee.scRT._width = fe, ee.scRT._height = Ee;
+         for (const Me of ee._renderingContexts) Me._resize?.()
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L62-L63` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L110) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L62-L63)

```diff
-       let Ox;
-       return Ox = "getBigInt64" in DataView.prototype ? Number(xx.getBigInt64(Hx.value, !0)) : xx.getUint32(Hx.value + 4, !0) + Number(xx.getUint32(Hx.value, !0) << 32), Hx.value += Dx, Ox
+       return -1 !== ee._renderingContexts.indexOf(Me)
```

#### 10. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L67-L68` → after: `L114-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L114-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L114-L174) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L67-L68)

```diff
-       const Ox = xx.getFloat32(Hx.value, !0);
-       return Hx.value += Jx, Ox
+       return -1 === ee._renderingContexts.indexOf(Me) && (ee._renderingContexts.push(Me), !0)
+     }
+     var me = null;
+     var Oe = ["float32-filterable", "texture-compression-astc", "texture-compression-bc", "texture-compression-etc2", "texture-compression-unaligned", "timestamp-query", "primitive-index"];
+     async function Re(ee, Me) {
+       const Ee = await navigator.gpu.requestAdapter({
+         powerPreference: "high-performance",
+         ...me ? me() : {}
+       });
+       Ee || (0, Be.d)(47);
+       const Ne = me?.deviceFeatures?.(Ee, Me) ?? function(ee) {
+           return Oe.filter((Me => ee.features.has(Me)))
+         }(Ee),
+         Qe = await Ee.requestDevice({
+           requiredFeatures: Ne,
+           requiredLimits: Me?.requiredLimits
+ ... (45 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L71-L72` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L177-L182) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L71-L72)

```diff
-     function Mx(xx, Hx) {
-       return (0, hx.e)(ux(xx, Hx))
+     function ue(ee, Me, Pe) {
+       Ke(ee, Me, Pe)
+     }
+ 
+     function Ze(ee) {
+       ee._animFrameId && cancelAnimationFrame(ee._animFrameId), ee._animFrameId = 0, ee._renderFn = null, ee._flushGpuRetirements?.(ee)
```

#### 12. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L76` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L186-L189) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L76)

```diff
-       return (0, hx.l)((0, Kx.Clamp)(bx(xx, Hx), -hx.h, hx.h))
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee.surfaces;
+       if (Pe !== ee.surfaces)
+         for (let fe = Pe.length; fe--;) Pe[fe].engine !== ee && (0, Be.d)(49);
+       re(ee, Me, Pe)
```

#### 13. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L79-L163` → after: `L192-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L192-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L192-L219) · [Before (L79-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L79-L163)

```diff
-     function mx(xx, Hx, Ox, rx) {
-       switch (Ox) {
-         case "string":
-         case "stringvector":
-         case "iccProfile":
-           return function(xx, Hx, Ox) {
-             const rx = (new TextDecoder).decode(new Uint8Array(xx).slice(Hx.value, Hx.value + Ox));
-             return Hx.value = Hx.value + Ox, rx
-           }(xx.buffer, Hx, rx);
-         case "chlist":
-           return function(xx, Hx, Ox) {
-             const rx = Hx.value,
-               Kx = [];
-             for (; Hx.value < rx + Ox - 1;) {
-               const Ox = zx(xx.buffer, Hx),
-                 rx = Wx(xx, Hx),
- ... (69 more removed lines; see GitHub link above)
+     function re(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ee._surfaces,
+         Be = 0;
+       for (let Ee = Pe.length; Ee--;) Be += Pe[Ee]._renderingContexts.length;
+       if (!Be) return ee.drawCallCount = 0, ee._flushGpuRetirements?.(ee);
+       const fe = ee._device.createCommandEncoder({
+         label: "frame"
+       });
+       ee._currentEncoder = fe, ee._currentDelta = Me;
+       try {
+         ee._gpuTimerBegin?.(fe), Be = 0;
+         for (let ee = 0; ee < Pe.length; ee++) {
+           const Me = Pe[ee];
+           Me._capturePreFrame?.(Me), ge(Me);
+           const fe = Me._renderingContexts;
+           for (let ee = 0; ee < fe.length; ee++) {
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L168-L170` → after: `L240-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L240-L243) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L168-L170)

```diff
-       for (let Hx = 1; Hx < xx.length; Hx++) {
-         const Ox = xx[Hx - 1] + xx[Hx] - 128;
-         xx[Hx] = Ox
+       for (const Pe of ee) try {
+         Pe()
+       } catch (Me) {
+         console.error("GPU resource retirement failed.", Me)
```

#### 15. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L175-L186` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L248-L249) · [Before (L175-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L175-L186)

```diff
-       let Ox = 0,
-         rx = Math.floor((xx.length + 1) / 2),
-         Kx = 0;
-       const hx = xx.length - 1;
-       for (; !(Kx > hx) && (Hx[Kx++] = xx[Ox++], !(Kx > hx));) Hx[Kx++] = xx[rx++]
-     }! function(xx) {
-       xx[xx.NO_COMPRESSION = 0] = "NO_COMPRESSION", xx[xx.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", xx[xx.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", xx[xx.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", xx[xx.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", xx[xx.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(ax || (ax = {})),
-     function(xx) {
-       xx[xx.INCREASING_Y = 0] = "INCREASING_Y", xx[xx.DECREASING_Y = 1] = "DECREASING_Y"
-     }(Px || (Px = {}));
-     const lx = 20000630;
+       ee._flushGpuRetirements ??= Ne, (ee._retirements ??= []).push(Me)
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L188-L214` → after: `L251-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L251-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L251-L260) · [Before (L188-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L188-L214)

```diff
-     function ex(xx, Hx) {
-       if (xx.getUint32(0, !0) != lx) throw new Error("Incorrect OpenEXR format");
-       const Ox = xx.getUint8(4),
-         Kx = xx.getUint8(5),
-         hx = {
-           singleTile: !!(2 & Kx),
-           longName: !!(4 & Kx),
-           deepFormat: !!(8 & Kx),
-           multiPart: !!(16 & Kx)
-         };
-       Hx.value = 8;
-       const cx = {};
-       let Jx = !0;
-       for (; Jx;) {
-         const Ox = zx(xx.buffer, Hx);
-         if (Ox) {
- ... (11 more removed lines; see GitHub link above)
+     function Ne(ee) {
+       const Me = ee._retirements;
+       if (!Me) return;
+       ee._retirements = null;
+       const Pe = ee._retiring ??= new Set;
+       Pe.add(Me), queueMicrotask((() => {
+         ee._device.queue.onSubmittedWorkDone().then((() => {
+           Pe.delete(Me), Be(Me)
+         })).catch((() => {}))
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L219-L220` → after: `L263-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L263-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L263-L286) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L219-L220)

```diff
-     function Rx(xx, Hx, Ox, rx, Kx) {
-       for (; Ox < xx;) Hx = Hx << 8 | dx(rx, Kx), Ox += 8;
+     function Qe(ee) {
+       const Me = ee._retirements,
+         Pe = ee._retiring;
+       ee._retirements = null, ee._retiring = null, Me && Be(Me), Pe?.forEach(Be)
+     }
+     Pe.d(Me, {
+       c: () => Qe,
+       f: () => Ee
+     })
+   },
+   55387: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ee,
+       f: () => Ne,
+       i: () => Qe
+     });
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L222-L224` → after: `L288-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L288-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L288-L295) · [Before (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L222-L224)

```diff
-         l: Hx >> (Ox -= xx) & (1 << xx) - 1,
-         c: Hx,
-         lc: Ox
+         _descriptor: ee,
+         _resolveSize: fe,
+         _colorTexture: null,
+         _colorView: null,
+         _depthTexture: null,
+         _depthView: null,
+         _width: 0,
+         _height: 0
```

#### 19. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L228-L231` → after: `L299-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L299-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L299-L338) · [Before (L228-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L228-L231)

```diff
-     function Ux(xx, Hx, Ox, rx) {
-       return {
-         c: xx = xx << 8 | dx(Ox, rx),
-         lc: Hx += 8
+     function Ne(ee, Me) {
+       if (ee._eager) return void ee._syncEager?.(Me);
+       Qe(ee);
+       const Pe = ee._descriptor,
+         {
+           width: Ee,
+           height: Ne
+         } = (ee._resolveSize ?? fe)(Pe);
+       ee._width = Ee, ee._height = Ne;
+       const Fe = Me._device;
+       Pe.format && (ee._colorTexture = Fe.createTexture({
+         label: Pe.lbl,
+         size: {
+           width: Ee,
+           height: Ne
+         },
+ ... (24 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L235-L247` → after: `L364-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L364-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L364-L427) · [Before (L235-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L235-L247)

```diff
-     function qx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
-       if (xx == Hx) {
-         if (rx < 8) {
-           const xx = Ux(Ox, rx, Kx, hx);
-           Ox = xx.c, rx = xx.lc
-         }
-         let xx = Ox >> (rx -= 8);
-         if (xx = new Uint8Array([xx])[0], Jx.value + xx > tx) return null;
-         const Hx = cx[Jx.value - 1];
-         for (; xx-- > 0;) cx[Jx.value++] = Hx
-       } else {
-         if (!(Jx.value < tx)) return null;
-         cx[Jx.value++] = xx
+     function fe(ee) {
+       for (var Me = arguments.length, Pe = new Array(Me > 1 ? Me - 1 : 0), fe = 1; fe < Me; fe++) Pe[fe - 1] = arguments[fe];
+       const Ee = new Error(Be?.(ee, Pe) ?? `#${ee}`);
+       throw Ee.lite = Pe, Ee
+     }
+   },
+   55365: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => fe
+     });
+     var Be = Pe(55350);
+ 
+     function fe(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Pe = Me.compare,
+         fe = Me.lodMinClamp ?? 0,
+ ... (48 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L249-L251` → after: `L429-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L429-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L429-L446) · [Before (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L249-L251)

```diff
-       return {
-         c: Ox,
-         lc: rx
+       let ge = Qe.get(Fe);
+       return ge || Qe.set(Fe, ge = fe.createSampler(Me)), ge
+     }
+   },
+   55401: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => ye,
+       h: () => We
+     });
+     var Be = Pe(55387),
+       fe = Pe(55381);
+ 
+     function Ee(ee, Me) {
+       Me._passes.length = 0, ee._currentProcessedTask = Me;
+       try {
+         Me.record()
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L254` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L449) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L254)

```diff
-     const Lx = new Array(59);
+     var Ne = Pe(55403);
```

#### 23. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L256-L289` → after: `L451-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L451-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L451-L460) · [Before (L256-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L256-L289)

```diff
-     function Vx(xx, Hx, Ox, rx, Kx, hx) {
-       const cx = Hx;
-       let Jx = 0,
-         tx = 0;
-       for (; rx <= Kx; rx++) {
-         if (cx.value - Hx.value > Ox) return;
-         let Sx = Rx(6, Jx, tx, xx, cx);
-         const Dx = Sx.l;
-         if (Jx = Sx.c, tx = Sx.lc, hx[rx] = Dx, Dx == fx) {
-           if (cx.value - Hx.value > Ox) throw new Error("Error in HufUnpackEncTable");
-           Sx = Rx(8, Jx, tx, xx, cx);
-           let Dx = Sx.l + Tx;
-           if (Jx = Sx.c, tx = Sx.lc, rx + Dx > Kx + 1) throw new Error("Error in HufUnpackEncTable");
-           for (; Dx--;) hx[rx++] = 0;
-           rx--
-         } else if (Dx >= Ax) {
- ... (18 more removed lines; see GitHub link above)
+     function Qe(ee) {
+       const Me = ee.worldMatrixVersion;
+       if (ee._viewVer === Me) return ee._viewCache;
+       const Pe = ee._viewCache,
+         Be = ee.worldMatrix,
+         fe = ee._useFloatingOrigin,
+         Ee = fe ? 0 : Be[12],
+         Ne = fe ? 0 : Be[13],
+         Qe = fe ? 0 : Be[14];
+       return Pe[0] = Be[0], Pe[1] = Be[4], Pe[2] = Be[8], Pe[3] = 0, Pe[4] = Be[1], Pe[5] = Be[5], Pe[6] = Be[9], Pe[7] = 0, Pe[8] = Be[2], Pe[9] = Be[6], Pe[10] = Be[10], Pe[11] = 0, Pe[12] = -(Be[0] * Ee + Be[1] * Ne + Be[2] * Qe), Pe[13] = -(Be[4] * Ee + Be[5] * Ne + Be[6] * Q … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L293` → after: `L465-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L465-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L465-L476) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L293)

```diff
-       return 63 & xx
+       return ee._projFov === ee.fov && ee._projNear === ee.nearPlane && ee._projFar === ee.farPlane || (ee._projFov = ee.fov, ee._projNear = ee.nearPlane, ee._projFar = ee.farPlane, ee._projRev = (ee._projRev ?? 0) + 1), ee.worldMatrixVersion + (ee._projRev ?? 0)
+     }
+ 
+     function Ue(ee, Me) {
+       const Pe = ge(ee);
+       if (ee._projVer === Pe && ee._projAspect === Me) return ee._projCache;
+       const Be = ee._projCache;
+       return null !== Fe && ee.ortho ? Fe(ee, Me, Be) : function(ee, Me, Pe, Be, fe) {
+         const Ee = 1 / Math.tan(.5 * Me),
+           Ne = fe - Be;
+         ee[0] = Ee / Pe, ee[5] = Ee, ee[10] = -Be / Ne, ee[11] = 1, ee[14] = fe * Be / Ne
+       }(Be, ee.fov, Me, ee.nearPlane, ee.farPlane), ee._projVer = Pe, ee._projAspect = Me, Be
```

#### 25. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L297-L364` → after: `L492-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L492-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L492-L501) · [Before (L297-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L297-L364)

```diff
-       return xx >> 6
-     }
- 
-     function Zx(xx, Hx, Ox, rx, Kx, hx) {
-       const cx = Ox.value,
-         Jx = Yx(Hx, Ox),
-         tx = Yx(Hx, Ox);
-       Ox.value += 4;
-       const Sx = Yx(Hx, Ox);
-       if (Ox.value += 4, Jx < 0 || Jx >= Ix || tx < 0 || tx >= Ix) throw new Error("Wrong HUF_ENCSIZE");
-       const Dx = new Array(Ix),
-         ox = new Array(jx);
-       ! function(xx) {
-         for (let Hx = 0; Hx < jx; Hx++) xx[Hx] = {}, xx[Hx].len = 0, xx[Hx].lit = 0, xx[Hx].p = null
-       }(ox);
-       if (Vx(xx, Ox, rx - (Ox.value - cx), Jx, tx, Dx), Sx > 8 * (rx - (Ox.value - cx))) throw new Error("Wrong hufUncompress");
- ... (52 more removed lines; see GitHub link above)
+       const Me = ee._device,
+         Pe = de ??= new WeakMap;
+       let Be = Pe.get(Me);
+       return Be || (Be = Me.createBindGroupLayout({
+         label: "PO",
+         entries: [{
+           binding: 0,
+           visibility: Ke.h.VERTEX | Ke.h.FRAGMENT,
+           buffer: {
+             type: "uniform"
```

#### 26. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L366-L374` → after: `L503-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L503-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L503-L507) · [Before (L366-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L366-L374)

```diff
-         }
-         const Ix = 8 - Kx & 7;
-         for (Sx >>= Ix, Dx -= Ix; Dx > 0;) {
-           const xx = Hx[Sx << Xx - Dx & Nx];
-           if (!xx.len) throw new Error("HufDecode issues");
-           {
-             Dx -= xx.len;
-             const Hx = qx(xx.lit, hx, Sx, Dx, Ox, rx, Jx, tx, ox);
-             Hx && (Sx = Hx.c, Dx = Hx.lc)
+         }, {
+           binding: 1,
+           visibility: Ke.h.FRAGMENT,
+           buffer: {
+             type: "uniform"
```

#### 27. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L376-L379` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L509-L510) · [Before (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L376-L379)

```diff
-         }
-       }(Dx, ox, xx, Ox, Sx, tx, hx, Kx, {
-         value: 0
-       })
+         }]
+       }), Pe.set(Me, Be)), Be
```

#### 28. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L382-L383` → after: `L513-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L513-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L513-L521) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L382-L383)

```diff
-     function gx(xx) {
-       return 65535 & xx
+     function Oe(ee, Me, Pe) {
+       const Be = ee._device,
+         fe = ke(ee, Me.byteLength, Pe);
+       try {
+         Be.queue.writeBuffer(fe, 0, Me.buffer, Me.byteOffset, Me.byteLength)
+       } catch (Ee) {
+         throw fe.destroy(), Ee
+       }
+       return fe
```

#### 29. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L387-L388` → after: `L528-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L528-L530) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L387-L388)

```diff
-       const Hx = gx(xx);
-       return Hx > 32767 ? Hx - 65536 : Hx
+       let Me = 0;
+       for (const Pe of ee) Me += Pe._lightVersion ?? 0;
+       return Me
```

#### 30. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L392-L397` → after: `L534-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L534-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L534-L538) · [Before (L392-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L392-L397)

```diff
-       const Ox = Cx(xx),
-         rx = Cx(Hx),
-         Kx = Ox + (1 & rx) + (rx >> 1);
-       return {
-         a: Kx,
-         b: Kx - rx
+       ee.fill(0);
+       let Pe = 0;
+       for (const Be of Me) {
+         if (Pe >= Re.b) break;
+         Be._writeLightUbo && (Be._writeLightUbo(ee, 4 + 16 * Pe), Pe++)
```

#### 31. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L402` → after: `L544-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L544-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L544-L601) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L402)

```diff
-       const Ox = gx(xx),
+       let Pe = Me._lightGpuState;
+       const Be = 16 + 16 * Re.b * 4;
+       if (Pe && Pe._byteSize === Be) return Pe;
+       const fe = !Pe;
+       Pe?._buffer.destroy();
+       const Ee = new Ne.e(Be / 4);
+       return re(Ee, Me.lights), ee._applyLightFoOffset?.(Ee, Me), Pe = {
+         _buffer: Oe(ee, Ee),
+         _scratch: Ee,
+         lq: Se(Me.lights) + (ee._lightFoVersion?.(Me) ?? 0),
+         _listVersion: Me._lightListVersion ?? 0,
+         _lightCount: Me.lights.length,
+         _byteSize: Be
+       }, Me._lightGpuState = Pe, fe && Me._disposables.push((() => {
+         Me._lightGpuState?._buffer.destroy(), Me._lightGpuState = void 0
+       })), Pe
+ ... (42 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L404` → after: `L603-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L603-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L603-L609) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L404)

```diff
-         Kx = Ox - (rx >> 1) & Ex;
+         Fe = Be.worldMatrix;
+       De(ee, Ee, 0), De(ee, Ne, 16), Me.useFloatingOrigin ? (ee[32] = 0, ee[33] = 0, ee[34] = 0) : (ee[32] = Fe[12], ee[33] = Fe[13], ee[34] = Fe[14]), ee[87] = Me.canvas.width;
+       const Ke = Pe.imageProcessing;
+       ee[76] = Ke.exposure, ee[77] = Ke.contrast, ee[78] = Pe._envTextures?.lodGenerationScale ?? .8, ee[79] = +Ke.toneMappingEnabled, ee[37] = Me.canvas.height
+     }
+ 
+     function ve(ee, Me) {
```

#### 33. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L406-L407` → after: `L611-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L611-L616) · [Before (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L406-L407)

```diff
-         a: rx + Kx - px & Ex,
-         b: Kx
+         _renderables: ee,
+         _opaqueBindings: [],
+         _directBindings: [],
+         _transparentBindings: [],
+         _ob: [],
+         _lastVersion: Me
```

#### 34. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L411-L451` → after: `L620-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L620-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L620-L719) · [Before (L411-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L411-L451)

```diff
-     function vx(xx, Hx, Ox, rx, Kx, hx, cx) {
-       const Jx = cx < 16384,
-         tx = Ox > Kx ? Kx : Ox;
-       let Sx, Dx, ox = 1;
-       for (; ox <= tx;) ox <<= 1;
-       for (ox >>= 1, Sx = ox, ox >>= 1; ox >= 1;) {
-         Dx = 0;
-         const cx = Dx + hx * (Kx - Sx),
-           tx = hx * ox,
-           ix = hx * Sx,
-           Xx = rx * ox,
-           Ix = rx * Sx;
-         let jx, Nx, Ax, fx;
-         for (; Dx <= cx; Dx += ix) {
-           let Kx = Dx;
-           const hx = Dx + rx * (Ox - Sx);
- ... (25 more removed lines; see GitHub link above)
+     function ne(ee, Me, Pe) {
+       ee.clr ??= !0;
+       const fe = ee.rt._descriptor,
+         Ee = ee.depth?._descriptor,
+         Fe = {
+           _colorFormat: fe.format,
+           _depthStencilFormat: Ee?.dFormat ?? fe.dFormat,
+           _depthCompare: fe.depthCompare ?? Ee?.depthCompare,
+           _sampleCount: fe.samples
+         },
+         Ue = {
+           loadOp: "clear",
+           storeOp: "store"
+         },
+         Ke = {
+           ...ve([], -1),
+ ... (84 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L453-L455` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L721) · [Before (L453-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L453-L455)

```diff
-         }
-         Sx = ox, ox >>= 1
-       }
+         };
```

#### 36. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L459-L460` → after: `L725-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L725-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L725-L730) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L459-L460)

```diff
-     function xH(xx) {
-       return new DataView(xx.array.buffer, xx.offset.value, xx.size)
+     function Ae(ee, Me) {
+       return Me._sortDistance - ee._sortDistance || ee.renderable.order - Me.renderable.order
+     }
+ 
+     function ae(ee, Me) {
+       return ee.renderable.order - Me.renderable.order
```

#### 37. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L464-L481` → after: `L734-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L734-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L734-L821) · [Before (L464-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L464-L481)

```diff
-       const Hx = xx.viewer.buffer.slice(xx.offset.value, xx.offset.value + xx.size),
-         Ox = new Uint8Array(function(xx) {
-           let Hx = xx.byteLength;
-           const Ox = [];
-           let rx = 0;
-           const Kx = new DataView(xx);
-           for (; Hx > 0;) {
-             const xx = Kx.getInt8(rx++);
-             if (xx < 0) {
-               const hx = -xx;
-               Hx -= hx + 1;
-               for (let xx = 0; xx < hx; xx++) Ox.push(Kx.getUint8(rx++))
-             } else {
-               const hx = xx;
-               Hx -= 2;
-               const cx = Kx.getUint8(rx++);
- ... (2 more removed lines; see GitHub link above)
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee._renderables,
+         Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         fe = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+         Ee = arguments.length > 4 ? arguments[4] : void 0;
+       const Ne = ee._config,
+         Qe = Ne.rt,
+         Fe = ee._batchState,
+         ge = ve(Me, ee.PO._renderableVersion);
+       if (Pe) {
+         const Me = (Me, Pe) => {
+           Me && (Pe || ee._ownsTargets || Me._eager) && (0, Be.f)(Me, ee.engine)
+         };
+         Me(Qe), Qe._descriptor.samples > 1 && Me(Ne.rst), Me(Ne.depth, !0)
+       }
+       const {
+         _opaqueBindings: Ue,
+ ... (72 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L483-L486` → after: `L823-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L823-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L823-L830) · [Before (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L483-L486)

```diff
-           return Ox
-         }(Hx)),
-         rx = new Uint8Array(Ox.length);
-       return sx(Ox), nx(Ox, rx), new DataView(rx.buffer)
+         }, {
+           binding: 1,
+           resource: {
+             buffer: Be
+           }
+         }]
+       });
+       ee._lightsUBO = Be, ee._sceneBG = fe, Pe && (ee._ob = [])
```

#### 39. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L489-L493` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L833-L834) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L489-L493)

```diff
-     function OH(xx) {
-       const Hx = xx.array.slice(xx.offset.value, xx.offset.value + xx.size),
-         Ox = fflate.unzlibSync(Hx),
-         rx = new Uint8Array(Ox.length);
-       return sx(Ox), nx(Ox, rx), new DataView(rx.buffer)
+     function Xe(ee, Me) {
+       for (const Pe of ee) Pe.update?.(Me)
```

#### 40. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L496-L501` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L837-L838) · [Before (L496-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L496-L501)

```diff
-     function rH(xx) {
-       const Hx = xx.array.slice(xx.offset.value, xx.offset.value + xx.size),
-         Ox = fflate.unzlibSync(Hx),
-         rx = xx.lines * xx.channels * xx.width,
-         Kx = 1 == xx.type ? new Uint16Array(rx) : new Uint32Array(rx);
-       let hx = 0,
+     function le(ee, Me, Pe) {
+       let Be = null,
```

#### 41. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L503-L521` → after: `L840-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L840-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L840-L844) · [Before (L503-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L503-L521)

```diff
-       const Jx = new Array(4);
-       for (let tx = 0; tx < xx.lines; tx++)
-         for (let Hx = 0; Hx < xx.channels; Hx++) {
-           let Hx = 0;
-           switch (xx.type) {
-             case 1:
-               Jx[0] = hx, Jx[1] = Jx[0] + xx.width, hx = Jx[1] + xx.width;
-               for (let rx = 0; rx < xx.width; ++rx) {
-                 Hx += Ox[Jx[0]++] << 8 | Ox[Jx[1]++], Kx[cx] = Hx, cx++
-               }
-               break;
-             case 2:
-               Jx[0] = hx, Jx[1] = Jx[0] + xx.width, Jx[2] = Jx[1] + xx.width, hx = Jx[2] + xx.width;
-               for (let rx = 0; rx < xx.width; ++rx) {
-                 Hx += Ox[Jx[0]++] << 24 | Ox[Jx[1]++] << 16 | Ox[Jx[2]++] << 8, Kx[cx] = Hx, cx++
-               }
- ... (3 more removed lines; see GitHub link above)
+       for (const Ee of Me) {
+         const Me = Ee.renderable.mesh;
+         Me && !1 === Me.visible || (Ee.pipeline !== Be && (ee.setPipeline(Ee.pipeline), Be = Ee.pipeline), fe += Ee.draw(ee, Pe))
+       }
+       return fe
```

#### 42. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L525-L562` → after: `L848-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L848-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L848-L858) · [Before (L525-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L525-L562)

```diff
-       const Hx = xx.viewer,
-         Ox = {
-           value: xx.offset.value
-         },
-         rx = new Uint16Array(xx.width * xx.scanlineBlockSize * (xx.channels * xx.type)),
-         Kx = new Uint8Array(ix);
-       let hx = 0;
-       const cx = new Array(xx.channels);
-       for (let Sx = 0; Sx < xx.channels; Sx++) cx[Sx] = {}, cx[Sx].start = hx, cx[Sx].end = cx[Sx].start, cx[Sx].nx = xx.width, cx[Sx].ny = xx.lines, cx[Sx].size = xx.type, hx += cx[Sx].nx * cx[Sx].ny * cx[Sx].size;
-       const Jx = ux(Hx, Ox),
-         tx = ux(Hx, Ox);
-       if (tx >= ix) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
-       if (Jx <= tx)
-         for (let Sx = 0; Sx < tx - Jx + 1; Sx++) Kx[Sx + Jx] = Fx(Hx, Ox);
-       const Dx = new Uint16Array(ox),
-         Xx = function(xx, Hx) {
- ... (22 more removed lines; see GitHub link above)
+       const Me = ee._materialSwapQueue;
+       if (!Me[0] || ee._runtimeBuilds?.w) return;
+       let Be, fe, Ee;
+       const Ne = ee._renderables;
+       for (const Pe of Me) {
+         const Me = Pe.material;
+         if (!Me) continue;
+         const Qe = Pe._runtimeThinBuild;
+         if (Qe) {
+           fe = Qe(ee, Pe, fe);
+           continue
```

#### 43. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L564-L653` → after: `L860-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L860-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L860-L864) · [Before (L564-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L564-L653)

```diff
-       return new DataView(Nx.buffer)
-     }
-     var hH, cH = Ox(42853);
-     ! function(xx) {
-       xx[xx.Float = 0] = "Float", xx[xx.HalfFloat = 1] = "HalfFloat"
-     }(hH || (hH = {}));
-     class JH {}
-     async function tH(xx, Hx, Ox, rx) {
-       const Kx = {
-         size: 0,
-         viewer: Hx,
-         array: new Uint8Array(Hx.buffer),
-         offset: Ox,
-         width: xx.dataWindow.xMax - xx.dataWindow.xMin + 1,
-         height: xx.dataWindow.yMax - xx.dataWindow.yMin + 1,
-         channels: xx.channels.length,
- ... (74 more removed lines; see GitHub link above)
+         const Fe = ee._groups.get(Me._buildGroup),
+           ge = Fe?.r;
+         if (!ge) {
+           (Ee ??= []).push(Pe);
+           continue
```

#### 44. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L655-L669` → after: `L866-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L866-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L866-L868) · [Before (L655-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L655-L669)

```diff
-       }
-       if (1 === Kx.type) switch (rx) {
-         case hH.Float:
-           Kx.getter = Mx, Kx.inputSize = Sx;
-           break;
-         case hH.HalfFloat:
-           Kx.getter = ux, Kx.inputSize = Sx
-       } else {
-         if (2 !== Kx.type) throw new Error("Unsupported pixelType " + Kx.type + " for " + xx.compression);
-         switch (rx) {
-           case hH.Float:
-             Kx.getter = bx, Kx.inputSize = Jx;
-             break;
-           case hH.HalfFloat:
-             Kx.getter = Qx, Kx.inputSize = Jx
+         if (Fe._w?.(Pe)) {
+           (Ee ??= []).push([Pe, Me]);
+           continue
```

#### 45. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L672-L687` → after: `L883-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L883-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L883-L893) · [Before (L672-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L672-L687)

```diff
-       Kx.blockCount = Kx.height / Kx.scanlineBlockSize;
-       for (let Jx = 0; Jx < Kx.blockCount; Jx++) Gx(Hx, Ox);
-       const tx = Kx.width * Kx.height * Kx.outputChannels;
-       switch (rx) {
-         case hH.Float:
-           Kx.byteArray = new Float32Array(tx), Kx.textureType = 1, cx && Kx.byteArray.fill(1, 0, tx);
-           break;
-         case hH.HalfFloat:
-           Kx.byteArray = new Uint16Array(tx), Kx.textureType = 2, cx && Kx.byteArray.fill(15360, 0, tx);
-           break;
-         default:
-           throw new Error("Unsupported type: " + rx)
-       }
-       let Dx = 0;
-       for (const Jx of xx.channels) void 0 !== Kx.decodeChannels[Jx.name] && (Kx.channelLineOffsets[Jx.name] = Dx * Kx.width), Dx += 2 * Jx.pixelType;
-       return Kx.bytesPerLine = Kx.width * Dx, Kx.outLineWidth = Kx.width * Kx.outputChannels, "INCREASING_Y" === xx.lineOrder ? Kx.scanOrder = xx => xx : Kx.scanOrder = xx => Kx.height - 1 - xx, 4 == Kx.outputChannels ? (Kx.format = 5, Kx.linearSpace = !0) : (Kx.format = 6, Kx.li … [truncated]
+       if (Be && (Ne.sort(((ee, Me) => ee.order - Me.order)), ee._renderableVersion++, ee._materialEpoch++), Me.length = 0, !Ee) return fe;
+       const Qe = Ee;
+       return Pe.e(696).then((() => Pe(66117))).then((Me => {
+         let {
+           C: Pe
+         } = Me;
+         return Pe(ee, Qe, fe)
+       }), (Me => {
+         const Pe = ee._runtimeBuilds;
+         Pe ? Pe._x(Me) : console.error(Me)
+       }))
```

#### 46. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L690-L715` → after: `L897-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L897-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L897-L948) · [Before (L690-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L690-L715)

```diff
-     function SH(xx, Hx, Ox, rx) {
-       const Kx = {
-         value: 0
-       };
-       for (let hx = 0; hx < xx.height / xx.scanlineBlockSize; hx++) {
-         const cx = Wx(Ox, rx) - Hx.dataWindow.yMin;
-         xx.size = Yx(Ox, rx), xx.lines = cx + xx.scanlineBlockSize > xx.height ? xx.height - cx : xx.scanlineBlockSize;
-         const Jx = xx.size < xx.lines * xx.bytesPerLine && xx.uncompress ? xx.uncompress(xx) : xH(xx);
-         rx.value += xx.size;
-         for (let Ox = 0; Ox < xx.scanlineBlockSize; Ox++) {
-           const rx = hx * xx.scanlineBlockSize,
-             cx = Ox + xx.scanOrder(rx);
-           if (cx >= xx.height) continue;
-           const tx = Ox * xx.bytesPerLine,
-             Sx = (xx.height - 1 - cx) * xx.outLineWidth;
-           for (let Ox = 0; Ox < xx.channels; Ox++) {
- ... (10 more removed lines; see GitHub link above)
+     function ye(ee, Me) {
+       const Pe = ee.engine,
+         fe = {
+           _kind: "PO",
+           surface: ee,
+           clearColor: {
+             r: .2,
+             g: .2,
+             b: .3,
+             a: 1
+           },
+           camera: null,
+           lights: [],
+           meshes: [],
+           animationGroups: [],
+           fog: null,
+ ... (36 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L717` → after: `L950-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L950-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L950-L998) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L717)

```diff
-         }
+         },
+         Ne = function() {
+           const ee = {
+             _tasks: [],
+             _currentProcessedTask: null,
+             build() {
+               for (let Me = 0; Me < ee._tasks.length; Me++) Ee(ee, ee._tasks[Me]);
+               for (const Me of ee._tasks)
+                 for (const ee of Me._passes) ee._initialize()
+             },
+             execute() {
+               let Me = 0;
+               for (const Pe of ee._tasks)
+                 if (!1 !== Pe.executionEnabled)
+                   if (Pe.execute) Me += Pe.execute();
+                   else
+ ... (33 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L720-L744` → after: `L1002-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1002-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L1002-L1006) · [Before (L720-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L720-L744)

```diff
-     JH.DefaultOutputType = hH.HalfFloat, JH.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class DH {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(xx, Hx, Ox, rx, Kx) {
-         throw ".exr not supported in Cube."
-       }
-       loadData(xx, Hx, Ox) {
-         const Kx = new DataView(xx.buffer),
-           hx = {
-             value: 0
-           },
-           cx = ex(Kx, hx);
-         tH(cx, Kx, hx, JH.DefaultOutputType).then((xx => {
-           SH(xx, cx, Kx, hx);
- ... (9 more removed lines; see GitHub link above)
+     async function Le(ee) {
+       const Me = ee;
+       for (Me._built || (Me._materialSwapQueue.length = 0); Me._deferredBuilders.length;) {
+         const ee = Me._deferredBuilders.splice(0);
+         await Promise.all(ee.map((ee => ee())))
```

#### 49. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L748` → after: `L1012-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1012-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L1012-L1045) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L748)

```diff
-       const Hx = new DataView(xx),
+       const Me = ee,
+         Be = Me.surface;
+       (0, fe.h)(Be, Me) || (await Le(ee), Me._renderables.sort(Ye), await Promise.all(Me._frameGraph._tasks.map((ee => ee._preload?.()))), Ce && await Ce(Me), Me._frameGraph.build(), Be._renderingContexts[0] && (await Pe.e(694).then((() => Pe(66101)))).configureSwapchainOverlaySc … [truncated]
+     }
+     var Ye = (ee, Me) => ee.order - Me.order
+   },
+   55377: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => ge,
+       h: () => Ue
+     });
+     var Be = Pe(55336),
+       fe = Pe(55338),
+       Ee = Pe(55347),
+       Ne = Pe(55350),
+       Qe = Pe(55355),
+ ... (18 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L750` → after: `L1047-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1047-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L1047-L1051) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L750)

```diff
-           value: 0
+           addressModeU: Qe.addressModeU ?? "clamp-to-edge",
+           addressModeV: Qe.addressModeV ?? "clamp-to-edge",
+           minFilter: Qe.minFilter ?? "linear",
+           magFilter: Qe.magFilter ?? "linear",
+           mipmapFilter: Ue ? "linear" : "nearest"
```

#### 51. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L752` → after: `L1053-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1053-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L1053-L1122) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L752)

```diff
-         Kx = ex(Hx, Ox);
+         me = (0, Ne.d)(ee, de),
+         Oe = {
+           texture: ie,
+           view: ie.createView(),
+           sampler: me,
+           width: Me,
+           height: Pe
+         };
+       return (0, Ee.b)(Oe), ee._dlr && ee._dlr.t(Oe, {
+         kind: "dynamic",
+         width: Me,
+         height: Pe,
+         format: Ke,
+         levels: ke,
+         samplerDesc: de,
+         source: null,
+ ... (54 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L754-L763` → after: `L1124-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1124-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L1124-L1186) · [Before (L754-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L754-L763)

```diff
-         const xx = await tH(Kx, Hx, Ox, hH.Float);
-         return SH(xx, Kx, Hx, Ox), xx.byteArray ? {
-           width: Kx.dataWindow.xMax - Kx.dataWindow.xMin + 1,
-           height: Kx.dataWindow.yMax - Kx.dataWindow.yMin + 1,
-           data: new Float32Array(xx.byteArray)
-         } : (rx.d.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
-           data: null
-         })
+         Ke === ge && ke === Ue || (Oe = await createImageBitmap(Me, {
+           resizeWidth: Ke,
+           resizeHeight: ke,
+           resizeQuality: "high",
+           premultiplyAlpha: de ? "premultiply" : "none",
+           colorSpaceConversion: "none"
+         }), me = Oe);
+         const ue = ee._device,
+           Ze = Fe.srgb ? "rgba8unorm-srgb" : "rgba8unorm",
+           Se = ie ? (0, Qe.b)(Ke, ke) : 1,
+           re = Se > 1 ? (await Promise.resolve().then((() => Pe(55355)))).generateMipmaps : null,
+           Ie = {
+             addressModeU: Fe.addressModeU ?? "repeat",
+             addressModeV: Fe.addressModeV ?? "repeat",
+             minFilter: Fe.minFilter ?? "linear",
+             magFilter: Fe.magFilter ?? "linear",
+ ... (47 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L765` → after: `L1188-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1188-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L1188-L1190) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L765)

```diff
-         rx.d.Error("Failed to load EXR data: ", hx)
+         throw Re.texture?.destroy(), ue
+       } finally {
+         Oe?.close()
```

#### 54. `bundles/bloxd.io/chunks/js/639.js` (Changed code · before: `L767-L770` → after: `L1192-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0afR1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0f9575083882118a772d313b81533894278966c73b52a4747512592937d0c0af) · [After (L1192-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/639.js#L1192-L1305) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/639.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+     }
+   },
+   55355: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       generateMipmaps: () => ie,
+       recordMipmaps: () => de
+     });
+     var Be = Pe(55338),
+       fe = Pe(55350),
+       Ee = {
+         magFilter: "linear",
+         minFilter: "linear"
+       };
+     var Ne = "@group(0)@binding(0)var t:texture_2d<f32>;@group(0)@binding(1)var s:sampler;struct V{@builtin(position)p:vec4f,@location(0)u:vec2f};@vertex fn vs(@builtin(vertex_index)i:u32)->V{let p=array<vec2f,3>(vec2f(-1,-1),vec2f(3,-1),vec2f(-1,3))[i];return V(vec4f(p,0,1),p*ve … [truncated]
+       Qe = null,
+       Fe = null,
+ ... (98 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/640.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/640.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598)

#### 1. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/640.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/640.js#L4)

```diff
-   55410: (xx, Hx, Ox) => {
+   55434: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/640.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/640.js#L6)

```diff
-       d: () => cx
+       b: () => ge
```

#### 3. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L8-L14` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/640.js#L8-L16) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/640.js#L8-L14)

```diff
-     var rx = Ox(42569);
-     const Kx = "bumpVertex",
-       hx = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     var Be = Pe(39549),
+       fe = Pe(39582),
+       Ee = Pe(42996),
+       Ne = Pe(39558),
+       Qe = Pe(39674);
+     class Fe {
+       constructor(ee, Me, Pe, Be) {
+         this.name = ee, this.worldAxisForNormal = Me, this.worldAxisForFileX = Pe, this.worldAxisForFileY = Be
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L17` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/640.js#L147) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/640.js#L17)

```diff
-   55322: (xx, Hx, Ox) => {
+   55431: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L19` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/640.js#L149) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/640.js#L19)

```diff
-       c: () => cx
+       DDSTools: () => de
```

#### 6. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L21-L27` → after: `L151-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L151-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/640.js#L151-L159) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/640.js#L21-L27)

```diff
-     var rx = Ox(42569);
-     const Kx = "bumpVertexDeclaration",
-       hx = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     var Be = Pe(39582),
+       fe = Pe(41287),
+       Ee = Pe(55434),
+       Ne = Pe(43083);
+     const Qe = 131072,
+       Fe = 131072;
+ 
+     function ge(ee) {
+       return ee.charCodeAt(0) + (ee.charCodeAt(1) << 8) + (ee.charCodeAt(2) << 16) + (ee.charCodeAt(3) << 24)
```

#### 7. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L29-L41` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/640.js#L161-L427) · [Before (L29-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/640.js#L29-L41)

```diff
-   },
-   55266: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
-     });
-     var rx = Ox(42569);
-     Ox(55255), Ox(55262);
-     const Kx = "defaultUboDeclaration",
-       hx = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     const Ue = ge("DXT1"),
+       Ke = ge("DXT3"),
+       ke = ge("DXT5"),
+       ie = ge("DX10");
+     class de {
+       static GetDDSInfo(ee) {
+         const Me = new Int32Array(ee.buffer, ee.byteOffset, 31),
+           Pe = new Int32Array(ee.buffer, ee.byteOffset, 35);
+         let Be = 1;
+         Me[2] & Qe && (Be = Math.max(1, Me[7]));
+         const fe = Me[21],
+           Ee = fe === ie ? Pe[32] : 0;
+         let Ne = 0;
+         switch (fe) {
+           case 113:
+             Ne = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/640.js` (Changed code · before: `L43-L105` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f99c07630e4260bdaee5cdc7f2702c3fff063dd16b02acf4bc09a640f256598) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/640.js#L429) · [Before (L43-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/640.js#L43-L105)

```diff
-   },
-   55251: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       defaultVertexShader: () => gx
-     });
-     var rx = Ox(42569),
-       Kx = Ox(55253);
-     const hx = "defaultVertexDeclaration",
-       cx = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     rx.d.IncludesShadersStore[hx] || (rx.d.IncludesShadersStore[hx] = cx);
-     const Jx = {
-       name: hx,
-       shader: cx
-     };
-     var tx = Ox(55255),
-       Sx = Ox(55262),
- ... (47 more removed lines; see GitHub link above)
+     de.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/641.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/641.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365)

#### 1. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/641.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/641.js#L2)

```diff
- export const ids = [641];
+ export const ids = [640, 641];
```

#### 2. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/641.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/641.js#L4-L6)

```diff
-   55383: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
+   55448: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       _DDSTextureLoader: () => Ee
```

#### 3. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L8-L14` → after: `L8-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L8-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/641.js#L8-L40) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/641.js#L8-L14)

```diff
-     var rx = Ox(42569);
-     const Kx = "bakedVertexAnimation",
-       hx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     var Be = Pe(42996),
+       fe = Pe(55431);
+     class Ee {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(ee, Me, Pe, Ee) {
+         const Ne = Me.xd();
+         let Qe, Fe = !1,
+           ge = 1e3;
+         if (Array.isArray(ee))
+           for (let Be = 0; Be < ee.length; Be++) {
+             const Pe = ee[Be];
+             Qe = fe.DDSTools.GetDDSInfo(Pe), Me.width = Qe.width, Me.height = Qe.height, Fe = (Qe.isRGB || Qe.isLuminance || Qe.mipmapCount > 1) && Me.generateMipMaps, Ne._unpackFlipY(Qe.isCompressed), fe.DDSTools.UploadDDSLevels(Ne, Me, Pe, Qe, Fe, 6, -1, Be), Qe.isFourCC || 1 ! … [truncated]
+           } else {
+             const Ee = ee;
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L17` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/641.js#L43) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/641.js#L17)

```diff
-   55292: (xx, Hx, Ox) => {
+   55434: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L21-L92` → after: `L47-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/641.js#L47-L55) · [Before (L21-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/641.js#L21-L92)

```diff
-     var rx = Ox(42569);
-     const Kx = "bakedVertexAnimationDeclaration",
-       hx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   55286: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "bonesDeclaration",
-       hx = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
- ... (56 more removed lines; see GitHub link above)
+     var Be = Pe(39549),
+       fe = Pe(39582),
+       Ee = Pe(42996),
+       Ne = Pe(39558),
+       Qe = Pe(39674);
+     class Fe {
+       constructor(ee, Me, Pe, Be) {
+         this.name = ee, this.worldAxisForNormal = Me, this.worldAxisForFileX = Pe, this.worldAxisForFileY = Be
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L94-L209` → after: `L57-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L57-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/641.js#L57-L182) · [Before (L94-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/641.js#L94-L209)

```diff
-   },
-   55420: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "fogVertex",
-       hx = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   55329: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
- ... (100 more removed lines; see GitHub link above)
+     class ge {
+       static _NearestPow2Floor(ee) {
+         return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(ee) {
+         if (!ee.isCube) return null;
+         ee.oW()?.xd().flushFramebuffer();
+         const Me = ee.getSize().width,
+           Pe = ee._sphericalPolynomialTargetSize,
+           Be = Pe > 0 ? this._NearestPow2Floor(Pe) : 0,
+           fe = !ee.noMipmap && !0 === ee._texture?.generateMipMaps,
+           Ee = Be > 0 && Be < Me && fe,
+           Ne = Ee ? Math.max(0, Math.round(Math.log2(Me / Be))) : 0,
+           Qe = Ee ? Math.max(1, Math.floor(Me / Math.pow(2, Ne))) : Me,
+           Fe = ee.readPixels(0, Ne, void 0, !1),
+           ge = ee.readPixels(1, Ne, void 0, !1);
+ ... (110 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L212` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/641.js#L186) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/641.js#L212)

```diff
-   55309: (xx, Hx, Ox) => {
+   55431: (ee, Me, Pe) => {
```

#### 8. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L214` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/641.js#L188) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/641.js#L214)

```diff
-       d: () => cx
+       DDSTools: () => de
```

#### 9. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L216-L222` → after: `L190-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L190-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/641.js#L190-L198) · [Before (L216-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/641.js#L216-L222)

```diff
-     var rx = Ox(42569);
-     const Kx = "mainUVVaryingDeclaration",
-       hx = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     var Be = Pe(39582),
+       fe = Pe(41287),
+       Ee = Pe(55434),
+       Ne = Pe(43083);
+     const Qe = 131072,
+       Fe = 131072;
+ 
+     function ge(ee) {
+       return ee.charCodeAt(0) + (ee.charCodeAt(1) << 8) + (ee.charCodeAt(2) << 16) + (ee.charCodeAt(3) << 24)
```

#### 10. `bundles/bloxd.io/chunks/js/641.js` (Changed code · before: `L224-L404` → after: `L200-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5b649bd29b47b14f98f9b665cd4550330632fa384670d17eb7487fae6c1ef365) · [After (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/641.js#L200-L466) · [Before (L224-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/641.js#L224-L404)

```diff
-   },
-   55262: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "meshUboDeclaration",
-       hx = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   55368: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
- ... (165 more removed lines; see GitHub link above)
+     const Ue = ge("DXT1"),
+       Ke = ge("DXT3"),
+       ke = ge("DXT5"),
+       ie = ge("DX10");
+     class de {
+       static GetDDSInfo(ee) {
+         const Me = new Int32Array(ee.buffer, ee.byteOffset, 31),
+           Pe = new Int32Array(ee.buffer, ee.byteOffset, 35);
+         let Be = 1;
+         Me[2] & Qe && (Be = Math.max(1, Me[7]));
+         const fe = Me[21],
+           Ee = fe === ie ? Pe[32] : 0;
+         let Ne = 0;
+         switch (fe) {
+           case 113:
+             Ne = 2;
+ ... (251 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/642.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/642.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9)

#### 1. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L4-L6)

```diff
-   55459: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
+   55458: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       _ENVTextureLoader: () => ve
```

#### 2. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L8-L14` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L8-L28) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L8-L14)

```diff
-     var rx = Ox(42569);
-     const Kx = "decalFragmentDeclaration",
-       hx = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     var Be = Pe(42944),
+       fe = Pe(39549),
+       Ee = Pe(39582),
+       Ne = Pe(42996),
+       Qe = Pe(42853),
+       Fe = Pe(43001),
+       ge = (Pe(43100), Pe(55465)),
+       Ue = Pe(41287),
+       Ke = (Pe(55473), Pe(55493), Pe(43080));
+     const ke = "image/png",
+       ie = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function de(ee) {
+       const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
+       let Pe = 0;
+       for (let Ne = 0; Ne < ie.length; Ne++)
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L16-L27` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L30-L37) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L16-L27)

```diff
-   },
-   55571: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "depthPrePass",
-       hx = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+ 
+     function me(ee) {
+       if (ee.version > 2) throw new Error(`Unsupported babylon environment map version "${ee.version}". Latest supported version is "2".`);
+       return 2 === ee.version ? ee : ee = {
+         ...ee,
+         version: 2,
+         imageType: ke
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L29-L40` → after: `L39-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L39-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L39-L52) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L29-L40)

```diff
-   },
-   55482: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "lightFragmentDeclaration",
-       hx = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+ 
+     function Oe(ee, Me) {
+       const Pe = (Me = me(Me)).specular;
+       let Be = Math.log2(Me.width);
+       if (Be = Math.round(Be) + 1, Pe.mipmaps.length !== 6 * Be) throw new Error(`Unsupported specular mipmaps number "${Pe.mipmaps.length}"`);
+       const fe = new Array(Be);
+       for (let Ee = 0; Ee < Be; Ee++) {
+         fe[Ee] = new Array(6);
+         for (let Be = 0; Be < 6; Be++) {
+           const Ne = Pe.mipmaps[6 * Ee + Be];
+           fe[Ee][Be] = new Uint8Array(ee.buffer, ee.byteOffset + Me.binaryDataPosition + Ne.position, Ne.length)
+         }
+       }
+       return fe
```

#### 5. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L42-L53` → after: `L54-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L54-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L54-L66) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L42-L53)

```diff
-   },
-   55491: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "lightUboDeclaration",
-       hx = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+ 
+     function Re(ee, Me) {
+       Me = me(Me);
+       const Pe = new Array(6),
+         Be = Me.irradiance?.irradianceTexture;
+       if (Be) {
+         if (6 !== Be.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Be.faces.length}"`);
+         for (let fe = 0; fe < 6; fe++) {
+           const Ee = Be.faces[fe];
+           Pe[fe] = new Uint8Array(ee.buffer, ee.byteOffset + Me.binaryDataPosition + Ee.position, Ee.length)
+         }
+       }
+       return Pe
```

#### 6. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L55-L66` → after: `L68-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L68-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L68-L82) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L55-L66)

```diff
-   },
-   55496: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "ltcHelperFunctions",
-       hx = "vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+ … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+ 
+     function ue(ee, Me, Pe) {
+       const Be = (Pe = me(Pe)).specular;
+       if (!Be) return Promise.resolve([]);
+       ee._lodGenerationScale = Be.lodGenerationScale;
+       const Ee = [],
+         Ne = Oe(Me, Pe);
+       Ee.push(Se(ee, Ne, Pe.imageType));
+       const Qe = Pe.irradiance?.irradianceTexture;
+       if (Qe) {
+         const Be = Re(Me, Pe);
+         let Ne = null;
+         Pe.irradiance?.irradianceTexture?.dominantDirection && (Ne = fe.v.FromArray(Pe.irradiance.irradianceTexture.dominantDirection)), Ee.push(re(ee, Be, Qe.size, Pe.imageType, Ne))
+       }
+       return Promise.all(Ee)
```

#### 7. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L68-L79` → after: `L84-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L84-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L84-L104) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L68-L79)

```diff
-   },
-   55309: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "mainUVVaryingDeclaration",
-       hx = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     async function Ze(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue) {
+       return await new Promise(((Ke, ke) => {
+         if (Pe) {
+           const Pe = Me.createTexture(null, !0, !0, null, 1, null, (ee => {
+             ke(ee)
+           }), ee);
+           Be?.onEffectCreatedObservable.addOnce((Qe => {
+             Qe.executeWhenCompiled((() => {
+               Be.externalTextureSamplerBinding = !0, Be.onApply = Be => {
+                 Be._bindTexture("textureSampler", Pe), Be.setFloat2("scale", 1, Me._features.needsInvertingBitmap && ee instanceof ImageBitmap ? -1 : 1)
+               }, Me.scenes.length && (Me.scenes[0].postProcessManager.directRender([Be], ge, !0, Ee, Ne), Me.restoreDefaultFramebuffer(), Pe.dispose(), URL.revokeObjectURL(fe), Ke())
+             }))
+           }))
+         } else {
+           if (Me._uploadImageToTexture(Ue, ee, Ee, Ne), Qe) {
+             const Pe = Fe[Ne];
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L81-L92` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L106-L109) · [Before (L81-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L81-L92)

```diff
-   },
-   55262: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "meshUboDeclaration",
-       hx = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     async function Se(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ke;
+       const Be = ee.xd();
+       ee.format = 5, ee.type = 0, ee.generateMipMaps = !0, ee._cachedAnisotropicFilteringLevel = null, Be.updateTextureSamplingMode(3, ee), await Ie(ee, Me, !0, Pe), ee.isReady = !0
```

#### 9. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L94-L105` → after: `L111-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L111-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L111-L117) · [Before (L94-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L94-L105)

```diff
-   },
-   55477: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "oitDeclaration",
-       hx = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     async function re(ee, Me, Pe) {
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ke,
+         fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const Ee = ee.xd(),
+         Ne = new Qe.b(Ee, 5),
+         ge = new Fe.b(Ee, Ne);
+       ee._irradianceTexture = ge, ge._dominantDirection = fe, Ne.isCube = !0, Ne.format = 5, Ne.type = 0, Ne.generateMipMaps = !0, Ne._cachedAnisotropicFilteringLevel = null, Ne.generateMipMaps = !0, Ne.width = Pe, Ne.height = Pe, Ee.updateTextureSamplingMode(3, Ne), await Ie(Ne, … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L107-L118` → after: `L119-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L119-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L119-L213) · [Before (L107-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L107-L118)

```diff
-   },
-   55592: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "oitFragment",
-       hx = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     async function Ie(ee, Me, fe) {
+       let Ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ke;
+       if (!(0, Be.h)(ee.width)) throw new Error("Texture size must be a power of two");
+       const Ue = (0, Ee.ILog2)(ee.width) + 1,
+         ie = ee.xd();
+       let de = !1,
+         me = !1,
+         Oe = null,
+         Re = null,
+         ue = null;
+       const Se = ie.getCaps();
+       Se.textureLOD ? ie._features.supportRenderAndCopyToLodForFloatTextures ? Se.textureHalfFloatRender && Se.textureHalfFloatLinearFiltering ? (de = !0, ee.type = 2) : Se.textureFloatRender && Se.textureFloatLinearFiltering && (de = !0, ee.type = 1) : de = !1 : (de = !1, me = f … [truncated]
+       let re = 0;
+       if (de) ie.isWebGPU ? (re = 1, await Pe.e(676).then((() => Pe(66129)))) : await Pe.e(658).then((() => Pe(66131))), Oe = new ge.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, ie, !1, void 0, ee.type, void 0, null, !1, void 0, re), ee._isRGBD = !1, ee.invertY = !1, Re  … [truncated]
+         generateDepthBuffer: !1,
+         generateMipMaps: !0,
+ ... (79 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L120-L131` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L215-L220) · [Before (L120-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L120-L131)

```diff
-   },
-   55514: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "reflectionFunction",
-       hx = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+ 
+     function De(ee, Me) {
+       const Pe = (Me = me(Me)).irradiance;
+       if (!Pe) return;
+       const Be = new Ne.h;
+       fe.v.FromArrayToRef(Pe.x, 0, Be.x), fe.v.FromArrayToRef(Pe.y, 0, Be.y), fe.v.FromArrayToRef(Pe.z, 0, Be.z), fe.v.FromArrayToRef(Pe.xx, 0, Be.xx), fe.v.FromArrayToRef(Pe.yy, 0, Be.yy), fe.v.FromArrayToRef(Pe.zz, 0, Be.zz), fe.v.FromArrayToRef(Pe.yz, 0, Be.yz), fe.v.FromArray … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L133-L144` → after: `L222-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L222-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L222-L245) · [Before (L133-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L133-L144)

```diff
-   },
-   55506: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "samplerFragmentDeclaration",
-       hx = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     var be = Pe(55501);
+     class ve {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(ee, Me, Pe, Be, fe) {
+         if (Array.isArray(ee)) return;
+         const Ee = de(ee);
+         if (Ee) {
+           Me.width = Ee.width, Me.height = Ee.width;
+           try {
+             (0, be.c)(), De(Me, Ee), ue(Me, ee, Ee).then((() => {
+               Me.isReady = !0, Me.onLoadedObservable.notifyObservers(Me), Me.onLoadedObservable.clear(), Be && Be()
+             }), (ee => {
+               fe?.("Can not upload environment levels", ee)
+             }))
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L147` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L248) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L147)

```diff
-   55255: (xx, Hx, Ox) => {
+   55501: (ee, Me, Pe) => {
```

#### 14. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L149` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L250) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L149)

```diff
-       e: () => cx
+       c: () => Ne
```

#### 15. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L151-L157` → after: `L252-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L252-L274) · [Before (L151-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L151-L157)

```diff
-     var rx = Ox(42569);
-     const Kx = "sceneUboDeclaration",
-       hx = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     var Be = Pe(55434),
+       fe = Pe(43001);
+     let Ee = !1;
+ 
+     function Ne() {
+       Ee || (Ee = !0, fe.b.prototype._sphericalPolynomialTargetSize = 0, fe.b.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(fe.b.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Be.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = ee, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L160` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L277) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L160)

```diff
-   55503: (xx, Hx, Ox) => {
+   55434: (ee, Me, Pe) => {
```

#### 17. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L164-L170` → after: `L281-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L281-L289) · [Before (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L164-L170)

```diff
-     var rx = Ox(42569);
-     const Kx = "shadowsFragmentFunctions",
-       hx = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     var Be = Pe(39549),
+       fe = Pe(39582),
+       Ee = Pe(42996),
+       Ne = Pe(39558),
+       Qe = Pe(39674);
+     class Fe {
+       constructor(ee, Me, Pe, Be) {
+         this.name = ee, this.worldAxisForNormal = Me, this.worldAxisForFileX = Pe, this.worldAxisForFileY = Be
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L173` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L420) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L173)

```diff
-   55531: (xx, Hx, Ox) => {
+   55473: (ee, Me, Pe) => {
```

#### 19. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L175` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L422) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L175)

```diff
-       e: () => cx
+       d: () => Ee
```

#### 20. `bundles/bloxd.io/chunks/js/642.js` (Changed code · before: `L177-L183` → after: `L424-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9e63006428727ebb765ed6ad87bfbf923019b7a7b4780d4140b09a2f4bdb17b9) · [After (L424-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/642.js#L424-L462) · [Before (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/642.js#L177-L183)

```diff
-     var rx = Ox(42569);
-     const Kx = "textureRepetitionFunctions",
-       hx = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     var Be = Pe(55465),
+       fe = Pe(55475);
+     class Ee {
+       static ExpandRGBDTexture(ee) {
+         const Me = ee._texture;
+         if (!Me || !ee.isRGBD) return;
+         const fe = Me.xd(),
+           Ee = fe.getCaps(),
+           Ne = Me.isReady;
+         let Qe = !1;
+         Ee.textureHalfFloatRender && Ee.textureHalfFloatLinearFiltering ? (Qe = !0, Me.type = 2) : Ee.textureFloatRender && Ee.textureFloatLinearFiltering && (Qe = !0, Me.type = 1), Qe && (Me.isReady = !1, Me._isRGBD = !1, Me.invertY = !1);
+         const Fe = async () => {
+           const Ee = fe.isWebGPU,
+             Ne = Ee ? 1 : 0;
+           Me.isReady = !1, Ee ? await Pe.e(676).then((() => Pe(66129))) : await Pe.e(658).then((() => Pe(66131)));
+           const Qe = new Be.e("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, fe, !1, void 0, Me.type, void 0, null, !1, void 0, Ne);
+ ... (23 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/643.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/643.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852)

#### 1. `bundles/bloxd.io/chunks/js/643.js` (Changed code · before: `L4-L252` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/643.js#L4) · [Before (L4-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/643.js#L4-L252)

```diff
-   55558: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "bumpFragment",
-       hx = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   55536: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
- ... (233 more removed lines; see GitHub link above)
+   55441: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/643.js` (Changed code · before: `L254-L290` → after: `L6-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-802e5d96550cfa7d7a6878859956c4e1573dd5e2ba828bd51c9e1c1ac5010852) · [After (L6-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/643.js#L6-L100) · [Before (L254-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/643.js#L254-L290)

```diff
-       geometryPixelShader: () => bx
-     });
-     var rx = Ox(42569),
-       Kx = Ox(55467),
-       hx = Ox(55541);
-     const cx = "mrtFragmentDeclaration",
-       Jx = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
-     rx.d.IncludesShadersStore[cx] || (rx.d.IncludesShadersStore[cx] = Jx);
-     const tx = {
-       name: cx,
-       shader: Jx
-     };
-     var Sx = Ox(55534),
-       Dx = Ox(55506),
-       ox = Ox(55536),
-       ix = Ox(55278),
- ... (21 more removed lines; see GitHub link above)
+       _IESTextureLoader: () => Qe
+     });
+     var Be = Pe(39582);
+ 
+     function fe(ee) {
+       return ee.split(" ").filter((ee => "" !== ee)).map((ee => parseFloat(ee)))
+     }
+ 
+     function Ee(ee, Me, Pe) {
+       for (; Pe.length !== Me;) {
+         const Me = fe(ee.lines[ee.index++]);
+         Pe.push(...Me)
+       }
+     }
+ 
+     function Ne(ee, Me, Pe) {
+ ... (79 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/644.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/644.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49)

#### 1. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/644.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/644.js#L4-L6)

```diff
-   55383: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
+   55453: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       _BasisTextureLoader: () => ue
```

#### 2. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L8-L11` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/644.js#L8-L135) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/644.js#L8-L11)

```diff
-     var rx = Ox(42569);
-     const Kx = "bakedVertexAnimation",
-       hx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
+     var Be, fe = Pe(43104),
+       Ee = Pe(41287),
+       Ne = Pe(43489),
+       Qe = Pe(42853);
+ 
+     function Fe() {
+       const ee = 0,
+         Me = 1,
+         Pe = 2,
+         Be = 3,
+         fe = 6,
+         Ee = 8,
+         Ne = 9,
+         Qe = 10,
+         Fe = 14;
+       let ge = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L13-L214` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/644.js#L137-L138) · [Before (L13-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/644.js#L13-L214)

```diff
-       name: Kx,
-       shader: hx
-     }
-   },
-   55292: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "bakedVertexAnimationDeclaration",
-       hx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
- ... (186 more removed lines; see GitHub link above)
+       JSModuleURL: `${fe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${fe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
```

#### 4. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L216-L222` → after: `L140-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L140-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/644.js#L140-L237) · [Before (L216-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/644.js#L216-L222)

```diff
-     var ix = Ox(55255);
-     const Xx = "geometryUboDeclaration",
-       Ix = "#include<sceneUboDeclaration>\n";
-     rx.d.IncludesShadersStore[Xx] || (rx.d.IncludesShadersStore[Xx] = Ix);
-     const jx = {
-       name: Xx,
-       shader: Ix
+     let Ue = null,
+       Ke = null,
+       ke = 0;
+     const ie = async () => (Ue || (Ue = new Promise(((ee, Me) => {
+       Ke ? ee(Ke) : fe.f.LoadFileAsync(fe.f.GetBabylonScriptURL(ge.WasmModuleURL)).then((Pe => {
+         if ("function" !== typeof URL) return Me("Basis transcoder requires an environment with a URL constructor");
+         const Be = URL.createObjectURL(new Blob([`(${Fe})()`], {
+           type: "application/javascript"
+         }));
+         Ke = new Worker(Be), async function(ee, Me, Pe) {
+           return await new Promise(((Be, Ee) => {
+             const Ne = Me => {
+               "init" === Me.data.action ? (ee.removeEventListener("message", Ne), Be(ee)) : "error" === Me.data.action && Ee(Me.data.error || "error initializing worker")
+             };
+             ee.addEventListener("message", Ne), ee.postMessage({
+               action: "init",
+ ... (82 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/644.js` (Changed code · before: `L224-L240` → after: `L239-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e4c1c58c4dd8b286d9ea7302d22232716fc9b14ee22b1eb9b1da7cd3f7054e49) · [After (L239-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/644.js#L239-L284) · [Before (L224-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/644.js#L224-L240)

```diff
-     var Nx = Ox(55327),
-       Ax = Ox(65735),
-       fx = Ox(55363),
-       Tx = Ox(55368),
-       ax = Ox(55373),
-       Px = Ox(55375),
-       zx = Ox(55383),
-       Wx = Ox(55417),
-       Yx = Ox(55410);
-     const Fx = "geometryVertexShader",
-       ux = "precision highp float;\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<morphTargetsVertexGlobalDeclaration>\n#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]\n#include<instancesDeclaration>\n#include<__decl__geom … [truncated]
-     rx.d.ShadersStore[Fx] || (rx.d.ShadersStore[Fx] = ux);
-     const dx = [Kx.d, hx.b, cx.e, Jx.d, tx.b, ox, ix.e, jx, Nx.e, Ax.d, fx.b, Tx.b, ax.e, Px.d, zx.c, Wx.c, Yx.d];
-     for (const bx of dx) rx.d.IncludesShadersStore[bx.name] || (rx.d.IncludesShadersStore[bx.name] = bx.shader);
-     const Gx = {
-       name: Fx,
- ... (1 more removed lines; see GitHub link above)
+     class ue {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(ee, Me, Pe, Be, Ee) {
+         if (Array.isArray(ee)) return;
+         const Ne = Me.xd().getCaps(),
+           Qe = {
+             supportedCompressionFormats: {
+               etc1: !!Ne.etc1,
+               s3tc: !!Ne.s3tc,
+               pvrtc: !!Ne.pvrtc,
+               etc2: !!Ne.etc2,
+               astc: !!Ne.astc,
+               bc7: !!Ne.bptc
+             }
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/645.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/645.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9)

#### 1. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/645.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/645.js#L4)

```diff
-   55266: (xx, Hx, Ox) => {
+   55482: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L8-L12` → after: `L8-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L8-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/645.js#L8-L756) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/645.js#L8-L12)

```diff
-     var rx = Ox(42569);
-     Ox(55255), Ox(55262);
-     const Kx = "defaultUboDeclaration",
-       hx = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
+     var Be = Pe(39579),
+       fe = Pe(39549),
+       Ee = Pe(43489),
+       Ne = Pe(43152),
+       Qe = Pe(42944),
+       Fe = Pe(41287),
+       ge = Pe(43134),
+       Ue = Pe(43163),
+       Ke = Pe(39564),
+       ke = Pe(42909),
+       ie = Pe(43112),
+       de = Pe(43197);
+     class me {
+       get renderList() {
+         return this._renderList
+       }
+ ... (733 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L14-L15` → after: `L758-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L758-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/645.js#L758-L810) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/645.js#L14-L15)

```diff
-       name: Kx,
-       shader: hx
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class ge {
+       constructor(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fe;
+         this._fullscreenViewport = new fe.b(0, 0, 1, 1);
+         const Pe = Me.positions ?? Fe.positions,
+           Ee = Me.indices ?? Fe.indices;
+         this.engine = ee, this._vertexBuffers = {
+           [Be.k.PositionKind]: new Be.k(ee, Pe, Be.k.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = ee.createIndexBuffer(Ee), this._indexBufferLength = Ee.length, this._onContextRestoredObserver = ee.Td.add((() => {
+           this._indexBuffer = ee.createIndexBuffer(Ee);
+           for (const ee in this._vertexBuffers) {
+             this._vertexBuffers[ee]._rebuild()
+           }
+ ... (37 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L18` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/645.js#L936) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/645.js#L18)

```diff
-   55451: (xx, Hx, Ox) => {
+   55493: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L20` → after: `L938-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L938-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/645.js#L938-L944) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/645.js#L20)

```diff
-       defaultPixelShader: () => vx
+       Dispose: () => ue,
+       DumpData: () => Re,
+       DumpDataAsync: () => Oe,
+       DumpFramebuffer: () => me,
+       DumpTools: () => Ze,
+       EncodeImageAsync: () => de,
+       RegisterDumpTools: () => re
```

#### 6. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L22-L26` → after: `L946-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L946-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/645.js#L946-L1070) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/645.js#L22-L26)

```diff
-     var rx = Ox(42569),
-       Kx = Ox(55459);
-     const hx = "defaultFragmentDeclaration",
-       cx = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     rx.d.IncludesShadersStore[hx] || (rx.d.IncludesShadersStore[hx] = cx);
+     var Be = Pe(43010),
+       fe = Pe(55468),
+       Ee = Pe(43104),
+       Ne = Pe(39582),
+       Qe = Pe(39574),
+       Fe = Pe(41287),
+       ge = Pe(43072),
+       Ue = Pe(43017);
+     let Ke = null;
+     async function ke() {
+       return Ke || (Ke = async function() {
+         const ee = Qe.c.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
+         ee instanceof OffscreenCanvas && Fe.d.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
+         const {
+           ThinEngine: Me
+         } = await Promise.resolve().then((() => Pe(42864)));
+ ... (109 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L28-L29` → after: `L1072-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1072-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/645.js#L1072-L1075) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/645.js#L28-L29)

```diff
-       name: hx,
-       shader: cx
+       DumpData: Re,
+       DumpDataAsync: Oe,
+       DumpFramebuffer: me,
+       Dispose: ue
```

#### 8. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L31-L38` → after: `L1077-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1077-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/645.js#L1077-L1091) · [Before (L31-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/645.js#L31-L38)

```diff
-     var tx = Ox(55255),
-       Sx = Ox(55262),
-       Dx = Ox(55266),
-       ox = Ox(55467),
-       ix = Ox(55469),
-       Xx = Ox(55477),
-       Ix = Ox(55309),
-       jx = Ox(55278),
+     let Se = !1;
+ 
+     function re() {
+       if (Se) return;
+       Se = !0;
+       Ee.f.DumpData = Re, Ee.f.DumpDataAsync = Oe, Ee.f.DumpFramebuffer = me
+     }
+   },
+   55475: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => ie,
+       f: () => de,
+       h: () => me
+     });
+     var Be = Pe(43489),
```

#### 9. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L40-L87` → after: `L1093-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1093-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/645.js#L1093-L1367) · [Before (L40-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/645.js#L40-L87)

```diff
-       Ax = Ox(55491),
-       fx = Ox(55496),
-       Tx = Ox(55498);
-     const ax = "lightsFragmentFunctions",
-       Px = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
-     rx.d.IncludesShadersStore[ax] || (rx.d.IncludesShadersStore[ax] = Px);
-     const zx = {
-       name: ax,
-       shader: Px
-     };
-     var Wx = Ox(55503),
-       Yx = Ox(55506);
-     const Fx = "fresnelFunction",
-       ux = "#ifdef FRESNEL\nfloat computeFresnelTerm(vec3 viewDirection,vec3 worldNormal,float bias,float power)\n{float fresnelTerm=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
-     rx.d.IncludesShadersStore[Fx] || (rx.d.IncludesShadersStore[Fx] = ux);
-     const dx = {
- ... (32 more removed lines; see GitHub link above)
+       Ee = Pe(43010),
+       Ne = Pe(55465),
+       Qe = Pe(43032),
+       Fe = Pe(55490),
+       ge = Pe(43017);
+     class Ue extends Ne.e {
+       getClassName() {
+         return "PassPostProcess"
+       }
+       constructor(ee, Me) {
+         let Pe = arguments.length > 4 ? arguments[4] : void 0;
+         const Be = {
+           size: "number" === typeof Me ? Me : void 0,
+           camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           samplingMode: arguments.length > 3 ? arguments[3] : void 0,
+           engine: Pe,
+ ... (259 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/645.js` (Changed code · before: `L89-L90` → after: `L1369-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-53345faade7f7cec0fd995cc8d409a8a0338b0b10952ebfb552c49d4965a3ae9) · [After (L1369-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/645.js#L1369-L2018) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/645.js#L89-L90)

```diff
-       name: Cx,
-       shader: kx
+       CreateResizedCopy: function(ee, Me, Pe) {
+         let Ee = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         const Ne = ee.oW(),
+           Qe = Ne.xd(),
+           Fe = new fe.e("resized" + ee.name, {
+             width: Me,
+             height: Pe
+           }, Ne, !ee.noMipmap, !0, ee._texture.type, !1, ee.samplingMode, !1);
+         Fe.wrapU = ee.wrapU, Fe.wrapV = ee.wrapV, Fe.uOffset = ee.uOffset, Fe.vOffset = ee.vOffset, Fe.uScale = ee.uScale, Fe.vScale = ee.vScale, Fe.uAng = ee.uAng, Fe.vAng = ee.vAng, Fe.wAng = ee.wAng, Fe.coordinatesIndex = ee.coordinatesIndex, Fe.level = ee.level, Fe.anisotropi … [truncated]
+         const ge = new Ue("pass", 1, null, Ee ? Be.d.BILINEAR_SAMPLINGMODE : Be.d.NEAREST_SAMPLINGMODE, Qe, !1, 0);
+         return ge.externalTextureSamplerBinding = !0, ge.onEffectCreatedObservable.addOnce((Me => {
+           Me.executeWhenCompiled((() => {
+             ge.onApply = function(Me) {
+               Me.setTexture("textureSampler", ee)
+             };
+             const Me = Fe.renderTarget;
+ ... (634 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/646.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/646.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d)

#### 1. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/646.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/646.js#L4-L6)

```diff
-   55552: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
+   55507: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       _HDRTextureLoader: () => Ue
```

#### 2. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/646.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/646.js#L8-L14)

```diff
-     var rx = Ox(42569);
-     const Kx = "clipPlaneFragment",
-       hx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+     var Be = Pe(39549);
+     class fe {
+       static ConvertPanoramaToCubemap(ee, Me, Pe, Be) {
+         let fe, Ee = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Ne = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!ee) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (ee.length != Me * Pe * 3) {
+           if (ee.length != Me * Pe * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           fe = 4
+         } else fe = 3;
+         return {
+           front: this.CreateCubemapTexture(Be, this.FACE_FRONT, ee, Me, Pe, Ee, Ne, fe),
+           back: this.CreateCubemapTexture(Be, this.FACE_BACK, ee, Me, Pe, Ee, Ne, fe),
+           left: this.CreateCubemapTexture(Be, this.FACE_LEFT, ee, Me, Pe, Ee, Ne, fe),
+           right: this.CreateCubemapTexture(Be, this.FACE_RIGHT, ee, Me, Pe, Ee, Ne, fe),
+           up: this.CreateCubemapTexture(Be, this.FACE_UP, ee, Me, Pe, Ee, Ne, fe),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/646.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/646.js#L16-L27)

```diff
-   },
-   55541: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "clipPlaneFragmentDeclaration",
-       hx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+ 
+     function Ee(ee, Me, Pe, Be, fe, Ee) {
+       fe > 0 ? (fe = function(ee, Me) {
+         return Me > 1023 ? ee * Math.pow(2, 1023) * Math.pow(2, Me - 1023) : Me < -1074 ? ee * Math.pow(2, -1074) * Math.pow(2, Me + 1074) : ee * Math.pow(2, Me)
+       }(1, fe - 136), ee[Ee + 0] = Me * fe, ee[Ee + 1] = Pe * fe, ee[Ee + 2] = Be * fe) : (ee[Ee + 0] = 0, ee[Ee + 1] = 0, ee[Ee + 2] = 0)
```

#### 4. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L29-L40` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/646.js#L82-L86) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/646.js#L29-L40)

```diff
-   },
-   55588: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "fogFragment",
-       hx = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+ 
+     function Ne(ee, Me) {
+       let Pe, Be = "";
+       for (let fe = Me; fe < ee.length - Me && (Pe = String.fromCharCode(ee[fe]), "\n" != Pe); fe++) Be += Pe;
+       return Be
```

#### 5. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L42-L53` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/646.js#L88-L109) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/646.js#L42-L53)

```diff
-   },
-   55547: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "fogFragmentDeclaration",
-       hx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+ 
+     function Qe(ee) {
+       let Me = Ne(ee, 0);
+       if ("#" != Me[0] || "?" != Me[1]) throw "Bad HDR Format.";
+       let Pe = !1,
+         Be = !1,
+         fe = 0;
+       do {
+         fe += Me.length + 1, Me = Ne(ee, fe), "FORMAT=32-bit_rle_rgbe" == Me ? Be = !0 : 0 == Me.length && (Pe = !0)
+       } while (!Pe);
+       if (!Be) throw "HDR Bad header format, unsupported FORMAT";
+       fe += Me.length + 1, Me = Ne(ee, fe);
+       const Ee = /^-Y (.*) \+X (.*)$/g.exec(Me);
+       if (!Ee || Ee.length < 3) throw "HDR Bad header format, no size";
+       const Qe = parseInt(Ee[2]),
+         Fe = parseInt(Ee[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L55-L66` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L111-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/646.js#L111-L137) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/646.js#L55-L66)

```diff
-   },
-   55278: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "helperFunctions",
-       hx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+ 
+     function Fe(ee, Me) {
+       return function(ee, Me) {
+         let Pe = Me.height;
+         const Be = Me.width;
+         let fe, Ne, Qe, Fe, Ue, Ke, ke, ie, de = Me.dataPosition;
+         const me = new ArrayBuffer(4 * Be),
+           Oe = new Uint8Array(me),
+           Re = new ArrayBuffer(Me.width * Me.height * 4 * 3),
+           ue = new Float32Array(Re);
+         for (; Pe > 0;) {
+           if (fe = ee[de++], Ne = ee[de++], Qe = ee[de++], Fe = ee[de++], 2 != fe || 2 != Ne || 128 & Qe || Me.width < 8 || Me.width > 32767) return ge(ee, Me);
+           if ((Qe << 8 | Fe) != Be) throw "HDR Bad header format, wrong scan line width";
+           for (Ke = 0, ie = 0; ie < 4; ie++)
+             for (ke = (ie + 1) * Be; Ke < ke;)
+               if (fe = ee[de++], Ne = ee[de++], fe > 128) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L68-L79` → after: `L139-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/646.js#L139-L150) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/646.js#L68-L79)

```diff
-   },
-   55518: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "imageProcessingDeclaration",
-       hx = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
+ 
+     function ge(ee, Me) {
+       let Pe = Me.height;
+       const Be = Me.width;
+       let fe, Ne, Qe, Fe, ge, Ue = Me.dataPosition;
+       const Ke = new ArrayBuffer(Me.width * Me.height * 4 * 3),
+         ke = new Float32Array(Ke);
+       for (; Pe > 0;) {
+         for (ge = 0; ge < Me.width; ge++) fe = ee[Ue++], Ne = ee[Ue++], Qe = ee[Ue++], Fe = ee[Ue++], Ee(ke, fe, Ne, Qe, Fe, (Me.height - Pe) * Be * 3 + 3 * ge);
+         Pe--
+       }
+       return ke
```

#### 8. `bundles/bloxd.io/chunks/js/646.js` (Changed code · before: `L81-L145` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920dR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bdd74841b432184cd05a17aceb8dd241208b2a770808e6665cc5de369028920d) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/646.js#L152-L171) · [Before (L81-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/646.js#L81-L145)

```diff
-   },
-   55523: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "imageProcessingFunctions",
-       hx = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   55360: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
- ... (49 more removed lines; see GitHub link above)
+     fe.FACE_LEFT = [new Be.v(-1, -1, -1), new Be.v(1, -1, -1), new Be.v(-1, 1, -1), new Be.v(1, 1, -1)], fe.FACE_RIGHT = [new Be.v(1, -1, 1), new Be.v(-1, -1, 1), new Be.v(1, 1, 1), new Be.v(-1, 1, 1)], fe.FACE_FRONT = [new Be.v(1, -1, -1), new Be.v(1, -1, 1), new Be.v(1, 1, -1), … [truncated]
+     class Ue {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(ee, Me, Pe) {
+         const Be = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
+           fe = Qe(Be),
+           Ee = Fe(Be, fe),
+           Ne = fe.width * fe.height,
+           ge = new Float32Array(4 * Ne);
+         for (let Qe = 0; Qe < Ne; Qe += 1) ge[4 * Qe] = Ee[3 * Qe], ge[4 * Qe + 1] = Ee[3 * Qe + 1], ge[4 * Qe + 2] = Ee[3 * Qe + 2], ge[4 * Qe + 3] = 1;
+         Pe(fe.width, fe.height, Me.generateMipMaps, !1, (() => {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/647.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/647.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe)

#### 1. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L4` → after: `L4-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L4-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/647.js#L4-L394) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/647.js#L4)

```diff
-   55552: (xx, Hx, Ox) => {
+   55514: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       _KTXTextureLoader: () => de
+     });
+     var Be = Pe(41287);
+     class fe {
+       constructor(ee, Me) {
+         if (this.data = ee, this.isInvalid = !1, !fe.IsValid(ee)) return this.isInvalid = !0, void Be.d.Error("texture missing KTX identifier");
+         const Pe = Uint32Array.BYTES_PER_ELEMENT,
+           Ee = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Pe),
+           Ne = 67305985 === Ee.getUint32(0, !0);
+         return this.glType = Ee.getUint32(1 * Pe, Ne), this.glTypeSize = Ee.getUint32(2 * Pe, Ne), this.glFormat = Ee.getUint32(3 * Pe, Ne), this.glInternalFormat = Ee.getUint32(4 * Pe, Ne), this.glBaseInternalFormat = Ee.getUint32(5 * Pe, Ne), this.pixelWidth = Ee.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(ee, Me) {
+         switch (this.loadType) {
+           case fe.COMPRESSED_2D:
+ ... (375 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/647.js` (Changed code · before: `L8-L121` → after: `L398-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32feR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5fa964e6114cf4d27c62b1a9adb2f41a68b7452bbd3c62ff3fa13b7495bd32fe) · [After (L398-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/647.js#L398-L457) · [Before (L8-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/647.js#L8-L121)

```diff
-     var rx = Ox(42569);
-     const Kx = "clipPlaneFragment",
-       hx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   55541: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "clipPlaneFragmentDeclaration",
-       hx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (98 more removed lines; see GitHub link above)
+     class Be {
+       constructor(ee) {
+         this._pendingActions = new Array, this._workerInfos = ee.map((ee => ({
+           workerPromise: Promise.resolve(ee),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const ee of this._workerInfos) ee.workerPromise.then((ee => {
+           ee.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(ee) {
+         this._executeOnIdleWorker(ee) || this._pendingActions.push(ee)
+       }
+ ... (44 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/648.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/648.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd)

#### 1. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/648.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/648.js#L4-L6)

```diff
-   55278: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx
+   55525: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       _TGATextureLoader: () => Qe
```

#### 2. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/648.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/648.js#L8-L11)

```diff
-     var rx = Ox(42569);
-     const Kx = "helperFunctions",
-       hx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
+     var Be = Pe(41287);
+ 
+     function fe(ee) {
+       let Me = 0;
+       return {
+         id_length: ee[Me++],
+         colormap_type: ee[Me++],
+         image_type: ee[Me++],
+         colormap_index: ee[Me++] | ee[Me++] << 8,
+         colormap_length: ee[Me++] | ee[Me++] << 8,
+         colormap_size: ee[Me++],
+         origin: [ee[Me++] | ee[Me++] << 8, ee[Me++] | ee[Me++] << 8],
+         width: ee[Me++] | ee[Me++] << 8,
+         height: ee[Me++] | ee[Me++] << 8,
+         pixel_size: ee[Me++],
+         flags: ee[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/648.js` (Changed code · before: `L13-L30` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483ddR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dcd3bf7af9ec6c97e380d703ab1c5e45f02e949c2a490df9967a9c6da9b483dd) · [After (L88-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/648.js#L88-L171) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/648.js#L13-L30)

```diff
-       name: Kx,
-       shader: hx
-     }
-   },
-   65611: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       rgbdDecodePixelShader: () => tx
-     });
-     var rx = Ox(42569),
-       Kx = Ox(55278);
-     const hx = "rgbdDecodePixelShader",
-       cx = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     rx.d.ShadersStore[hx] || (rx.d.ShadersStore[hx] = cx);
-     const Jx = [Kx.b];
-     for (const Sx of Jx) rx.d.IncludesShadersStore[Sx.name] || (rx.d.IncludesShadersStore[Sx.name] = Sx.shader);
-     const tx = {
- ... (2 more removed lines; see GitHub link above)
+       GetTGAHeader: fe,
+       UploadContent: Ee,
+       _getImageData8bits: function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
+         const ge = Pe,
+           Ue = Me,
+           Ke = ee.width,
+           ke = ee.height;
+         let ie, de, me, Oe = 0;
+         const Re = new Uint8Array(Ke * ke * 4);
+         for (me = Be; me !== Ee; me += fe)
+           for (de = Ne; de !== Fe; de += Qe, Oe++) ie = ge[Oe], Re[4 * (de + Ke * me) + 3] = 255, Re[4 * (de + Ke * me) + 2] = Ue[3 * ie + 0], Re[4 * (de + Ke * me) + 1] = Ue[3 * ie + 1], Re[4 * (de + Ke * me) + 0] = Ue[3 * ie + 2];
+         return Re
+       },
+       _getImageData16bits: function(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
+         const ge = Pe,
+           Ue = ee.width,
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/649.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/649.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007)

#### 1. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/649.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/649.js#L4-L6)

```diff
-   55278: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx
+   55530: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       ReadExrDataAsync: () => KM,
+       _ExrTextureLoader: () => UM
```

#### 2. `bundles/bloxd.io/chunks/js/649.js` (Changed code · before: `L8-L30` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-82e3ec85b2abfc4f026fc18369ac9b0de73953379b716a9c58e33e336d83d007) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/649.js#L9-L771) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/649.js#L8-L30)

```diff
-     var rx = Ox(42569);
-     const Kx = "helperFunctions",
-       hx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   65618: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       rgbdEncodePixelShader: () => tx
-     });
-     var rx = Ox(42569),
-       Kx = Ox(55278);
-     const hx = "rgbdEncodePixelShader",
- ... (7 more removed lines; see GitHub link above)
+     var Be = Pe(41287),
+       fe = Pe(39582),
+       Ee = Pe(43083);
+     const Ne = 4,
+       Qe = 4,
+       Fe = 1,
+       ge = 2,
+       Ue = 8,
+       Ke = 65536,
+       ke = Ke >> 3,
+       ie = 14,
+       de = 65537,
+       me = 1 << ie,
+       Oe = me - 1,
+       Re = 59,
+       ue = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/650.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/650.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0)

#### 1. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L4)

```diff
-   55383: (xx, Hx, Ox) => {
+   55704: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L8-L10)

```diff
-     var rx = Ox(42569);
-     const Kx = "bakedVertexAnimation",
-       hx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     var Be = Pe(42872);
+     const fe = "bumpVertex",
+       Ee = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L17)

```diff
-   55292: (xx, Hx, Ox) => {
+   55618: (ee, Me, Pe) => {
```

#### 4. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L19)

```diff
-       b: () => cx
+       d: () => Ne
```

#### 5. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L21-L23)

```diff
-     var rx = Ox(42569);
-     const Kx = "bakedVertexAnimationDeclaration",
-       hx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     var Be = Pe(42872);
+     const fe = "bumpVertexDeclaration",
+       Ee = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
```

#### 6. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L30)

```diff
-   55286: (xx, Hx, Ox) => {
+   55565: (ee, Me, Pe) => {
```

#### 7. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L32)

```diff
-       d: () => cx
+       c: () => Ne
```

#### 8. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L34-L36` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L34-L37) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L34-L36)

```diff
-     var rx = Ox(42569);
-     const Kx = "bonesDeclaration",
-       hx = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     var Be = Pe(42872);
+     Pe(55554), Pe(55560);
+     const fe = "defaultUboDeclaration",
+       Ee = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L43-L45` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L44-L46) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L43-L45)

```diff
-   55375: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
+   55538: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       defaultVertexShader: () => ce
```

#### 10. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L47-L49` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L48-L51) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L47-L49)

```diff
-     var rx = Ox(42569);
-     const Kx = "bonesVertex",
-       hx = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     var Be = Pe(42872),
+       fe = Pe(55546);
+     const Ee = "defaultVertexDeclaration",
+       Ne = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L54-L62` → after: `L56-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L56-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L56-L90) · [Before (L54-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L54-L62)

```diff
-     }
-   },
-   55417: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "clipPlaneVertex",
-       hx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     };
+     var Fe = Pe(55554),
+       ge = Pe(55560),
+       Ue = Pe(55565),
+       Ke = Pe(55569),
+       ke = Pe(55577),
+       ie = Pe(55583),
+       de = Pe(55589),
+       me = Pe(55597),
+       Oe = Pe(55600),
+       Re = Pe(55606),
+       ue = Pe(55614),
+       Ze = Pe(55618),
+       Se = Pe(55624),
+       re = Pe(55632),
+       Ie = Pe(55641),
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L67-L164` → after: `L95-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L95-L98) · [Before (L67-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L67-L164)

```diff
-     }
-   },
-   55327: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "clipPlaneVertexDeclaration",
-       hx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   55420: (xx, Hx, Ox) => {
- ... (82 more removed lines; see GitHub link above)
+     };
+     var He = Pe(55731);
+     const qe = "defaultVertexShader",
+       ze = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/650.js` (Changed code · before: `L166` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-827d871e5f715516e4550b78cafa1e38745e7aba88fb888c200d0943c845a4c0) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/650.js#L100) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/650.js#L166)

```diff
-     const Ax = [Kx.d, hx.b, cx.e, Jx.c, tx.b, Sx.e, Dx.d, ox.c, ix.c, Xx.c, Ix.d];
+     const pe = [fe.d, Qe, Fe.e, ge.b, Ue.c, Ke.d, ke.d, ie.c, de.c, me.b, Oe.b, Re.b, ue.b, Ze.d, Se.c, re.d, Ie.e, De.c, be.d, ve.d, ne.c, Ae.b, ae.c, oe.c, we.b, Je.e, Xe.c, le.c, Ge.c, Ve.c, ye.b, Le.d, Ce.e, We.c, xe, He.d];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/651.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/651.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada)

#### 1. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L4-L8` → after: `L4-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L4-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/651.js#L4-L138) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/651.js#L4-L8)

```diff
-   55298: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx
-     });
-     var rx = Ox(42569);
+   55685: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "bakedVertexAnimation",
+       Ee = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55589: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne
+ ... (119 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L17-L21` → after: `L147-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L147-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/651.js#L147-L151) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/651.js#L17-L21)

```diff
-   55373: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
-     });
-     var rx = Ox(42569);
+   55669: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne
+     });
+     var Be = Pe(42872);
```

#### 3. `bundles/bloxd.io/chunks/js/651.js` (Changed code · before: `L30-L41` → after: `L160-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cadaR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59559c2830e2d94c1901f43a68e5c33d0edb80000aea5ca299aad4896f12cada) · [After (L160-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/651.js#L160-L401) · [Before (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/651.js#L30-L41)

```diff
-   66108: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       greasedLineVertexShader: () => Sx
-     });
-     var rx = Ox(42569),
-       Kx = Ox(55298),
-       hx = Ox(55373);
-     const cx = "greasedLineVertexShader",
-       Jx = "precision highp float;\n#include<instancesDeclaration>\nattribute float grl_widths;\n#ifdef GREASED_LINE_USE_OFFSETS\nattribute vec3 grl_offsets;\n#endif\nattribute float grl_colorPointers;attribute vec3 position;uniform mat4 viewProjection;uniform mat4 projection;var … [truncated]
-     rx.d.ShadersStore[cx] || (rx.d.ShadersStore[cx] = Jx);
-     const tx = [Kx.b, hx.e];
-     for (const Dx of tx) rx.d.IncludesShadersStore[Dx.name] || (rx.d.IncludesShadersStore[Dx.name] = Dx.shader);
+   55641: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "lightVxFragmentDeclaration",
+       Ee = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55643: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne
+ ... (226 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/652.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/652.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e)

#### 1. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L4)

```diff
-   55410: (xx, Hx, Ox) => {
+   55744: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L6` → after: `L6-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L6-L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L6)

```diff
-       d: () => cx
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "decalFragmentDeclaration",
+       Ee = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55877: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
```

#### 3. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L8-L10` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L21-L23) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L8-L10)

```diff
-     var rx = Ox(42569);
-     const Kx = "bumpVertex",
-       hx = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tang … [truncated]
+     var Be = Pe(42872);
+     const fe = "depthPrePass",
+       Ee = "#ifdef DEPTHPREPASS\ngl_FragColor=vec4(0.,0.,0.,1.0);return;\n#endif\n";
```

#### 4. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L17` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L30) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L17)

```diff
-   55322: (xx, Hx, Ox) => {
+   55765: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L21-L23` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L34-L36) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L21-L23)

```diff
-     var rx = Ox(42569);
-     const Kx = "bumpVertexDeclaration",
-       hx = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+     var Be = Pe(42872);
+     const fe = "lightFragmentDeclaration",
+       Ee = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L30` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L43) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L30)

```diff
-   65735: (xx, Hx, Ox) => {
+   55773: (ee, Me, Pe) => {
```

#### 7. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L32` → after: `L45-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L45-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L45-L110) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L32)

```diff
-       d: () => cx
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "lightUboDeclaration",
+       Ee = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55782: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+ ... (50 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L34-L36` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L112-L114) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L34-L36)

```diff
-     var rx = Ox(42569);
-     const Kx = "harmonicsFunctions",
-       hx = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     var Be = Pe(42872);
+     const fe = "oitFragment",
+       Ee = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L43` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L121) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L43)

```diff
-   65727: (xx, Hx, Ox) => {
+   55806: (ee, Me, Pe) => {
```

#### 10. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L47-L49` → after: `L125-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L125-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L125-L140) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L47-L49)

```diff
-     var rx = Ox(42569);
-     const Kx = "pbrBRDFFunctions",
-       hx = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     var Be = Pe(42872);
+     const fe = "reflectionFunction",
+       Ee = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55801: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "samplerFragmentDeclaration",
+       Ee = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L56` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L147) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L56)

```diff
-   65723: (xx, Hx, Ox) => {
+   55554: (ee, Me, Pe) => {
```

#### 12. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L60-L63` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L151-L153) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L60-L63)

```diff
-     var rx = Ox(42569);
-     Ox(55255), Ox(55262);
-     const Kx = "pbrUboDeclaration",
-       hx = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     var Be = Pe(42872);
+     const fe = "sceneUboDeclaration",
+       Ee = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
```

#### 13. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L70-L72` → after: `L160-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L160-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L160-L162) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L70-L72)

```diff
-   65714: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       pbrVertexShader: () => Zx
+   55794: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ne
```

#### 14. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L74-L77` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L164-L166) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L74-L77)

```diff
-     var rx = Ox(42569),
-       Kx = Ox(55253);
-     const hx = "pbrVertexDeclaration",
-       cx = "uniform mat4 view;uniform mat4 viewProjection;uniform vec4 vEyePosition;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif\n#ifdef ALBEDO\nuniform mat4 albedoMatrix;uniform vec2 vAlbedoInfos;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBase … [truncated]
+     var Be = Pe(42872);
+     const fe = "shadowsFragmentFunctions",
+       Ee = "#ifdef SHADOWS\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\n#ifndef SHADOWFLOAT\nfloat unpack(vec4 color)\n{const vec4 bit_shift=vec4(1.0/(255 … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/652.js` (Changed code · before: `L82-L122` → after: `L171-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909eR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-44a907041954c4d032427a827a383b38ebe896aa4eef1993fdf110923c4d909e) · [After (L171-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/652.js#L171-L180) · [Before (L82-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/652.js#L82-L122)

```diff
-     };
-     var tx = Ox(55255),
-       Sx = Ox(55262),
-       Dx = Ox(65723),
-       ox = Ox(55272),
-       ix = Ox(55309),
-       Xx = Ox(55278),
-       Ix = Ox(65727),
-       jx = Ox(55286),
-       Nx = Ox(55292),
-       Ax = Ox(55298),
-       fx = Ox(55307),
-       Tx = Ox(55317),
-       ax = Ox(65735),
-       Px = Ox(55322),
-       zx = Ox(55327),
- ... (25 more removed lines; see GitHub link above)
+     }
+   },
+   55823: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "textureRepetitionFunctions",
+       Ee = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/653.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/653.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29)

#### 1. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L4)

```diff
-   55417: (xx, Hx, Ox) => {
+   55863: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "bumpFragment",
+       Ee = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55841: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L8-L10` → after: `L21-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L21-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L21-L89) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L8-L10)

```diff
-     var rx = Ox(42569);
-     const Kx = "clipPlaneVertex",
-       hx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Be = Pe(42872);
+     Pe(55801);
+     const fe = "bumpFragmentFunctions",
+       Ee = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55832: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "bumpFragmentMainFunctions",
+ ... (53 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L17` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L96) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L17)

```diff
-   55327: (xx, Hx, Ox) => {
+   66465: (ee, Me, Pe) => {
```

#### 4. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L21-L23` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L100-L102) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L21-L23)

```diff
-     var rx = Ox(42569);
-     const Kx = "clipPlaneVertexDeclaration",
-       hx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     var Be = Pe(42872);
+     const fe = "openpbrDielectricReflectance",
+       Ee = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L30` → after: `L109-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L109-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L109-L122) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L30)

```diff
-   55420: (xx, Hx, Ox) => {
+   66473: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "openpbrGeometryInfo",
+       Ee = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   66478: (ee, Me, Pe) => {
```

#### 6. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L34-L36` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L126-L128) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L34-L36)

```diff
-     var rx = Ox(42569);
-     const Kx = "fogVertex",
-       hx = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     var Be = Pe(42872);
+     const fe = "openpbrIblFunctions",
+       Ee = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L43` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L135) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L43)

```diff
-   55329: (xx, Hx, Ox) => {
+   66487: (ee, Me, Pe) => {
```

#### 8. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L47-L49` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L139-L141) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L47-L49)

```diff
-     var rx = Ox(42569);
-     const Kx = "fogVertexDeclaration",
-       hx = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     var Be = Pe(42872);
+     const fe = "openpbrSubsurfaceLayerData",
+       Ee = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L56` → after: `L148-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L148-L161) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L56)

```diff
-   55360: (xx, Hx, Ox) => {
+   66480: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "openpbrTransmissionLayerData",
+       Ee = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   66249: (ee, Me, Pe) => {
```

#### 10. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L60-L62` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L165-L167) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L60-L62)

```diff
-     var rx = Ox(42569);
-     const Kx = "logDepthDeclaration",
-       hx = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     var Be = Pe(42872);
+     const fe = "pbrBRDFFunctions",
+       Ee = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L69` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L174) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L69)

```diff
-   55446: (xx, Hx, Ox) => {
+   66274: (ee, Me, Pe) => {
```

#### 12. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L73-L75` → after: `L178-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L178-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L178-L193) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L73-L75)

```diff
-     var rx = Ox(42569);
-     const Kx = "logDepthVertex",
-       hx = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     var Be = Pe(42872);
+     const fe = "pbrFragmentReflectionDeclaration",
+       Ee = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   66318: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "pbrIBLFunctions",
+       Ee = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L82` → after: `L200-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L200-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L200-L252) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L82)

```diff
-   65530: (xx, Hx, Ox) => {
+   55806: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "reflectionFunction",
+       Ee = "vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)\n{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return  … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55801: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne
+ ... (37 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L84-L94` → after: `L254-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L254-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L254-L284) · [Before (L84-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L84-L94)

```diff
-       particlesVertexShader: () => Xx
-     });
-     var rx = Ox(42569),
-       Kx = Ox(55327),
-       hx = Ox(55329),
-       cx = Ox(55360),
-       Jx = Ox(55417),
-       tx = Ox(55420),
-       Sx = Ox(55446);
-     const Dx = "particlesVertexShader",
-       ox = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+       geometryPixelShader: () => oe
+     });
+     var Be = Pe(42872),
+       fe = Pe(55749),
+       Ee = Pe(55847);
+     const Ne = "mrtFragmentDeclaration",
+       Qe = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#ifdef MESH_BLEND_TAG\n#if {X}>0\n#if MESH_BLEND_TAG_INDEX==0\nlayout(location=0) out highp uvec4 meshBlendTagOutput;\n#else\nlayout(location=0) out highp vec4 glFragData0;\n#endif\n#endif\n#if {X}>1\n#if MESH … [truncated]
+     Be.d.IncludesShadersStore[Ne] || (Be.d.IncludesShadersStore[Ne] = Qe);
+     const Fe = {
+       name: Ne,
+       shader: Qe
+     };
+     var ge = Pe(55832),
+       Ue = Pe(55801),
+       Ke = Pe(55841),
+       ke = Pe(55577),
+ ... (15 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/653.js` (Changed code · before: `L96` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5679b568ce722b1d5ae0e11c47520dd485e98b0d5b66321c637d6c5ed6db9c29) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/653.js#L286) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/653.js#L96)

```diff
-     const ix = [Kx.e, hx.c, cx.c, Jx.c, tx.c, Sx.d];
+     const ae = [fe.e, Ee.d, Fe, ge.b, Ue.c, Ke.c, ke.d, ie.d, de.b, me.e, Oe.c, Re.e, ue.e, Ze.e, Se.b, re.c, Ie.d, De.e, be.c, ve.d];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/654.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/654.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9)

#### 1. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L4-L8` → after: `L4-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L4-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/654.js#L4-L73) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/654.js#L4-L8)

```diff
-   55417: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
+   55685: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "bakedVertexAnimation",
+       Ee = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55589: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne
+ ... (54 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L17-L21` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/654.js#L82-L86) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/654.js#L17-L21)

```diff
-   55327: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
-     });
-     var rx = Ox(42569);
+   55624: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne
+     });
+     var Be = Pe(42872);
```

#### 3. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L30-L69` → after: `L95-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L95-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/654.js#L95-L147) · [Before (L30-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/654.js#L30-L69)

```diff
-   55420: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "fogVertex",
-       hx = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   55329: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
- ... (24 more removed lines; see GitHub link above)
+   66254: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "harmonicsFunctions",
+       Ee = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55597: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ne
+ ... (37 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L73-L82` → after: `L151-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L151-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/654.js#L151-L199) · [Before (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/654.js#L73-L82)

```diff
-     var rx = Ox(42569);
-     const Kx = "logDepthVertex",
-       hx = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   65543: (xx, Hx, Ox) => {
+     var Be = Pe(42872);
+     const fe = "morphTargetsVertexDeclaration",
+       Ee = "#ifdef MORPHTARGETS\n#ifndef MORPHTARGETS_TEXTURE\n#ifdef MORPHTARGETS_POSITION\nattribute vec3 position{X};\n#endif\n#ifdef MORPHTARGETS_NORMAL\nattribute vec3 normal{X};\n#endif\n#ifdef MORPHTARGETS_TANGENT\nattribute vec3 tangent{X};\n#endif\n#ifdef MORPHTARGETS_UV … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55661: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "morphTargetsVertexGlobal",
+       Ee = "#ifdef MORPHTARGETS\n#ifdef MORPHTARGETS_TEXTURE\nfloat vertexID;\n#endif\n#endif\n";
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L84-L94` → after: `L201-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L201-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/654.js#L201-L234) · [Before (L84-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/654.js#L84-L94)

```diff
-       skyVertexShader: () => Xx
-     });
-     var rx = Ox(42569),
-       Kx = Ox(55360),
-       hx = Ox(55327),
-       cx = Ox(55329),
-       Jx = Ox(55417),
-       tx = Ox(55446),
-       Sx = Ox(55420);
-     const Dx = "skyVertexShader",
-       ox = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+       geometryVertexShader: () => ae
+     });
+     var Be = Pe(42872),
+       fe = Pe(55583),
+       Ee = Pe(55589),
+       Ne = Pe(55648),
+       Qe = Pe(55652),
+       Fe = Pe(55597);
+     const ge = "geometryVertexDeclaration",
+       Ue = "uniform mat4 viewProjection;uniform mat4 view;";
+     Be.d.IncludesShadersStore[ge] || (Be.d.IncludesShadersStore[ge] = Ue);
+     const Ke = {
+       name: ge,
+       shader: Ue
+     };
+     var ke = Pe(55554);
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/654.js` (Changed code · before: `L96` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-54873b3c92f760544c3ad5baa619b73ddaff25ca5b8e5562cbb933b7b6bebce9) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/654.js#L236) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/654.js#L96)

```diff
-     const ix = [Kx.c, hx.e, cx.c, Jx.c, tx.d, Sx.c];
+     const Ae = [fe.c, Ee.c, Ne.d, Qe.d, Fe.b, Ke, ke.e, me, Oe.c, Re.e, ue.b, Ze.c, Se.c, re.b, Ie.e, De.b, be.c];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/655.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/655.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422)

#### 1. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/655.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/655.js#L4)

```diff
-   55558: (xx, Hx, Ox) => {
+   55565: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/655.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/655.js#L6)

```diff
-       b: () => cx
+       c: () => Ne
```

#### 3. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L8-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/655.js#L8-L11) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/655.js#L8-L10)

```diff
-     var rx = Ox(42569);
-     const Kx = "bumpFragment",
-       hx = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     var Be = Pe(42872);
+     Pe(55554), Pe(55560);
+     const fe = "defaultUboDeclaration",
+       Ee = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L17-L19` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/655.js#L18-L20) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/655.js#L17-L19)

```diff
-   55536: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
+   55737: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       defaultPixelShader: () => te
```

#### 5. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L21-L24` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/655.js#L22-L25) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/655.js#L21-L24)

```diff
-     var rx = Ox(42569);
-     Ox(55506);
-     const Kx = "bumpFragmentFunctions",
-       hx = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     var Be = Pe(42872),
+       fe = Pe(55744);
+     const Ee = "defaultFragmentDeclaration",
+       Ne = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L29-L37` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/655.js#L30-L44) · [Before (L29-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/655.js#L29-L37)

```diff
-     }
-   },
-   55534: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "bumpFragmentMainFunctions",
-       hx = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     };
+     var Fe = Pe(55554),
+       ge = Pe(55560),
+       Ue = Pe(55565),
+       Ke = Pe(55749),
+       ke = Pe(55754),
+       ie = Pe(55763),
+       de = Pe(55606),
+       me = Pe(55577),
+       Oe = Pe(55765),
+       Re = Pe(55773),
+       ue = Pe(55782),
+       Ze = Pe(55791);
+     const Se = "lightsFragmentFunctions",
+       re = "struct lightingInfo\n{vec3 diffuse;\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef NDOTL\nfloat ndl;\n#endif\n};lightingInfo computeLighting(vec3 viewDirectionW,vec3 vNormal,vec4 lightData,vec3 diffuseColor,vec3 specularColor,float range,float glossiness) {light … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L42-L50` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/655.js#L49-L53) · [Before (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/655.js#L42-L50)

```diff
-     }
-   },
-   55498: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "clusteredLightingFunctions",
-       hx = "struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};\n#define inline\nClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(\ntexelFetch(lightDataTexture,ivec2( … [truncated]
+     };
+     var De = Pe(55794),
+       be = Pe(55801);
+     const ve = "fresnelFunction",
+       ne = "#ifdef FRESNEL\nfloat computeFresnelTerm(vec3 viewDirection,vec3 worldNormal,float bias,float power)\n{float fresnelTerm=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
```

#### 8. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L55-L63` → after: `L58-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L58-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/655.js#L58-L72) · [Before (L55-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/655.js#L55-L63)

```diff
-     }
-   },
-   55564: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "decalFragment",
-       hx = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
+     };
+     var ae = Pe(55806),
+       oe = Pe(55812),
+       we = Pe(55815),
+       Je = Pe(55823),
+       Xe = Pe(55832),
+       le = Pe(55841),
+       Ge = Pe(55847),
+       Ve = Pe(55659),
+       ye = Pe(55852),
+       Le = Pe(55859),
+       Ce = Pe(55863),
+       We = Pe(55870);
+     const Ye = "defaultFragmentAlpha",
+       Te = "#ifdef OPACITY\nvec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);\n#ifdef OPACITYRGB\nopacityMap.rgb=opacityMap.rgb*vec3(0.3,0.59,0.11);alpha*=(opacityMap.x+opacityMap.y+opacityMap.z)* vOpacityInfos.y;\n#else\nalpha*=opacityMap.a*vOpacityInfos.y;\n#endif\n#en … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/655.js` (Changed code · before: `L68-L77` → after: `L77-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c48248f20d093fd4f735ad9a623a3a40acb4613298acb191ebc2c295bb72c422) · [After (L77-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/655.js#L77-L87) · [Before (L68-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/655.js#L68-L77)

```diff
-     }
-   },
-   55579: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "lightFragment",
-       hx = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvec4 diffuse{X}=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X}) && defined(CLUST … [truncated]
-     rx.d.IncludesShadersStore[Kx] || (rx.d.IncludesShadersStore[Kx] = hx);
+     };
+     var He = Pe(55877),
+       qe = Pe(55886),
+       ze = Pe(55889),
+       pe = Pe(55897),
+       ce = Pe(55900);
+     const je = "defaultPixelShader",
+       se = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
+     Be.d.ShadersStore[je] || (Be.d.ShadersStore[je] = se);
+     const he = [fe.e, Qe, Fe.e, ge.b, Ue.c, Ke.e, ke.b, ie.b, de.b, me.d, Oe.c, Re.e, ue.e, Ze.e, Ie, De.d, be.c, Ae, ae.e, oe.e, we.c, Je.e, Xe.b, le.c, Ge.d, Ve.c, ye.d, Le.d, Ce.e, We.c, xe, He.e, qe.b, ze.e, pe.e, ce.e];
+     for (const eM of he) Be.d.IncludesShadersStore[eM.name] || (Be.d.IncludesShadersStore[eM.name] = eM.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/656.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/656.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719)

#### 1. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L4)

```diff
-   55552: (xx, Hx, Ox) => {
+   55859: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L6)

```diff
-       c: () => cx
+       d: () => Ne
```

#### 3. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L8)

```diff
-     var rx = Ox(42569);
+     var Be = Pe(42872);
```

#### 4. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L17)

```diff
-   55541: (xx, Hx, Ox) => {
+   55847: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L19)

```diff
-       c: () => cx
+       d: () => Ne
```

#### 6. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L21)

```diff
-     var rx = Ox(42569);
+     var Be = Pe(42872);
```

#### 7. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L30)

```diff
-   55588: (xx, Hx, Ox) => {
+   55897: (ee, Me, Pe) => {
```

#### 8. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L32)

```diff
-       b: () => cx
+       e: () => Ne
```

#### 9. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L34)

```diff
-     var rx = Ox(42569);
+     var Be = Pe(42872);
```

#### 10. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L43)

```diff
-   55547: (xx, Hx, Ox) => {
+   55852: (ee, Me, Pe) => {
```

#### 11. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L45)

```diff
-       e: () => cx
+       d: () => Ne
```

#### 12. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L47)

```diff
-     var rx = Ox(42569);
+     var Be = Pe(42872);
```

#### 13. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L56-L58` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L56-L58) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L56-L58)

```diff
-   55974: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       colorPixelShader: () => ox
+   55577: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ne
```

#### 14. `bundles/bloxd.io/chunks/js/656.js` (Changed code · before: `L60-L69` → after: `L60-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-72fb4a146b5a1720341abbb5cb26b7ad59cd46e7c98e3cbb57b3b91ca90d1719) · [After (L60-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/656.js#L60-L142) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/656.js#L60-L69)

```diff
-     var rx = Ox(42569),
-       Kx = Ox(55541),
-       hx = Ox(55547),
-       cx = Ox(55552),
-       Jx = Ox(55588);
-     const tx = "colorPixelShader",
-       Sx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
-     rx.d.ShadersStore[tx] || (rx.d.ShadersStore[tx] = Sx);
-     const Dx = [Kx.c, hx.e, cx.c, Jx.b];
-     for (const ix of Dx) rx.d.IncludesShadersStore[ix.name] || (rx.d.IncludesShadersStore[ix.name] = ix.shader);
+     var Be = Pe(42872);
+     const fe = "helperFunctions",
+       Ee = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55812: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "imageProcessingDeclaration",
+       Ee = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
+ ... (67 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/657.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/657.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1)

#### 1. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L4)

```diff
-   55758: (xx, Hx, Ox) => {
+   55859: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L8-L11)

```diff
-     var rx = Ox(42569);
-     const Kx = "bumpVertex",
-       hx = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL)\nvar tbnNormal: vec3f=normalize(normalUpdated);var tbnTangent: vec3f=normalize(tangentUpdated.xyz);var tbnBitangent: vec3f=cross(tbnNorma … [truncated]
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "clipPlaneFragment",
+       Ee = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

#### 3. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L17)

```diff
-   55667: (xx, Hx, Ox) => {
+   55847: (ee, Me, Pe) => {
```

#### 4. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L21-L24)

```diff
-     var rx = Ox(42569);
-     const Kx = "bumpVertexDeclaration",
-       hx = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "clipPlaneFragmentDeclaration",
+       Ee = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

#### 5. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L30)

```diff
-   55615: (xx, Hx, Ox) => {
+   55897: (ee, Me, Pe) => {
```

#### 6. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L32)

```diff
-       d: () => cx
+       e: () => Ne
```

#### 7. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L34-L38` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L34-L37) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L34-L38)

```diff
-     var rx = Ox(42569);
-     Ox(55604), Ox(55611);
-     const Kx = "defaultUboDeclaration",
-       hx = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "fogFragment",
+       Ee = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

#### 8. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L44` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L43) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L44)

```diff
-   55629: (xx, Hx, Ox) => {
+   55852: (ee, Me, Pe) => {
```

#### 9. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L46` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L45) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L46)

```diff
-       e: () => cx
+       d: () => Ne
```

#### 10. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L48-L51` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L47-L50) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L48-L51)

```diff
-     var rx = Ox(42569);
-     const Kx = "helperFunctions",
-       hx = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "fogFragmentDeclaration",
+       Ee = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

#### 11. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L57` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L56) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L57)

```diff
-   55604: (xx, Hx, Ox) => {
+   55577: (ee, Me, Pe) => {
```

#### 12. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L59` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L58) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L59)

```diff
-       c: () => cx
+       d: () => Ne
```

#### 13. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L61-L64` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L60-L63) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L61-L64)

```diff
-     var rx = Ox(42569);
-     const Kx = "sceneUboDeclaration",
-       hx = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "helperFunctions",
+       Ee = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

#### 14. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L70-L72` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L69-L71) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L70-L72)

```diff
-   55599: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       defaultVertexShaderWGSL: () => wx
+   55659: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne
```

#### 15. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L74-L91` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L73-L76) · [Before (L74-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L74-L91)

```diff
-     var rx = Ox(42569),
-       Kx = Ox(55604),
-       hx = Ox(55611),
-       cx = Ox(55615),
-       Jx = Ox(55621),
-       tx = Ox(55629),
-       Sx = Ox(55631),
-       Dx = Ox(55637),
-       ox = Ox(55645),
-       ix = Ox(55653),
-       Xx = Ox(55660),
-       Ix = Ox(55662),
-       jx = Ox(55667),
-       Nx = Ox(55671),
-       Ax = Ox(55679);
-     const fx = "lightVxFragmentDeclaration",
- ... (2 more removed lines; see GitHub link above)
+     var Be = Pe(42872);
+     const fe = "logDepthDeclaration",
+       Ee = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

#### 16. `bundles/bloxd.io/chunks/js/657.js` (Changed code · before: `L95-L120` → after: `L80-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c67b52182e18572886febf7109cdf4e21781135cba60b76c61d513400818adf1) · [After (L80-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/657.js#L80-L118) · [Before (L95-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/657.js#L95-L120)

```diff
-     };
-     var Px = Ox(55684),
-       zx = Ox(55693),
-       Wx = Ox(55701),
-       Yx = Ox(55710),
-       Fx = Ox(55712),
-       ux = Ox(55716),
-       dx = Ox(55723),
-       Gx = Ox(55729),
-       bx = Ox(55736),
-       Mx = Ox(55738),
-       Qx = Ox(55741),
-       mx = Ox(55744),
-       sx = Ox(55752),
-       nx = Ox(55756),
-       lx = Ox(55758),
- ... (10 more removed lines; see GitHub link above)
+     }
+   },
+   55889: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "logDepthFragment",
+       Ee = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   66074: (ee, Me, Pe) => {
+ ... (23 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/658.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/658.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43)

#### 1. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/658.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/658.js#L4)

```diff
-   55645: (xx, Hx, Ox) => {
+   55577: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/658.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/658.js#L6)

```diff
-       c: () => cx
+       d: () => Ne
```

#### 3. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/658.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/658.js#L8-L11)

```diff
-     var rx = Ox(42569);
-     const Kx = "instancesDeclaration",
-       hx = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "helperFunctions",
+       Ee = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

#### 4. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/658.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/658.js#L17-L19)

```diff
-   55736: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => cx
+   66131: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       rgbdDecodePixelShader: () => Fe
```

#### 5. `bundles/bloxd.io/chunks/js/658.js` (Changed code · before: `L21-L69` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a4994a3f64ee59caae8088f21440fcd7b8f7a764998c5252b2f26d100b240f43) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/658.js#L21-L27) · [Before (L21-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/658.js#L21-L69)

```diff
-     var rx = Ox(42569);
-     const Kx = "instancesVertex",
-       hx = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   55611: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "meshUboDeclaration",
-       hx = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
- ... (33 more removed lines; see GitHub link above)
+     var Be = Pe(42872),
+       fe = Pe(55577);
+     const Ee = "rgbdDecodePixelShader",
+       Ne = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     Be.d.ShadersStore[Ee] || (Be.d.ShadersStore[Ee] = Ne);
+     const Qe = [fe.d];
+     for (const ge of Qe) Be.d.IncludesShadersStore[ge.name] || (Be.d.IncludesShadersStore[ge.name] = ge.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/659.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/659.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d)

#### 1. `bundles/bloxd.io/chunks/js/659.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/659.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/659.js#L4)

```diff
-   55615: (xx, Hx, Ox) => {
+   55577: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/659.js` (Changed code · before: `L8-L12` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/659.js#L8-L11) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/659.js#L8-L12)

```diff
-     var rx = Ox(42569);
-     Ox(55604), Ox(55611);
-     const Kx = "defaultUboDeclaration",
-       hx = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "helperFunctions",
+       Ee = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

#### 3. `bundles/bloxd.io/chunks/js/659.js` (Changed code · before: `L18-L20` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/659.js#L17-L19) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/659.js#L18-L20)

```diff
-   55629: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => cx
+   66142: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       rgbdEncodePixelShader: () => Fe
```

#### 4. `bundles/bloxd.io/chunks/js/659.js` (Changed code · before: `L22-L112` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-193958bbfbfc6eb6de36d31f25a31e827d38c366cd8e75bbd50507bf570fb50d) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/659.js#L21-L27) · [Before (L22-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/659.js#L22-L112)

```diff
-     var rx = Ox(42569);
-     const Kx = "helperFunctions",
-       hx = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
-     const cx = {
-       name: Kx,
-       shader: hx
-     }
-   },
-   55604: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx
-     });
-     var rx = Ox(42569);
-     const Kx = "sceneUboDeclaration",
-       hx = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
- ... (75 more removed lines; see GitHub link above)
+     var Be = Pe(42872),
+       fe = Pe(55577);
+     const Ee = "rgbdEncodePixelShader",
+       Ne = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     Be.d.ShadersStore[Ee] || (Be.d.ShadersStore[Ee] = Ne);
+     const Qe = [fe.d];
+     for (const ge of Qe) Be.d.IncludesShadersStore[ge.name] || (Be.d.IncludesShadersStore[ge.name] = ge.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/660.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/660.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2)

#### 1. `bundles/bloxd.io/chunks/js/660.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/660.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/660.js#L4)

```diff
-   55629: (xx, Hx, Ox) => {
+   55685: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/660.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/660.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/660.js#L8-L11)

```diff
-     var rx = Ox(42569);
-     const Kx = "helperFunctions",
-       hx = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "bakedVertexAnimation",
+       Ee = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

#### 3. `bundles/bloxd.io/chunks/js/660.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/660.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/660.js#L17)

```diff
-   65839: (xx, Hx, Ox) => {
+   55589: (ee, Me, Pe) => {
```

#### 4. `bundles/bloxd.io/chunks/js/660.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/660.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/660.js#L19)

```diff
-       e: () => cx
+       c: () => Ne
```

#### 5. `bundles/bloxd.io/chunks/js/660.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/660.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/660.js#L21-L24)

```diff
-     var rx = Ox(42569);
-     const Kx = "pbrBRDFFunctions",
-       hx = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "bakedVertexAnimationDeclaration",
+       Ee = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```

#### 6. `bundles/bloxd.io/chunks/js/660.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/660.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/660.js#L30)

```diff
-   55604: (xx, Hx, Ox) => {
+   55583: (ee, Me, Pe) => {
```

#### 7. `bundles/bloxd.io/chunks/js/660.js` (Changed code · before: `L34-L37` → after: `L34-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-deaaae668e29196a20874339b7bd8b2aab5c138fccc038c4797629bebda677e2) · [After (L34-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/660.js#L34-L167) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/660.js#L34-L37)

```diff
-     var rx = Ox(42569);
-     const Kx = "sceneUboDeclaration",
-       hx = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "bonesDeclaration",
+       Ee = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
+     const Ne = {
+       name: fe,
+       shader: Ee
+     }
+   },
+   55676: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ne
+     });
+     var Be = Pe(42872);
+     const fe = "bonesVertex",
+       Ee = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+ ... (118 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/661.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/661.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53)

#### 1. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/661.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/661.js#L4)

```diff
-   55741: (xx, Hx, Ox) => {
+   55597: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/661.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/661.js#L6)

```diff
-       c: () => cx
+       b: () => Ne
```

#### 3. `bundles/bloxd.io/chunks/js/661.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5947999ca255c38d160d3599501fe7f5968bf965640388a96be073cc267c1a53) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/661.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/661.js#L8-L11)

```diff
-     var rx = Ox(42569);
-     const Kx = "bakedVertexAnimation",
-       hx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     rx.d.IncludesShadersStoreWGSL[Kx] || (rx.d.IncludesShadersStoreWGSL[Kx] = hx);
+     var Be = Pe(42872);
+     const fe = "instancesDeclaration",
+       Ee = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     Be.d.IncludesShadersStore[fe] || (Be.d.IncludesShadersStore[fe] = Ee);
```
