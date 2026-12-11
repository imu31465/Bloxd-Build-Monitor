# Changed — Bundle Modifications Report (Part 051 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `51 / 117` (**304** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 050](part-050.md) · [Part 052 →](part-052.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L204-L206` → after: `L2376-L2377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2376-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2376-L2377) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L204-L206)

```diff
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(ff, tf, If, bf, ef, Lf) {
-         const Ef = new Float32Array(bf),
-           af = new Uint16Array(ef, If);
+ 
+       function Qx(xx, Ex) {
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L208-L211` → after: `L2379-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2379-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2379-L2381) · [Before (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L208-L211)

```diff
-         for (let sf = 0; sf < tf; sf++)
-           for (let tf = 0; tf < ff; tf++) {
-             const If = 4 * (tf + sf * ff);
-             Ef[df] = (0, nf.d)(af[If]), Ef[df + 1] = (0, nf.d)(af[If + 1]), Ef[df + 2] = (0, nf.d)(af[If + 2]), Xf.StoreLODInAlphaChannel ? Ef[df + 3] = Lf : Ef[df + 3] = (0, nf.d)(af[If + 3]), df += 4
+         if (void 0 !== xx)
+           for (let Kx = 0; Kx < xx.length; Kx++) {
+             Ex(xx[Kx], Kx) && Hx++
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L215-L218` → after: `L2385-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2385-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2385-L2388) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L215-L218)

```diff
-       static _GetHalfFloatRGBAArrayBuffer(ff, tf, If, bf, ef, Lf) {
-         if (Xf.StoreLODInAlphaChannel) {
-           const Ef = new Uint16Array(bf),
-             af = new Uint16Array(ef, If);
+ 
+       function nx(xx, Ex) {
+         if (void 0 !== xx) {
+           const Hx = xx.length;
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L220-L223` → after: `L2390-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2390-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2390-L2395) · [Before (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L220-L223)

```diff
-           for (let If = 0; If < tf; If++)
-             for (let tf = 0; tf < ff; tf++) {
-               const bf = 4 * (tf + If * ff);
-               Ef[df] = af[bf], Ef[df + 1] = af[bf + 1], Ef[df + 2] = af[bf + 2], Ef[df + 3] = (0, nf.h)(Lf), df += 4
+           for (; Kx < Hx && Ex(xx[Kx]);) Kx++;
+           if (Kx < Hx) {
+             const rx = xx.slice(0, Kx);
+             for (Kx++; Kx < Hx;) {
+               const Hx = xx[Kx];
+               Ex(Hx) && rx.push(Hx), Kx++
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L225` → after: `L2397-L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2397-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2397-L2398) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L225)

```diff
-           return Ef
+             return rx
+           }
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L227` → after: `L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2400) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L227)

```diff
-         return new Uint16Array(ef, If, bf)
+         return xx
```

#### 12. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L229-L239` → after: `L2402-L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2402-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2402-L2417) · [Before (L229-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L229-L239)

```diff
-       static _GetFloatRGBAArrayBuffer(ff, tf, If, bf, ef, Lf) {
-         if (Xf.StoreLODInAlphaChannel) {
-           const nf = new Float32Array(bf),
-             Ef = new Float32Array(ef, If);
-           let af = 0;
-           for (let If = 0; If < tf; If++)
-             for (let tf = 0; tf < ff; tf++) {
-               const bf = 4 * (tf + If * ff);
-               nf[af] = Ef[bf], nf[af + 1] = Ef[bf + 1], nf[af + 2] = Ef[bf + 2], nf[af + 3] = Lf, af += 4
-             }
-           return nf
+ 
+       function wx(xx, Ex) {
+         let Hx = 0;
+         for (let Kx = 0; Kx < xx.length; Kx++) Ex(xx[Kx], Kx, xx) && (xx[Hx] = xx[Kx], Hx++);
+         xx.length = Hx
+       }
+ 
+       function Dx(xx) {
+         xx.length = 0
+       }
+ 
+       function Fx(xx, Ex) {
+         let Hx;
+         if (void 0 !== xx) {
+           Hx = [];
+           for (let Kx = 0; Kx < xx.length; Kx++) Hx.push(Ex(xx[Kx], Kx))
```

#### 13. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L241` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2419) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L241)

```diff
-         return new Float32Array(ef, If, bf)
+         return Hx
```

#### 14. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L243-L248` → after: `L2421-L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2421-L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2421-L2436) · [Before (L243-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L243-L248)

```diff
-       static _GetFloatAsHalfFloatRGBAArrayBuffer(ff, tf, If, bf, ef, Lf) {
-         const Ef = new Uint16Array(bf),
-           af = new Float32Array(ef, If);
-         let df = 0;
-         for (let sf = 0; sf < tf; sf++)
-           for (let tf = 0; tf < ff; tf++) Ef[df] = (0, nf.h)(af[df]), Ef[df + 1] = (0, nf.h)(af[df + 1]), Ef[df + 2] = (0, nf.h)(af[df + 2]), Xf.StoreLODInAlphaChannel ? Ef[df + 3] = (0, nf.h)(Lf) : Ef[df + 3] = (0, nf.h)(af[df + 3]), df += 4;
+ 
+       function* Xx(xx, Ex) {
+         for (const Hx of xx) yield Ex(Hx)
+       }
+ 
+       function qx(xx, Ex) {
+         if (void 0 !== xx)
+           for (let Hx = 0; Hx < xx.length; Hx++) {
+             const Kx = xx[Hx],
+               rx = Ex(Kx, Hx);
+             if (Kx !== rx) {
+               const Kx = xx.slice(0, Hx);
+               for (Kx.push(rx), Hx++; Hx < xx.length; Hx++) Kx.push(Ex(xx[Hx], Hx));
+               return Kx
+             }
+           }
```

#### 15. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L251-L258` → after: `L2439-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2439-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2439-L2464) · [Before (L251-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L251-L258)

```diff
-       static _GetFloatAsUIntRGBAArrayBuffer(ff, tf, If, ef, Lf, nf) {
-         const Ef = new Uint8Array(ef),
-           af = new Float32Array(Lf, If);
-         let df = 0;
-         for (let sf = 0; sf < tf; sf++)
-           for (let tf = 0; tf < ff; tf++) {
-             const If = 4 * (tf + sf * ff);
-             Ef[df] = 255 * (0, bf.b)(af[If]), Ef[df + 1] = 255 * (0, bf.b)(af[If + 1]), Ef[df + 2] = 255 * (0, bf.b)(af[If + 2]), Xf.StoreLODInAlphaChannel ? Ef[df + 3] = nf : Ef[df + 3] = 255 * (0, bf.b)(af[If + 3]), df += 4
+ 
+       function gx(xx) {
+         const Ex = [];
+         for (let Hx = 0; Hx < xx.length; Hx++) {
+           const Kx = xx[Hx];
+           Kx && (HH(Kx) ? TE(Ex, Kx) : Ex.push(Kx))
+         }
+         return Ex
+       }
+ 
+       function Vx(xx, Ex) {
+         let Hx;
+         if (void 0 !== xx)
+           for (let Kx = 0; Kx < xx.length; Kx++) {
+             const rx = Ex(xx[Kx], Kx);
+             rx && (Hx = HH(rx) ? TE(Hx, rx) : oE(Hx, rx))
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L262-L269` → after: `L2468-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2468-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2468-L2482) · [Before (L262-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L262-L269)

```diff
-       static _GetHalfFloatAsUIntRGBAArrayBuffer(ff, tf, If, ef, Lf, Ef) {
-         const af = new Uint8Array(ef),
-           df = new Uint16Array(Lf, If);
-         let sf = 0;
-         for (let Df = 0; Df < tf; Df++)
-           for (let tf = 0; tf < ff; tf++) {
-             const If = 4 * (tf + Df * ff);
-             af[sf] = 255 * (0, bf.b)((0, nf.d)(df[If])), af[sf + 1] = 255 * (0, bf.b)((0, nf.d)(df[If + 1])), af[sf + 2] = 255 * (0, bf.b)((0, nf.d)(df[If + 2])), Xf.StoreLODInAlphaChannel ? af[sf + 3] = Ef : af[sf + 3] = 255 * (0, bf.b)((0, nf.d)(df[If + 3])), sf += 4
+ 
+       function* lx(xx, Ex) {
+         for (const Hx of xx) {
+           const xx = Ex(Hx);
+           xx && (yield* xx)
+         }
+       }
+ 
+       function yx(xx, Ex) {
+         let Hx;
+         if (void 0 !== xx)
+           for (let Kx = 0; Kx < xx.length; Kx++) {
+             const rx = xx[Kx],
+               vx = Ex(rx, Kx);
+             (Hx || rx !== vx || HH(vx)) && (Hx || (Hx = xx.slice(0, Kx)), HH(vx) ? TE(Hx, vx) : Hx.push(vx))
```

#### 17. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L273-L280` → after: `L2496-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2496-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2496-L2502) · [Before (L273-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L273-L280)

```diff
-       static _GetRGBAArrayBuffer(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
-         const df = new Uint8Array(bf),
-           sf = new Uint8Array(ef, If);
-         let Df = 0;
-         for (let zf = 0; zf < tf; zf++)
-           for (let tf = 0; tf < ff; tf++) {
-             const If = 4 * (tf + zf * ff);
-             df[Df] = sf[If + Lf], df[Df + 1] = sf[If + nf], df[Df + 2] = sf[If + Ef], df[Df + 3] = sf[If + af], Df += 4
+ 
+       function kx(xx, Ex) {
+         const Hx = [];
+         if (void 0 !== xx)
+           for (let Kx = 0; Kx < xx.length; Kx++) {
+             const rx = Ex(xx[Kx], Kx);
+             void 0 !== rx && Hx.push(rx)
```

#### 18. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L284-L285` → after: `L2506-L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2506-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2506-L2511) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L284-L285)

```diff
-       static _ExtractLongWordOrder(ff) {
-         return 0 === ff || 255 === ff || -16777216 === ff ? 0 : 1 + Xf._ExtractLongWordOrder(ff >> 8)
+ 
+       function* Mx(xx, Ex) {
+         for (const Hx of xx) {
+           const xx = Ex(Hx);
+           void 0 !== xx && (yield xx)
+         }
```

#### 19. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L287-L294` → after: `L2513-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2513-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2513-L2545) · [Before (L287-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L287-L294)

```diff
-       static _GetRGBArrayBuffer(ff, tf, If, bf, ef, Lf, nf, Ef) {
-         const af = new Uint8Array(bf),
-           df = new Uint8Array(ef, If);
-         let sf = 0;
-         for (let Df = 0; Df < tf; Df++)
-           for (let tf = 0; tf < ff; tf++) {
-             const If = 3 * (tf + Df * ff);
-             af[sf] = df[If + Lf], af[sf + 1] = df[If + nf], af[sf + 2] = df[If + Ef], sf += 3
+ 
+       function Jx(xx, Ex, Hx) {
+         if (xx.has(Ex)) return xx.get(Ex);
+         const Kx = Hx();
+         return xx.set(Ex, Kx), Kx
+       }
+ 
+       function ex(xx, Ex) {
+         return !xx.has(Ex) && (xx.add(Ex), !0)
+       }
+ 
+       function* mx(xx) {
+         yield xx
+       }
+ 
+       function Lx(xx, Ex, Hx) {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L298-L354` → after: `L2550-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2550-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2550-L2640) · [Before (L298-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L298-L354)

```diff
-       static _GetLuminanceArrayBuffer(ff, tf, If, bf, ef) {
-         const Lf = new Uint8Array(bf),
-           nf = new Uint8Array(ef, If);
-         let Ef = 0;
-         for (let af = 0; af < tf; af++)
-           for (let tf = 0; tf < ff; tf++) {
-             const If = tf + af * ff;
-             Lf[Ef] = nf[If], Ef++
-           }
-         return Lf
-       }
-       static UploadDDSLevels(ff, tf, If, bf, nf, af) {
-         let df = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           of = arguments.length > 7 ? arguments[7] : void 0,
-           Cf = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           wf = null;
- ... (41 more removed lines; see GitHub link above)
+ 
+       function Ox(xx, Ex) {
+         if (void 0 === xx) return;
+         const Hx = new Map;
+         return xx.forEach(((xx, Kx) => {
+           const [rx, vx] = Ex(Kx, xx);
+           Hx.set(rx, vx)
+         })), Hx
+       }
+ 
+       function Wx(xx, Ex) {
+         if (void 0 !== xx) {
+           if (void 0 === Ex) return xx.length > 0;
+           for (let Hx = 0; Hx < xx.length; Hx++)
+             if (Ex(xx[Hx])) return !0
+         }
+ ... (75 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L356` → after: `L2642-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2642-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2642-L2679) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L356)

```diff
-             if (ff) break
+             Kx.push(Hx = vx)
+           }
+           return Kx
+         }(PE(xx, Ex), Hx ?? Ex ?? FH)
+       }
+ 
+       function rE(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uH;
+         if (void 0 === xx || void 0 === Ex) return xx === Ex;
+         if (xx.length !== Ex.length) return !1;
+         for (let Kx = 0; Kx < xx.length; Kx++)
+           if (!Hx(xx[Kx], Ex[Kx], Kx)) return !1;
+         return !0
+       }
+ 
+       function vE(xx) {
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L361-L426` → after: `L2682-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L2682-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L2682-L125584) · [Before (L361-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L361-L426)

```diff
-         var jf;
-         const Rf = Xf._ExtractLongWordOrder(Jf[23]),
-           Pf = Xf._ExtractLongWordOrder(Jf[24]),
-           yf = Xf._ExtractLongWordOrder(Jf[25]),
-           mf = Xf._ExtractLongWordOrder(Jf[26]);
-         Vf && (Yf = ff._getRGBABufferInternalSizedFormat(bf.textureType)), lf = 1, Jf[2] & Ef && !1 !== nf && (lf = Math.max(1, Jf[7]));
-         const hf = of || 0,
-           vf = ff.getCaps();
-         for (let ef = hf; ef < af; ef++) {
-           for (Tf = Jf[4], Of = Jf[3], Bf = 0; Bf < lf; ++Bf) {
-             if (-1 === df || df === Bf) {
-               const Lf = -1 === df ? Bf : 0;
-               if (!bf.isCompressed && bf.isFourCC) {
-                 tf.format = 5, Qf = Tf * Of * 4;
-                 let bf = null;
-                 if (ff._badOS || ff._badDesktopOS || !vf.textureHalfFloat && !vf.textureFloat) 128 === Sf ? (bf = Xf._GetFloatAsUIntRGBAArrayBuffer(Tf, Of, If.byteOffset + kf, Qf, If.buffer, Lf), wf && 0 == Lf && wf.push(Xf._GetFloatRGBAArrayBuffer(Tf, Of, If.byteOffset + kf, Qf, … [truncated]
- ... (50 more removed lines; see GitHub link above)
+         return Kx
+       }
+ 
+       function oE(xx, Ex) {
+         return void 0 === Ex ? xx : void 0 === xx ? [Ex] : (xx.push(Ex), xx)
+       }
+ 
+       function fE(xx, Ex) {
+         return void 0 === xx ? Ex : void 0 === Ex ? xx : HH(xx) ? HH(Ex) ? zx(xx, Ex) : oE(xx, Ex) : HH(Ex) ? oE(Ex, xx) : [xx, Ex]
+       }
+ 
+       function cE(xx, Ex) {
+         return Ex < 0 ? xx.length + Ex : Ex
+       }
+ 
+       function TE(xx, Ex, Hx, Kx) {
+ ... (122887 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L428-L429` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/332.js#L125586) · [Before (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/332.js#L428-L429)

```diff
-     }
-     Xf.StoreLODInAlphaChannel = !1
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/333.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/333.js#L2)

```diff
- export const ids = [332, 333];
+ export const ids = [333];
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/333.js#L4-L6)

```diff
-   53787: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       _DDSTextureLoader: () => Lf
+   53805: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       collectImportedWorldCodePluginNames: () => cx
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8-L12` → after: `L8-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/333.js#L8-L61) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/333.js#L8-L12)

```diff
-     var bf = If(41327),
-       ef = If(53768);
-     class Lf {
-       constructor() {
-         this.supportCascades = !0
+     var Kx = Hx(4021),
+       rx = Hx(40851),
+       vx = Hx(53517),
+       Bx = Hx.n(vx);
+ 
+     function ox(xx) {
+       return Bx().isImportDeclaration(xx) && Bx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
+         const Ex = xx.importClause;
+         if (!Ex) return !0;
+         if (Ex.isTypeOnly) return !1;
+         const Hx = Ex.namedBindings;
+         return !(Hx && !Bx().isNamespaceImport(Hx)) || !!Ex.name || Hx.elements.some((xx => !xx.isTypeOnly))
+       }(xx) || Bx().isExportDeclaration(xx) && xx.moduleSpecifier && Bx().isStringLiteral(xx.moduleSpecifier) && function(xx) {
+         return !xx.isTypeOnly && (!xx.exportClause || !Bx().isNamedExports(xx.exportClause) || 0 === xx.exportClause.elements.length || xx.exportClause.elements.some((xx => !xx.isTypeOnly)))
+       }(xx) ? xx.moduleSpecifier.text : Bx().isImportEqualsDeclaration(xx) && !xx.isTypeOnly && Bx().isExternalModuleReference(xx.moduleReference) && xx.moduleReference.expression && Bx().isStringLiteral(xx.moduleReference.expression) ? xx.moduleReference.expression.text : Bx().i … [truncated]
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L14-L40` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/333.js#L63) · [Before (L14-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/333.js#L14-L40)

```diff
-       loadCubeData(ff, tf, If, Lf) {
-         const nf = tf.mC();
-         let Ef, af = !1,
-           df = 1e3;
-         if (Array.isArray(ff))
-           for (let bf = 0; bf < ff.length; bf++) {
-             const If = ff[bf];
-             Ef = ef.DDSTools.GetDDSInfo(If), tf.width = Ef.width, tf.height = Ef.height, af = (Ef.isRGB || Ef.isLuminance || Ef.mipmapCount > 1) && tf.generateMipMaps, nf._unpackFlipY(Ef.isCompressed), ef.DDSTools.UploadDDSLevels(nf, tf, If, Ef, af, 6, -1, bf), Ef.isFourCC || 1 ! … [truncated]
-           } else {
-             const Lf = ff;
-             Ef = ef.DDSTools.GetDDSInfo(Lf), tf.width = Ef.width, tf.height = Ef.height, If && (Ef.sphericalPolynomial = new bf.e), af = (Ef.isRGB || Ef.isLuminance || Ef.mipmapCount > 1) && tf.generateMipMaps, nf._unpackFlipY(Ef.isCompressed), ef.DDSTools.UploadDDSLevels(nf, tf, … [truncated]
-           }
-         nf._setCubeMapTextureParams(tf, af, df), tf.isReady = !0, tf.onLoadedObservable.notifyObservers(tf), tf.onLoadedObservable.clear(), Lf && Lf({
-           isDDS: !0,
-           width: tf.width,
-           info: Ef,
- ... (11 more removed lines; see GitHub link above)
+       return [...Ex].sort()
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L43-L55` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/333.js#L66-L69) · [Before (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/333.js#L43-L55)

```diff
-   53772: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => df
-     });
-     var bf = If(41332),
-       ef = If(41350),
-       Lf = If(41327),
-       nf = If(41339),
-       Ef = If(41393);
-     class af {
-       constructor(ff, tf, If, bf) {
-         this.name = ff, this.worldAxisForNormal = tf, this.worldAxisForFileX = If, this.worldAxisForFileY = bf
-       }
+   53561: xx => {
+     function Ex(xx) {
+       var Ex = new Error("Cannot find module '" + xx + "'");
+       throw Ex.code = "MODULE_NOT_FOUND", Ex
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L57-L184` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/333.js#L71) · [Before (L57-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/333.js#L57-L184)

```diff
-     class df {
-       static _NearestPow2Floor(ff) {
-         return ff <= 1 ? 1 : 1 << Math.floor(Math.log2(ff))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(ff) {
-         if (!ff.isCube) return null;
-         ff.pW()?.mC().flushFramebuffer();
-         const tf = ff.getSize().width,
-           If = ff._sphericalPolynomialTargetSize,
-           bf = If > 0 ? this._NearestPow2Floor(If) : 0,
-           ef = !ff.noMipmap && !0 === ff._texture?.generateMipMaps,
-           Lf = bf > 0 && bf < tf && ef,
-           nf = Lf ? Math.max(0, Math.round(Math.log2(tf / bf))) : 0,
-           Ef = Lf ? Math.max(1, Math.floor(tf / Math.pow(2, nf))) : tf,
-           af = ff.readPixels(0, nf, void 0, !1),
-           df = ff.readPixels(1, nf, void 0, !1);
- ... (112 more removed lines; see GitHub link above)
+     Ex.keys = () => [], Ex.resolve = Ex, Ex.id = 53561, xx.exports = Ex
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L186-L469` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/333.js#L73-L79) · [Before (L186-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/333.js#L186-L469)

```diff
-   53768: (ff, tf, If) => {
-     If.d(tf, {
-       DDSTools: () => Xf
-     });
-     var bf = If(41350),
-       ef = If(41192),
-       Lf = If(53772),
-       nf = If(41423);
-     const Ef = 131072,
-       af = 131072;
- 
-     function df(ff) {
-       return ff.charCodeAt(0) + (ff.charCodeAt(1) << 8) + (ff.charCodeAt(2) << 16) + (ff.charCodeAt(3) << 24)
-     }
-     const sf = df("DXT1"),
-       Df = df("DXT3"),
- ... (268 more removed lines; see GitHub link above)
+   53548: () => {},
+   53534: () => {},
+   53569: () => {},
+   53545: () => {},
+   53541: () => {},
+   53525: () => {},
+   53556: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L4)

```diff
-   53800: (ff, tf, If) => {
+   53578: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L6)

```diff
-       _ENVTextureLoader: () => tt
+       default: () => Rx
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L1420` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L8-L18) · [Before (L8-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L8-L1420)

```diff
-     var bf = If(41290),
-       ef = If(41332),
-       Lf = If(41350),
-       nf = If(41327),
-       Ef = If(41162),
-       af = If(41360),
-       df = (If(41434), If(41363)),
-       sf = If(41452),
-       Df = If(41167),
-       zf = If(41188),
-       uf = If(41365),
-       Xf = If(41379),
-       of = If(41357),
-       Cf = If(41242),
-       wf = If(53809);
-     let Uf = (() => {
- ... (1397 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(7103),
+       vx = Hx(2105),
+       Bx = Hx(1311),
+       ox = Hx.n(Bx),
+       fx = Hx(1772),
+       cx = Hx(1391),
+       Tx = Hx(7080),
+       px = Hx(7092),
+       hx = Hx(7098),
+       Px = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1423-L1439` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L21) · [Before (L1423-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L1423-L1439)

```diff
-       const tf = new DataView(ff.buffer, ff.byteOffset, ff.byteLength);
-       let If = 0;
-       for (let nf = 0; nf < vf.length; nf++)
-         if (tf.getUint8(If++) !== vf[nf]) return Tf.c.Error("Not a babylon environment map"), null;
-       let bf, ef = "";
-       for (; bf = tf.getUint8(If++);) ef += String.fromCharCode(bf);
-       let Lf = JSON.parse(ef);
-       return Lf = Gf(Lf), Lf.binaryDataPosition = If, Lf.specular && (Lf.specular.lodGenerationScale = Lf.specular.lodGenerationScale || .8), Lf
-     }
- 
-     function Gf(ff) {
-       if (ff.version > 2) throw new Error(`Unsupported babylon environment map version "${ff.version}". Latest supported version is "2".`);
-       return 2 === ff.version ? ff : ff = {
-         ...ff,
-         version: 2,
-         imageType: hf
- ... (1 more removed lines; see GitHub link above)
+       return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1443-L1454` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L26-L27) · [Before (L1443-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L1443-L1454)

```diff
-       const If = (tf = Gf(tf)).specular;
-       let bf = Math.log2(tf.width);
-       if (bf = Math.round(bf) + 1, If.mipmaps.length !== 6 * bf) throw new Error(`Unsupported specular mipmaps number "${If.mipmaps.length}"`);
-       const ef = new Array(bf);
-       for (let Lf = 0; Lf < bf; Lf++) {
-         ef[Lf] = new Array(6);
-         for (let bf = 0; bf < 6; bf++) {
-           const nf = If.mipmaps[6 * Lf + bf];
-           ef[Lf][bf] = new Uint8Array(ff.buffer, ff.byteOffset + tf.binaryDataPosition + nf.position, nf.length)
-         }
-       }
-       return ef
+       const Hx = Zx(xx).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${Ex}" title="${Hx}" aria-label="${Hx}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1476-L1532` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L32-L33) · [Before (L1476-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L1476-L1532)

```diff
-         nf = Zf(tf, If);
-       Lf.push(qf(ff, nf, If.imageType));
-       const Ef = If.irradiance?.irradianceTexture;
-       if (Ef) {
-         const bf = xf(tf, If);
-         let nf = null;
-         If.irradiance?.irradianceTexture?.dominantDirection && (nf = ef.o.FromArray(If.irradiance.irradianceTexture.dominantDirection)), Lf.push(gf(ff, bf, Ef.size, If.imageType, nf))
-       }
-       return Promise.all(Lf)
-     }
-     async function Wf(ff, tf, If, bf, ef, Lf, nf, Ef, af, df, sf) {
-       return await new Promise(((Df, zf) => {
-         if (If) {
-           const If = tf.createTexture(null, !0, !0, null, 1, null, (ff => {
-             zf(ff)
-           }), ff);
- ... (41 more removed lines; see GitHub link above)
+         Kx = xx.toLowerCase(),
+         rx = Ex.toLowerCase();
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1534-L1563` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L35-L39) · [Before (L1534-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L1534-L1563)

```diff
-       if (Df) sf.isWebGPU ? (wf = 1, await If.e(355).then((() => If(64869)))) : await If.e(345).then((() => If(64876))), uf = new Uf("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, sf, !1, void 0, ff.type, void 0, null, !1, void 0, wf), ff._isRGBD = !1, ff.invertY = !1, Xf =  … [truncated]
-         generateDepthBuffer: !1,
-         generateMipMaps: !0,
-         generateStencilBuffer: !1,
-         samplingMode: 3,
-         type: ff.type,
-         format: 5
-       });
-       else if (ff._isRGBD = !0, ff.invertY = !0, zf) {
-         const tf = 3;
-         of = {};
-         const If = ff._lodGenerationScale,
-           bf = ff._lodGenerationOffset;
-         for (let ef = 0; ef < tf; ef++) {
-           const Lf = (df - 1) * If + bf,
-             nf = bf + (Lf - bf) * (1 - ef / (tf - 1)),
- ... (14 more removed lines; see GitHub link above)
+       for (; vx < xx.length;) {
+         const Bx = Kx.indexOf(rx, vx);
+         if (-1 === Bx) {
+           Hx.push(xx.slice(vx));
+           break
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1566-L1665` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L46) · [Before (L1566-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L1566-L1665)

```diff
-       const Jf = [];
-       for (let If = 0; If < tf.length; If++)
-         for (let bf = 0; bf < 6; bf++) {
-           const ef = tf[If][bf],
-             Lf = (0, mf.h)(ef),
-             Ef = new Blob([Lf], {
-               type: nf
-             }),
-             af = URL.createObjectURL(Ef);
-           let df;
-           if (sf._features.forceBitmapOverHTMLImageElement) df = sf.createImageBitmap(Ef, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           }).then((async tf => await Wf(tf, sf, Df, uf, af, bf, If, zf, of, Xf, ff)));
-           else {
-             const tf = new Image;
- ... (84 more removed lines; see GitHub link above)
+       return Hx
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1667-L1677` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L48-L51) · [Before (L1667-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L1667-L1677)

```diff
-   },
-   53809: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => df,
-       e: () => sf
-     });
-     var bf = If(41479),
-       ef = If(41572),
-       Lf = If(41167),
-       nf = If(41188),
-       Ef = If(41670);
+     var Sx = Hx(1700),
+       dx = Hx(1670),
+       Gx = Hx(37310),
+       ux = Hx(37319);
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1679-L1898` → after: `L53-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L53-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L53-L103) · [Before (L1679-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L1679-L1898)

```diff
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
-     class df {
-       constructor(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : af;
-         this._fullscreenViewport = new ef.d(0, 0, 1, 1);
-         const If = tf.positions ?? af.positions,
-           Lf = tf.indices ?? af.indices;
-         this.engine = ff, this._vertexBuffers = {
-           [bf.l.PositionKind]: new bf.l(ff, If, bf.l.PositionKind, !1, !1, 2)
-         }, this._indexBuffer = ff.createIndexBuffer(Lf), this._indexBufferLength = Lf.length, this._onContextRestoredObserver = ff.Gtf.add((() => {
-           this._indexBuffer = ff.createIndexBuffer(Lf);
-           for (const ff in this._vertexBuffers) {
-             this._vertexBuffers[ff]._rebuild()
-           }
- ... (204 more removed lines; see GitHub link above)
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+         },
+         callbacks: {
+           tabStep: "docsCallbacksTab",
+           tabText: "codeEditor:tutorialCallbacksTab",
+           pageStep: "docsCallbacks",
+ ... (35 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1900-L1985` → after: `L105-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L105-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L105-L154) · [Before (L1900-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L1900-L1985)

```diff
-             const zf = {
-               size: Df,
-               right: Lf,
-               left: ef,
-               up: nf,
-               down: af,
-               front: df,
-               back: sf,
-               format: 5,
-               type: ef instanceof Float32Array ? 1 : 0,
-               gammaSpace: Xf
-             };
-             ff(this.ConvertCubeMapToSphericalPolynomial(zf))
-           }))
-         }))
-       }
- ... (70 more removed lines; see GitHub link above)
+             return Hx.sort(((xx, Ex) => Ex.matchCount - xx.matchCount)), Hx
+           }(Xx)), [Xx]),
+           Nx = ix ? null !== (Ex = null !== (Hx = null === (Bx = zx.find((xx => xx.doc.id === nx))) || void 0 === Bx ? void 0 : Bx.doc) && void 0 !== Hx ? Hx : null === (px = zx[0]) || void 0 === px ? void 0 : px.doc) && void 0 !== Ex ? Ex : null : null !== (hx = rx.e.find((xx => … [truncated]
+           {
+             t: Cx
+           } = (0, cx.J)(),
+           sx = Cx("codeEditor:copySnippet"),
+           xE = (0, Kx.useMemo)((() => Nx ? function(xx, Ex, Hx, Kx) {
+             let rx = Ex;
+             rx = rx.replace(/\r\n/g, "\n");
+             const vx = [];
+             rx = rx.replace(/```(\w*)\n([\s\S]*?)```/g, ((xx, Ex, Kx) => {
+               const rx = vx.length;
+               let Bx = Zx(Kx);
+               try {
+                 Bx = Tx.d.highlight(Kx.trimEnd(), {
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1987-L1989` → after: `L156-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L156-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L156-L167) · [Before (L1987-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L1987-L1989)

```diff
-               } else wf = (0, ef.b)(wf, 0, rf), Uf = (0, ef.b)(Uf, 0, rf), Jf = (0, ef.b)(Jf, 0, rf);
-               const Tf = new Ef.e(wf, Uf, Jf);
-               bf.addLight(zf, Tf, Cf), af += Cf, of += df
+                 of Kx) {
+                 for (; vx.length > 0 && ox < vx[vx.length - 1];) rx += `</${Bx}></li>`, vx.pop();
+                 (0 === vx.length || ox > vx[vx.length - 1]) && (vx.length > 0 && (rx = rx.replace(/<\/li>$/, "")), rx += `<${Bx} class="DocsList">`, vx.push(ox)), rx += `<li class="DocsListItem">${fx}</li>`
+               }
+               for (; vx.length > 0;) rx += `</${Bx}>`, vx.pop(), vx.length > 0 && (rx += "</li>");
+               return rx
+             }(xx, Ex))), rx = rx.replace(/\n{2,}/g, "\n<br/>\n");
+             for (let Bx = 0; Bx < vx.length; Bx++) rx = rx.replace(`\0PLACEHOLDER_${Bx}\0`, vx[Bx]);
+             if (Kx) {
+               const xx = Zx(Kx).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
+                 Ex = new RegExp(xx, "gi");
+               rx = rx.replace(/([^<>]+)(?=<|$)/g, (xx => xx.replace(Ex, (xx => `<mark class="DocsHighlight">${xx}</mark>`))))
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1991-L2071` → after: `L169-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L169-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L169-L277) · [Before (L1991-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L1991-L2071)

```diff
-             uf += sf
-           }
-         }
-         const uf = 6 * (4 * Math.PI) / 6 / af;
-         return bf.scaleInPlace(uf), bf.convertIncidentRadianceToIrradiance(), bf.convertIrradianceToLambertianRadiance(), Lf.e.FromHarmonics(bf)
-       }
-     }
-     df._FileFaces = [new af("right", new bf.o(1, 0, 0), new bf.o(0, 0, -1), new bf.o(0, -1, 0)), new af("left", new bf.o(-1, 0, 0), new bf.o(0, 0, 1), new bf.o(0, -1, 0)), new af("up", new bf.o(0, 1, 0), new bf.o(1, 0, 0), new bf.o(0, 0, 1)), new af("down", new bf.o(0, -1, 0), ne … [truncated]
-   },
-   53816: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       Dispose: () => Uf,
-       DumpData: () => wf,
-       DumpDataAsync: () => Cf,
-       DumpFramebuffer: () => of,
-       DumpTools: () => Jf,
- ... (65 more removed lines; see GitHub link above)
+             return rx
+           }(Nx.id, Nx.content, sx, ix ? Xx : void 0) : ""), [Nx, sx, ix, Xx]);
+         (0, Kx.useEffect)((() => {
+           const xx = Fx.current;
+           if (!xx) return;
+           const Ex = xx => {
+             var Ex, Hx, Kx, rx, vx;
+             const Bx = null === (Ex = (Hx = xx.target).closest) || void 0 === Ex ? void 0 : Ex.call(Hx, ".DocsCopyButton");
+             if (!Bx) return;
+             xx.preventDefault(), xx.stopPropagation();
+             const ox = null !== (Kx = null === (rx = Bx.parentElement) || void 0 === rx || null === (vx = rx.querySelector("code")) || void 0 === vx ? void 0 : vx.textContent) && void 0 !== Kx ? Kx : "";
+             navigator.clipboard.writeText(ox.trimEnd()).then((() => {
+               Bx.classList.add("Copied"), setTimeout((() => {
+                 Bx.classList.remove("Copied")
+               }), 1500)
+             })).catch((xx => {
+ ... (93 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L2073-L2126` → after: `L279-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L279-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/334.js#L279-L422) · [Before (L2073-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/334.js#L2073-L2126)

```diff
-         }
-       }, (() => {
-         const ef = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         tf = [sf.f], (0, bf.j)(ff, null, tf, {
-           kind: "method",
-           name: "EncodeImageAsync",
-           static: !0,
-           private: !1,
-           access: {
-             has: ff => "EncodeImageAsync" in ff,
-             get: ff => ff.EncodeImageAsync
-           },
-           metadata: ef
-         }, null, If), ef && Object.defineProperty(ff, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
- ... (38 more removed lines; see GitHub link above)
+         }), [nx, cE]);
+         const TE = Object.values(ax).find((xx => (null === xx || void 0 === xx ? void 0 : xx.pageStep) === mx));
+         return (0, Px.jsx)(Gx.j, {
+           tutorial: "docsOverview",
+           step: null !== (Rx = null === TE || void 0 === TE ? void 0 : TE.pageStep) && void 0 !== Rx ? Rx : "docsPanel",
+           text: Cx(null !== (tx = null === TE || void 0 === TE ? void 0 : TE.pageText) && void 0 !== tx ? tx : "codeEditor:tutorialDocsPanel"),
+           enabled: Qx,
+           placement: "left",
+           onPrevious: TE ? void 0 : bx,
+           children: (0, Px.jsxs)("div", {
+             className: "DocsPanel",
+             ref: Dx,
+             children: [(0, Px.jsx)("div", {
+               className: "DocsPanelHeader",
+               "data-panel-drag": !0,
+               children: (0, Px.jsx)("span", {
+ ... (128 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/335.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/335.js#L4)

```diff
-   53778: (ff, tf, If) => {
+   53796: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/335.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/335.js#L6)

```diff
-       _IESTextureLoader: () => Ef
+       openSeasonPassRewardsCreditedPopup: () => Bx
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/335.js#L8-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/335.js#L8)

```diff
-     var bf = If(41350);
+     var Kx = Hx(1662),
+       rx = Hx(1667),
+       vx = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11-L100` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/335.js#L13-L36) · [Before (L11-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/335.js#L11-L100)

```diff
-       return ff.split(" ").filter((ff => "" !== ff)).map((ff => parseFloat(ff)))
-     }
- 
-     function Lf(ff, tf, If) {
-       for (; If.length !== tf;) {
-         const tf = ef(ff.lines[ff.index++]);
-         If.push(...tf)
-       }
-     }
- 
-     function nf(ff, tf, If) {
-       let ef = 0,
-         Lf = 0,
-         nf = 0,
-         Ef = 0,
-         af = 0,
- ... (74 more removed lines; see GitHub link above)
+       Kx.NotificationProvider.showCustomPopup({
+         body: Ex => (0, vx.jsx)(rx.l, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: Ex
+           },
+           children: (0, vx.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: xx.map((xx => {
+               let {
+                 name: Ex,
+                 amount: Hx
+               } = xx;
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/336.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/336.js#L4-L6)

```diff
-   53794: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       _BasisTextureLoader: () => Uf
+   53810: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       ensureLocalBloxdTypes: () => Sx
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L11` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/336.js#L8-L17) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/336.js#L8-L11)

```diff
-     var bf, ef = If(41438),
-       Lf = If(41192),
-       nf = If(43400),
-       Ef = If(41162);
+     var Kx = Hx(7126),
+       rx = Hx(53494),
+       vx = Hx(53485),
+       Bx = Hx(40844),
+       ox = Hx(40851),
+       fx = Hx(40869);
+     const cx = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L13-L23` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/336.js#L19-L21) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/336.js#L13-L23)

```diff
-     function af() {
-       const ff = 0,
-         tf = 1,
-         If = 2,
-         bf = 3,
-         ef = 6,
-         Lf = 8,
-         nf = 9,
-         Ef = 10,
-         af = 14;
-       let df = null;
+     function Tx(xx) {
+       return xx.replace(/^\//, "")
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L25-L48` → after: `L23-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L23-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/336.js#L23-L42) · [Before (L25-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/336.js#L25-L48)

```diff
-       function sf(ff, tf, If, bf, ef) {
-         const Lf = ff.getImageTranscodedSizeInBytes(tf, If, bf);
-         let nf = new Uint8Array(Lf);
-         if (!ff.transcodeImage(nf, tf, If, bf, 1, 0)) return null;
-         if (ef) {
-           nf = function(ff, tf, If, bf) {
-             const ef = new Uint16Array(4),
-               Lf = new Uint16Array(If * bf),
-               nf = If / 4,
-               Ef = bf / 4;
-             for (let af = 0; af < Ef; af++)
-               for (let bf = 0; bf < nf; bf++) {
-                 const Ef = tf + 8 * (af * nf + bf);
-                 ef[0] = ff[Ef] | ff[Ef + 1] << 8, ef[1] = ff[Ef + 2] | ff[Ef + 3] << 8, ef[2] = (2 * (31 & ef[0]) + 1 * (31 & ef[1])) / 3 | (2 * (2016 & ef[0]) + 1 * (2016 & ef[1])) / 3 & 2016 | (2 * (63488 & ef[0]) + 1 * (63488 & ef[1])) / 3 & 63488, ef[3] = (2 * (31 & ef[1]) +  … [truncated]
-                 for (let tf = 0; tf < 4; tf++) {
-                   const nf = ff[Ef + 4 + tf];
- ... (8 more removed lines; see GitHub link above)
+     function px(xx) {
+       return Tx((0, ox.u)(xx.name, "")).replace(/\/$/, "")
+     }
+ 
+     function hx(xx) {
+       return xx.typesVfsPath.slice(xx.typesVfsPath.lastIndexOf("/") + 1)
+     }
+ 
+     function Px(xx) {
+       return JSON.stringify({
+         name: xx.specifier,
+         types: hx(xx)
+       }, null, "\t") + "\n"
+     }
+     async function Zx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L50-L130` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/336.js#L44-L59) · [Before (L50-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/336.js#L50-L130)

```diff
-       onmessage = Df => {
-         if ("init" === Df.data.action) {
-           if (Df.data.url) try {
-             importScripts(Df.data.url)
-           } catch (zf) {
-             postMessage({
-               action: "error",
-               error: zf
-             })
-           }
-           df || (df = BASIS({
-             wasmBinary: Df.data.wasmBinary
-           })), null !== df && df.then((ff => {
-             BASIS = ff, ff.initializeBasis(), postMessage({
-               action: "init"
-             })
- ... (65 more removed lines; see GitHub link above)
+       return Hx
+     }
+     async function jx(xx, Ex, Hx) {
+       const Kx = px(Ex),
+         rx = await (0, fx.k)(xx, Kx);
+       if (!rx) return;
+       const vx = new Set([hx(Ex), "package.json"]);
+       if (Hx)
+         for (const fx of Object.keys(Ex.files)) vx.add(fx);
+       const Bx = await Zx(rx),
+         ox = new Set;
+       for (const px of Bx) {
+         if (vx.has(px)) continue;
+         await (0, fx.A)(xx, `${Kx}/${px}`);
+         const Ex = px.split("/");
+         for (let xx = 1; xx < Ex.length; xx++) ox.add(Ex.slice(0, xx).join("/"))
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L132-L146` → after: `L61-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L61-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/336.js#L61-L105) · [Before (L132-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/336.js#L132-L146)

```diff
-     }! function(ff) {
-       ff[ff.cTFETC1 = 0] = "cTFETC1", ff[ff.cTFETC2 = 1] = "cTFETC2", ff[ff.cTFBC1 = 2] = "cTFBC1", ff[ff.cTFBC3 = 3] = "cTFBC3", ff[ff.cTFBC4 = 4] = "cTFBC4", ff[ff.cTFBC5 = 5] = "cTFBC5", ff[ff.cTFBC7 = 6] = "cTFBC7", ff[ff.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", ff[ff.cTFPVR … [truncated]
-     }(bf || (bf = {}));
-     const df = {
-       JSModuleURL: `${ef.d._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${ef.d._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let sf = null,
-       Df = null,
-       zf = 0;
-     const uf = async () => (sf || (sf = new Promise(((ff, tf) => {
-       Df ? ff(Df) : ef.d.LoadFileAsync(ef.d.GetBabylonScriptURL(df.WasmModuleURL)).then((If => {
-         if ("function" !== typeof URL) return tf("Basis transcoder requires an environment with a URL constructor");
-         const bf = URL.createObjectURL(new Blob([`(${af})()`], {
-           type: "application/javascript"
+       const cx = [...ox].sort(((xx, Ex) => Ex.split("/").length - xx.split("/").length));
+       for (const px of cx) try {
+         await (0, fx.A)(xx, `${Kx}/${px}`)
+       } catch (Tx) {
+         if (Tx instanceof DOMException && "InvalidModificationError" === Tx.name) continue;
+         throw Tx
+       }
+     }
+ 
+     function Yx(xx) {
+       const Ex = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const Kx of Object.values(Bx.f)) Ex[Kx.specifier] = [`.${Kx.typesVfsPath}`];
+       const Hx = [];
+       for (const Kx of xx)
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L148-L283` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/336.js#L107) · [Before (L148-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/336.js#L148-L283)

```diff
-         Df = new Worker(bf), async function(ff, tf, If) {
-           return await new Promise(((bf, Lf) => {
-             const nf = tf => {
-               "init" === tf.data.action ? (ff.removeEventListener("message", nf), bf(ff)) : "error" === tf.data.action && Lf(tf.data.error || "error initializing worker")
-             };
-             ff.addEventListener("message", nf), ff.postMessage({
-               action: "init",
-               url: If ? ef.d.GetBabylonScriptURL(If) : void 0,
-               wasmBinary: tf
-             }, [tf])
-           }))
-         }(Df, If, df.JSModuleURL).then(ff, tf)
-       })).catch(tf)
-     }))), await sf), Xf = async (ff, tf) => {
-       const If = ff instanceof ArrayBuffer ? new Uint8Array(ff) : ff;
-       return await new Promise(((ff, bf) => {
- ... (120 more removed lines; see GitHub link above)
+       await Promise.all([(0, fx.H)(xx, "node_modules/@bloxd/index.d.ts", Kx.default), (0, fx.H)(xx, "node_modules/@bloxd/globals.d.ts", vx.d), (0, fx.H)(xx, "node_modules/@bloxd/lib.d.ts", rx.c), (0, fx.H)(xx, "node_modules/@bloxd/package.json", cx), (0, fx.H)(xx, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/337.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/337.js#L4-L6)

```diff
-   53819: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       _HDRTextureLoader: () => sf
+   53962: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => cx
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/337.js#L8-L12) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/337.js#L8)

```diff
-     var bf = If(41332);
+     var Kx = Hx(41527),
+       rx = Hx(41544),
+       vx = Hx(41522),
+       Bx = Hx(41529),
+       ox = Hx(41593);
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L10-L32` → after: `L14-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L14-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/337.js#L14-L68) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/337.js#L10-L32)

```diff
-       static ConvertPanoramaToCubemap(ff, tf, If, bf) {
-         let ef, Lf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           nf = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!ff) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (ff.length != tf * If * 3) {
-           if (ff.length != tf * If * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           ef = 4
-         } else ef = 3;
-         return {
-           front: this.CreateCubemapTexture(bf, this.FACE_FRONT, ff, tf, If, Lf, nf, ef),
-           back: this.CreateCubemapTexture(bf, this.FACE_BACK, ff, tf, If, Lf, nf, ef),
-           left: this.CreateCubemapTexture(bf, this.FACE_LEFT, ff, tf, If, Lf, nf, ef),
-           right: this.CreateCubemapTexture(bf, this.FACE_RIGHT, ff, tf, If, Lf, nf, ef),
-           up: this.CreateCubemapTexture(bf, this.FACE_UP, ff, tf, If, Lf, nf, ef),
-           down: this.CreateCubemapTexture(bf, this.FACE_DOWN, ff, tf, If, Lf, nf, ef),
-           size: bf,
- ... (7 more removed lines; see GitHub link above)
+       constructor(xx, Ex, Hx, Kx) {
+         this.name = xx, this.worldAxisForNormal = Ex, this.worldAxisForFileX = Hx, this.worldAxisForFileY = Kx
+       }
+     }
+     class cx {
+       static _NearestPow2Floor(xx) {
+         return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(xx) {
+         if (!xx.isCube) return null;
+         xx.r_()?.bS().flushFramebuffer();
+         const Ex = xx.getSize().width,
+           Hx = xx._sphericalPolynomialTargetSize,
+           Kx = Hx > 0 ? this._NearestPow2Floor(Hx) : 0,
+           rx = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
+           vx = Kx > 0 && Kx < Ex && rx,
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L34-L73` → after: `L70-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L70-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/337.js#L70-L142) · [Before (L34-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/337.js#L34-L73)

```diff
-           sf = Lf ? Math.max(1, Math.round(bf / 4 / ff)) : 1,
-           Df = 1 / sf,
-           zf = Df * Df,
-           uf = tf[1].subtract(tf[0]).scale(Df / ff),
-           Xf = tf[3].subtract(tf[2]).scale(Df / ff),
-           of = 1 / ff;
-         let Cf = 0;
-         for (let wf = 0; wf < ff; wf++)
-           for (let Lf = 0; Lf < sf; Lf++) {
-             let Lf = tf[0],
-               af = tf[2];
-             for (let tf = 0; tf < ff; tf++)
-               for (let Df = 0; Df < sf; Df++) {
-                 const sf = af.subtract(Lf).scale(Cf).add(Lf);
-                 sf.normalize();
-                 const Df = this.CalcProjectionSpherical(sf, If, bf, ef, Ef, nf);
- ... (24 more removed lines; see GitHub link above)
+           ox = Ex / Hx,
+           fx = 1 / (ox * ox);
+         for (let Tx = 0; Tx < Hx; Tx++) {
+           const xx = Math.floor(Tx * ox),
+             vx = Math.floor((Tx + 1) * ox);
+           for (let cx = 0; cx < Hx; cx++) {
+             const px = Math.floor(cx * ox),
+               hx = Math.floor((cx + 1) * ox),
+               Px = (Tx * Hx + cx) * Kx;
+             for (let Hx = 0; Hx < Kx; Hx++) {
+               let ox = 0;
+               for (let Bx = xx; Bx < vx; Bx++)
+                 for (let xx = px; xx < hx; xx++) ox += rx[(Bx * Ex + xx) * Kx + Hx];
+               Bx[Px + Hx] = ox * fx
+             }
+           }
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L76-L87` → after: `L145-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L145-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/337.js#L145-L156) · [Before (L76-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/337.js#L76-L87)

```diff
- 
-     function Lf(ff, tf, If, bf, ef, Lf) {
-       ef > 0 ? (ef = function(ff, tf) {
-         return tf > 1023 ? ff * Math.pow(2, 1023) * Math.pow(2, tf - 1023) : tf < -1074 ? ff * Math.pow(2, -1074) * Math.pow(2, tf + 1074) : ff * Math.pow(2, tf)
-       }(1, ef - 136), ff[Lf + 0] = tf * ef, ff[Lf + 1] = If * ef, ff[Lf + 2] = bf * ef) : (ff[Lf + 0] = 0, ff[Lf + 1] = 0, ff[Lf + 2] = 0)
-     }
- 
-     function nf(ff, tf) {
-       let If, bf = "";
-       for (let ef = tf; ef < ff.length - tf && (If = String.fromCharCode(ff[ef]), "\n" != If); ef++) bf += If;
-       return bf
-     }
+     cx._FileFaces = [new fx("right", new Kx.m(1, 0, 0), new Kx.m(0, 0, -1), new Kx.m(0, -1, 0)), new fx("left", new Kx.m(-1, 0, 0), new Kx.m(0, 0, 1), new Kx.m(0, -1, 0)), new fx("up", new Kx.m(0, 1, 0), new Kx.m(1, 0, 0), new Kx.m(0, 0, 1)), new fx("down", new Kx.m(0, -1, 0), ne … [truncated]
+   },
+   53956: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       DDSTools: () => Zx
+     });
+     var Kx = Hx(41544),
+       rx = Hx(41392),
+       vx = Hx(53962),
+       Bx = Hx(41617);
+     const ox = 131072,
+       fx = 131072;
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L90-L109` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/337.js#L159) · [Before (L90-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/337.js#L90-L109)

```diff
-       let tf = nf(ff, 0);
-       if ("#" != tf[0] || "?" != tf[1]) throw "Bad HDR Format.";
-       let If = !1,
-         bf = !1,
-         ef = 0;
-       do {
-         ef += tf.length + 1, tf = nf(ff, ef), "FORMAT=32-bit_rle_rgbe" == tf ? bf = !0 : 0 == tf.length && (If = !0)
-       } while (!If);
-       if (!bf) throw "HDR Bad header format, unsupported FORMAT";
-       ef += tf.length + 1, tf = nf(ff, ef);
-       const Lf = /^-Y (.*) \+X (.*)$/g.exec(tf);
-       if (!Lf || Lf.length < 3) throw "HDR Bad header format, no size";
-       const Ef = parseInt(Lf[2]),
-         af = parseInt(Lf[1]);
-       if (Ef < 8 || Ef > 32767) throw "HDR Bad header format, unsupported size";
-       return ef += tf.length + 1, {
- ... (4 more removed lines; see GitHub link above)
+       return xx.charCodeAt(0) + (xx.charCodeAt(1) << 8) + (xx.charCodeAt(2) << 16) + (xx.charCodeAt(3) << 24)
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L111-L134` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/337.js#L161-L427) · [Before (L111-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/337.js#L111-L134)

```diff
- 
-     function af(ff, tf) {
-       return function(ff, tf) {
-         let If = tf.height;
-         const bf = tf.width;
-         let ef, nf, Ef, af, sf, Df, zf, uf, Xf = tf.dataPosition;
-         const of = new ArrayBuffer(4 * bf), Cf = new Uint8Array(of), wf = new ArrayBuffer(tf.width * tf.height * 4 * 3), Uf = new Float32Array(wf);
-         for (; If > 0;) {
-           if (ef = ff[Xf++], nf = ff[Xf++], Ef = ff[Xf++], af = ff[Xf++], 2 != ef || 2 != nf || 128 & Ef || tf.width < 8 || tf.width > 32767) return df(ff, tf);
-           if ((Ef << 8 | af) != bf) throw "HDR Bad header format, wrong scan line width";
-           for (Df = 0, uf = 0; uf < 4; uf++)
-             for (zf = (uf + 1) * bf; Df < zf;)
-               if (ef = ff[Xf++], nf = ff[Xf++], ef > 128) {
-                 if (sf = ef - 128, 0 == sf || sf > zf - Df) throw "HDR Bad Format, bad scanline data (run)";
-                 for (; sf-- > 0;) Cf[Df++] = nf
-               } else {
- ... (8 more removed lines; see GitHub link above)
+     const Tx = cx("DXT1"),
+       px = cx("DXT3"),
+       hx = cx("DXT5"),
+       Px = cx("DX10");
+     class Zx {
+       static GetDDSInfo(xx) {
+         const Ex = new Int32Array(xx.buffer, xx.byteOffset, 31),
+           Hx = new Int32Array(xx.buffer, xx.byteOffset, 35);
+         let Kx = 1;
+         Ex[2] & ox && (Kx = Math.max(1, Ex[7]));
+         const rx = Ex[21],
+           vx = rx === Px ? Hx[32] : 0;
+         let Bx = 0;
+         switch (rx) {
+           case 113:
+             Bx = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L136-L169` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/337.js#L429) · [Before (L136-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/337.js#L136-L169)

```diff
- 
-     function df(ff, tf) {
-       let If = tf.height;
-       const bf = tf.width;
-       let ef, nf, Ef, af, df, sf = tf.dataPosition;
-       const Df = new ArrayBuffer(tf.width * tf.height * 4 * 3),
-         zf = new Float32Array(Df);
-       for (; If > 0;) {
-         for (df = 0; df < tf.width; df++) ef = ff[sf++], nf = ff[sf++], Ef = ff[sf++], af = ff[sf++], Lf(zf, ef, nf, Ef, af, (tf.height - If) * bf * 3 + 3 * df);
-         If--
-       }
-       return zf
-     }
-     ef.FACE_LEFT = [new bf.o(-1, -1, -1), new bf.o(1, -1, -1), new bf.o(-1, 1, -1), new bf.o(1, 1, -1)], ef.FACE_RIGHT = [new bf.o(1, -1, 1), new bf.o(-1, -1, 1), new bf.o(1, 1, 1), new bf.o(-1, 1, 1)], ef.FACE_FRONT = [new bf.o(1, -1, -1), new bf.o(1, -1, 1), new bf.o(1, 1, -1), … [truncated]
-     class sf {
-       constructor() {
- ... (18 more removed lines; see GitHub link above)
+     Zx.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L2)

```diff
- export const ids = [338];
+ export const ids = [337, 338];
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L4)

```diff
-   53826: (ff, tf, If) => {
+   53975: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L6)

```diff
-       _KTXTextureLoader: () => of
+       _DDSTextureLoader: () => vx
```

#### 4. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L8-L9) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L8)

```diff
-     var bf = If(41192);
+     var Kx = Hx(41522),
+       rx = Hx(53956);
```

#### 5. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L10-L24` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L11-L12) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L10-L24)

```diff
-       constructor(ff, tf) {
-         if (this.data = ff, this.isInvalid = !1, !ef.IsValid(ff)) return this.isInvalid = !0, void bf.c.Error("texture missing KTX identifier");
-         const If = Uint32Array.BYTES_PER_ELEMENT,
-           Lf = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * If),
-           nf = 67305985 === Lf.getUint32(0, !0);
-         return this.glType = Lf.getUint32(1 * If, nf), this.glTypeSize = Lf.getUint32(2 * If, nf), this.glFormat = Lf.getUint32(3 * If, nf), this.glInternalFormat = Lf.getUint32(4 * If, nf), this.glBaseInternalFormat = Lf.getUint32(5 * If, nf), this.pixelWidth = Lf.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(ff, tf) {
-         switch (this.loadType) {
-           case ef.COMPRESSED_2D:
-             this._upload2DCompressedLevels(ff, tf);
-           case ef.TEX_2D:
-           case ef.COMPRESSED_3D:
-           case ef.TEX_3D:
-         }
+       constructor() {
+         this.supportCascades = !0
```

#### 6. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L26-L36` → after: `L14-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L14-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L14-L24) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L26-L36)

```diff
-       _upload2DCompressedLevels(ff, tf) {
-         let If = ef.HEADER_LEN + this.bytesOfKeyValueData,
-           bf = this.pixelWidth,
-           Lf = this.pixelHeight;
-         const nf = tf ? this.numberOfMipmapLevels : 1;
-         for (let ef = 0; ef < nf; ef++) {
-           const tf = new Int32Array(this.data.buffer, this.data.byteOffset + If, 1)[0];
-           If += 4;
-           for (let nf = 0; nf < this.numberOfFaces; nf++) {
-             const Ef = new Uint8Array(this.data.buffer, this.data.byteOffset + If, tf);
-             ff.mC()._uploadCompressedDataToTextureDirectly(ff, ff.format, bf, Lf, Ef, nf, ef), If += tf, If += 3 - (tf + 3) % 4
+       loadCubeData(xx, Ex, Hx, vx) {
+         const Bx = Ex.bS();
+         let ox, fx = !1,
+           cx = 1e3;
+         if (Array.isArray(xx))
+           for (let Kx = 0; Kx < xx.length; Kx++) {
+             const Hx = xx[Kx];
+             ox = rx.DDSTools.GetDDSInfo(Hx), Ex.width = ox.width, Ex.height = ox.height, fx = (ox.isRGB || ox.isLuminance || ox.mipmapCount > 1) && Ex.generateMipMaps, Bx._unpackFlipY(ox.isCompressed), rx.DDSTools.UploadDDSLevels(Bx, Ex, Hx, ox, fx, 6, -1, Kx), ox.isFourCC || 1 ! … [truncated]
+           } else {
+             const vx = xx;
+             ox = rx.DDSTools.GetDDSInfo(vx), Ex.width = ox.width, Ex.height = ox.height, Hx && (ox.sphericalPolynomial = new Kx.e), fx = (ox.isRGB || ox.isLuminance || ox.mipmapCount > 1) && Ex.generateMipMaps, Bx._unpackFlipY(ox.isCompressed), rx.DDSTools.UploadDDSLevels(Bx, Ex, … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L38-L46` → after: `L26-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L26-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L26-L39) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L38-L46)

```diff
-           bf = Math.max(1, .5 * bf), Lf = Math.max(1, .5 * Lf)
-         }
-       }
-       static IsValid(ff) {
-         if (ff.byteLength >= 12) {
-           const tf = new Uint8Array(ff.buffer, ff.byteOffset, 12);
-           if (171 === tf[0] && 75 === tf[1] && 84 === tf[2] && 88 === tf[3] && 32 === tf[4] && 49 === tf[5] && 49 === tf[6] && 187 === tf[7] && 13 === tf[8] && 10 === tf[9] && 26 === tf[10] && 10 === tf[11]) return !0
-         }
-         return !1
+         Bx._setCubeMapTextureParams(Ex, fx, cx), Ex.isReady = !0, Ex.onLoadedObservable.notifyObservers(Ex), Ex.onLoadedObservable.clear(), vx && vx({
+           isDDS: !0,
+           width: Ex.width,
+           info: ox,
+           data: xx,
+           texture: Ex
+         })
+       }
+       loadData(xx, Ex, Hx) {
+         const Kx = rx.DDSTools.GetDDSInfo(xx),
+           vx = (Kx.isRGB || Kx.isLuminance || Kx.mipmapCount > 1) && Ex.generateMipMaps && Math.max(Kx.width, Kx.height) >> Kx.mipmapCount - 1 === 1;
+         Hx(Kx.width, Kx.height, vx, Kx.isFourCC, (() => {
+           rx.DDSTools.UploadDDSLevels(Ex.bS(), Ex, xx, Kx, vx, 1)
+         }))
```

#### 8. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L49` → after: `L42-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L42-L51) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L49)

```diff
-     ef.HEADER_LEN = 64, ef.COMPRESSED_2D = 0, ef.COMPRESSED_3D = 1, ef.TEX_2D = 2, ef.TEX_3D = 3;
+   },
+   53962: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => cx
+     });
+     var Kx = Hx(41527),
+       rx = Hx(41544),
+       vx = Hx(41522),
+       Bx = Hx(41529),
+       ox = Hx(41593);
```

#### 9. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L51-L77` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L53-L54) · [Before (L51-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L51-L77)

```diff
-       constructor(ff) {
-         this._pendingActions = new Array, this._workerInfos = ff.map((ff => ({
-           workerPromise: Promise.resolve(ff),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const ff of this._workerInfos) ff.workerPromise.then((ff => {
-           ff.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(ff) {
-         this._executeOnIdleWorker(ff) || this._pendingActions.push(ff)
-       }
-       _executeOnIdleWorker(ff) {
- ... (11 more removed lines; see GitHub link above)
+       constructor(xx, Ex, Hx, Kx) {
+         this.name = xx, this.worldAxisForNormal = Ex, this.worldAxisForFileX = Hx, this.worldAxisForFileY = Kx
```

#### 10. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L80-L87` → after: `L57-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L57-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L57-L85) · [Before (L80-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L80-L87)

```diff
-     class nf extends Lf {
-       constructor(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nf.DefaultOptions;
-         super([]), this._maxWorkers = ff, this._createWorkerAsync = tf, this._options = If
-       }
-       push(ff) {
-         if (!this._executeOnIdleWorker(ff))
-           if (this._workerInfos.length < this._maxWorkers) {
+     class cx {
+       static _NearestPow2Floor(xx) {
+         return xx <= 1 ? 1 : 1 << Math.floor(Math.log2(xx))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(xx) {
+         if (!xx.isCube) return null;
+         xx.r_()?.bS().flushFramebuffer();
+         const Ex = xx.getSize().width,
+           Hx = xx._sphericalPolynomialTargetSize,
+           Kx = Hx > 0 ? this._NearestPow2Floor(Hx) : 0,
+           rx = !xx.noMipmap && !0 === xx._texture?.generateMipMaps,
+           vx = Kx > 0 && Kx < Ex && rx,
+           Bx = vx ? Math.max(0, Math.round(Math.log2(Ex / Kx))) : 0,
+           ox = vx ? Math.max(1, Math.floor(Ex / Math.pow(2, Bx))) : Ex,
+           fx = xx.readPixels(0, Bx, void 0, !1),
+           cx = xx.readPixels(1, Bx, void 0, !1);
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L89-L90` → after: `L87-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L87-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L87-L96) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L89-L90)

```diff
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
+               size: px,
+               right: vx,
+               left: rx,
+               up: Bx,
+               down: fx,
+               front: cx,
+               back: Tx,
+               format: 5,
+               type: rx instanceof Float32Array ? 1 : 0,
+               gammaSpace: Zx
```

#### 12. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L92-L103` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L98) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L92-L103)

```diff
-             this._workerInfos.push(tf), this._execute(tf, ff)
-           } else this._pendingActions.push(ff)
-       }
-       _execute(ff, tf) {
-         ff.timeoutId && (clearTimeout(ff.timeoutId), delete ff.timeoutId), super._execute(ff, ((If, bf) => {
-           tf(If, (() => {
-             bf(), ff.idle && (ff.timeoutId = setTimeout((() => {
-               ff.workerPromise.then((ff => {
-                 ff.terminate()
-               }));
-               const tf = this._workerInfos.indexOf(ff); - 1 !== tf && this._workerInfos.splice(tf, 1)
-             }), this._options.idleTimeElapsedBeforeRelease))
+             xx(this.ConvertCubeMapToSphericalPolynomial(hx))
```

#### 13. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L108-L116` → after: `L184-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L184-L195) · [Before (L108-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L108-L116)

```diff
-     nf.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
-     };
-     var Ef, af, df, sf = If(41438);
- 
-     function Df(ff, tf) {
-       const If = tf?.jsDecoderModule || KTX2DECODER;
-       ff && (ff.wasmBaseUrl && (If.Transcoder.WasmBaseUrl = ff.wasmBaseUrl), ff.wasmUASTCToASTC && (If.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ff.wasmUASTCToASTC), ff.wasmUASTCToBC7 && (If.LiteTranscoder_UASTC_BC7.WasmModuleURL = ff.wasmUASTCToBC7), ff.wasmUASTCToRGBA_UNORM &&  … [truncated]
-     }
+     cx._FileFaces = [new fx("right", new Kx.m(1, 0, 0), new Kx.m(0, 0, -1), new Kx.m(0, -1, 0)), new fx("left", new Kx.m(-1, 0, 0), new Kx.m(0, 0, 1), new Kx.m(0, -1, 0)), new fx("up", new Kx.m(0, 1, 0), new Kx.m(1, 0, 0), new Kx.m(0, 0, 1)), new fx("down", new Kx.m(0, -1, 0), ne … [truncated]
+   },
+   53956: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       DDSTools: () => Zx
+     });
+     var Kx = Hx(41544),
+       rx = Hx(41392),
+       vx = Hx(53962),
+       Bx = Hx(41617);
+     const ox = 131072,
+       fx = 131072;
```

#### 14. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L119-L133` → after: `L198-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L198-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L198-L218) · [Before (L119-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L119-L133)

```diff
-       let tf;
-       "undefined" === typeof ff && "undefined" !== typeof KTX2DECODER && (ff = KTX2DECODER), onmessage = If => {
-         if (If.data) switch (If.data.action) {
-           case "init": {
-             const bf = If.data.urls;
-             bf && (bf.jsDecoderModule && "undefined" === typeof ff && (importScripts(bf.jsDecoderModule), ff = KTX2DECODER), Df(bf)), If.data.wasmBinaries && Df(void 0, {
-               ...If.data.wasmBinaries,
-               jsDecoderModule: ff
-             }), tf = new ff.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             ff.KTX2Decoder.DefaultDecoderOptions = If.data.options;
+       return xx.charCodeAt(0) + (xx.charCodeAt(1) << 8) + (xx.charCodeAt(2) << 16) + (xx.charCodeAt(3) << 24)
+     }
+     const Tx = cx("DXT1"),
+       px = cx("DXT3"),
+       hx = cx("DXT5"),
+       Px = cx("DX10");
+     class Zx {
+       static GetDDSInfo(xx) {
+         const Ex = new Int32Array(xx.buffer, xx.byteOffset, 31),
+           Hx = new Int32Array(xx.buffer, xx.byteOffset, 35);
+         let Kx = 1;
+         Ex[2] & ox && (Kx = Math.max(1, Ex[7]));
+         const rx = Ex[21],
+           vx = rx === Px ? Hx[32] : 0;
+         let Bx = 0;
+         switch (rx) {
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L135-L153` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L220-L228) · [Before (L135-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L135-L153)

```diff
-           case "decode":
-             tf.decode(If.data.data, If.data.caps, If.data.options).then((ff => {
-               const tf = [];
-               for (let If = 0; If < ff.mipmaps.length; ++If) {
-                 const bf = ff.mipmaps[If];
-                 bf && bf.data && tf.push(bf.data.buffer)
-               }
-               postMessage({
-                 action: "decoded",
-                 success: !0,
-                 decodedData: ff
-               }, tf)
-             })).catch((ff => {
-               postMessage({
-                 action: "decoded",
-                 success: !1,
- ... (3 more removed lines; see GitHub link above)
+           case Px:
+             if (10 === vx) {
+               Bx = 2;
+               break
+             }
+             if (2 === vx) {
+               Bx = 1;
+               break
+             }
```

#### 16. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L155-L214` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L230-L240) · [Before (L155-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L155-L214)

```diff
-       }
-     }! function(ff) {
-       ff[ff.ETC1S = 0] = "ETC1S", ff[ff.UASTC4x4 = 1] = "UASTC4x4", ff[ff.RGBA32 = 2] = "RGBA32"
-     }(Ef || (Ef = {})),
-     function(ff) {
-       ff[ff.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ff[ff.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ff[ff.BC7_RGBA = 1] = "BC7_RGBA", ff[ff.BC3_RGBA = 2] = "BC3_RGBA", ff[ff.BC1_RGB = 3] = "BC1_RGB", ff[ff.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ff[ff.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(af || (af = {})),
-     function(ff) {
-       ff[ff.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ff[ff.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ff[ff.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ff[ff.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(df || (df = {}));
-     class uf {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(ff) {
-         if (uf._WorkerPoolPromise || uf._DecoderModulePromise) return;
- ... (44 more removed lines; see GitHub link above)
+         return {
+           width: Ex[4],
+           height: Ex[3],
+           mipmapCount: Kx,
+           isFourCC: 4 === (4 & Ex[20]),
+           isRGB: 64 === (64 & Ex[20]),
+           isLuminance: (Ex[20] & fx) === fx,
+           isCube: 512 === (512 & Ex[28]),
+           isCompressed: rx === Tx || rx === px || rx === hx,
+           dxgiFormat: vx,
+           textureType: Bx
```

#### 17. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L217-L255` → after: `L243-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L243-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L243-L264) · [Before (L217-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L217-L255)

```diff
-       async _uploadAsync(ff, tf, If) {
-         const bf = await this._decodeAsync(ff, If);
-         this._createTexture(bf, tf, If)
-       }
-       async _decodeAsync(ff, tf) {
-         const If = this._engine.getCaps(),
-           bf = {
-             astc: !!If.astc,
-             bptc: !!If.bptc,
-             s3tc: !!If.s3tc,
-             pvrtc: !!If.pvrtc,
-             etc2: !!If.etc2,
-             etc1: !!If.etc1
-           };
-         if (uf._WorkerPoolPromise) {
-           const If = await uf._WorkerPoolPromise;
- ... (23 more removed lines; see GitHub link above)
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
+         const ox = new Float32Array(Kx),
+           fx = new Uint16Array(rx, Hx);
+         let cx = 0;
+         for (let Tx = 0; Tx < Ex; Tx++)
+           for (let Ex = 0; Ex < xx; Ex++) {
+             const Hx = 4 * (Ex + Tx * xx);
+             ox[cx] = (0, Bx.d)(fx[Hx]), ox[cx + 1] = (0, Bx.d)(fx[Hx + 1]), ox[cx + 2] = (0, Bx.d)(fx[Hx + 2]), Zx.StoreLODInAlphaChannel ? ox[cx + 3] = vx : ox[cx + 3] = (0, Bx.d)(fx[Hx + 3]), cx += 4
+           }
+         return ox
+       }
+       static _GetHalfFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
+         if (Zx.StoreLODInAlphaChannel) {
+           const ox = new Uint16Array(Kx),
+             fx = new Uint16Array(rx, Hx);
+           let cx = 0;
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L257-L267` → after: `L266-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L266-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L266-L278) · [Before (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L257-L267)

```diff
-         if (uf._DecoderModulePromise) {
-           const bf = await uf._DecoderModulePromise;
-           return uf.DefaultDecoderOptions.isDirty && (uf._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = uf.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((ef, Lf) => {
-             bf.decode(ff, If, tf).then((ff => {
-               ef(ff)
-             })).catch((ff => {
-               Lf({
-                 message: ff
-               })
-             }))
-           }))
+         return new Uint16Array(rx, Hx, Kx)
+       }
+       static _GetFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
+         if (Zx.StoreLODInAlphaChannel) {
+           const Bx = new Float32Array(Kx),
+             ox = new Float32Array(rx, Hx);
+           let fx = 0;
+           for (let Hx = 0; Hx < Ex; Hx++)
+             for (let Ex = 0; Ex < xx; Ex++) {
+               const Kx = 4 * (Ex + Hx * xx);
+               Bx[fx] = ox[Kx], Bx[fx + 1] = ox[Kx + 1], Bx[fx + 2] = ox[Kx + 2], Bx[fx + 3] = vx, fx += 4
+             }
+           return Bx
```

#### 19. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L269-L277` → after: `L280-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L280-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L280-L371) · [Before (L269-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L269-L277)

```diff
-         throw new Error("KTX2 decoder module is not available")
-       }
-       _createTexture(ff, tf, If) {
-         if ((ff.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, tf), If && (If.transcodedFormat = ff.transcodedFormat, If.isInGammaSpace = ff.isInGammaSpace, If.hasAlpha = ff.hasAlpha, If.transcoderName = ff.transcoderName);
-         let bf = !0;
-         switch (ff.transcodedFormat) {
-           case 32856:
-             tf.type = 0, tf.format = 5;
+         return new Float32Array(rx, Hx, Kx)
+       }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(xx, Ex, Hx, Kx, rx, vx) {
+         const ox = new Uint16Array(Kx),
+           fx = new Float32Array(rx, Hx);
+         let cx = 0;
+         for (let Tx = 0; Tx < Ex; Tx++)
+           for (let Ex = 0; Ex < xx; Ex++) ox[cx] = (0, Bx.i)(fx[cx]), ox[cx + 1] = (0, Bx.i)(fx[cx + 1]), ox[cx + 2] = (0, Bx.i)(fx[cx + 2]), Zx.StoreLODInAlphaChannel ? ox[cx + 3] = (0, Bx.i)(vx) : ox[cx + 3] = (0, Bx.i)(fx[cx + 3]), cx += 4;
+         return ox
+       }
+       static _GetFloatAsUIntRGBAArrayBuffer(xx, Ex, Hx, rx, vx, Bx) {
+         const ox = new Uint8Array(rx),
+           fx = new Float32Array(vx, Hx);
+         let cx = 0;
+         for (let Tx = 0; Tx < Ex; Tx++)
+           for (let Ex = 0; Ex < xx; Ex++) {
+ ... (76 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L279-L280` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L373-L374) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L279-L280)

```diff
-           case 33321:
-             tf.type = 0, tf.format = 6;
+           case hx:
+             Dx = 16, wx = 33779;
```

#### 21. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L282-L283` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L376-L377) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L282-L283)

```diff
-           case 33323:
-             tf.type = 0, tf.format = 7;
+           case 113:
+             Xx = !0, Fx = 64;
```

#### 22. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L286-L299` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L398) · [Before (L286-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L286-L299)

```diff
-             tf.format = ff.transcodedFormat, bf = !1
-         }
-         if (tf._gammaSpace = ff.isInGammaSpace, tf.generateMipMaps = ff.mipmaps.length > 1, tf.width = ff.mipmaps[0].width, tf.height = ff.mipmaps[0].height, ff.errors) throw new Error("KTX2 container - could not transcode the data. " + ff.errors);
-         for (let ef = 0; ef < ff.mipmaps.length; ++ef) {
-           const If = ff.mipmaps[ef];
-           if (!If || !If.data) throw new Error("KTX2 container - could not transcode one of the image");
-           bf ? (tf.width = If.width, tf.height = If.height, this._engine._uploadDataToTextureDirectly(tf, If.data, 0, ef, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(tf, ff.transcodedFormat, If.width, If.height, If.data, 0, ef)
-         }
-         tf._extension = ".ktx2", tf.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(ff) {
-         if (ff.byteLength >= 12) {
-           const tf = new Uint8Array(ff.buffer, ff.byteOffset, 12);
-           if (171 === tf[0] && 75 === tf[1] && 84 === tf[2] && 88 === tf[3] && 32 === tf[4] && 50 === tf[5] && 48 === tf[6] && 187 === tf[7] && 13 === tf[8] && 10 === tf[9] && 26 === tf[10] && 10 === tf[11]) return !0
+             return void rx.d.Error(["Unsupported FourCC code:", (qx = ux, String.fromCharCode(255 & qx, qx >> 8 & 255, qx >> 16 & 255, qx >> 24 & 255))])
```

#### 23. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L301-L416` → after: `L400-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L400-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L400-L448) · [Before (L301-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L301-L416)

```diff
-         return !1
-       }
-     }
- 
-     function Xf(ff) {
-       switch (ff) {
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
- ... (100 more removed lines; see GitHub link above)
+         var qx;
+         const gx = Zx._ExtractLongWordOrder(Gx[23]),
+           Vx = Zx._ExtractLongWordOrder(Gx[24]),
+           Ix = Zx._ExtractLongWordOrder(Gx[25]),
+           lx = Zx._ExtractLongWordOrder(Gx[26]);
+         Xx && (wx = xx._getRGBABufferInternalSizedFormat(Kx.textureType)), bx = 1, Gx[2] & ox && !1 !== Bx && (bx = Math.max(1, Gx[7]));
+         const yx = jx || 0,
+           Ux = xx.getCaps();
+         for (let rx = yx; rx < fx; rx++) {
+           for (ax = Gx[4], Rx = Gx[3], Qx = 0; Qx < bx; ++Qx) {
+             if (-1 === cx || cx === Qx) {
+               const vx = -1 === cx ? Qx : 0;
+               if (!Kx.isCompressed && Kx.isFourCC) {
+                 Ex.format = 5, nx = ax * Rx * 4;
+                 let Kx = null;
+                 if (xx._badOS || xx._badDesktopOS || !Ux.textureHalfFloat && !Ux.textureFloat) 128 === Fx ? (Kx = Zx._GetFloatAsUIntRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, Hx.buffer, vx), Sx && 0 == vx && Sx.push(Zx._GetFloatRGBAArrayBuffer(ax, Rx, Hx.byteOffset + tx, nx, … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L419-L450` → after: `L452-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/338.js#L452-L465) · [Before (L419-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/338.js#L419-L450)

```diff
-         }), this._ktx2DecoderOptions = ff, ff
-       }
-     };
-     class of {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(ff, tf, If, bf) {
-         if (Array.isArray(ff)) return;
-         tf._invertVScale = !tf.invertY;
-         const Lf = tf.mC(),
-           nf = new ef(ff, 6),
-           Ef = Xf(nf.glInternalFormat);
-         null !== Ef ? (tf.format = Ef, tf._useSRGBBuffer = Lf._getUseSRGBBuffer(!0, !tf.generateMipMaps), tf._gammaSpace = !0) : tf.format = nf.glInternalFormat;
-         const af = nf.numberOfMipmapLevels > 1 && tf.generateMipMaps;
-         Lf._unpackFlipY(!0), nf.uploadLevels(tf, tf.generateMipMaps), tf.width = nf.pixelWidth, tf.height = nf.pixelHeight, Lf._setCubeMapTextureParams(tf, af, nf.numberOfMipmapLevels - 1), tf.isReady = !0, tf.onLoadedObservable.notifyObservers(tf), tf.onLoadedObservable.clear(), … [truncated]
- ... (16 more removed lines; see GitHub link above)
+           if (void 0 !== jx) break
+         }
+         Sx && Sx.length > 0 ? Kx.sphericalPolynomial = vx.d.ConvertCubeMapToSphericalPolynomial({
+           size: Gx[4],
+           right: Sx[0],
+           left: Sx[1],
+           up: Sx[2],
+           down: Sx[3],
+           front: Sx[4],
+           back: Sx[5],
+           format: 5,
+           type: 1,
+           gammaSpace: !1
+         }) : Kx.sphericalPolynomial = void 0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L4)

```diff
-   53835: (ff, tf, If) => {
+   53984: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L6)

```diff
-       _TGATextureLoader: () => Ef
+       _ENVTextureLoader: () => sx
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L8` → after: `L8-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L8-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L8-L1420) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L8)

```diff
-     var bf = If(41192);
+     var Kx = Hx(41470),
+       rx = Hx(41527),
+       vx = Hx(41544),
+       Bx = Hx(41522),
+       ox = Hx(41354),
+       fx = Hx(41554),
+       cx = (Hx(41630), Hx(41556)),
+       Tx = Hx(41657),
+       px = Hx(41363),
+       hx = Hx(41384),
+       Px = Hx(41563),
+       Zx = Hx(41586),
+       jx = Hx(41552),
+       Yx = Hx(41448),
+       Sx = Hx(53989);
+     let dx = (() => {
+ ... (1397 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L12-L23` → after: `L1425-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1425-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L1425-L1438) · [Before (L12-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L12-L23)

```diff
-       return {
-         id_length: ff[tf++],
-         colormap_type: ff[tf++],
-         image_type: ff[tf++],
-         colormap_index: ff[tf++] | ff[tf++] << 8,
-         colormap_length: ff[tf++] | ff[tf++] << 8,
-         colormap_size: ff[tf++],
-         origin: [ff[tf++] | ff[tf++] << 8, ff[tf++] | ff[tf++] << 8],
-         width: ff[tf++] | ff[tf++] << 8,
-         height: ff[tf++] | ff[tf++] << 8,
-         pixel_size: ff[tf++],
-         flags: ff[17]
+       for (let Bx = 0; Bx < Ux.length; Bx++)
+         if (Ex.getUint8(Hx++) !== Ux[Bx]) return ax.d.Error("Not a babylon environment map"), null;
+       let Kx, rx = "";
+       for (; Kx = Ex.getUint8(Hx++);) rx += String.fromCharCode(Kx);
+       let vx = JSON.parse(rx);
+       return vx = Mx(vx), vx.binaryDataPosition = Hx, vx.specular && (vx.specular.lodGenerationScale = vx.specular.lodGenerationScale || .8), vx
+     }
+ 
+     function Mx(xx) {
+       if (xx.version > 2) throw new Error(`Unsupported babylon environment map version "${xx.version}". Latest supported version is "2".`);
+       return 2 === xx.version ? xx : xx = {
+         ...xx,
+         version: 2,
+         imageType: yx
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L28-L66` → after: `L1443-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1443-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L1443-L1502) · [Before (L28-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L28-L66)

```diff
-       if (tf.length < 19) return void bf.c.Error("Unable to load TGA file - Not enough data to contain header");
-       let If = 18;
-       const Lf = ef(tf);
-       if (Lf.id_length + If > tf.length) return void bf.c.Error("Unable to load TGA file - Not enough data");
-       If += Lf.id_length;
-       let Ef, af = !1,
-         df = !1,
-         sf = !1;
-       switch (Lf.image_type) {
-         case 9:
-           af = !0;
-         case 1:
-           df = !0;
-           break;
-         case 10:
-           af = !0;
- ... (23 more removed lines; see GitHub link above)
+       const Hx = (Ex = Mx(Ex)).specular;
+       let Kx = Math.log2(Ex.width);
+       if (Kx = Math.round(Kx) + 1, Hx.mipmaps.length !== 6 * Kx) throw new Error(`Unsupported specular mipmaps number "${Hx.mipmaps.length}"`);
+       const rx = new Array(Kx);
+       for (let vx = 0; vx < Kx; vx++) {
+         rx[vx] = new Array(6);
+         for (let Kx = 0; Kx < 6; Kx++) {
+           const Bx = Hx.mipmaps[6 * vx + Kx];
+           rx[vx][Kx] = new Uint8Array(xx.buffer, xx.byteOffset + Ex.binaryDataPosition + Bx.position, Bx.length)
+         }
+       }
+       return rx
+     }
+ 
+     function ex(xx, Ex) {
+       Ex = Mx(Ex);
+ ... (44 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L68-L85` → after: `L1504-L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1504-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L1504-L1506) · [Before (L68-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L68-L85)

```diff
-       } else Ef = tf.subarray(If, If + (df ? Lf.width * Lf.height : zf));
-       switch ((48 & Lf.flags) >> 4) {
-         default:
-         case 2:
-           Xf = 0, Cf = 1, Jf = Lf.width, of = 0, wf = 1, Uf = Lf.height;
-           break;
-         case 0:
-           Xf = 0, Cf = 1, Jf = Lf.width, of = Lf.height - 1, wf = -1, Uf = -1;
-           break;
-         case 3:
-           Xf = Lf.width - 1, Cf = -1, Jf = -1, of = 0, wf = 1, Uf = Lf.height;
-           break;
-         case 1:
-           Xf = Lf.width - 1, Cf = -1, Jf = -1, of = Lf.height - 1, wf = -1, Uf = -1
-       }
-       const rf = "_getImageData" + (sf ? "Grey" : "") + Lf.pixel_size + "bits",
- ... (2 more removed lines; see GitHub link above)
+           px()
+         }
+       }))
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L87-L113` → after: `L1508-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1508-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L1508-L1562) · [Before (L87-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L87-L113)

```diff
-     const nf = {
-       GetTGAHeader: ef,
-       UploadContent: Lf,
-       _getImageData8bits: function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
-         const df = If,
-           sf = tf,
-           Df = ff.width,
-           zf = ff.height;
-         let uf, Xf, of, Cf = 0;
-         const wf = new Uint8Array(Df * zf * 4);
-         for (of = bf; of !== Lf; of += ef)
-           for (Xf = nf; Xf !== af; Xf += Ef, Cf++) uf = df[Cf], wf[4 * (Xf + Df * of) + 3] = 255, wf[4 * (Xf + Df * of) + 2] = sf[3 * uf + 0], wf[4 * (Xf + Df * of) + 1] = sf[3 * uf + 1], wf[4 * (Xf + Df * of) + 0] = sf[3 * uf + 2];
-         return wf
-       },
-       _getImageData16bits: function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
-         const df = If,
- ... (11 more removed lines; see GitHub link above)
+     async function Ox(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yx;
+       const Kx = xx.bS();
+       xx.format = 5, xx.type = 0, xx.generateMipMaps = !0, xx._cachedAnisotropicFilteringLevel = null, Kx.updateTextureSamplingMode(3, xx), await ix(xx, Ex, !0, Hx), xx.isReady = !0
+     }
+     async function Wx(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yx,
+         rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const vx = xx.bS(),
+         Bx = new ox.e(vx, 5),
+         cx = new fx.b(vx, Bx);
+       xx._irradianceTexture = cx, cx._dominantDirection = rx, Bx.isCube = !0, Bx.format = 5, Bx.type = 0, Bx.generateMipMaps = !0, Bx._cachedAnisotropicFilteringLevel = null, Bx.generateMipMaps = !0, Bx.width = Hx, Bx.height = Hx, vx.updateTextureSamplingMode(3, Bx), await ix(Bx, … [truncated]
+     }
+     async function ix(xx, Ex, rx) {
+       let Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yx;
+       if (!(0, Kx.h)(xx.width)) throw new Error("Texture size must be a power of two");
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L115-L155` → after: `L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L1564) · [Before (L115-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L115-L155)

```diff
-         return Cf
-       },
-       _getImageData24bits: function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
-         const df = If,
-           sf = ff.width,
-           Df = ff.height;
-         let zf, uf, Xf = 0;
-         const of = new Uint8Array(sf * Df * 4);
-         for (uf = bf; uf !== Lf; uf += ef)
-           for (zf = nf; zf !== af; zf += Ef, Xf += 3) of [4 * (zf + sf * uf) + 3] = 255, of [4 * (zf + sf * uf) + 2] = df[Xf + 0], of [4 * (zf + sf * uf) + 1] = df[Xf + 1], of [4 * (zf + sf * uf) + 0] = df[Xf + 2];
-         return of
-       },
-       _getImageData32bits: function(ff, tf, If, bf, ef, Lf, nf, Ef, af) {
-         const df = If,
-           sf = ff.width,
-           Df = ff.height;
- ... (25 more removed lines; see GitHub link above)
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L157` → after: `L1566-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1566-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L1566-L1625) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L157)

```diff
-     };
+       const Gx = [];
+       for (let Hx = 0; Hx < Ex.length; Hx++)
+         for (let Kx = 0; Kx < 6; Kx++) {
+           const rx = Ex[Hx][Kx],
+             vx = (0, lx.g)(rx),
+             ox = new Blob([vx], {
+               type: Bx
+             }),
+             fx = URL.createObjectURL(ox);
+           let cx;
+           if (Tx._features.forceBitmapOverHTMLImageElement) cx = Tx.createImageBitmap(ox, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none"
+           }).then((async Ex => await Lx(Ex, Tx, px, Px, fx, Kx, Hx, hx, jx, Zx, xx)));
+           else {
+             const Ex = new Image;
+ ... (44 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L162-L163` → after: `L1630-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1630-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L1630-L1756) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L162-L163)

```diff
-       loadCubeData() {
-         throw ".env not supported in Cube."
+       loadCubeData(xx, Ex, Hx, Kx, rx) {
+         if (Array.isArray(xx)) return;
+         const vx = kx(xx);
+         if (vx) {
+           Ex.width = vx.width, Ex.height = vx.width;
+           try {
+             Cx || (Cx = !0, fx.b.prototype._sphericalPolynomialTargetSize = 0, fx.b.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(fx.b.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Nx.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = xx, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+ ... (111 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L165-L169` → after: `L1758-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L1758-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/339.js#L1758-L1913) · [Before (L165-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/339.js#L165-L169)

```diff
-       loadData(ff, tf, If) {
-         const bf = new Uint8Array(ff.buffer, ff.byteOffset, ff.byteLength),
-           nf = ef(bf);
-         If(nf.width, nf.height, tf.generateMipMaps, !1, (() => {
-           Lf(tf, bf)
+       constructor(xx) {
+         this.alphaMode = 0, this.onEffectCreatedObservable = new vx.b(void 0, !0), this.onApplyObservable = new vx.b, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
+           ...xx,
+           name: xx.name || "effectWrapper",
+           engine: xx.engine,
+           uniforms: xx.uniforms || xx.uniformNames || [],
+           uniformNames: void 0,
+           samplers: xx.samplers || xx.samplerNames || [],
+           samplerNames: void 0,
+           attributeNames: xx.attributeNames || ["position"],
+           uniformBuffers: xx.uniformBuffers || [],
+           defines: xx.defines || "",
+           useShaderStore: xx.useShaderStore || !1,
+           vertexUrl: xx.vertexUrl || xx.vertexShader || "postprocess",
+           vertexShader: void 0,
+           fragmentShader: xx.fragmentShader || "pass",
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/340.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/340.js#L4)

```diff
-   53838: (ff, tf, If) => {
+   53971: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/340.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/340.js#L6-L7)

```diff
-       ReadExrDataAsync: () => ut,
-       _ExrTextureLoader: () => zt
+       _IESTextureLoader: () => ox
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9-L26` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/340.js#L8) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/340.js#L9-L26)

```diff
-     var bf = If(41192),
-       ef = If(41350),
-       Lf = If(41423);
-     const nf = 4,
-       Ef = 4,
-       af = 1,
-       df = 2,
-       sf = 8,
-       Df = 65536,
-       zf = Df >> 3,
-       uf = 14,
-       Xf = 65537,
-       of = 1 << uf,
-       Cf = of - 1,
-       wf = 59,
-       Uf = 63,
- ... (2 more removed lines; see GitHub link above)
+     var Kx = Hx(41544);
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L28-L33` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/340.js#L10-L11) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/340.js#L28-L33)

```diff
-     function Of(ff, tf) {
-       const If = new Uint8Array(ff);
-       let bf = 0;
-       for (; 0 != If[tf.value + bf];) bf += 1;
-       const ef = (new TextDecoder).decode(If.slice(tf.value, tf.value + bf));
-       return tf.value = tf.value + bf + 1, ef
+     function rx(xx) {
+       return xx.split(" ").filter((xx => "" !== xx)).map((xx => parseFloat(xx)))
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L36-L163` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/340.js#L14-L17) · [Before (L36-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/340.js#L36-L163)

```diff
-     function kf(ff, tf) {
-       const If = ff.getInt32(tf.value, !0);
-       return tf.value += nf, If
-     }
- 
-     function Kf(ff, tf) {
-       const If = ff.getUint32(tf.value, !0);
-       return tf.value += nf, If
-     }
- 
-     function lf(ff, tf) {
-       const If = ff.getUint8(tf.value);
-       return tf.value += af, If
-     }
- 
-     function Bf(ff, tf) {
- ... (112 more removed lines; see GitHub link above)
+     function vx(xx, Ex, Hx) {
+       for (; Hx.length !== Ex;) {
+         const Ex = rx(xx.lines[xx.index++]);
+         Hx.push(...Ex)
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L167-L171` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/340.js#L21-L44) · [Before (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/340.js#L167-L171)

```diff
-     function Rf(ff) {
-       for (let tf = 1; tf < ff.length; tf++) {
-         const If = ff[tf - 1] + ff[tf] - 128;
-         ff[tf] = If
-       }
+     function Bx(xx, Ex, Hx) {
+       let rx = 0,
+         vx = 0,
+         Bx = 0,
+         ox = 0,
+         fx = 0,
+         cx = 0;
+       for (let Kx = 0; Kx < xx.numberOfHorizontalAngles - 1; Kx++)
+         if (Hx < xx.horizontalAngles[Kx + 1] || Kx === xx.numberOfHorizontalAngles - 2) {
+           vx = Kx, Bx = xx.horizontalAngles[Kx], ox = xx.horizontalAngles[Kx + 1];
+           break
+         } for (let Kx = 0; Kx < xx.numberOfVerticalAngles - 1; Kx++)
+         if (Ex < xx.verticalAngles[Kx + 1] || Kx === xx.numberOfVerticalAngles - 2) {
+           rx = Kx, fx = xx.verticalAngles[Kx], cx = xx.verticalAngles[Kx + 1];
+           break
+         } const Tx = ox - Bx,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L725-L726` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/340.js#L50-L51) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/340.js#L725-L726)

```diff
-       loadCubeData(ff, tf, If, bf, ef) {
-         throw ".exr not supported in Cube."
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L729-L743` → after: `L54-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L54-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/340.js#L54-L98) · [Before (L729-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/340.js#L729-L743)

```diff
-         const ef = new DataView(ff.buffer),
-           Lf = {
-             value: 0
-           },
-           nf = mf(ef, Lf);
-         st(nf, ef, Lf, ct.DefaultOutputType).then((ff => {
-           Dt(ff, nf, ef, Lf);
-           const bf = nf.dataWindow.xMax - nf.dataWindow.xMin + 1,
-             Ef = nf.dataWindow.yMax - nf.dataWindow.yMin + 1;
-           If(bf, Ef, tf.generateMipMaps, !1, (() => {
-             const If = tf.mC();
-             tf.format = nf.format, tf.type = ff.textureType, tf.invertY = !1, tf._gammaSpace = !nf.linearSpace, ff.byteArray && If._uploadDataToTextureDirectly(tf, ff.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((ff => {
-           bf.c.Error("Failed to load EXR texture: ", ff)
+         const Kx = function(xx) {
+           const Ex = {
+               lines: new TextDecoder("utf-8").decode(xx).split("\n"),
+               index: 0
+             },
+             Hx = {
+               version: Ex.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (Ex.index = 1; Ex.lines.length > 0 && !Ex.lines[Ex.index].includes("TILT=");) Ex.index++;
+           Ex.lines[Ex.index].includes("INCLUDE"), Ex.index++;
+           const Kx = rx(Ex.lines[Ex.index++]);
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4-L239` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/341.js#L4) · [Before (L4-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/341.js#L4-L239)

```diff
-   53917: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
-     });
-     var bf = If(41197);
-     const ef = "bakedVertexAnimation",
-       Lf = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   53872: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => nf
- ... (220 more removed lines; see GitHub link above)
+   53979: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L241` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/341.js#L6) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/341.js#L241)

```diff
-       defaultVertexShader: () => At
+       _BasisTextureLoader: () => dx
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L243-L266` → after: `L8-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L8-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/341.js#L8-L138) · [Before (L243-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/341.js#L243-L266)

```diff
-     var bf = If(41197);
-     const ef = "decalVertexDeclaration",
-       Lf = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-         name: ef,
-         shader: Lf
-       },
-       Ef = "defaultVertexDeclaration",
-       af = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     bf.b.IncludesShadersStore[Ef] || (bf.b.IncludesShadersStore[Ef] = af);
-     const df = {
-       name: Ef,
-       shader: af
-     };
-     var sf = If(53852),
- ... (8 more removed lines; see GitHub link above)
+     var Kx, rx = Hx(41636),
+       vx = Hx(41392),
+       Bx = Hx(43572),
+       ox = Hx(41354);
+ 
+     function fx() {
+       const xx = 0,
+         Ex = 1,
+         Hx = 2,
+         Kx = 3,
+         rx = 6,
+         vx = 8,
+         Bx = 9,
+         ox = 10,
+         fx = 14;
+       let cx = null;
+ ... (115 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L268-L285` → after: `L140-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L140-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/341.js#L140-L234) · [Before (L268-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/341.js#L268-L285)

```diff
-     var Cf = If(53868),
-       wf = If(53870),
-       Uf = If(53872),
-       Jf = If(53878);
-     const rf = "prePassVertexDeclaration",
-       Tf = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
-     bf.b.IncludesShadersStore[rf] || (bf.b.IncludesShadersStore[rf] = Tf);
-     const Of = {
-       name: rf,
-       shader: Tf
-     };
-     var kf = If(53885);
-     const Kf = "samplerVertexDeclaration",
-       lf = "#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0\nvarying vec2 v_VARYINGNAME_UV;\n#endif\n";
-     bf.b.IncludesShadersStore[Kf] || (bf.b.IncludesShadersStore[Kf] = lf);
-     const Bf = {
- ... (2 more removed lines; see GitHub link above)
+     let Tx = null,
+       px = null,
+       hx = 0;
+     const Px = async () => (Tx || (Tx = new Promise(((xx, Ex) => {
+       px ? xx(px) : rx.e.LoadFileAsync(rx.e.GetBabylonScriptURL(cx.WasmModuleURL)).then((Hx => {
+         if ("function" !== typeof URL) return Ex("Basis transcoder requires an environment with a URL constructor");
+         const Kx = URL.createObjectURL(new Blob([`(${fx})()`], {
+           type: "application/javascript"
+         }));
+         px = new Worker(Kx), async function(xx, Ex, Hx) {
+           return await new Promise(((Kx, vx) => {
+             const Bx = Ex => {
+               "init" === Ex.data.action ? (xx.removeEventListener("message", Bx), Kx(xx)) : "error" === Ex.data.action && vx(Ex.data.error || "error initializing worker")
+             };
+             xx.addEventListener("message", Bx), xx.postMessage({
+               action: "init",
+ ... (79 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L287-L292` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/341.js#L236-L237) · [Before (L287-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/341.js#L287-L292)

```diff
-       Qf = "bumpVertexDeclaration",
-       Yf = "#if defined(BUMP) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     bf.b.IncludesShadersStore[Qf] || (bf.b.IncludesShadersStore[Qf] = Yf);
-     const Af = {
-       name: Qf,
-       shader: Yf
+       TranscodeAsync: Zx,
+       LoadTextureFromTranscodeResult: Yx
```

#### 6. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L294-L395` → after: `L239-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L239-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/341.js#L239-L284) · [Before (L294-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/341.js#L294-L395)

```diff
-     var Sf = If(53894),
-       Vf = If(53900);
-     const jf = "lightVxFragmentDeclaration",
-       Rf = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
-     bf.b.IncludesShadersStore[jf] || (bf.b.IncludesShadersStore[jf] = Rf);
-     const Pf = {
-         name: jf,
-         shader: Rf
-       },
-       yf = "lightVxUboDeclaration",
-       mf = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
-     bf.b.IncludesShadersStore[yf] || (bf.b.IncludesShadersStore[yf] = mf);
-     const hf = {
-         name: yf,
-         shader: mf
-       },
- ... (86 more removed lines; see GitHub link above)
+     class dx {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(xx, Ex, Hx, Kx, vx) {
+         if (Array.isArray(xx)) return;
+         const Bx = Ex.bS().getCaps(),
+           ox = {
+             supportedCompressionFormats: {
+               etc1: !!Bx.etc1,
+               s3tc: !!Bx.s3tc,
+               pvrtc: !!Bx.pvrtc,
+               etc2: !!Bx.etc2,
+               astc: !!Bx.astc,
+               bc7: !!Bx.bptc
+             }
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/342.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/342.js#L4-L6)

```diff
-   53861: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => nf
+   54005: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       _HDRTextureLoader: () => Tx
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L15` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/342.js#L8-L74) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/342.js#L8-L15)

```diff
-     var bf = If(41197);
-     If(53852), If(53858);
-     const ef = "defaultUboDeclaration",
-       Lf = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
+     var Kx = Hx(41527);
+     class rx {
+       static ConvertPanoramaToCubemap(xx, Ex, Hx, Kx) {
+         let rx, vx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Bx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!xx) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (xx.length != Ex * Hx * 3) {
+           if (xx.length != Ex * Hx * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           rx = 4
+         } else rx = 3;
+         return {
+           front: this.CreateCubemapTexture(Kx, this.FACE_FRONT, xx, Ex, Hx, vx, Bx, rx),
+           back: this.CreateCubemapTexture(Kx, this.FACE_BACK, xx, Ex, Hx, vx, Bx, rx),
+           left: this.CreateCubemapTexture(Kx, this.FACE_LEFT, xx, Ex, Hx, vx, Bx, rx),
+           right: this.CreateCubemapTexture(Kx, this.FACE_RIGHT, xx, Ex, Hx, vx, Bx, rx),
+           up: this.CreateCubemapTexture(Kx, this.FACE_UP, xx, Ex, Hx, vx, Bx, rx),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L17-L28` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/342.js#L76-L80) · [Before (L17-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/342.js#L17-L28)

```diff
-   },
-   53885: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => nf
-     });
-     var bf = If(41197);
-     const ef = "mainUVVaryingDeclaration",
-       Lf = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
+ 
+     function vx(xx, Ex, Hx, Kx, rx, vx) {
+       rx > 0 ? (rx = function(xx, Ex) {
+         return Ex > 1023 ? xx * Math.pow(2, 1023) * Math.pow(2, Ex - 1023) : Ex < -1074 ? xx * Math.pow(2, -1074) * Math.pow(2, Ex + 1074) : xx * Math.pow(2, Ex)
+       }(1, rx - 136), xx[vx + 0] = Ex * rx, xx[vx + 1] = Hx * rx, xx[vx + 2] = Kx * rx) : (xx[vx + 0] = 0, xx[vx + 1] = 0, xx[vx + 2] = 0)
```

#### 4. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L30-L41` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/342.js#L82-L86) · [Before (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/342.js#L30-L41)

```diff
-   },
-   53858: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
-     });
-     var bf = If(41197);
-     const ef = "meshUboDeclaration",
-       Lf = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
+ 
+     function Bx(xx, Ex) {
+       let Hx, Kx = "";
+       for (let rx = Ex; rx < xx.length - Ex && (Hx = String.fromCharCode(xx[rx]), "\n" != Hx); rx++) Kx += Hx;
+       return Kx
```

#### 5. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L43-L54` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/342.js#L88-L109) · [Before (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/342.js#L43-L54)

```diff
-   },
-   53852: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
-     });
-     var bf = If(41197);
-     const ef = "sceneUboDeclaration",
-       Lf = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
+ 
+     function ox(xx) {
+       let Ex = Bx(xx, 0);
+       if ("#" != Ex[0] || "?" != Ex[1]) throw "Bad HDR Format.";
+       let Hx = !1,
+         Kx = !1,
+         rx = 0;
+       do {
+         rx += Ex.length + 1, Ex = Bx(xx, rx), "FORMAT=32-bit_rle_rgbe" == Ex ? Kx = !0 : 0 == Ex.length && (Hx = !0)
+       } while (!Hx);
+       if (!Kx) throw "HDR Bad header format, unsupported FORMAT";
+       rx += Ex.length + 1, Ex = Bx(xx, rx);
+       const vx = /^-Y (.*) \+X (.*)$/g.exec(Ex);
+       if (!vx || vx.length < 3) throw "HDR Bad header format, no size";
+       const ox = parseInt(vx[2]),
+         fx = parseInt(vx[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L56-L230` → after: `L111-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L111-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/342.js#L111-L171) · [Before (L56-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/342.js#L56-L230)

```diff
-   },
-   53942: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       defaultPixelShader: () => yt
-     });
-     var bf = If(41197);
-     const ef = "decalFragmentDeclaration",
-       Lf = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-         name: ef,
-         shader: Lf
-       },
-       Ef = "defaultFragmentDeclaration",
-       af = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     bf.b.IncludesShadersStore[Ef] || (bf.b.IncludesShadersStore[Ef] = af);
- ... (159 more removed lines; see GitHub link above)
+ 
+     function fx(xx, Ex) {
+       return function(xx, Ex) {
+         let Hx = Ex.height;
+         const Kx = Ex.width;
+         let rx, Bx, ox, fx, Tx, px, hx, Px, Zx = Ex.dataPosition;
+         const jx = new ArrayBuffer(4 * Kx),
+           Yx = new Uint8Array(jx),
+           Sx = new ArrayBuffer(Ex.width * Ex.height * 4 * 3),
+           dx = new Float32Array(Sx);
+         for (; Hx > 0;) {
+           if (rx = xx[Zx++], Bx = xx[Zx++], ox = xx[Zx++], fx = xx[Zx++], 2 != rx || 2 != Bx || 128 & ox || Ex.width < 8 || Ex.width > 32767) return cx(xx, Ex);
+           if ((ox << 8 | fx) != Kx) throw "HDR Bad header format, wrong scan line width";
+           for (px = 0, Px = 0; Px < 4; Px++)
+             for (hx = (Px + 1) * Kx; px < hx;)
+               if (rx = xx[Zx++], Bx = xx[Zx++], rx > 128) {
+ ... (45 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/343.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/343.js#L4-L6)

```diff
-   53980: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => nf
+   54014: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       _KTXTextureLoader: () => jx
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L8-L145` → after: `L8-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L8-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/343.js#L8-L451) · [Before (L8-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/343.js#L8-L145)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneFragment",
-       Lf = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   53971: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
-     });
-     var bf = If(41197);
-     const ef = "clipPlaneFragmentDeclaration",
-       Lf = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (122 more removed lines; see GitHub link above)
+     var Kx = Hx(41392);
+     class rx {
+       constructor(xx, Ex) {
+         if (this.data = xx, this.isInvalid = !1, !rx.IsValid(xx)) return this.isInvalid = !0, void Kx.d.Error("texture missing KTX identifier");
+         const Hx = Uint32Array.BYTES_PER_ELEMENT,
+           vx = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Hx),
+           Bx = 67305985 === vx.getUint32(0, !0);
+         return this.glType = vx.getUint32(1 * Hx, Bx), this.glTypeSize = vx.getUint32(2 * Hx, Bx), this.glFormat = vx.getUint32(3 * Hx, Bx), this.glInternalFormat = vx.getUint32(4 * Hx, Bx), this.glBaseInternalFormat = vx.getUint32(5 * Hx, Bx), this.pixelWidth = vx.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(xx, Ex) {
+         switch (this.loadType) {
+           case rx.COMPRESSED_2D:
+             this._upload2DCompressedLevels(xx, Ex);
+           case rx.TEX_2D:
+           case rx.COMPRESSED_3D:
+           case rx.TEX_3D:
+ ... (428 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/344.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/344.js#L4-L6)

```diff
-   53980: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => nf
+   54020: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       _TGATextureLoader: () => ox
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/344.js#L8-L86) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/344.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneFragment",
-       Lf = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41392);
+ 
+     function rx(xx) {
+       let Ex = 0;
+       return {
+         id_length: xx[Ex++],
+         colormap_type: xx[Ex++],
+         image_type: xx[Ex++],
+         colormap_index: xx[Ex++] | xx[Ex++] << 8,
+         colormap_length: xx[Ex++] | xx[Ex++] << 8,
+         colormap_size: xx[Ex++],
+         origin: [xx[Ex++] | xx[Ex++] << 8, xx[Ex++] | xx[Ex++] << 8],
+         width: xx[Ex++] | xx[Ex++] << 8,
+         height: xx[Ex++] | xx[Ex++] << 8,
+         pixel_size: xx[Ex++],
+         flags: xx[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L13-L112` → after: `L88-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L88-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/344.js#L88-L99) · [Before (L13-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/344.js#L13-L112)

```diff
-       name: ef,
-       shader: Lf
-     }
-   },
-   53971: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
-     });
-     var bf = If(41197);
-     const ef = "clipPlaneFragmentDeclaration",
-       Lf = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
- ... (84 more removed lines; see GitHub link above)
+       GetTGAHeader: rx,
+       UploadContent: vx,
+       _getImageData8bits: function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
+         const cx = Hx,
+           Tx = Ex,
+           px = xx.width,
+           hx = xx.height;
+         let Px, Zx, jx, Yx = 0;
+         const Sx = new Uint8Array(px * hx * 4);
+         for (jx = Kx; jx !== vx; jx += rx)
+           for (Zx = Bx; Zx !== fx; Zx += ox, Yx++) Px = cx[Yx], Sx[4 * (Zx + px * jx) + 3] = 255, Sx[4 * (Zx + px * jx) + 2] = Tx[3 * Px + 0], Sx[4 * (Zx + px * jx) + 1] = Tx[3 * Px + 1], Sx[4 * (Zx + px * jx) + 0] = Tx[3 * Px + 2];
+         return Sx
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L114-L121` → after: `L101-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L101-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/344.js#L101-L171) · [Before (L114-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/344.js#L114-L121)

```diff
-       Xf = "skyPixelShader",
-       of = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
-     bf.b.ShadersStore[Xf] || (bf.b.ShadersStore[Xf] = of);
-     const Cf = [ef.d, Lf.b, nf.c, Ef.c, af.c, df.c, sf.b, uf];
-     for (const Uf of Cf) bf.b.IncludesShadersStore[Uf.name] || (bf.b.IncludesShadersStore[Uf.name] = Uf.shader);
-     const wf = {
-       name: Xf,
-       shader: of
+       _getImageData16bits: function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
+         const cx = Hx,
+           Tx = xx.width,
+           px = xx.height;
+         let hx, Px, Zx, jx = 0;
+         const Yx = new Uint8Array(Tx * px * 4);
+         for (Zx = Kx; Zx !== vx; Zx += rx)
+           for (Px = Bx; Px !== fx; Px += ox, jx += 2) {
+             hx = cx[jx + 0] + (cx[jx + 1] << 8);
+             const xx = 255 * ((31744 & hx) >> 10) / 31 | 0,
+               Ex = 255 * ((992 & hx) >> 5) / 31 | 0,
+               Hx = 255 * (31 & hx) / 31 | 0;
+             Yx[4 * (Px + Tx * Zx) + 0] = xx, Yx[4 * (Px + Tx * Zx) + 1] = Ex, Yx[4 * (Px + Tx * Zx) + 2] = Hx, Yx[4 * (Px + Tx * Zx) + 3] = 32768 & hx ? 0 : 255
+           }
+         return Yx
+       },
+ ... (55 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/345.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/345.js#L4-L6)

```diff
-   53868: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => nf
+   54025: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       ReadExrDataAsync: () => pE,
+       _ExrTextureLoader: () => TE
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L8-L30` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/345.js#L9-L771) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/345.js#L8-L30)

```diff
-     var bf = If(41197);
-     const ef = "helperFunctions",
-       Lf = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   64876: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       rgbdDecodePixelShader: () => af
-     });
-     var bf = If(41197),
-       ef = If(53868);
-     const Lf = "rgbdDecodePixelShader",
- ... (7 more removed lines; see GitHub link above)
+     var Kx = Hx(41392),
+       rx = Hx(41544),
+       vx = Hx(41617);
+     const Bx = 4,
+       ox = 4,
+       fx = 1,
+       cx = 2,
+       Tx = 8,
+       px = 65536,
+       hx = px >> 3,
+       Px = 14,
+       Zx = 65537,
+       jx = 1 << Px,
+       Yx = jx - 1,
+       Sx = 59,
+       dx = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L4` → after: `L4-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L4-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/346.js#L4-L109) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/346.js#L4)

```diff
-   53868: (ff, tf, If) => {
+   54113: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "bakedVertexAnimation",
+       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54070: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Bx
+ ... (90 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L8` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/346.js#L113-L126) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/346.js#L8)

```diff
-     var bf = If(41197);
+     var Kx = Hx(41401);
+     const rx = "fogVertexDeclaration",
+       vx = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54055: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Bx
+     });
+     var Kx = Hx(41401);
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L11-L17` → after: `L129-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L129-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/346.js#L129-L239) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/346.js#L11-L17)

```diff
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   64899: (ff, tf, If) => {
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54075: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "instancesDeclaration",
+       vx = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+ ... (95 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L19-L27` → after: `L241-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L241-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/346.js#L241-L392) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/346.js#L19-L27)

```diff
-       rgbdEncodePixelShader: () => af
-     });
-     var bf = If(41197),
-       ef = If(53868);
-     const Lf = "rgbdEncodePixelShader",
-       nf = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     bf.b.ShadersStore[Lf] || (bf.b.ShadersStore[Lf] = nf);
-     const Ef = [ef.c];
-     for (const df of Ef) bf.b.IncludesShadersStore[df.name] || (bf.b.IncludesShadersStore[df.name] = df.shader);
+       defaultVertexShader: () => nE
+     });
+     var Kx = Hx(41401);
+     const rx = "decalVertexDeclaration",
+       vx = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+         name: rx,
+         shader: vx
+       },
+       ox = "defaultVertexDeclaration",
+       fx = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     Kx.d.IncludesShadersStore[ox] || (Kx.d.IncludesShadersStore[ox] = fx);
+     const cx = {
+       name: ox,
+       shader: fx
+ ... (136 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L4)

```diff
-   53917: (ff, tf, If) => {
+   54047: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "bakedVertexAnimation",
-       Lf = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     Hx(54035), Hx(54039);
+     const rx = "defaultUboDeclaration",
+       vx = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L17` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L18) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L17)

```diff
-   53872: (ff, tf, If) => {
+   54081: (xx, Ex, Hx) => {
```

#### 4. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L19-L32` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L20) · [Before (L19-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L19-L32)

```diff
-       b: () => nf
-     });
-     var bf = If(41197);
-     const ef = "bakedVertexAnimationDeclaration",
-       Lf = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   53870: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => nf
+       c: () => Bx
```

#### 5. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L34-L37` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L22-L25) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L34-L37)

```diff
-     var bf = If(41197);
-     const ef = "bonesDeclaration",
-       Lf = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "mainUVVaryingDeclaration",
+       vx = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 6. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L43` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L31) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L43)

```diff
-   53914: (ff, tf, If) => {
+   54039: (xx, Ex, Hx) => {
```

#### 7. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L47-L50` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L35-L38) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L47-L50)

```diff
-     var bf = If(41197);
-     const ef = "bonesVertex",
-       Lf = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "meshUboDeclaration",
+       vx = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 8. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L56` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L44) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L56)

```diff
-   53922: (ff, tf, If) => {
+   54035: (xx, Ex, Hx) => {
```

#### 9. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L58` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L46) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L58)

```diff
-       b: () => nf
+       e: () => Bx
```

#### 10. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L60-L63` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L48-L51) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L60-L63)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneVertex",
-       Lf = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "sceneUboDeclaration",
+       vx = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 11. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L69-L71` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L57-L59) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L69-L71)

```diff
-   53894: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
+   54140: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       defaultPixelShader: () => gE
```

#### 12. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L73-L76` → after: `L61-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L61-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L61-L71) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L73-L76)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneVertexDeclaration",
-       Lf = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "decalFragmentDeclaration",
+       vx = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+         name: rx,
+         shader: vx
+       },
+       ox = "defaultFragmentDeclaration",
+       fx = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     Kx.d.IncludesShadersStore[ox] || (Kx.d.IncludesShadersStore[ox] = fx);
```

#### 13. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L80-L89` → after: `L75-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L75-L83) · [Before (L80-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L80-L89)

```diff
-     }
-   },
-   53929: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => nf
-     });
-     var bf = If(41197);
-     const ef = "fogVertex",
-       Lf = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     };
+     var Tx = Hx(54035),
+       px = Hx(54039),
+       hx = Hx(54047),
+       Px = Hx(54142),
+       Zx = Hx(54146);
+     const jx = "oitDeclaration",
+       Yx = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
+     Kx.d.IncludesShadersStore[jx] || (Kx.d.IncludesShadersStore[jx] = Yx);
```

#### 14. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L93-L102` → after: `L87-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L87-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L87-L148) · [Before (L93-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L93-L102)

```diff
-     }
-   },
-   53900: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => nf
-     });
-     var bf = If(41197);
-     const ef = "fogVertexDeclaration",
-       Lf = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     };
+     var dx = Hx(54081),
+       Gx = Hx(54055);
+     const ux = "lightFragmentDeclaration",
+       ax = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
+     Kx.d.IncludesShadersStore[ux] || (Kx.d.IncludesShadersStore[ux] = ax);
+     const Rx = {
+         name: ux,
+         shader: ax
+       },
+       tx = "lightUboDeclaration",
+       Ax = "#ifdef LIGHT{X}\nuniform Light{X}\n{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;\n#ifdef SPOTLIGHT{X}\nvec4 vLightDirection;vec4 vLightFalloff;\n#elif defined(POINTLIGHT{X})\nvec4 vLightFalloff;\n#elif defined(HEMILIGHT{X})\nvec3 vLightGround;\n#elif define … [truncated]
+     Kx.d.IncludesShadersStore[tx] || (Kx.d.IncludesShadersStore[tx] = Ax);
+     const bx = {
+         name: tx,
+         shader: Ax
+ ... (46 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L106-L115` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L152-L171) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L106-L115)

```diff
-     }
-   },
-   53878: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
-     });
-     var bf = If(41197);
-     const ef = "instancesDeclaration",
-       Lf = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     };
+     var ix = Hx(54149),
+       zx = Hx(54155);
+     const Nx = "textureRepetitionFunctions",
+       Cx = "#if TEXTURE_REPETITION_MODE>0\nvec4 _texRepHash4(vec2 p) {return fract(sin(vec4(\n1.0+dot(p,vec2(37.0,17.0)),\n2.0+dot(p,vec2(11.0,47.0)),\n3.0+dot(p,vec2(41.0,29.0)),\n4.0+dot(p,vec2(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nvec4 _texRepSample … [truncated]
+     Kx.d.IncludesShadersStore[Nx] || (Kx.d.IncludesShadersStore[Nx] = Cx);
+     const sx = {
+         name: Nx,
+         shader: Cx
+       },
+       xE = "bumpFragmentMainFunctions",
+       EE = "#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE … [truncated]
+     Kx.d.IncludesShadersStore[xE] || (Kx.d.IncludesShadersStore[xE] = EE);
+     const HE = {
+         name: xE,
+         shader: EE
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L119-L128` → after: `L175-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L175-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L175-L210) · [Before (L119-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L119-L128)

```diff
-     }
-   },
-   53906: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
-     });
-     var bf = If(41197);
-     const ef = "instancesVertex",
-       Lf = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     };
+     var BE = Hx(54158),
+       oE = Hx(54094),
+       fE = Hx(54164),
+       cE = Hx(54171);
+     const TE = "bumpFragment",
+       pE = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
+     Kx.d.IncludesShadersStore[TE] || (Kx.d.IncludesShadersStore[TE] = pE);
+     const hE = {
+         name: TE,
+         shader: pE
+       },
+       PE = "decalFragment",
+       ZE = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
+     Kx.d.IncludesShadersStore[PE] || (Kx.d.IncludesShadersStore[PE] = ZE);
+     const jE = {
+ ... (20 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L132-L141` → after: `L214-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L214-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/347.js#L214-L228) · [Before (L132-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/347.js#L132-L141)

```diff
-     }
-   },
-   53931: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
-     });
-     var bf = If(41197);
-     const ef = "vertexColorMixing",
-       Lf = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     };
+     var bE = Hx(54180),
+       QE = Hx(54185);
+     const nE = "oitFragment",
+       wE = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
+     Kx.d.IncludesShadersStore[nE] || (Kx.d.IncludesShadersStore[nE] = wE);
+     const DE = {
+         name: nE,
+         shader: wE
+       },
+       FE = "defaultPixelShader",
+       XE = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
+     Kx.d.ShadersStore[FE] || (Kx.d.ShadersStore[FE] = XE);
+     const qE = [Bx, cx, Tx.e, px.c, hx.d, Px.b, Zx.c, Sx, dx.c, Gx.c, Rx, bx, wx, Xx, Vx, yx, Mx, mx, Wx, ix.b, zx.c, sx, HE, vE, BE.c, oE.e, fE.e, cE.d, hE, jE, dE, aE, AE, bE.b, QE.b, DE];
+     for (const VE of qE) Kx.d.IncludesShadersStore[VE.name] || (Kx.d.IncludesShadersStore[VE.name] = VE.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L4)

```diff
-   53922: (ff, tf, If) => {
+   54171: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L6)

```diff
-       b: () => nf
+       d: () => Bx
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneVertex",
-       Lf = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneFragment",
+       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L17)

```diff
-   53894: (ff, tf, If) => {
+   54158: (xx, Ex, Hx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L19)

```diff
-       d: () => nf
+       c: () => Bx
```

#### 6. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L21-L24)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneVertexDeclaration",
-       Lf = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneFragmentDeclaration",
+       vx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 7. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L30)

```diff
-   53929: (ff, tf, If) => {
+   54185: (xx, Ex, Hx) => {
```

#### 8. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L34-L37)

```diff
-     var bf = If(41197);
-     const ef = "fogVertex",
-       Lf = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogFragment",
+       vx = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 9. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L43)

```diff
-   53900: (ff, tf, If) => {
+   54164: (xx, Ex, Hx) => {
```

#### 10. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L47-L50)

```diff
-     var bf = If(41197);
-     const ef = "fogVertexDeclaration",
-       Lf = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogFragmentDeclaration",
+       vx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 11. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L56)

```diff
-   53904: (ff, tf, If) => {
+   54055: (xx, Ex, Hx) => {
```

#### 12. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L58)

```diff
-       b: () => nf
+       c: () => Bx
```

#### 13. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L60-L63)

```diff
-     var bf = If(41197);
-     const ef = "logDepthDeclaration",
-       Lf = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "helperFunctions",
+       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 14. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L69)

```diff
-   53938: (ff, tf, If) => {
+   54149: (xx, Ex, Hx) => {
```

#### 15. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L71)

```diff
-       e: () => nf
+       b: () => Bx
```

#### 16. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L73-L76)

```diff
-     var bf = If(41197);
-     const ef = "logDepthVertex",
-       Lf = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "imageProcessingDeclaration",
+       vx = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 17. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L82-L84` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L82-L84) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L82-L84)

```diff
-   66621: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       particlesVertexShader: () => uf
+   54155: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Bx
```

#### 18. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L86-L97` → after: `L86-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L86-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/348.js#L86-L142) · [Before (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/348.js#L86-L97)

```diff
-     var bf = If(41197),
-       ef = If(53894),
-       Lf = If(53900),
-       nf = If(53904),
-       Ef = If(53922),
-       af = If(53929),
-       df = If(53938);
-     const sf = "particlesVertexShader",
-       Df = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
-     bf.b.ShadersStore[sf] || (bf.b.ShadersStore[sf] = Df);
-     const zf = [ef.d, Lf.e, nf.b, Ef.b, af.b, df.e];
-     for (const Xf of zf) bf.b.IncludesShadersStore[Xf.name] || (bf.b.IncludesShadersStore[Xf.name] = Xf.shader);
+     var Kx = Hx(41401);
+     const rx = "imageProcessingFunctions",
+       vx = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54094: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "logDepthDeclaration",
+       vx = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L4)

```diff
-   53922: (ff, tf, If) => {
+   54171: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L6)

```diff
-       b: () => nf
+       d: () => Bx
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneVertex",
-       Lf = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneFragment",
+       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L17)

```diff
-   53894: (ff, tf, If) => {
+   54158: (xx, Ex, Hx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L19)

```diff
-       d: () => nf
+       c: () => Bx
```

#### 6. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L21-L24)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneVertexDeclaration",
-       Lf = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneFragmentDeclaration",
+       vx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 7. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L30)

```diff
-   53929: (ff, tf, If) => {
+   54185: (xx, Ex, Hx) => {
```

#### 8. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L34-L37)

```diff
-     var bf = If(41197);
-     const ef = "fogVertex",
-       Lf = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogFragment",
+       vx = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 9. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L43)

```diff
-   53900: (ff, tf, If) => {
+   54164: (xx, Ex, Hx) => {
```

#### 10. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L47-L50)

```diff
-     var bf = If(41197);
-     const ef = "fogVertexDeclaration",
-       Lf = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogFragmentDeclaration",
+       vx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 11. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L56)

```diff
-   53904: (ff, tf, If) => {
+   54055: (xx, Ex, Hx) => {
```

#### 12. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L58)

```diff
-       b: () => nf
+       c: () => Bx
```

#### 13. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L60-L63)

```diff
-     var bf = If(41197);
-     const ef = "logDepthDeclaration",
-       Lf = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "helperFunctions",
+       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 14. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L69)

```diff
-   53938: (ff, tf, If) => {
+   54094: (xx, Ex, Hx) => {
```

#### 15. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L73-L76)

```diff
-     var bf = If(41197);
-     const ef = "logDepthVertex",
-       Lf = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "logDepthDeclaration",
+       vx = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 16. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L82` → after: `L82-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L82-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L82-L95) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L82)

```diff
-   66632: (ff, tf, If) => {
+   54180: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "logDepthFragment",
+       vx = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   66706: (xx, Ex, Hx) => {
```

#### 17. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L84` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L97) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L84)

```diff
-       skyVertexShader: () => uf
+       skyPixelShader: () => Sx
```

#### 18. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L86-L97` → after: `L99-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L99-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/349.js#L99-L118) · [Before (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/349.js#L86-L97)

```diff
-     var bf = If(41197),
-       ef = If(53904),
-       Lf = If(53894),
-       nf = If(53900),
-       Ef = If(53922),
-       af = If(53938),
-       df = If(53929);
-     const sf = "skyVertexShader",
-       Df = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
-     bf.b.ShadersStore[sf] || (bf.b.ShadersStore[sf] = Df);
-     const zf = [ef.b, Lf.d, nf.e, Ef.b, af.e, df.b];
-     for (const Xf of zf) bf.b.IncludesShadersStore[Xf.name] || (bf.b.IncludesShadersStore[Xf.name] = Xf.shader);
+     var Kx = Hx(41401),
+       rx = Hx(54158),
+       vx = Hx(54094),
+       Bx = Hx(54164),
+       ox = Hx(54055),
+       fx = Hx(54171),
+       cx = Hx(54180),
+       Tx = Hx(54185);
+     const px = "imageProcessingCompatibility",
+       hx = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     Kx.d.IncludesShadersStore[px] || (Kx.d.IncludesShadersStore[px] = hx);
+     const Px = {
+         name: px,
+         shader: hx
+       },
+       Zx = "skyPixelShader",
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   53980: (ff, tf, If) => {
+   54055: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/350.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/350.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneFragment",
-       Lf = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "helperFunctions",
+       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/350.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/350.js#L17-L19)

```diff
-   53971: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
+   64884: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       rgbdDecodePixelShader: () => fx
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L21-L69` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/350.js#L21-L27) · [Before (L21-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/350.js#L21-L69)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneFragmentDeclaration",
-       Lf = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     bf.b.IncludesShadersStore[ef] || (bf.b.IncludesShadersStore[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   53986: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => nf
-     });
-     var bf = If(41197);
-     const ef = "fogFragment",
-       Lf = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
- ... (33 more removed lines; see GitHub link above)
+     var Kx = Hx(41401),
+       rx = Hx(54055);
+     const vx = "rgbdDecodePixelShader",
+       Bx = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     Kx.d.ShadersStore[vx] || (Kx.d.ShadersStore[vx] = Bx);
+     const ox = [rx.c];
+     for (const cx of ox) Kx.d.IncludesShadersStore[cx.name] || (Kx.d.IncludesShadersStore[cx.name] = cx.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/351.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/351.js#L4-L17)

```diff
-   54065: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => nf
-     });
-     var bf = If(41197);
-     const ef = "bakedVertexAnimation",
-       Lf = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   54028: (ff, tf, If) => {
+   54055: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L21-L126` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/351.js#L8) · [Before (L21-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/351.js#L21-L126)

```diff
-     var bf = If(41197);
-     const ef = "bakedVertexAnimationDeclaration",
-       Lf = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   54020: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => nf
-     });
-     var bf = If(41197);
-     const ef = "bonesDeclaration",
-       Lf = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
- ... (90 more removed lines; see GitHub link above)
+     var Kx = Hx(41401);
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L128-L220` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/351.js#L10-L11) · [Before (L128-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/351.js#L128-L220)

```diff
-       Lf = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   54035: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => nf
-     });
-     var bf = If(41197);
-     const ef = "instancesDeclaration",
-       Lf = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
-     const nf = {
- ... (77 more removed lines; see GitHub link above)
+       vx = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L226-L239` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/351.js#L17) · [Before (L226-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/351.js#L226-L239)

```diff
-   54090: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
-     });
-     var bf = If(41197);
-     const ef = "vertexColorMixing",
-       Lf = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   53995: (ff, tf, If) => {
+   64906: (xx, Ex, Hx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L241-L385` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/351.js#L19-L27) · [Before (L241-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/351.js#L241-L385)

```diff
-       defaultVertexShaderWGSL: () => Bt
-     });
-     var bf = If(41197),
-       ef = If(54e3),
-       Lf = If(54003),
-       nf = If(54006);
-     const Ef = "uvAttributeDeclaration",
-       af = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[Ef] || (bf.b.IncludesShadersStoreWGSL[Ef] = af);
-     const df = {
-       name: Ef,
-       shader: af
-     };
-     var sf = If(54013),
-       Df = If(54020),
-       zf = If(54028),
- ... (129 more removed lines; see GitHub link above)
+       rgbdEncodePixelShader: () => fx
+     });
+     var Kx = Hx(41401),
+       rx = Hx(54055);
+     const vx = "rgbdEncodePixelShader",
+       Bx = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     Kx.d.ShadersStore[vx] || (Kx.d.ShadersStore[vx] = Bx);
+     const ox = [rx.c];
+     for (const cx of ox) Kx.d.IncludesShadersStore[cx.name] || (Kx.d.IncludesShadersStore[cx.name] = cx.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L4)

```diff
-   54147: (ff, tf, If) => {
+   54113: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneFragment",
-       Lf = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "bakedVertexAnimation",
+       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L17)

```diff
-   54138: (ff, tf, If) => {
+   54070: (xx, Ex, Hx) => {
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L21-L24)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneFragmentDeclaration",
-       Lf = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "bakedVertexAnimationDeclaration",
+       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L30-L44` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L30) · [Before (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L30-L44)

```diff
-   54006: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
-     });
-     var bf = If(41197);
-     If(54e3), If(54003);
-     const ef = "defaultUboDeclaration",
-       Lf = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   54161: (ff, tf, If) => {
+   54064: (xx, Ex, Hx) => {
```

#### 6. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L48-L51` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L34-L37) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L48-L51)

```diff
-     var bf = If(41197);
-     const ef = "fogFragment",
-       Lf = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "bonesDeclaration",
+       vx = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 7. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L57` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L43) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L57)

```diff
-   54144: (ff, tf, If) => {
+   54108: (xx, Ex, Hx) => {
```

#### 8. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L59` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L45) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L59)

```diff
-       b: () => nf
+       e: () => Bx
```

#### 9. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L61-L64` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L47-L50) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L61-L64)

```diff
-     var bf = If(41197);
-     const ef = "fogFragmentDeclaration",
-       Lf = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "bonesVertex",
+       vx = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 10. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L70` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L56) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L70)

```diff
-   54013: (ff, tf, If) => {
+   54118: (xx, Ex, Hx) => {
```

#### 11. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L72` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L58) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L72)

```diff
-       d: () => nf
+       e: () => Bx
```

#### 12. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L74-L77` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L60-L63) · [Before (L74-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L74-L77)

```diff
-     var bf = If(41197);
-     const ef = "helperFunctions",
-       Lf = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneVertex",
+       vx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 13. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L83-L96` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L69) · [Before (L83-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L83-L96)

```diff
-   54125: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => nf
-     });
-     var bf = If(41197);
-     const ef = "imageProcessingDeclaration",
-       Lf = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   54129: (ff, tf, If) => {
+   54083: (xx, Ex, Hx) => {
```

#### 14. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L100-L116` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L73-L76) · [Before (L100-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L100-L116)

```diff
-     var bf = If(41197);
-     const ef = "imageProcessingFunctions",
-       Lf = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   54049: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => nf
-     });
-     var bf = If(41197);
-     const ef = "logDepthDeclaration",
-       Lf = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
- ... (1 more removed lines; see GitHub link above)
+     var Kx = Hx(41401);
+     const rx = "clipPlaneVertexDeclaration",
+       vx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 15. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L122` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L82) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L122)

```diff
-   54153: (ff, tf, If) => {
+   54124: (xx, Ex, Hx) => {
```

#### 16. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L126-L155` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L86-L89) · [Before (L126-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L126-L155)

```diff
-     var bf = If(41197);
-     const ef = "logDepthFragment",
-       Lf = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   54038: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => nf
-     });
-     var bf = If(41197);
-     const ef = "mainUVVaryingDeclaration",
-       Lf = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
- ... (14 more removed lines; see GitHub link above)
+     var Kx = Hx(41401);
+     const rx = "fogVertex",
+       vx = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 17. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L161` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L95) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L161)

```diff
-   54003: (ff, tf, If) => {
+   54092: (xx, Ex, Hx) => {
```

#### 18. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L163` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L97) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L163)

```diff
-       d: () => nf
+       c: () => Bx
```

#### 19. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L165-L168` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L99-L102) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L165-L168)

```diff
-     var bf = If(41197);
-     const ef = "meshUboDeclaration",
-       Lf = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogVertexDeclaration",
+       vx = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 20. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L174` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L108) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L174)

```diff
-   54110: (ff, tf, If) => {
+   54075: (xx, Ex, Hx) => {
```

#### 21. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L178-L181` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L112-L115) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L178-L181)

```diff
-     var bf = If(41197);
-     const ef = "objectIdFunctions",
-       Lf = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "instancesDeclaration",
+       vx = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 22. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L187` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L121) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L187)

```diff
-   54116: (ff, tf, If) => {
+   54100: (xx, Ex, Hx) => {
```

#### 23. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L191-L195` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L125-L128) · [Before (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L191-L195)

```diff
-     var bf = If(41197);
-     If(54110);
-     const ef = "prePassDeclaration",
-       Lf = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "instancesVertex",
+       vx = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 24. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L201` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L134) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L201)

```diff
-   54e3: (ff, tf, If) => {
+   54129: (xx, Ex, Hx) => {
```

#### 25. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L203` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L136) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L203)

```diff
-       d: () => nf
+       b: () => Bx
```

#### 26. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L205-L208` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L138-L141) · [Before (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L205-L208)

```diff
-     var bf = If(41197);
-     const ef = "sceneUboDeclaration",
-       Lf = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "vertexColorMixing",
+       vx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 27. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L214` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L147) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L214)

```diff
-   54103: (ff, tf, If) => {
+   54367: (xx, Ex, Hx) => {
```

#### 28. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L216-L296` → after: `L149-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L149-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L149-L161) · [Before (L216-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L216-L296)

```diff
-       defaultPixelShaderWGSL: () => St
-     });
-     var bf = If(41197),
-       ef = If(54e3),
-       Lf = If(54003),
-       nf = If(54006),
-       Ef = If(54110),
-       af = If(54116);
-     const df = "oitDeclaration",
-       sf = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[df] || (bf.b.IncludesShadersStoreWGSL[df] = sf);
-     const Df = {
-       name: df,
-       shader: sf
-     };
-     var zf = If(54038),
- ... (65 more removed lines; see GitHub link above)
+       colorVertexShader: () => dx
+     });
+     var Kx = Hx(41401),
+       rx = Hx(54064),
+       vx = Hx(54070),
+       Bx = Hx(54083),
+       ox = Hx(54092),
+       fx = Hx(54075),
+       cx = Hx(54100),
+       Tx = Hx(54108),
+       px = Hx(54113),
+       hx = Hx(54118),
+       Px = Hx(54124),
```

#### 29. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L298-L372` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/352.js#L163-L167) · [Before (L298-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/352.js#L298-L372)

```diff
-     const Mf = "textureRepetitionFunctions",
-       Wf = "#if TEXTURE_REPETITION_MODE>0\nfn _texRepHash4(p: vec2f)->vec4f {return fract(sin(vec4f(\n1.0+dot(p,vec2f(37.0,17.0)),\n2.0+dot(p,vec2f(11.0,47.0)),\n3.0+dot(p,vec2f(41.0,29.0)),\n4.0+dot(p,vec2f(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nfn _te … [truncated]
-     bf.b.IncludesShadersStoreWGSL[Mf] || (bf.b.IncludesShadersStoreWGSL[Mf] = Wf);
-     const qf = {
-         name: Mf,
-         shader: Wf
-       },
-       gf = "bumpFragmentMainFunctions",
-       pf = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
-     bf.b.IncludesShadersStoreWGSL[gf] || (bf.b.IncludesShadersStoreWGSL[gf] = pf);
-     const Ff = {
-         name: gf,
-         shader: pf
-       },
-       Hf = "bumpFragmentFunctions",
-       ft = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
- ... (59 more removed lines; see GitHub link above)
+     const jx = "colorVertexShader",
+       Yx = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+     Kx.d.ShadersStore[jx] || (Kx.d.ShadersStore[jx] = Yx);
+     const Sx = [rx.b, vx.e, Bx.b, ox.c, fx.d, cx.c, Tx.e, px.b, hx.e, Px.d, Zx.b];
+     for (const Gx of Sx) Kx.d.IncludesShadersStore[Gx.name] || (Kx.d.IncludesShadersStore[Gx.name] = Gx.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L4)

```diff
-   54147: (ff, tf, If) => {
+   54118: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L6)

```diff
-       b: () => nf
+       e: () => Bx
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneFragment",
-       Lf = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneVertex",
+       vx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 4. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L17)

```diff
-   54138: (ff, tf, If) => {
+   54083: (xx, Ex, Hx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L19)

```diff
-       e: () => nf
+       b: () => Bx
```

#### 6. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L21-L24)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneFragmentDeclaration",
-       Lf = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneVertexDeclaration",
+       vx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 7. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L30)

```diff
-   54161: (ff, tf, If) => {
+   54124: (xx, Ex, Hx) => {
```

#### 8. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L32)

```diff
-       b: () => nf
+       d: () => Bx
```

#### 9. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L34-L37)

```diff
-     var bf = If(41197);
-     const ef = "fogFragment",
-       Lf = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogVertex",
+       vx = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 10. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L43)

```diff
-   54144: (ff, tf, If) => {
+   54092: (xx, Ex, Hx) => {
```

#### 11. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L45)

```diff
-       b: () => nf
+       c: () => Bx
```

#### 12. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L47-L50)

```diff
-     var bf = If(41197);
-     const ef = "fogFragmentDeclaration",
-       Lf = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogVertexDeclaration",
+       vx = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 13. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L56)

```diff
-   54013: (ff, tf, If) => {
+   54094: (xx, Ex, Hx) => {
```

#### 14. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L58)

```diff
-       d: () => nf
+       e: () => Bx
```

#### 15. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L60-L63)

```diff
-     var bf = If(41197);
-     const ef = "helperFunctions",
-       Lf = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "logDepthDeclaration",
+       vx = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 16. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L69)

```diff
-   54125: (ff, tf, If) => {
+   54131: (xx, Ex, Hx) => {
```

#### 17. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L71)

```diff
-       c: () => nf
+       d: () => Bx
```

#### 18. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L73-L76)

```diff
-     var bf = If(41197);
-     const ef = "imageProcessingDeclaration",
-       Lf = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "logDepthVertex",
+       vx = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 19. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L82-L84` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L82-L84) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L82-L84)

```diff
-   54129: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => nf
+   66687: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       particlesVertexShader: () => Px
```

#### 20. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L86-L189` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/353.js#L86-L97) · [Before (L86-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/353.js#L86-L189)

```diff
-     var bf = If(41197);
-     const ef = "imageProcessingFunctions",
-       Lf = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
-     const nf = {
-       name: ef,
-       shader: Lf
-     }
-   },
-   54049: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => nf
-     });
-     var bf = If(41197);
-     const ef = "logDepthDeclaration",
-       Lf = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
- ... (88 more removed lines; see GitHub link above)
+     var Kx = Hx(41401),
+       rx = Hx(54083),
+       vx = Hx(54092),
+       Bx = Hx(54094),
+       ox = Hx(54118),
+       fx = Hx(54124),
+       cx = Hx(54131);
+     const Tx = "particlesVertexShader",
+       px = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+     Kx.d.ShadersStore[Tx] || (Kx.d.ShadersStore[Tx] = px);
+     const hx = [rx.b, vx.c, Bx.e, ox.e, fx.d, cx.d];
+     for (const Zx of hx) Kx.d.IncludesShadersStore[Zx.name] || (Kx.d.IncludesShadersStore[Zx.name] = Zx.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L4)

```diff
-   54147: (ff, tf, If) => {
+   54118: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L6)

```diff
-       b: () => nf
+       e: () => Bx
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneFragment",
-       Lf = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneVertex",
+       vx = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 4. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L17)

```diff
-   54138: (ff, tf, If) => {
+   54083: (xx, Ex, Hx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L19)

```diff
-       e: () => nf
+       b: () => Bx
```

#### 6. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L21-L24)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneFragmentDeclaration",
-       Lf = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneVertexDeclaration",
+       vx = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 7. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L30)

```diff
-   54161: (ff, tf, If) => {
+   54124: (xx, Ex, Hx) => {
```

#### 8. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L32)

```diff
-       b: () => nf
+       d: () => Bx
```

#### 9. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L34-L37)

```diff
-     var bf = If(41197);
-     const ef = "fogFragment",
-       Lf = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogVertex",
+       vx = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 10. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L43)

```diff
-   54144: (ff, tf, If) => {
+   54092: (xx, Ex, Hx) => {
```

#### 11. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L45)

```diff
-       b: () => nf
+       c: () => Bx
```

#### 12. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L47-L50)

```diff
-     var bf = If(41197);
-     const ef = "fogFragmentDeclaration",
-       Lf = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogVertexDeclaration",
+       vx = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 13. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L56)

```diff
-   54013: (ff, tf, If) => {
+   54094: (xx, Ex, Hx) => {
```

#### 14. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L58)

```diff
-       d: () => nf
+       e: () => Bx
```

#### 15. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L60-L63)

```diff
-     var bf = If(41197);
-     const ef = "helperFunctions",
-       Lf = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "logDepthDeclaration",
+       vx = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 16. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L69)

```diff
-   54049: (ff, tf, If) => {
+   54131: (xx, Ex, Hx) => {
```

#### 17. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L71)

```diff
-       c: () => nf
+       d: () => Bx
```

#### 18. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L73-L76` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L73-L76) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L73-L76)

```diff
-     var bf = If(41197);
-     const ef = "logDepthDeclaration",
-       Lf = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "logDepthVertex",
+       vx = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 19. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L82-L84` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L82-L84) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L82-L84)

```diff
-   54153: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
+   66699: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       skyVertexShader: () => Px
```

#### 20. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L86-L89` → after: `L86-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L86-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/354.js#L86-L97) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/354.js#L86-L89)

```diff
-     var bf = If(41197);
-     const ef = "logDepthFragment",
-       Lf = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401),
+       rx = Hx(54094),
+       vx = Hx(54083),
+       Bx = Hx(54092),
+       ox = Hx(54118),
+       fx = Hx(54131),
+       cx = Hx(54124);
+     const Tx = "skyVertexShader",
+       px = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+     Kx.d.ShadersStore[Tx] || (Kx.d.ShadersStore[Tx] = px);
+     const hx = [rx.e, vx.b, Bx.c, ox.e, fx.d, cx.d];
+     for (const Zx of hx) Kx.d.IncludesShadersStore[Zx.name] || (Kx.d.IncludesShadersStore[Zx.name] = Zx.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/355.js#L4)

```diff
-   54013: (ff, tf, If) => {
+   54171: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/355.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/355.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "helperFunctions",
-       Lf = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneFragment",
+       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
```

#### 3. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L17` → after: `L17-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L17-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/355.js#L17-L56) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/355.js#L17)

```diff
-   64869: (ff, tf, If) => {
+   54158: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "clipPlaneFragmentDeclaration",
+       vx = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     Kx.d.IncludesShadersStore[rx] || (Kx.d.IncludesShadersStore[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54185: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L19` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/355.js#L58) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/355.js#L19)

```diff
-       rgbdDecodePixelShaderWGSL: () => af
+       colorPixelShader: () => px
```

#### 5. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L21-L27` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/355.js#L60-L69) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/355.js#L21-L27)

```diff
-     var bf = If(41197),
-       ef = If(54013);
-     const Lf = "rgbdDecodePixelShader",
-       nf = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     bf.b.ShadersStoreWGSL[Lf] || (bf.b.ShadersStoreWGSL[Lf] = nf);
-     const Ef = [ef.d];
-     for (const df of Ef) bf.b.IncludesShadersStoreWGSL[df.name] || (bf.b.IncludesShadersStoreWGSL[df.name] = df.shader);
+     var Kx = Hx(41401),
+       rx = Hx(54158),
+       vx = Hx(54164),
+       Bx = Hx(54171),
+       ox = Hx(54185);
+     const fx = "colorPixelShader",
+       cx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     Kx.d.ShadersStore[fx] || (Kx.d.ShadersStore[fx] = cx);
+     const Tx = [rx.c, vx.e, Bx.d, ox.b];
+     for (const hx of Tx) Kx.d.IncludesShadersStore[hx.name] || (Kx.d.IncludesShadersStore[hx.name] = hx.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/356.js#L4)

```diff
-   54013: (ff, tf, If) => {
+   54271: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L8` → after: `L8-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L8-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/356.js#L8-L126) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/356.js#L8)

```diff
-     var bf = If(41197);
+     var Kx = Hx(41401);
+     const rx = "bakedVertexAnimation",
+       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54225: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "bakedVertexAnimationDeclaration",
+       vx = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+ ... (103 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L11` → after: `L129-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L129-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/356.js#L129-L220) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/356.js#L11)

```diff
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54229: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "instancesDeclaration",
+       vx = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
+     const Bx = {
+       name: rx,
+ ... (76 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L17` → after: `L226-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L226-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/356.js#L226-L239) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/356.js#L17)

```diff
-   64901: (ff, tf, If) => {
+   54283: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "vertexColorMixing",
+       vx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54190: (xx, Ex, Hx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L19-L27` → after: `L241-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L241-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/356.js#L241-L385) · [Before (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/356.js#L19-L27)

```diff
-       rgbdEncodePixelShaderWGSL: () => af
-     });
-     var bf = If(41197),
-       ef = If(54013);
-     const Lf = "rgbdEncodePixelShader",
-       nf = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     bf.b.ShadersStoreWGSL[Lf] || (bf.b.ShadersStoreWGSL[Lf] = nf);
-     const Ef = [ef.d];
-     for (const df of Ef) bf.b.IncludesShadersStoreWGSL[df.name] || (bf.b.IncludesShadersStoreWGSL[df.name] = df.shader);
+       defaultVertexShaderWGSL: () => AE
+     });
+     var Kx = Hx(41401),
+       rx = Hx(54198),
+       vx = Hx(54201),
+       Bx = Hx(54207);
+     const ox = "uvAttributeDeclaration",
+       fx = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     Kx.d.IncludesShadersStoreWGSL[ox] || (Kx.d.IncludesShadersStoreWGSL[ox] = fx);
+     const cx = {
+       name: ox,
+       shader: fx
+     };
+     var Tx = Hx(54214),
+       px = Hx(54222),
+       hx = Hx(54225),
+ ... (129 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L4)

```diff
-   54065: (ff, tf, If) => {
+   54323: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L6)

```diff
-       e: () => nf
+       c: () => Bx
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "bakedVertexAnimation",
-       Lf = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneFragment",
+       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L17)

```diff
-   54028: (ff, tf, If) => {
+   54316: (xx, Ex, Hx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L19` → after: `L19-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L19-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L19-L32) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L19)

```diff
-       c: () => nf
+       d: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "clipPlaneFragmentDeclaration",
+       vx = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54207: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Bx
```

#### 6. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L21-L24` → after: `L34-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L34-L38) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L21-L24)

```diff
-     var bf = If(41197);
-     const ef = "bakedVertexAnimationDeclaration",
-       Lf = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     Hx(54198), Hx(54201);
+     const rx = "defaultUboDeclaration",
+       vx = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 7. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L30` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L44) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L30)

```diff
-   54020: (ff, tf, If) => {
+   54339: (xx, Ex, Hx) => {
```

#### 8. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L34-L37` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L48-L51) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L34-L37)

```diff
-     var bf = If(41197);
-     const ef = "bonesDeclaration",
-       Lf = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogFragment",
+       vx = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 9. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L43` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L57) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L43)

```diff
-   54063: (ff, tf, If) => {
+   54319: (xx, Ex, Hx) => {
```

#### 10. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L47-L50` → after: `L61-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L61-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L61-L77) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L47-L50)

```diff
-     var bf = If(41197);
-     const ef = "bonesVertex",
-       Lf = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogFragmentDeclaration",
+       vx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54214: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "helperFunctions",
+       vx = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L56` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L83) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L56)

```diff
-   54074: (ff, tf, If) => {
+   54305: (xx, Ex, Hx) => {
```

#### 12. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L60-L63` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L87-L90) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L60-L63)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneVertex",
-       Lf = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "imageProcessingDeclaration",
+       vx = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 13. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L69` → after: `L96-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L96-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L96-L122) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L69)

```diff
-   54041: (ff, tf, If) => {
+   54309: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "imageProcessingFunctions",
+       vx = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54252: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L73-L76` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L126-L129) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L73-L76)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneVertexDeclaration",
-       Lf = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "logDepthFragment",
+       vx = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 15. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L82` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L135) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L82)

```diff
-   54082: (ff, tf, If) => {
+   54233: (xx, Ex, Hx) => {
```

#### 16. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L84` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L137) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L84)

```diff
-       c: () => nf
+       b: () => Bx
```

#### 17. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L86-L89` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L139-L142) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L86-L89)

```diff
-     var bf = If(41197);
-     const ef = "fogVertex",
-       Lf = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "mainUVVaryingDeclaration",
+       vx = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 18. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L95` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L148) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L95)

```diff
-   54043: (ff, tf, If) => {
+   54348: (xx, Ex, Hx) => {
```

#### 19. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L97` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L150) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L97)

```diff
-       d: () => nf
+       b: () => Bx
```

#### 20. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L99-L102` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L152-L155) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L99-L102)

```diff
-     var bf = If(41197);
-     const ef = "fogVertexDeclaration",
-       Lf = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "meshBlendTagFragmentOutput",
+       vx = "#if SCENE_MRT_COUNT>{X}\n#if defined(PREPASS_MESH_BLEND_TAG) && PREPASS_MESH_BLEND_TAG_INDEX=={X}\nfragmentOutputs.fragData{X}=meshBlendTagOutput;\n#else\nfragmentOutputs.fragData{X}=fragData[{X}];\n#endif\n#endif\n";
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 21. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L108` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L161) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L108)

```diff
-   54035: (ff, tf, If) => {
+   54201: (xx, Ex, Hx) => {
```

#### 22. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L112-L115` → after: `L165-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L165-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L165-L181) · [Before (L112-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L112-L115)

```diff
-     var bf = If(41197);
-     const ef = "instancesDeclaration",
-       Lf = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "meshUboDeclaration",
+       vx = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
+     const Bx = {
+       name: rx,
+       shader: vx
+     }
+   },
+   54299: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx
+     });
+     var Kx = Hx(41401);
+     const rx = "objectIdFunctions",
+       vx = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L121` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L187) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L121)

```diff
-   54058: (ff, tf, If) => {
+   54302: (xx, Ex, Hx) => {
```

#### 24. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L125-L128` → after: `L191-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L191-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L191-L195) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L125-L128)

```diff
-     var bf = If(41197);
-     const ef = "instancesVertex",
-       Lf = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     Hx(54299);
+     const rx = "prePassDeclaration",
+       vx = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 25. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L134` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L201) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L134)

```diff
-   54090: (ff, tf, If) => {
+   54198: (xx, Ex, Hx) => {
```

#### 26. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L138-L141` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L205-L208) · [Before (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L138-L141)

```diff
-     var bf = If(41197);
-     const ef = "vertexColorMixing",
-       Lf = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "sceneUboDeclaration",
+       vx = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 27. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L147` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L214) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L147)

```diff
-   54179: (ff, tf, If) => {
+   54294: (xx, Ex, Hx) => {
```

#### 28. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L149-L168` → after: `L216-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L216-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/357.js#L216-L374) · [Before (L149-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/357.js#L149-L168)

```diff
-       colorVertexShaderWGSL: () => Uf
-     });
-     var bf = If(41197),
-       ef = If(54020),
-       Lf = If(54028),
-       nf = If(54041),
-       Ef = If(54043),
-       af = If(54035),
-       df = If(54058),
-       sf = If(54063),
-       Df = If(54065),
-       zf = If(54074),
-       uf = If(54082),
-       Xf = If(54090);
-     const of = "colorVertexShader", Cf = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nunif … [truncated]
-     bf.b.ShadersStoreWGSL[of] || (bf.b.ShadersStoreWGSL[of] = Cf);
- ... (4 more removed lines; see GitHub link above)
+       defaultPixelShaderWGSL: () => wE
+     });
+     var Kx = Hx(41401),
+       rx = Hx(54198),
+       vx = Hx(54201),
+       Bx = Hx(54207),
+       ox = Hx(54299),
+       fx = Hx(54302);
+     const cx = "oitDeclaration",
+       Tx = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
+     Kx.d.IncludesShadersStoreWGSL[cx] || (Kx.d.IncludesShadersStoreWGSL[cx] = Tx);
+     const px = {
+       name: cx,
+       shader: Tx
+     };
+     var hx = Hx(54233),
+ ... (143 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/358.js#L4)

```diff
-   54074: (ff, tf, If) => {
+   54323: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/358.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/358.js#L8-L11)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneVertex",
-       Lf = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneFragment",
+       vx = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 3. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/358.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/358.js#L17)

```diff
-   54041: (ff, tf, If) => {
+   54316: (xx, Ex, Hx) => {
```

#### 4. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/358.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/358.js#L19)

```diff
-       b: () => nf
+       d: () => Bx
```

#### 5. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/358.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/358.js#L21-L24)

```diff
-     var bf = If(41197);
-     const ef = "clipPlaneVertexDeclaration",
-       Lf = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "clipPlaneFragmentDeclaration",
+       vx = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 6. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/358.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/358.js#L30)

```diff
-   54082: (ff, tf, If) => {
+   54339: (xx, Ex, Hx) => {
```

#### 7. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/358.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/358.js#L32)

```diff
-       c: () => nf
+       b: () => Bx
```

#### 8. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/358.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/358.js#L34-L37)

```diff
-     var bf = If(41197);
-     const ef = "fogVertex",
-       Lf = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogFragment",
+       vx = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```

#### 9. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/358.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/358.js#L43)

```diff
-   54043: (ff, tf, If) => {
+   54319: (xx, Ex, Hx) => {
```

#### 10. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/358.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/358.js#L47-L50)

```diff
-     var bf = If(41197);
-     const ef = "fogVertexDeclaration",
-       Lf = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     bf.b.IncludesShadersStoreWGSL[ef] || (bf.b.IncludesShadersStoreWGSL[ef] = Lf);
+     var Kx = Hx(41401);
+     const rx = "fogFragmentDeclaration",
+       vx = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
+     Kx.d.IncludesShadersStoreWGSL[rx] || (Kx.d.IncludesShadersStoreWGSL[rx] = vx);
```
