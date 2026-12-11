# Changed — Bundle Modifications Report (Part 044 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `44 / 117` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 043](part-043.md) · [Part 045 →](part-045.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 38. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L407-L413` → after: `L1399-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1399-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L1399-L1413) · [Before (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L407-L413)

```diff
-       deliver(ff) {
-         if (!this.Cz && this.listeners.has(ff) && this.listeners.get(ff) !== this.state) {
-           this.listeners.set(ff, this.state);
-           try {
-             ff(this.state)
-           } catch (tf) {
-             this.host.warn("a texture pack listener threw", tf)
+       preloadAtIdle(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx.e;
+         const Hx = xx.filter((xx => !this.idlePreloads.has(xx)));
+         for (const rx of Hx) this.idlePreloads.add(rx);
+         const Kx = this.idlePreloadGeneration;
+         (0, dx.d)(Hx, {
+           ...Ex,
+           SK: () => Kx !== this.idlePreloadGeneration,
+           fetchFile: xx => {
+             this.idlePreloads.delete(xx);
+             try {
+               return this.preload(xx), Promise.resolve()
+             } catch (Ex) {
+               return Promise.reject(Ex)
+             }
```

#### 39. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L417-L430` → after: `L1427-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L1427-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/265.js#L1427-L1437) · [Before (L417-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/265.js#L417-L430)

```diff
-     }
-     async function of(ff, tf, If) {
-       const bf = (0, af.d)(await If.fetchPack(tf));
-       if (null !== bf) return {
-         pack: bf,
-         key: tf
-       };
-       const ef = await If.packKey(ff);
-       if (null === ef) return null;
-       const Lf = (0, af.d)(await If.fetchPack(ef));
-       if (null === Lf) throw new Error(`no texture pack at ${ef}`);
-       return {
-         pack: Lf,
-         key: ef
+       makeSound(xx, Ex) {
+         (0, Gx.h)(Ex);
+         const Hx = new bx(Ex);
+         return Hx.setGlobalVolume(jx.d.get("soundVolume")), xx[Ex] = Hx, Hx
+       }
+       freeSoundsAfterGame() {
+         (0, ux.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const xx of [this.stereoSounds, this.spatialSounds])
+           for (const [Ex, Hx] of Object.entries(xx)) !Sx.e.has((0, Kx.k)(Ex)) && Hx.loaded() && (Hx.unloadOnceIdle(), delete xx[Ex])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/266.js#L4-L396) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/266.js#L4)

```diff
-   37614: (ff, tf, If) => {
+   40288: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => KE
+     });
+     var Kx = Hx(76);
+     const rx = "newPlayerDeal",
+       vx = 36e5,
+       Bx = [4, 12, 20, 20, 30];
+     const ox = 12 * vx;
+ 
+     function fx(xx) {
+       return xx - ox
+     }
+ 
+     function cx(xx, Ex, Hx) {
+       const Kx = fx(Hx);
+ ... (377 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L6-L16` → after: `L398-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/266.js#L398-L399) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/266.js#L6-L16)

```diff
-       e: () => of,
-       i: () => Xf,
-       l: () => wf,
-       p: () => nf,
-       t: () => Ef,
-       x: () => Lf,
-       y: () => Cf,
-       A: () => zf,
-       D: () => uf,
-       H: () => af,
-       L: () => Df
+       d: () => jx,
+       g: () => Sx
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L18-L84` → after: `L401-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L401-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/266.js#L401-L632) · [Before (L18-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/266.js#L18-L84)

```diff
-     const bf = 1179937895,
-       ef = 1313821514;
-     class Lf extends Error {
-       constructor(ff) {
-         super(`GLB refused: it ${ff}`), this.reason = ff, this.name = "GlbRefused"
-       }
-     }
-     class nf extends Error {
-       constructor(ff) {
-         super(ff), this.name = "GlbError"
-       }
-     }
-     class Ef extends nf {
-       constructor(ff, tf, If) {
-         super(`fetching ${ff} failed: ${0===tf?If:`${tf} ${If}`}`), this.status = tf
-       }
- ... (51 more removed lines; see GitHub link above)
+     Hx(37583);
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(1391),
+       ox = Hx(1475),
+       fx = Hx(1772),
+       cx = Hx(4338),
+       Tx = Hx(1700),
+       px = Hx(3992),
+       hx = Hx(4634),
+       Px = Hx(2982),
+       Zx = Hx(1482);
+ 
+     function jx(xx) {
+       let {
+ ... (216 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L86-L206` → after: `L634-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L634-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/266.js#L634-L665) · [Before (L86-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/266.js#L86-L206)

```diff
-         json: Ef,
-         bin: of,
-         fileBytes: If.byteLength
-       }
-     }
- 
-     function zf(ff) {
-       const tf = ff.slice(ff.indexOf(",") + 1),
-         If = Uint8Array.fromBase64;
-       if (If) return If(tf).buffer;
-       const bf = atob(tf),
-         ef = new Uint8Array(bf.length);
-       for (let Lf = 0; Lf < bf.length; Lf++) ef[Lf] = bf.charCodeAt(Lf);
-       return ef.buffer
-     }
-     async function uf(ff) {
- ... (105 more removed lines; see GitHub link above)
+         purchaseUnderWay: ox,
+         notice: cx,
+         needsLogin: Zx,
+         buyPack: function(Ex, vx) {
+           (0, Yx.H)("new_player_deal.buy", (0, dx.b)(Ex.arm, xx, vx.pack.packageId)), null === Px ? Tx(function(xx) {
+             return {
+               sku: xx.pack.packageId,
+               tier: xx.tier,
+               amount: xx.pack.gems,
+               bonusPercent: 0,
+               package: xx.package
+             }
+           }(vx), null, "newPlayerDeal", {
+             followPending: !1
+           }).then((xx => {
+             ! function(xx, Ex, Hx) {
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L208-L260` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/266.js#L667-L668) · [Before (L208-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/266.js#L208-L260)

```diff
-             },
-             Lf = ff();
-           for (let nf = 0; nf < Lf; nf++) ff(), ef();
-           ef()
-         }(Df, (tf => {
-           if (If + tf > ff.byteLength) throw new RangeError("past the stream");
-           If += tf
-         }), bf);
-         const Cf = zf < 2 ? ef : Df;
-         if (uf === nf) return {
-           faces: 0,
-           vertices: ef(),
-           minor: zf
-         };
-         if (uf !== Ef) return null;
-         if (Xf === af) {
- ... (37 more removed lines; see GitHub link above)
+             }(xx, Hx, vx)
+           })) : Zx ? rx(vx.pack.packageId, null) : ax((0, Yx.c)(Hx), vx)
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L263-L308` → after: `L671-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/266.js#L671-L673) · [Before (L263-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/266.js#L263-L308)

```diff
-       return null
-     }
-     const uf = "has a Draco stream whose counts don't match its accessors",
-       Xf = "has a Draco stream too old to decode: export it again";
- 
-     function of(ff) {
-       var tf;
-       return null !== (tf = ff.name) && void 0 !== tf ? tf : ff.fromFolderName || ff.id
-     }
- 
-     function Cf(ff, tf, If) {
-       return `Texture pack "${ff}": model "${tf}" was not loaded because it ${If}. The default model is used instead.`
-     }
- 
-     function wf(ff, tf, If) {
-       let {
- ... (30 more removed lines; see GitHub link above)
+     }
+   },
+   37583: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/267.js#L4)

```diff
-   37608: (ff, tf, If) => {
+   37593: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/267.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/267.js#L6-L8)

```diff
-       d: () => Vf,
-       f: () => Sf,
-       g: () => Af
+       c: () => Kx
```

#### 3. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L10-L396` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/267.js#L8) · [Before (L10-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/267.js#L10-L396)

```diff
-     var bf = If(37614);
-     const ef = {
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
-       },
-       Lf = {
-         items: 1024,
-         perFile: 1024,
- ... (371 more removed lines; see GitHub link above)
+     const Kx = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L3)

```diff
- export const ids = [268];
+ export const ids = [267, 268];
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L5-L8` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L4-L18) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L5-L8)

```diff
-   40825: (ff, tf, If) => {
-     function bf() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   40207: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Yx,
+       e: () => Px,
+       h: () => jx
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(4199),
+       Bx = Hx(40217),
+       ox = Hx(40228),
+       fx = Hx(1391),
+       cx = Hx(40215),
+       Tx = Hx(40225),
+       px = Hx(1482);
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L11` → after: `L21-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L21-L39) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L11)

```diff
-       return ff instanceof Uint8Array && (!bf() || !Buffer.isBuffer(ff))
+       let {
+         achievementKey: Ex,
+         unlockedAt: Hx
+       } = xx;
+       const {
+         t: Kx,
+         selectedLanguage: rx
+       } = (0, fx.J)(), ox = (0, vx.i)(Ex), hx = Bx.c.getDefinition(Ex);
+       if (!ox || !hx) return null;
+       const Px = null === Hx ? hx.title : `${hx.title}\n${Kx("achievements:unlockedOn",{date:(0,Tx.c)(rx.code,Hx)})}`;
+       return (0, px.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Px,
+         children: (0, px.jsx)(cx.e, {
+           scope: ox.scope,
+           id: ox.name,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L15` → after: `L43-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L43-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L43-L68) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L15)

```diff
-       return ff instanceof ArrayBuffer
+       var Ex;
+       let {
+         unlock: Hx,
+         onPick: Kx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)(), vx = null === Hx.achKey ? null : Bx.c.getDefinition(Hx.achKey);
+       if (null !== Hx.achKey && !vx) return null;
+       const ox = null !== Hx.achKey ? (0, px.jsx)(hx, {
+         achievementKey: Hx.achKey,
+         unlockedAt: Hx.achUnlockedAt
+       }) : (0, px.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: rx("achievements:secretTitle"),
+         children: (0, px.jsx)(Zx, {
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L19-L102` → after: `L72-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L72-L80) · [Before (L19-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L19-L102)

```diff
-       return !!bf() && Buffer.isBuffer(ff)
-     }
-     var Ef = If(40831).e,
-       af = If(40837).d,
-       df = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     tf.b = function(ff) {
-       if (!ef(ff) && !Lf(ff) && !nf(ff)) throw new TypeError(df);
-       var tf = !1,
-         If = !1;
-       ef(ff) ? tf = !0 : Lf(ff) && (If = !0, ff = new Uint8Array(ff));
-       var bf, Ef, sf, Df = new af(ff),
-         zf = Df.maxCompressedLength();
-       if (tf ? (bf = new Uint8Array(zf), sf = Df.compressToBuffer(bf)) : If ? (bf = new ArrayBuffer(zf), Ef = new Uint8Array(bf), sf = Df.compressToBuffer(Ef)) : (bf = Buffer.alloc(zf), sf = Df.compressToBuffer(bf)), !bf.slice) {
-         var uf = new Uint8Array(Array.prototype.slice.call(bf, 0, sf));
-         if (tf) return uf;
-         if (If) return uf.buffer;
- ... (68 more removed lines; see GitHub link above)
+       let {
+         scope: Ex
+       } = xx;
+       return (0, px.jsx)(cx.e, {
+         scope: Ex,
+         id: "",
+         locked: !1,
+         hidden: !0
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L106` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L84) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L106)

```diff
-       this.array = ff
+       return Bx.c.getKnownKeys(xx)
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L128-L131` → after: `L87-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L87-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L87-L144) · [Before (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L128-L131)

```diff
-     function bf(ff, tf, If, bf, ef) {
-       var Lf;
-       for (Lf = 0; Lf < ef; Lf++) If[bf + Lf] = ff[tf + Lf]
-     }
+     function Yx(xx) {
+       let {
+         showcase: Ex,
+         compact: Hx = !1,
+         showsEmptySlots: Kx = !1,
+         onPick: vx
+       } = xx;
+       const fx = jx(Ex);
+       return (0, px.jsx)("div", {
+         className: rx()("AchievementShowcaseBanner", {
+           Compact: Hx
+         }),
+         children: Array.from({
+           length: Kx ? ox.f : fx.length
+         }, ((xx, Ex) => {
+           const Kx = Ex < fx.length ? fx[Ex] : null,
+ ... (42 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L133-L135` → after: `L146-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L146-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L146-L153) · [Before (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L133-L135)

```diff
-     function ef(ff, tf, If, bf) {
-       var ef;
-       for (ef = 0; ef < bf; ef++) ff[tf + ef] = ff[tf - If + ef]
+     function px(xx) {
+       let {
+         player: Ex
+       } = xx;
+       const Hx = (0, fx.h)((0, fx.b)(Ex));
+       return "loaded" === Hx.status && null !== Hx.response.achView && (0, cx.t)(Hx.response.achView, !1) ? (0, Tx.jsx)(hx, {
+         view: Hx.response.achView
+       }) : null
```

#### 9. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L139-L356` → after: `L157-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L157-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L157-L184) · [Before (L139-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L139-L356)

```diff
-       this.array = ff, this.pos = 0
-     }
-     Lf.prototype.readUncompressedLength = function() {
-       for (var ff, tf, If = 0, bf = 0; bf < 32 && this.pos < this.array.length;) {
-         if (ff = this.array[this.pos], this.pos += 1, (tf = 127 & ff) << bf >>> bf !== tf) return -1;
-         if (If |= tf << bf, ff < 128) return If;
-         bf += 7
-       }
-       return -1
-     }, Lf.prototype.uncompressToBuffer = function(ff) {
-       for (var tf, Lf, nf, Ef, af = this.array, df = af.length, sf = this.pos, Df = 0; sf < af.length;)
-         if (tf = af[sf], sf += 1, 0 === (3 & tf)) {
-           if ((Lf = 1 + (tf >>> 2)) > 60) {
-             if (sf + 3 >= df) return !1;
-             nf = Lf - 60, Lf = 1 + ((Lf = af[sf] + (af[sf + 1] << 8) + (af[sf + 2] << 16) + (af[sf + 3] << 24)) & If[nf]), sf += nf
-           }
- ... (202 more removed lines; see GitHub link above)
+       var Ex;
+       let {
+         view: Hx
+       } = xx;
+       const {
+         t: fx,
+         selectedLanguage: cx
+       } = (0, rx.J)();
+       if (!Kx.e && 0 === Hx.achShowcase.length) return null;
+       const px = (0, Kx.i)(null !== (Ex = Hx.achXp) && void 0 !== Ex ? Ex : 0);
+       return (0, Tx.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [Kx.e && (0, Tx.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, ox.K)(fx, cx.code, px),
+           style: {
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L359` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L187) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L359)

```diff
-   41e3: (ff, tf, If) => {
+   40241: (xx, Ex, Hx) => {
```

#### 11. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L361-L363` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L189) · [Before (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L361-L363)

```diff
-       c: () => tt,
-       g: () => af,
-       h: () => It,
+       e: () => hx,
```

#### 12. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L2499-L2868` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L196-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L196-L201) · [Before (L2499-L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L2499-L2868)

```diff
-     var bf = If(40992),
-       ef = If(40964),
-       Lf = If(41042);
-     new Map, new Map;
-     const nf = ff => {
-         if (!ff || "object" !== typeof ff) throw new TypeError("Encoding config must be an object.");
-         if (!bf.n.includes(ff.codec)) throw new TypeError(`Invalid video codec '${ff.codec}'. Must be one of: ${bf.n.join(", ")}.`);
-         const tf = ff.bitrate;
-         if (void 0 === ff.quality && void 0 === tf) throw new TypeError("config.quality must be provided.");
-         if (void 0 !== ff.quality && void 0 !== tf) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
-         if (void 0 !== ff.quality && !(ff.quality instanceof zf)) throw new TypeError("config.quality, when provided, must be a Quality.");
-         if (void 0 !== tf && !(tf instanceof zf) && (!Number.isInteger(tf) || tf <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
-         if (void 0 !== ff.keyFrameInterval && (!Number.isFinite(ff.keyFrameInterval) || ff.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
-         if (void 0 !== ff.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(ff.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
-         if (void 0 !== ff.transform) {
-           if ("object" !== typeof ff.transform || !ff.transform) throw new TypeError("config.transform, when provided, must be an object.");
- ... (354 more removed lines; see GitHub link above)
+     var Kx = Hx(40217),
+       rx = Hx(4202),
+       vx = Hx(4199);
+ 
+     function Bx(xx) {
+       return xx.achRecent.length > 0 || xx.achSets.some((xx => xx.achUnlocked > 0))
```

#### 13. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L2870-L2885` → after: `L203-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L203-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L203-L206) · [Before (L2870-L2885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L2870-L2885)

```diff
-   },
-   40971: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Lf,
-       h: () => af,
-       k: () => ef,
-       n: () => Ef,
-       r: () => nf,
-       t: () => df
-     });
-     var bf = If(40964);
-     class ef {
-       constructor(ff, tf) {
-         if (this.data = ff, this.mimeType = tf, !(ff instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if ("string" !== typeof tf) throw new TypeError("mimeType must be a string.")
-       }
+ 
+     function ox(xx, Ex) {
+       var Hx;
+       return Ex || (null !== (Hx = xx.achXp) && void 0 !== Hx ? Hx : 0) > 0 || Bx(xx)
```

#### 14. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L2887-L2892` → after: `L208-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L208-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L208-L224) · [Before (L2887-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L2887-L2892)

```diff
-     class Lf {
-       constructor(ff, tf, If, bf) {
-         if (this.data = ff, this.mimeType = tf, this.name = If, this.description = bf, !(ff instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if (void 0 !== tf && "string" !== typeof tf) throw new TypeError("mimeType, when provided, must be a string.");
-         if (void 0 !== If && "string" !== typeof If) throw new TypeError("name, when provided, must be a string.");
-         if (void 0 !== bf && "string" !== typeof bf) throw new TypeError("description, when provided, must be a string.")
+ 
+     function fx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.c;
+       const Hx = [],
+         Bx = [];
+       let ox = 0;
+       for (const Kx of xx) {
+         const xx = Ex.getDefinition(Kx);
+         xx && (Ex.isClaimableIn(Kx, []) ? (Hx.push(Kx), ox += (0, rx._)(xx)) : Bx.push((0, vx.i)(Kx).scope))
+       }
+       if (0 === Hx.length && 0 === Bx.length) return null;
+       const fx = new Set(Bx);
+       return {
+         keys: Hx,
+         xp: ox,
+         inGames: Bx.length,
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L2895-L2947` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L227) · [Before (L2895-L2947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L2895-L2947)

```diff
-     const nf = ff => {
-         if (!ff || "object" !== typeof ff) throw new TypeError("tags must be an object.");
-         if (void 0 !== ff.title && "string" !== typeof ff.title) throw new TypeError("tags.title, when provided, must be a string.");
-         if (void 0 !== ff.description && "string" !== typeof ff.description) throw new TypeError("tags.description, when provided, must be a string.");
-         if (void 0 !== ff.artist && "string" !== typeof ff.artist) throw new TypeError("tags.artist, when provided, must be a string.");
-         if (void 0 !== ff.album && "string" !== typeof ff.album) throw new TypeError("tags.album, when provided, must be a string.");
-         if (void 0 !== ff.albumArtist && "string" !== typeof ff.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
-         if (void 0 !== ff.trackNumber && (!Number.isInteger(ff.trackNumber) || ff.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
-         if (void 0 !== ff.tracksTotal && (!Number.isInteger(ff.tracksTotal) || ff.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
-         if (void 0 !== ff.discNumber && (!Number.isInteger(ff.discNumber) || ff.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
-         if (void 0 !== ff.discsTotal && (!Number.isInteger(ff.discsTotal) || ff.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
-         if (void 0 !== ff.genre && "string" !== typeof ff.genre) throw new TypeError("tags.genre, when provided, must be a string.");
-         if (void 0 !== ff.date && (!(ff.date instanceof Date) || Number.isNaN(ff.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
-         if (void 0 !== ff.beatsPerMinute && (!Number.isInteger(ff.beatsPerMinute) || ff.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
-         if (void 0 !== ff.lyrics && "string" !== typeof ff.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
-         if (void 0 !== ff.images) {
- ... (37 more removed lines; see GitHub link above)
+ 
```

#### 16. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L2949-L3217` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L229) · [Before (L2949-L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L2949-L3217)

```diff
-       if (!ff) throw new Error("Assertion failed.")
-     }
-     If.d(tf, {
-       Ad: () => Gt,
-       Bb: () => Tt,
-       C: () => lf,
-       Cb: () => Rf,
-       Cc: () => vf,
-       Cd: () => Tf,
-       Eb: () => Xt,
-       Fc: () => Jf,
-       G: () => Ff,
-       Ib: () => Ct,
-       Ic: () => rf,
-       K: () => Yt,
-       Mb: () => zt,
- ... (253 more removed lines; see GitHub link above)
+       return xx.achSets.filter((xx => xx.achScope !== rx.eb && xx.achUnlocked > 0)).sort(((xx, Ex) => Ex.achUnlocked - xx.achUnlocked || Ex.achUnlocked / Ex.achTotal - xx.achUnlocked / xx.achTotal))
```

#### 17. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L3219-L3312` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L231-L234) · [Before (L3219-L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L3219-L3312)

```diff
-     const yf = ff => [...ff].map((ff => ff.toString(16).padStart(2, "0"))).join(""),
-       mf = ff => (ff = (ff = (ff = (ff = (ff = ff >> 1 & 1431655765 | (1431655765 & ff) << 1) >> 2 & 858993459 | (858993459 & ff) << 2) >> 4 & 252645135 | (252645135 & ff) << 4) >> 8 & 16711935 | (16711935 & ff) << 8) >> 16 & 65535 | (65535 & ff) << 16) >>> 0,
-       hf = (ff, tf, If) => {
-         let bf = 0,
-           ef = ff.length - 1,
-           Lf = -1;
-         for (; bf <= ef;) {
-           const nf = bf + (ef - bf + 1) / 2 | 0;
-           If(ff[nf]) <= tf ? (Lf = nf, bf = nf + 1) : ef = nf - 1
-         }
-         return Lf
-       },
-       vf = () => {
-         let ff, tf;
-         return {
-           promise: new Promise(((If, bf) => {
- ... (78 more removed lines; see GitHub link above)
+     const Tx = 4;
+ 
+     function px(xx) {
+       return xx > Tx + 1 ? Tx : xx
```

#### 18. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L3314-L3546` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L236-L238) · [Before (L3314-L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L3314-L3546)

```diff
-     let ct = null;
-     const st = () => null !== ct ? ct : ct = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
-     let Dt = null;
-     const zt = () => null !== Dt ? Dt : Dt = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
-     let ut = null;
-     const Xt = () => null !== ut ? ut : ut = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
-     const ot = ff => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${ff} is not available in this environment.` : `${ff} is not available in this environment; this may be because this page is running in an insecure context. Try serving your pa … [truncated]
-       Ct = ff => ff instanceof DOMException && "QuotaExceededError" === ff.name && /reclaimed/i.test(ff.message),
-       wt = (async () => {})().constructor,
-       Ut = ff => ff instanceof wt || ff instanceof Promise || "function" === typeof ff?.then,
-       Jt = (ff, tf) => -1 !== ff ? ff : tf,
-       rt = function*(ff) {
-         for (const tf in ff) {
-           const If = ff[tf];
-           void 0 !== If && (yield {
-             key: tf,
- ... (217 more removed lines; see GitHub link above)
+ 
+     function hx(xx) {
+       return xx.achRecent.filter((Ex => null === Ex.achKey || !xx.achShowcase.includes(Ex.achKey)))
```

#### 19. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L3550` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L241) · [Before (L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L3550)

```diff
-   40977: (ff, tf, If) => {
+   37593: (xx, Ex, Hx) => {
```

#### 20. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L3552-L3556` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L243) · [Before (L3552-L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L3552-L3556)

```diff
-       e: () => hI,
-       g: () => vI,
-       k: () => mI,
-       l: () => PI,
-       n: () => GI
+       c: () => Kx
```

#### 21. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L3558-L8298` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/268.js#L245) · [Before (L3558-L8298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/268.js#L3558-L8298)

```diff
-     var bf = If(40984),
-       ef = If(40992);
-     var Lf;
-     ! function(ff) {
-       ff[ff.FrameCount = 1] = "FrameCount", ff[ff.FileSize = 2] = "FileSize", ff[ff.Toc = 4] = "Toc"
-     }(Lf || (Lf = {}));
-     var nf = If(41003),
-       Ef = If(40964);
-     class af {
-       constructor(ff, tf, If, bf, ef) {
-         this.bytes = ff, this.view = tf, this.offset = If, this.start = bf, this.end = ef, this.bufferPos = bf - If
-       }
-       static tempFromBytes(ff) {
-         return new af(ff, (0, Ef.qd)(ff), 0, 0, ff.length)
-       }
-       get length() {
- ... (4725 more removed lines; see GitHub link above)
+     const Kx = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269];
+ export const ids = [267, 269];
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/269.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/269.js#L4-L6)

```diff
-   43498: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => Lf
+   42562: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Zx,
+       e: () => hx
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L8-L9` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/269.js#L9-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/269.js#L8-L9)

```diff
-     var bf = If(39537),
-       ef = If.n(bf);
+     Hx(42570);
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(1391),
+       Bx = Hx(1475),
+       ox = Hx(40215),
+       fx = Hx(42558),
+       cx = Hx(40225),
+       Tx = Hx(42579),
+       px = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L12` → after: `L21-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L21-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/269.js#L21-L346) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/269.js#L12)

```diff
-       return ef()('/*! For license information please see replayMoments.worker.7d44587a.worker.js.LICENSE.txt */\n(()=>{var ff={11:(ff,tf,If)=>{var bf=If(15),ef=If(32);ff.exports={Protocol:bf.Service,assemble:bf.assembleProtocol},ef.copyOwnProperties(bf,ff.exports)},15:(ff,tf,If) … [truncated]
+       const {
+         t: xx
+       } = (0, vx.J)();
+       return (0, px.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: xx("achievements:unverifiedHint"),
+         children: xx("achievements:unverified")
+       })
+     }
+ 
+     function Px(xx) {
+       let {
+         snapshot: Ex
+       } = xx;
+       const {
+         t: Hx,
+ ... (310 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L15-L19` → after: `L349-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L349-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/269.js#L349-L530) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/269.js#L15-L19)

```diff
-   39537: ff => {
-     ff.exports = function(ff, tf, If, bf) {
-       var ef = self || window;
-       try {
-         try {
+   53402: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => Ux
+     });
+     var Kx = Hx(76),
+       rx = Hx(452),
+       vx = Hx(25),
+       Bx = Hx(42469),
+       ox = Hx(2011),
+       fx = Hx(42471);
+ 
+     function cx(xx) {
+       switch (xx.kind) {
+         case "unlock":
+           return [xx.event.key];
+         case "moreUnlocks":
+ ... (166 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L21-L24` → after: `L532-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L532-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/269.js#L532-L672) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/269.js#L21-L24)

```diff
-           try {
-             Lf = new ef.Blob([ff])
-           } catch (df) {
-             (Lf = new(ef.BlobBuilder || ef.WebKitBlobBuilder || ef.MozBlobBuilder || ef.MSBlobBuilder)).append(ff), Lf = Lf.getBlob()
+           return Ex.claimable.includes(xx) && null !== (Hx = Fx(xx, Ex)) && void 0 !== Hx ? Hx : []
+         }));
+         return Hx.length > 0 ? Xx(Hx).key : null
+       }(xx, Bx.achievementClientState.getSnapshot());
+       null !== Ex && (0, Rx.k)(Ex), vx.d.set({
+         openEverythingMenuName: rx.t
+       })
+     }
+     var lx = Hx(4190);
+     (0, px.i)({
+       View: function(xx) {
+         let {
+           toastKey: Ex,
+           card: Hx,
+           showKeys: rx,
+           hide: vx
+ ... (125 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L26-L31` → after: `L674-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L674-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/269.js#L674-L684) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/269.js#L26-L31)

```diff
-           var nf = ef.URL || ef.webkitURL,
-             Ef = nf.createObjectURL(Lf),
-             af = new ef[tf](Ef, If);
-           return nf.revokeObjectURL(Ef), af
-         } catch (df) {
-           return new ef[tf]("data:application/javascript,".concat(encodeURIComponent(ff)), If)
+       }
+       getCards() {
+         return [...this.getShownCards(), ...this.waiting]
+       }
+       getShownCards() {
+         return ox.l.getToasts().flatMap((xx => "achievement" === xx.kind ? [xx.card] : []))
+       }
+       enqueue(xx) {
+         for (const [Ex, Hx] of this.waiting.entries()) {
+           const Kx = Tx(Hx, xx);
+           if (Kx) return void(this.waiting[Ex] = Kx)
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L33-L35` → after: `L686-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L686-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/269.js#L686-L701) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/269.js#L33-L35)

```diff
-       } catch (df) {
-         if (!bf) throw Error("Inline worker is not supported");
-         return new ef[tf](bf, If)
+         this.waiting.push(xx), this.feed()
+       }
+       scheduleFeed() {
+         this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
+           this.isFeedScheduled = !1, this.feed()
+         })))
+       }
+       feed() {
+         if (!this.isHeld && (this.waiting = this.waiting.filter((xx => !ox.l.joinAchievement((Ex => Tx(Ex, xx))))), !this.options.isAchievementsMenuOpen()))
+           for (; this.waiting.length > 0 && ox.l.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
+             const [xx, ...Ex] = this.waiting;
+             this.waiting = Ex, ox.l.showAchievement("moreUnlocks" === xx.kind && 1 === xx.events.length ? {
+               kind: "unlock",
+               event: xx.events[0]
+             } : xx)
+           }
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L38` → after: `L721-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L721-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/269.js#L721-L1088) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/269.js#L38)

```diff
-   }
+   },
+   42499: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => px,
+       f: () => cx,
+       j: () => Px
+     });
+     var Kx = Hx(76),
+       rx = Hx(42469);
+ 
+     function vx(xx) {
+       let {
+         achRarities: Ex
+       } = xx;
+       return new Map(Object.entries(Ex).map((xx => {
+         let [Ex, {
+ ... (352 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [270];
+ export const ids = [267, 270];
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L4)

```diff
-   63967: (ff, tf, If) => {
+   53027: (xx, Ex, Hx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L6-L7)

```diff
-       loadGlbAsset: () => Yt,
-       loadGlbTree: () => Qt
+       GameAchievementsPanel: () => Fx,
+       default: () => Dx
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9-L11` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L9-L29) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L9-L11)

```diff
-     var bf = If(41371),
-       ef = If(799),
-       Lf = If(1395);
+     Hx(40204);
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(1273),
+       ox = Hx(40217),
+       fx = Hx(42484),
+       cx = Hx(1391),
+       Tx = Hx(42474),
+       px = Hx(1475),
+       hx = Hx(1772),
+       Px = Hx(1700),
+       Zx = Hx(42499),
+       jx = Hx(42558),
+       Yx = (Hx(42570), Hx(4202)),
+       Sx = Hx(40215),
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L14-L48` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L32-L34) · [Before (L14-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L14-L48)

```diff
-       return (0, ef.isThroughDiscordProxy)() ? `https://${Lf.e.discordDomain}/${ff.href}` : ff.href
-     }
-     const Ef = {
-       scriptUrl: nf(new If.U(If(63970))),
-       wasmBinaryUrl: nf(new If.U(If(63979)))
-     };
-     var af = If(3091),
-       df = If(39537),
-       sf = If.n(df);
- 
-     function Df() {
-       return sf()('(()=>{class ff extends Error{}function tf(tf,If){const bf=tf._malloc(If);if(0===bf)throw new ff(`Draco: the decoder\'s heap refused ${If} bytes`);return bf}function If(If,bf,ef,Lf){let nf=null,Ef=null,af=null;try{nf=new If.Decoder,Ef=new If.DecoderBuffer,Ef.Ini … [truncated]
-     }
-     var zf = If(99),
-       uf = If(6172),
-       Xf = If(987);
- ... (19 more removed lines; see GitHub link above)
+       let {
+         view: Ex,
+         className: Hx
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L166-L462` → after: `L37-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L37-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L37-L45) · [Before (L166-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L166-L462)

```diff
-         json: If,
-         bin: bf
-       } = (0, Vf.L)(ff), ef = (0, jf.f)(If, bf);
-       if (ef) throw new Vf.x(ef);
-       try {
-         return function(ff, tf) {
-           var If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf;
-           const wf = new Map,
-             Uf = If => {
-               let bf = wf.get(If);
-               if (!bf) {
-                 var ef;
-                 const Lf = ff.bufferViews[If],
-                   nf = null !== (ef = Lf.byteOffset) && void 0 !== ef ? ef : 0;
-                 bf = {
-                   index: If,
- ... (281 more removed lines; see GitHub link above)
+         t: Kx
+       } = (0, cx.J)(), rx = (0, ax.o)(Kx, Ex);
+       return null !== rx && (0, Rx.jsx)("span", {
+         className: vx()("AchievementProgressNote", Hx),
+         title: Kx("achievements:progressLimitDetail"),
+         children: rx
+       })
+     }
+     var Ax = Hx(42517);
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L465` → after: `L48-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L48-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L48-L118) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L465)

```diff
-       return ff.name || `node${ff.index}`
+       let {
+         view: Ex,
+         context: Hx
+       } = xx;
+       const {
+         t: Kx,
+         selectedLanguage: rx
+       } = (0, cx.J)(), Bx = null === Ex.unlockedAt, ox = (0, ax.g)(Kx, Ex), fx = Bx || Ex.toClaim ? (0, ax.I)(Kx, rx.code, Ex.xp) : null, Tx = Hx.rarities.get(Ex.key), hx = (0, Gx.k)(Kx, rx.code, Ex, Date.now()), Zx = null === Hx.claims && Ex.scope !== Yx.eb ? Kx("achievements:cl … [truncated]
+         game: (0, ax.t)(Kx, Ex.scope)
+       }) : Kx("achievements:toClaimTag");
+       return (0, Rx.jsxs)(px.b, {
+         level: 2,
+         surface: Bx ? "panel" : "card",
+         className: vx()("AchievementRow", (0, dx.f)(Ex.difficulty), {
+           Locked: Bx
+         }),
+ ... (55 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L488-L495` → after: `L122-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L122-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L122-L162) · [Before (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L488-L495)

```diff
-       var tf, If, bf, ef;
-       const Lf = null !== (tf = ff.minFilter) && void 0 !== tf ? tf : 9987;
-       return 9729 === (null !== (If = ff.magFilter) && void 0 !== If ? If : 9729) ? null !== (bf = pf[Lf]) && void 0 !== bf ? bf : 3 : null !== (ef = Ff[Lf]) && void 0 !== ef ? ef : 4
-     }
-     const ft = {
-       33071: 0,
-       33648: 2
-     };
+       let {
+         secrets: Ex
+       } = xx;
+       const {
+         t: Hx,
+         selectedLanguage: Kx
+       } = (0, cx.J)();
+       return (0, Rx.jsxs)(px.b, {
+         level: 2,
+         surface: "panel",
+         className: "AchievementRow Locked AchievementSecretsRow",
+         children: [(0, Rx.jsx)(Sx.e, {
+           className: "AchievementRowIcon",
+           scope: Ex[0].scope,
+           id: Ex[0].id,
+           locked: !0,
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L518-L520` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L167-L168) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L518-L520)

```diff
-         translation: If,
-         rotation: bf,
-         scale: ef
+         gameNameWithVariation: Hx,
+         inEventPanel: Kx
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L522-L550` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L170) · [Before (L522-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L522-L550)

```diff
-       const Lf = new Float32Array(16);
-       return (0, Af.b)(ef, 0, bf, 0, If, 0, Lf), tf && (0, Af.k)(Lf, tf, 0, Lf), Lf
-     }
-     class Lt {
-       constructor(ff, tf, If, bf) {
-         this.model = ff, this.decode = tf, this.fileInfo = If, this.uniqueRootUrl = bf, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const ef = new Set,
-           Lf = (tf, If) => {
-             const bf = ff.nodes[tf];
-             if (this.parents.has(bf)) throw new Vf.p(`/nodes/${tf}: Invalid recursive node hierarchy`);
-             this.parents.set(bf, If);
-             const nf = null === bf.mesh ? [] : ff.meshes[bf.mesh].primitives,
-               Ef = nf.map((ff => {
-                 const tf = nf.length > 1;
-                 return {
-                   name: tf ? `${qf(bf)}_primitive${ff.index}` : qf(bf),
- ... (13 more removed lines; see GitHub link above)
+       const rx = function(xx) {
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L552-L695` → after: `L172-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L172-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L172-L182) · [Before (L552-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L552-L695)

```diff
-           return null !== (tf = this.own.get(ff)) && void 0 !== tf ? tf : []
-         }))
-       }
-       decodeGeometries() {
-         const ff = new Map;
-         return Promise.all(this.primitives.map((async tf => {
-           const {
-             primitive: If
-           } = tf, bf = If.draco;
-           let ef = bf ? ff.get(bf.bufferView.index) : Promise.resolve(Gf(If));
-           ef || (ef = yf(If, this.decode).then((ff => xf(If, ff))), ff.set(bf.bufferView.index, ef)), tf.geometry = await ef
-         })))
-       }
-       parentOf(ff) {
-         var tf;
-         return null !== (tf = this.parents.get(ff)) && void 0 !== tf ? tf : null
- ... (128 more removed lines; see GitHub link above)
+           return null !== (Ex = ox.c.getAchievementSetsForGame((0, Bx.h)(xx, !0))[0]) && void 0 !== Ex ? Ex : null
+         }(Hx),
+         vx = (0, nx.h)(rx && {
+           achScope: rx.scope
+         }),
+         cx = "loaded" === vx.status ? vx.response : null;
+       return rx && null !== (null === cx || void 0 === cx ? void 0 : cx.achView) && (0, fx.j)(null !== (Ex = null === cx || void 0 === cx ? void 0 : cx.achReleasedScopes) && void 0 !== Ex ? Ex : fx.c.releasedSets, rx.scope) ? (0, Rx.jsx)(Fx, {
+         set: rx,
+         response: cx,
+         inEventPanel: Kx
+       }) : null
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L702-L1006` → after: `L186-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L186-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L186-L252) · [Before (L702-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L702-L1006)

```diff
-       if (null === ff || void 0 === ff || !ff.min || !ff.max) return null;
-       const [tf, If, bf] = ff.min, [ef, Lf, nf] = ff.max, {
-         BoundingInfo: Ef,
-         Wk: af
-       } = (0, Et.b)();
-       return new Ef(new af(tf, If, bf), new af(ef, Lf, nf))
-     }
- 
-     function Dt(ff) {
-       (0, dt.g)(ff) || (ff.geometry && ff.geometry.useBoundingInfoFromGeometry ? ff._updateBoundingInfo() : ff.refreshBoundingInfo(!0, !0))
-     }
-     class zt {
-       constructor(ff, tf) {
-         this.ED = ff, this.decode = tf, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(ff) {
- ... (289 more removed lines; see GitHub link above)
+       let {
+         set: Ex,
+         response: Hx,
+         inEventPanel: rx
+       } = xx;
+       const {
+         t: Bx,
+         selectedLanguage: ox
+       } = (0, cx.J)(), [Yx, Sx] = (0, Kx.useState)(!1), dx = (0, Kx.useMemo)((() => function(xx) {
+         var Ex, Hx, Kx, rx, vx, Bx, ox, cx;
+         return (0, Tx.b)({
+           hasRecord: null !== xx,
+           releasedScopes: null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.achReleasedScopes) && void 0 !== Ex ? Ex : fx.c.releasedSets,
+           scopes: [],
+           rewardScopes: [],
+           unlocks: null !== (Hx = null === xx || void 0 === xx || null === (Kx = xx.achOwnSet) || void 0 === Kx ? void 0 : Kx.achUnlocks) && void 0 !== Hx ? Hx : {},
+ ... (51 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1008-L1080` → after: `L254-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L254-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L254-L259) · [Before (L1008-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L1008-L1080)

```diff
-             unrendered: !0
-           });
-           return Lf = nf.model, nf.mirror
-         }));
-         let Ef = Promise.resolve();
-         if (ff) {
-           const tf = `/materials/${ff.index}`,
-             bf = Lf.diffuseTexture;
-           if (bf && !bf.mirror) Ef = new Promise((ff => setTimeout(ff)));
-           else if (bf) {
-             const ef = bf.mirror;
-             ef._parentContainer = this.container, ef.name = `${If} (Base Color)`, Tt(ef, `${tf}${ff.unlit?"":"/pbrMetallicRoughness"}/baseColorTexture`), this.tree.textures.push(ef), Ef = (0, Ut.h)(bf)
-           }
-           Ot(nf, ff.extras), Tt(nf, tf)
-         }
-         return this.tree.materials.push(nf), {
- ... (57 more removed lines; see GitHub link above)
+             children: Yx ? Bx("achievements:showLess") : Bx("achievements:showAll", {
+               count: Gx.length.toLocaleString(ox.code)
+             })
+           })]
+         })
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L1083-L1087` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/270.js#L262-L266) · [Before (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/270.js#L1083-L1087)

```diff
-   63970: (ff, tf, If) => {
-     ff.exports = If.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
-   },
-   63979: (ff, tf, If) => {
-     ff.exports = If.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
+   37593: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Kx
+     });
+     const Kx = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/271.js#L4)

```diff
-   63986: (ff, tf, If) => {
+   53365: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/271.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/271.js#L6)

```diff
-       default: () => Lf
+       CharacterCustomisationUI: () => dE
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L12` → after: `L8-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/271.js#L8-L61) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/271.js#L8-L12)

```diff
-     var bf = If(39537),
-       ef = If.n(bf);
- 
-     function Lf() {
-       return ef()('/*! For license information please see b4ruis.procGen.worker.8564af6c.worker.js.LICENSE.txt */\n(()=>{var ff={51:ff=>{const tf="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,If=()=>tf.now(),bf=ff=>ff===1/0||(ff= … [truncated]
+     var Kx = Hx(76),
+       rx = Hx(3741),
+       vx = Hx(5966),
+       Bx = Hx(5945),
+       ox = Hx(1326),
+       fx = Hx(1331),
+       cx = Hx(1311),
+       Tx = Hx.n(cx),
+       px = Hx(759),
+       hx = Hx(720),
+       Px = Hx(707),
+       Zx = Hx(452),
+       jx = Hx(1391),
+       Yx = Hx(3058),
+       Sx = Hx(1891),
+       dx = Hx(4293),
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L14-L20` → after: `L63-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L63-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/271.js#L63-L92) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/271.js#L14-L20)

```diff
-   },
-   39537: ff => {
-     ff.exports = function(ff, tf, If, bf) {
-       var ef = self || window;
-       try {
-         try {
-           var Lf;
+     class Ux extends Vx.c {
+       constructor() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new yx;
+         super("saved outfits", (async Ex => {
+           const Hx = xx.isFor(Ex.whamm),
+             Kx = new Map(xx.slots),
+             rx = await Ix.d.getSavedOutfits(Ex);
+           return Hx ? xx.overlay(rx, Kx) : rx
+         })), this.unsaved = xx, this.started = !1, this.sending = !1
+       }
+       ensureLoaded() {
+         if (this.started) {
+           if (!this.getState().failed) return
+         } else this.started = !0, this.watchAccount();
+         this.refresh()
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L22` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L94-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/271.js#L94-L107) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/271.js#L22)

```diff
-             Lf = new ef.Blob([ff])
+             const xx = await fx.userContextManager.getCurrentUserContext();
+             if (Kx = xx.whamm, this.unsaved.moveTo(xx.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+               break
+             }
+             const {
+               accountId: Ex,
+               data: rx
+             } = this.getState();
+             let vx = rx;
+             Ex === xx.whamm && null !== vx || (vx = this.unsaved.overlay(await Ix.d.getSavedOutfits(xx)), this.refresh()), await Ix.d.setSavedOutfits(xx, vx), this.unsaved.isFor(xx.whamm) && vx.forEach(((xx, Ex) => {
+               const Kx = this.unsaved.slots.get(Ex);
+               void 0 === Kx || Kx === Hx.get(Ex) ? this.unsaved.before.delete(Ex) : this.unsaved.before.set(Ex, xx)
+             }))
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L24` → after: `L109-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L109-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/271.js#L109-L738) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/271.js#L24)

```diff
-             (Lf = new(ef.BlobBuilder || ef.WebKitBlobBuilder || ef.MozBlobBuilder || ef.MSBlobBuilder)).append(ff), Lf = Lf.getBlob()
+             if (console.error("Failed to save outfits", Ex), this.getState().accountId === Kx && [...this.unsaved.slots].every((xx => {
+                 let [Ex, Kx] = xx;
+                 return Hx.get(Ex) === Kx
+               }))) {
+               const Ex = [...Hx.values()].every(Gx.k);
+               lx.l.showMessage({
+                 translationKey: Ex ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
+               });
+               const Kx = new Map(this.unsaved.before);
+               this.unsaved.before.clear(), this.update((xx => xx.map(((xx, Ex) => {
+                 var Hx;
+                 return null !== (Hx = Kx.get(Ex)) && void 0 !== Hx ? Hx : xx
+               })))), xx = !0
+             }
+           }
+           for (const [xx, Ex] of Hx) this.unsaved.slots.get(xx) === Ex && this.unsaved.slots.delete(xx)
+ ... (614 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L26-L31` → after: `L740-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L740-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/271.js#L740-L748) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/271.js#L26-L31)

```diff
-           var nf = ef.URL || ef.webkitURL,
-             Ef = nf.createObjectURL(Lf),
-             af = new ef[tf](Ef, If);
-           return nf.revokeObjectURL(Ef), af
-         } catch (df) {
-           return new ef[tf]("data:application/javascript,".concat(encodeURIComponent(ff)), If)
+           of xx) {
+           if (!Hx) return;
+           Ex = !0, SE.current || DE(Kx, rx, !1), kx()
+         }
+         Ex && (SE.current = !0)
+       })), (0, Kx.useEffect)((() => {
+         if (!Ux) {
+           for (const [xx, Ex] of Object.entries(yx.getPlayerCosmetics())) DE(xx, Ex, !1);
+           kx()
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L33-L35` → after: `L750-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L750-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/271.js#L750-L949) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/271.js#L33-L35)

```diff
-       } catch (df) {
-         if (!bf) throw Error("Inline worker is not supported");
-         return new ef[tf](bf, If)
+       }), [Ux]), (0, Kx.useEffect)((() => () => {
+         wE()
+       }), []);
+       const qE = yx.getOwnedCosmeticPacks(),
+         gE = (0, jE.d)(yx.dailyDrop, qE),
+         VE = (xx, Ex) => (0, jE.h)(gE, xx, Ex),
+         IE = (0, Xx.usePurchasesAllowed)(),
+         lE = (0, Kx.useMemo)((() => {
+           const xx = new Map;
+           for (const Ex of cx) "characters" !== Ex && xx.set(Ex, HE(Ex, qE, IE, vE));
+           return xx
+         }), [cx, qE, IE, vE]),
+         yE = yx.getPlayerRanks(),
+         UE = yx === fx.NULL_USER_CONTEXT ? "" : yx.getPlayerName(),
+         kE = null !== (Ex = null !== (Hx = Ox.nameColour) && void 0 !== Hx ? Hx : yx.getPlayerCosmetics().nameColour) && void 0 !== Ex ? Ex : hx.b,
+         ME = (0, Kx.useMemo)((() => ({
+ ... (184 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L19` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L4-L19)

```diff
-   39628: (ff, tf, If) => {
-     function bf(ff, tf, If) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ff, tf).getContext("2d", If);
-       const bf = document.createElement("canvas");
-       return bf.width = ff, bf.height = tf, bf.getContext("2d", If)
-     }
- 
-     function ef(ff, tf) {
-       return ff.getContext("2d", tf)
-     }
-     If.d(tf, {
-       d: () => ef,
-       f: () => bf
-     })
-   },
-   39878: (ff, tf, If) => {
+   37696: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L21` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L6-L7) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L21)

```diff
-       b: () => Ef
+       b: () => rx,
+       c: () => vx
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L23-L26` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L9) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L23-L26)

```diff
-     const bf = 1 << 20,
-       ef = 1 << 21,
-       Lf = 1024,
-       nf = 2048;
+     var Kx = Hx(5694);
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L28-L32` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L11-L27) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L28-L32)

```diff
-     function Ef(ff, tf, If) {
-       const Ef = ff + bf,
-         af = tf + Lf,
-         df = If + bf;
-       return Ef < 0 || Ef >= ef || df < 0 || df >= ef || af < 0 || af >= nf ? -1 : (Ef * ef + df) * nf + af
+     function rx() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const Ex = new BroadcastChannel(Kx.h);
+         Ex.postMessage({
+           stored: xx
+         }), Ex.close()
+       } catch {
+         return null
+       }
+       return xx
+     }
+ 
+     function vx(xx) {
+       const Ex = "object" === typeof xx && null !== xx ? xx.stored : null;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L35` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L30) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L35)

```diff
-   39873: (ff, tf, If) => {
+   37690: (xx, Ex, Hx) => {
```

#### 6. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L38-L44` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L33-L34) · [Before (L38-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L38-L44)

```diff
-       g: () => nf,
-       i: () => ef,
-       k: () => Lf,
-       m: () => sf,
-       q: () => df,
-       u: () => af,
-       x: () => Ef
+       e: () => rx,
+       g: () => vx
```

#### 7. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L46-L59` → after: `L36-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L36-L48) · [Before (L46-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L46-L59)

```diff
-     If(5172);
-     If(39878);
- 
-     function bf(ff) {}
- 
-     function ef(ff) {}
- 
-     function Lf(ff) {}
- 
-     function nf(ff) {}
- 
-     function Ef(ff) {}
- 
-     function af(ff, tf, If) {}
+     var Kx = Hx(5694);
+     async function rx(xx, Ex, Hx) {
+       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const vx = Bx(await xx.getItem(Kx.e, Ex));
+       if (null === vx || rx()) return null;
+       const ox = await xx.getItem(Kx.g, Ex);
+       return rx() ? null : (await async function(xx) {
+         await Promise.all([xx.removeItem(Kx.e), xx.removeItem(Kx.g)])
+       }(xx).catch(Hx), {
+         pack: vx,
+         source: "string" === typeof ox ? ox : null
+       })
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L61` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L50-L54) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L61)

```diff
-     function df(ff) {}
+     function vx(xx) {
+       return (0, Kx.l)() ? Promise.resolve(null) : rx(xx, !1, (xx => {
+         console.error("Error removing temporary texture pack: ", xx)
+       }), Kx.l)
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L63` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L56-L60) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L63)

```diff
-     function sf(ff) {}
+     function Bx(xx) {
+       if ("object" !== typeof xx || null === xx) return null;
+       const Ex = xx.metaData;
+       return "object" !== typeof Ex || null === Ex || "string" !== typeof Ex.id ? null : xx
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L65` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L62-L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L65)

```diff
-   39859: (ff, tf, If) => {
+   54429: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       return null === xx.gameSource ? "player" : "customGame"
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L68-L83` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L68-L70) · [Before (L68-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L68-L83)

```diff
-       i: () => Cf,
-       j: () => Ff,
-       l: () => Af,
-       p: () => qf,
-       s: () => jf,
-       v: () => Rf,
-       y: () => rf,
-       B: () => Uf,
-       D: () => Jf,
-       G: () => Yf,
-       I: () => xf,
-       L: () => Kf,
-       M: () => vf,
-       Q: () => pf,
-       U: () => Pf,
-       Y: () => mf
+       g: () => jx,
+       k: () => Zx,
+       n: () => Kx
```

#### 12. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L85-L183` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L72) · [Before (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L85-L183)

```diff
-     var bf = If(6959),
-       ef = If(39865),
-       Lf = (If(39873), If(6));
-     class nf {
-       constructor(ff, tf) {
-         this.memory = ff, this.access = tf, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Lf.g(0), this.f32 = new Lf.c(0), this.u8 = new Lf.b(0), this.dataView = new Lf.e(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Lf.I)(this.memory()), this.u32 = new Lf.g(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Lf.c(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Lf.b(this.buffer,  … [truncated]
-       }
-       ensureViews() {
-         (0, Lf.I)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (83 more removed lines; see GitHub link above)
+     const rx = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
```

#### 13. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L186-L189` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L75) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L186-L189)

```diff
-       if (0 === ff) return Ef;
-       const tf = new Lf.b(bf.Rb);
-       for (let If = 0; If < bf.Rb; If++) tf[If] = ff >>> 8 * If & 255;
-       return tf
+       return "" === xx || "string" === typeof xx && rx.test(xx)
```

#### 14. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L191-L213` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L77-L82) · [Before (L191-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L191-L213)

```diff
-     class df {
-       constructor(ff, tf) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new nf(tf, {
-           ptr: () => ff.WD(),
-           capacity: () => ff.K9(),
-           reserve: tf => ff.y_(tf)
-         }), this.net = new nf(tf, {
-           ptr: () => ff.J_(),
-           capacity: () => ff.o_(),
-           reserve: tf => ff.m_(tf)
-         }), this.worker = new nf(tf, {
-           ptr: () => ff.sff(),
-           capacity: () => ff.cff(),
-           reserve: tf => ff.v_(tf)
-         }), this.cmd = new nf(tf, {
-           ptr: () => ff.YH(),
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Bx(xx) {
+       return "object" === typeof xx && null !== xx && ("earth" === xx.type || Object.entries(xx).every((xx => {
+         let [Ex, Hx] = xx;
+         return "type" === Ex || vx(Hx)
+       })))
```

#### 15. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L215-L220` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L84-L89) · [Before (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L215-L220)

```diff
-     var sf = If(5298),
-       Df = If(39544),
-       zf = If(3927),
-       uf = If(6955),
-       Xf = If(39884);
-     const of = 1 << 24, Cf = "coreFrame", wf = "fatalStatus", Uf = "otherCall", Jf = "coreRings", rf = "netIn", Tf = "abi", Of = "netOut", kf = "workerOut", Kf = "worldgenHost", lf = "eventWalker", Bf = "netEvent", Qf = "envEvent", Yf = "sharedTables", Af = "inputAction", Sf = "f … [truncated]
+     const ox = /(?:src|image|image-set|cross-fade)\(/i,
+       fx = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       cx = /url\(/gi,
+       Tx = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       px = new Set([...Tx.map((xx => new URL(xx).origin)), "https://fonts.gstatic.com"]),
+       hx = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 16. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L222-L234` → after: `L91-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L91-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L91-L109) · [Before (L222-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L222-L234)

```diff
-     function Pf(ff, tf) {
-       ff.forEachWorkerOut(((If, ef, Lf) => {
-         if ((0, bf.Yd)(If)) try {
-           var nf;
-           null === (nf = tf.worldgen) || void 0 === nf || nf.take(If, Lf)
-         } catch (af) {
-           ff.crash(Kf, af)
-         } else try {
-           var Ef;
-           null === (Ef = tf.mesh) || void 0 === Ef || Ef.take(If, ef, Lf)
-         } catch (af) {
-           ff.crash(Rf, af)
-         }
+     function Px(xx) {
+       var Ex, Hx;
+       if (xx.includes("\\") || ox.test(xx)) return !0;
+       const Kx = [...xx.matchAll(fx)];
+       return Kx.length !== (null !== (Ex = null === (Hx = xx.match(cx)) || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Ex ? Ex : 0) || !Kx.every((xx => {
+         var Ex, Hx, Kx;
+         let {
+           groups: rx
+         } = xx;
+         return function(xx) {
+           try {
+             return Tx.every((Ex => {
+               const Hx = new URL(xx, Ex);
+               return "data:" === Hx.protocol || px.has(Hx.origin) || hx.has(Hx.href)
+             }))
+           } catch {
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L237` → after: `L112-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L112-L118) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L237)

```diff
-     const yf = 1048576;
+ 
+     function Zx(xx) {
+       var Ex, Hx, Kx, rx, ox, fx, cx;
+       const Tx = [...Object.values(null !== (Ex = xx.textureOverrides) && void 0 !== Ex ? Ex : {}), ...Object.values(null !== (Hx = xx.modelOverrides) && void 0 !== Hx ? Hx : {})],
+         px = [...Object.values(null !== (Kx = null === (rx = xx.customCss) || void 0 === rx ? void 0 : rx.fontFaces) && void 0 !== Kx ? Kx : {}), ...Object.values(null !== (ox = null === (fx = xx.customCss) || void 0 === fx ? void 0 : fx.classStyles) && void 0 !== ox ? ox : {})]. … [truncated]
+       return !Tx.every(vx) || !Object.values(null !== (cx = xx.skyBoxes) && void 0 !== cx ? cx : {}).every(Bx) || px.some((xx => "string" === typeof xx && Px(xx)))
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L240-L242` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L121-L123) · [Before (L240-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L240-L242)

```diff
-       let If = !1;
-       const bf = () => {
-         If = !1, tf()
+       if (null === xx || "player" === Ex || !Zx(xx)) return xx;
+       const Hx = {
+         ...xx
```

#### 19. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L244-L246` → after: `L125-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L125-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L125-L137) · [Before (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L244-L246)

```diff
-       return () => {
-         !If && ff.cursor >= yf && (If = !0, queueMicrotask(bf))
-       }
+       return xx.textureOverrides && (Hx.textureOverrides = Sx(xx.textureOverrides, vx, "texture")), xx.modelOverrides && (Hx.modelOverrides = Sx(xx.modelOverrides, vx, "model")), xx.skyBoxes && (Hx.skyBoxes = Sx(xx.skyBoxes, Bx, "sky")), xx.customCss && (Hx.customCss = function(x … [truncated]
+         const Ex = xx => Sx(xx, (xx => "string" === typeof xx && !Px(xx)), "CSS"),
+           {
+             fontFaces: Hx,
+             classStyles: Kx
+           } = Yx(xx) ? xx : {},
+           rx = {};
+         for (const [vx, Bx] of Object.entries(Yx(Kx) ? Kx : {})) rx[vx] = Ex(Bx);
+         return {
+           fontFaces: (Array.isArray(Hx) ? Hx : []).map(Ex),
+           classStyles: rx
+         }
+       }(xx.customCss)), Hx
```

#### 20. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L251` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L141) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L251)

```diff
-       return Vf.has(ff.site) ? ff.error instanceof WebAssembly.RuntimeError || (0, ef.k)(ff.error) : !hf.has(ff.site) && ff.error instanceof Error
+       return "object" === typeof xx && null !== xx && !Array.isArray(xx)
```

#### 21. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L266-L280` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L144-L160) · [Before (L266-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L266-L280)

```diff
-     function pf(ff, tf) {
-       const {
-         site: If,
-         error: ef,
-         header: Lf
-       } = ff, nf = Lf ? (0, bf.Td)(Lf.lastError) : "noFrame", Ef = `CORE-${If===wf?nf:If}`, af = null === ef || void 0 === ef ? "" : ` ${(0,Df.f)(ef)}`, df = {
-         site: If,
-         wasmBuild: tf.wasm,
-         clientVersion: tf.client
-       };
-       return Lf && (df.status = String(Lf.status), df.lastError = nf, df.lastErrorCode = String(Lf.lastError), df.lastErrorDetail = String(Lf.lastErrorDetail), df.errorCount = String(Lf.errorCount), df.frameIndex = String(Lf.frameIndex), df.tickIndex = String(Lf.tickIndex)), {
-         code: Ef,
-         message: `core ${If}, last error ${nf};${af}`,
-         details: df
-       }
+     function Sx(xx, Ex, Hx) {
+       const Kx = Object.entries(Yx(xx) ? xx : {}),
+         rx = Kx.filter((xx => {
+           let [, Hx] = xx;
+           return !Ex(Hx)
+         }));
+       if (rx.length > 0) {
+         const xx = rx.map((xx => {
+           let [Ex] = xx;
+           return Ex
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${Hx} files that name another site: ${xx.join(", ")}`)
+       }
+       return Object.fromEntries(Kx.filter((xx => {
+         let [, Hx] = xx;
+         return Ex(Hx)
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L283-L294` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L184-L185) · [Before (L283-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L283-L294)

```diff
-       constructor(ff, tf, If) {
-         let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = ff, this.memory = tf, this.handlers = If, this.webGpu = bf, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new … [truncated]
-           ptr: 0,
-           len: 0,
-           net: Gf,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new df(ff, tf)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
+       constructor(xx) {
+         this.host = xx, this.ready = void 0, this.state = Px, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L296-L297` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L187-L190) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L296-L297)

```diff
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
+       readyWithin(xx) {
+         return Promise.race([this.ready, new Promise((Ex => {
+           setTimeout(Ex, xx)
+         }))])
```

#### 24. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L299-L300` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L192-L193) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L299-L300)

```diff
-       hasPendingCommands() {
-         return this.rings.cmd.cursor > 0
+       current() {
+         return this.state
```

#### 25. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L302-L307` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L195-L198) · [Before (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L302-L307)

```diff
-       framePaces(ff) {
-         if (this.stopped || this.drawsHeld) return !1;
-         try {
-           return this.core.I9(ff)
-         } catch (tf) {
-           return this.crash(Cf, tf), !1
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 26. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L310-L315` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L201-L203) · [Before (L310-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L310-L315)

```diff
-       renderMid(ff) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return bf.Mb.Refused;
-         try {
-           return this.core.HD(ff, this.rings.input.cursor)
-         } catch (tf) {
-           return this.crash(Cf, tf), bf.Mb.Refused
+       onPlayerPackChange(xx) {
+         return this.ownListeners.add(xx), () => {
+           this.ownListeners.delete(xx)
```

#### 27. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L318-L324` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L206-L207) · [Before (L318-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L318-L324)

```diff
-       midRefusal(ff) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.E_) return of;
-         try {
-           return this.core.E_(ff)
-         } catch (tf) {
-           return this.crash(Cf, tf), of
-         }
+       isUsingCustomGameTexturePack(xx) {
+         return (0, px.d)(this.state, xx)
```

#### 28. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L326-L327` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L209-L210) · [Before (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L326-L327)

```diff
-       get isStopped() {
-         return this.stopped
+       setGamePackConfirm(xx) {
+         this.confirmGamePack = xx
```

#### 29. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L329-L405` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L212-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L212-L216) · [Before (L329-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L329-L405)

```diff
-       frame(ff, tf) {
-         var If;
-         let Lf = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
-         const {
-           input: nf,
-           net: Ef,
-           worker: af,
-           cmd: df
-         } = this.rings, sf = Ef.cursor, Df = tf && !this.drawsHeld;
-         let zf = bf.U.Fatal;
-         const of = nf.cursor, Uf = af.cursor, Jf = df.cursor;
-         let Tf, Of = null;
-         const kf = this.handlers.onSends;
-         try {
- ... (61 more removed lines; see GitHub link above)
+       subscribe(xx) {
+         return this.listeners.set(xx, null), this.ready.then((() => {
+           this.deliver(xx)
+         })), () => {
+           this.listeners.delete(xx)
```

#### 30. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L409-L416` → after: `L219-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L219-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L219-L251) · [Before (L409-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L409-L416)

```diff
-       handEnvEvents() {
-         for (const Lf of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var ff, tf;
-             null === (ff = (tf = this.handlers).onReconnectGrace) || void 0 === ff || ff.call(tf, Lf)
-           } catch (ef) {
-             return this.crashOn(Bf, ef), !1
+       async setPlayerPack(xx) {
+         const Ex = Yx(xx) ? null : xx;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Ex), this.change({
+           pack: Ex,
+           gameSource: null
+         }, !1);
+         const Hx = await this.storePlayerPack(Ex);
+         return Hx && this.announce(), Hx
+       }
+       async packForGame(xx, Ex, Hx) {
+         let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== Hx && void 0 !== Hx ? Hx : performance.now() + Tx.c) - performance.now()));
+         const vx = ++this.picks,
+           Bx = () => this.hP || this.picks !== vx || !rx(),
+           ox = () => {
+             this.hP || this.picks !== vx || rx() || this.usePlayerPack()
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L418-L425` → after: `L253-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L253-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L253-L262) · [Before (L418-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L418-L425)

```diff
-         }
-         for (const Lf of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var If, bf;
-             null === (If = (bf = this.handlers).onEnvEvent) || void 0 === If || If.call(bf, Lf)
-           } catch (ef) {
-             return this.crashOn(Qf, ef), !1
+         }(2e4);
+         try {
+           const xx = await Promise.race([Ex.packKey(fx), Zx.passed]);
+           if (null !== xx && this.onGamePack && this.state.gameSource === xx) return void ox();
+           if (null !== xx && xx === this.skippedKey) return void(this.hP || this.picks !== vx || this.usePlayerPack());
+           px = null === xx ? null : await Promise.race([jx(fx, xx, Ex), Zx.passed])
+         } catch (dx) {
+           const xx = !this.hP && this.picks === vx && this.holdsOtherGamePack(fx);
+           this.host.warn(`the texture pack of ${fx} didn't load: ${xx?"the player's own shows":"the pack in play stays"}`, dx), xx && this.usePlayerPack(), ox(), Px = {
+             error: dx
```

#### 32. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L428-L437` → after: `L267-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L267-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L267-L285) · [Before (L428-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L428-L437)

```diff
-         return !this.stopped
-       }
-       setEventWalker(ff) {
-         this.eventWalker = ff
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: ff
-         } = this.rings;
+         if (null !== Px) return void(Bx() || this.isUsingCustomGameTexturePack(fx) || !await this.retryAfterFailure(fx, Px.error) || Bx() || await this.packForGame(xx, Ex, void 0, rx));
+         if (Bx()) return void ox();
+         null !== px && (0, cx.k)(px.pack) && (this.host.warn(`the texture pack of ${fx} names files on other sites: the player's own shows`, null), px = null);
+         const Yx = null !== px && null !== this.playerPack && (0, hx.e)(px.pack, this.playerPack),
+           Sx = null === px || Yx || await this.confirmed(px.pack, fx) ? null : px.key;
+         Bx() ? ox() : (null !== Sx && (this.skippedKey = Sx, px = null), null === px ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: px.pack,
+           gameSource: px.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+       holdsOtherGamePack(xx) {
+         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(xx)
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L439-L457` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L287) · [Before (L439-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L439-L457)

```diff
-           const tf = this.unsentUiPrefs;
-           tf && ff.writeRecord(bf.ub.UiPrefs, 0, tf.nametagCutDistance, 0, (0, bf.se)(tf)) && (this.unsentUiPrefs = null);
-           const If = this.unsentEnvPrefs;
-           If && ff.writeRecord(bf.ub.EnvPrefs, (0, bf.Xd)(If), If.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const ef = this.unsentLookPrefs;
-           ef && ff.writeRecord(bf.ub.Sensitivity, 0, ef.mouse, ef.touch, (0, zf.j)(ef.fovPercent)) && (this.unsentLookPrefs = null);
-           let Lf = 0;
-           for (const {
-               aux: bf,
-               payload: nf
-             }
-             of this.unsentOptions) {
-             if (!ff.writeOptions(bf, nf)) {
-               if (ff.cursor > 0) break;
-               this.optionsDropped++
-             }
- ... (3 more removed lines; see GitHub link above)
+           return await Hx(xx, Ex)
```

#### 34. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L459-L468` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L289) · [Before (L459-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L459-L468)

```diff
-           return this.crash(Jf, tf), !1
-         }
-         return !0
-       }
-       setHoldDraws(ff) {
-         this.drawsHeld = ff
-       }
-       setUiPrefs(ff) {
-         this.unsentUiPrefs = {
-           ...ff
+           return this.host.warn(`the texture pack prompt of ${Ex} failed: the pack is skipped`, Kx), !1
```

#### 35. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L471-L473` → after: `L292-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L292-L299) · [Before (L471-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L471-L473)

```diff
-       setEnvPrefs(ff) {
-         this.unsentEnvPrefs = {
-           ...ff
+       async retryAfterFailure(xx, Ex) {
+         var Hx;
+         const Kx = null === (Hx = this.confirmGamePack) || void 0 === Hx ? void 0 : Hx.failed;
+         if (void 0 === Kx) return !1;
+         try {
+           return await Kx(xx, Ex)
+         } catch (Ex) {
+           return this.host.warn(`the texture pack failure prompt of ${xx} failed: the pack is skipped`, Ex), !1
```

#### 36. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L476-L478` → after: `L302-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L302-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L302-L311) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L476-L478)

```diff
-       setLookPrefs(ff) {
-         this.unsentLookPrefs = {
-           ...ff
+       async readPlayerPack() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== xx && this.ownAnnouncements.delete(xx)) return;
+         await this.ready;
+         const Ex = this.ownChanges;
+         let Hx;
+         try {
+           Hx = await this.host.store.getItem(Bx.c, !0)
+         } catch (rx) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", rx)
```

#### 37. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L481-L580` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L320-L321) · [Before (L481-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L481-L580)

```diff
-       queueOptions(ff, tf) {
-         return !this.isStopped && (tf.byteLength > bf.bc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: ff,
-           payload: tf
-         }), !0))
-       }
-       setChunkCap(ff) {
-         return this.callCore("setChunkCap", null, (tf => tf.K3(ff)))
-       }
-       shedMemory(ff) {
-         const tf = this.callCore("shedMemory", null, (tf => tf.tff(ff)));
-         return 0 === tf ? null : tf
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (ff => {
-           ff.Y_()
- ... (84 more removed lines; see GitHub link above)
+       joinedWithout() {
+         this.picks++
```

#### 38. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L582-L586` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L323-L324) · [Before (L582-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L582-L586)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(Mf, [], (ff => {
-           var tf, If;
-           return null !== (tf = null === (If = ff.nff) || void 0 === If ? void 0 : If.call(ff)) && void 0 !== tf ? tf : []
-         }))
+       dispose() {
+         this.hP = !0, this.listeners.clear()
```

#### 39. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L588-L591` → after: `L326-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L326-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L326-L347) · [Before (L588-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L588-L591)

```diff
-       sunShadowsHeld() {
-         return this.callCore(Mf, null, (ff => {
-           var tf, If;
-           return null !== (tf = null === (If = ff.Lff) || void 0 === If ? void 0 : If.call(ff)) && void 0 !== tf ? tf : null
+       async readStored() {
+         const {
+           store: xx,
+           warn: Ex
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, fx.e)(xx, !0, (xx => {
+           Ex("the custom game's texture pack wasn't removed from storage", xx)
+         })).then((xx => {
+           this.takeOneShot(xx)
+         }), (xx => {
+           Ex("the custom game's texture pack didn't read: the player's own shows", xx)
+         })), xx.getItem(Bx.c, !0).then((xx => {
+           this.takeStoredOwn(xx)
+         }), (xx => {
+           Ex("the stored texture pack didn't read: the default pack shows", xx), this.takeStoredOwn(null)
+         }))]), this.update()
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L594-L595` → after: `L350-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L350-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L350-L365) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L594-L595)

```diff
-       callCore(ff, tf, If) {
-         if (this.stopped) return tf;
+       takeStoredOwn(xx) {
+         if (this.playerPicked || this.hP) return;
+         if (this.ownChanges++, this.setOwn(Sx(xx)), this.onGamePack) return;
+         const Ex = {
+           pack: this.playerPack,
+           gameSource: null
+         };
+         0 === this.changes ? this.state = Ex : this.change(Ex, !1)
+       }
+       async update() {
+         const xx = this.playerPack,
+           Ex = null === xx || void 0 === xx ? void 0 : xx.metaData.id;
+         if (!xx || !Ex || !this.host.fetchLatest || Ex === rx.b || Ex === rx.l.CUSTOM) return;
+         const Hx = rx.m[Ex];
+         if (void 0 === Hx || xx.metaData.version >= Hx) return;
+         let Kx;
```

#### 41. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L597` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L367) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L597)

```diff
-           return If(this.core)
+           Kx = Sx(await this.host.fetchLatest(Ex))
```

#### 42. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L599` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L369) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L599)

```diff
-           return this.crash(ff, bf), tf
+           return void this.host.warn(`texture pack ${Ex} didn't update to version ${Hx}`, vx)
```

#### 43. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L601-L711` → after: `L371-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L371-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L371-L382) · [Before (L601-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L601-L711)

```diff
-       }
-       readEvents(ff) {
-         this.netOffsets.length = 0;
-         const tf = this.headerView(),
-           If = tf[bf.nb.EventsPtr],
-           ef = tf[bf.nb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === ef) return Gf;
-         const Lf = [],
-           nf = this.memory().buffer;
-         if (If % 4 !== 0 || If + ef > nf.byteLength) return this.crash(Nf, `events of ${ef} bytes at ${If} outside ${nf.byteLength} bytes of memory`), Gf;
-         const Ef = new DataView(nf, If, ef),
-           af = this.rings.net,
-           df = (tf, If) => tf + If <= ff ? af.copyWritten(tf, If) : null;
-         let sf = 0;
-         for (; sf < ef;) {
-           const ff = sf + bf.$,
- ... (95 more removed lines; see GitHub link above)
+         null === Kx || this.hP || this.playerPack !== xx || (this.ownChanges++, this.setOwn(Kx), this.onGamePack || this.change({
+           pack: Kx,
+           gameSource: null
+         }, !1), await this.storePlayerPack(Kx) && this.announce())
+       }
+       announce() {
+         const xx = (0, ox.b)();
+         null !== xx && this.ownAnnouncements.add(xx)
+       }
+       setOwn(xx) {
+         this.playerPack = xx;
+         for (const Hx of [...this.ownListeners]) try {
```

#### 44. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L714-L716` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L385) · [Before (L714-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L714-L716)

```diff
-           this.crashOn(Sf, tf)
-         } finally {
-           this.atSendsStop = !1
+           this.host.warn("a texture pack listener threw", Ex)
```

#### 45. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L720-L724` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L388-L392) · [Before (L720-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L720-L724)

```diff
-       forEachNetOut(ff) {
-         this.forEachOut(Of, "net-out", bf.nb.NetOutPtr, bf.nb.NetOutLen, bf.Vb, 0, ((tf, If, ef, Lf) => {
-           const nf = (0, bf.ce)(If);
-           nf === bf.Wb.Frame ? ff((0, bf.$d)(If), ef) : this.crash(Of, `net-out record at ${Lf} is kind ${nf}, not a frame`)
-         }))
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
```

#### 46. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L726-L756` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L394-L398) · [Before (L726-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L726-L756)

```diff
-       forEachWorkerOut(ff) {
-         this.forEachOut(kf, "worker-out", bf.nb.WorkerOutPtr, bf.nb.WorkerOutLen, bf.yd, 4, ((tf, If, ef, Lf) => {
-           const nf = 255 & tf,
-             Ef = nf === bf.Md.Init ? this.initOf(ef, Lf) : ef;
-           null !== Ef && ff(nf, tf >>> 8 & 16777215, Ef)
-         }))
-       }
-       initOf(ff, tf) {
-         const If = this.memory().buffer;
-         if (ff.byteLength !== bf.ob) return this.crash(kf, `worker-out Init record at ${tf} is ${ff.byteLength} bytes, not a view`), null;
-         const ef = new DataView(ff.buffer, ff.byteOffset, bf.ob),
-           Lf = ef.getUint32(0, !0),
-           nf = ef.getUint32(4, !0);
-         return Lf + nf > If.byteLength ? (this.crash(kf, `worker-out Init record at ${tf} names ${nf} bytes at ${Lf} outside ${If.byteLength} bytes of memory`), null) : new Uint8Array(If, Lf, nf)
-       }
-       forEachOut(ff, tf, If, ef, Lf, nf, Ef) {
- ... (15 more removed lines; see GitHub link above)
+       async storePlayerPack(xx) {
+         try {
+           return null === xx ? (await this.host.store.removeItem(Bx.c), !0) : await this.host.store.setItem(Bx.c, xx)
+         } catch (Ex) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Ex), !1
```

#### 47. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L759-L774` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L401-L404) · [Before (L759-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L759-L774)

```diff
-       forEachEvent(ff) {
-         if (this.stopped || null === this.lastHeader) return;
-         const tf = this.headerView(),
-           If = tf[bf.nb.EventsPtr],
-           ef = tf[bf.nb.EventsLen];
-         if (0 === ef) return;
-         const Lf = this.memory().buffer;
-         if (If % 4 !== 0 || If + ef > Lf.byteLength) return void this.crash(Nf, `events of ${ef} bytes at ${If} outside ${Lf.byteLength} bytes of memory`);
-         const nf = new DataView(Lf, If, ef);
-         let Ef = 0;
-         for (; Ef < ef;) {
-           const tf = Ef + bf.$,
-             If = tf <= ef ? nf.getUint32(Ef, !0) : -1,
-             Lf = If >>> 16;
-           if (If < 0 || Lf > ef - tf) return void this.crash(Nf, `event record at ${Ef} overruns its ${ef} bytes`);
-           ff(65535 & If, nf, tf, Lf), Ef = tf + (0, bf.le)(Lf)
+       change(xx, Ex) {
+         if (!this.hP) {
+           this.changes++, this.onGamePack = Ex, this.state = xx;
+           for (const xx of [...this.listeners.keys()]) this.deliver(xx)
```

#### 48. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L777-L818` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L407-L415) · [Before (L777-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L777-L818)

```diff
-       crashOn(ff, tf) {
-         tf instanceof ef.d ? this.crash(Nf, tf.message) : this.crash(ff, tf)
-       }
-       retire() {
-         this.stopped = !0
-       }
-       crash(ff, tf) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: ff,
-           error: tf,
-           header: this.lastHeader
-         }))
-       }
-       headerWord(ff) {
-         return this.headerReadable() ? this.headerView()[ff] : 0
-       }
- ... (26 more removed lines; see GitHub link above)
+       deliver(xx) {
+         if (!this.hP && this.listeners.has(xx) && this.listeners.get(xx) !== this.state) {
+           this.listeners.set(xx, this.state);
+           try {
+             xx(this.state)
+           } catch (Ex) {
+             this.host.warn("a texture pack listener threw", Ex)
+           }
+         }
```

#### 49. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L821-L832` → after: `L418-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L418-L422) · [Before (L821-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L821-L832)

```diff
-   },
-   39884: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => nf,
-       g: () => Lf
-     });
-     var bf = If(6818);
-     let ef = null;
- 
-     function Lf(ff) {
-       ef = {
-         scanned: !1
+     async function jx(xx, Ex, Hx) {
+       const Kx = (0, fx.c)(await Hx.fetchPack(Ex));
+       if (null !== Kx) return {
+         pack: Kx,
+         key: Ex
```

#### 50. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L834-L837` → after: `L424-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L424-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L424-L430) · [Before (L834-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L834-L837)

```diff
-       try {
-         return ff()
-       } finally {
-         ef = null
+       const rx = await Hx.packKey(xx);
+       if (null === rx) return null;
+       const vx = (0, fx.c)(await Hx.fetchPack(rx));
+       if (null === vx) throw new Error(`no texture pack at ${rx}`);
+       return {
+         pack: vx,
+         key: rx
```

#### 51. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L868` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L435) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L868)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ff)
+       return null === xx || xx.metaData.id === rx.b
```

#### 52. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L886-L888` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L439-L440) · [Before (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L886-L888)

```diff
-       if (ff instanceof WebAssembly.RuntimeError) return !0;
-       const tf = ff instanceof Error ? ff.stack : void 0;
-       return "string" === typeof tf && ef.test(tf)
+       const Ex = (0, fx.c)(xx);
+       return Yx(Ex) ? null : Ex
```

#### 53. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L890-L901` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L442-L448) · [Before (L890-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L890-L901)

```diff
-     const nf = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
- 
-     function Ef(ff) {
-       var tf;
-       let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(ff instanceof Error) || !nf.test(ff.message)) return {};
-       if (!("detached" in If)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, bf.W)(null === (tf = (0, bf.N)(If, "detached")) || void 0 === tf ? void 0 : tf.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
+     async function dx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.e;
+       if (null === xx.pack) return null;
+       const {
+         packAssets: Kx
+       } = await Promise.all([Hx.e(274), Hx.e(59)]).then((() => Hx(64974)));
+       return Kx(xx, Ex)
```

#### 54. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L906-L916` → after: `L452-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L452-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/272.js#L452-L457) · [Before (L906-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/272.js#L906-L916)

```diff
-       let tf = "[object Object]";
-       try {
-         tf = String(ff)
-       } catch {}
-       if ("[object Object]" !== tf) return tf;
-       try {
-         var If, bf;
-         return null !== (If = null === (bf = JSON.stringify(ff)) || void 0 === bf ? void 0 : bf.slice(0, af)) && void 0 !== If ? If : tf
-       } catch {
-         return tf
-       }
+       const Ex = (0, Bx.n)();
+       return null === Ex ? () => {} : (Ex.onmessage = Ex => {
+         xx.readPlayerPack((0, ox.c)(Ex.data))
+       }, () => {
+         Ex.close()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/273.js#L4-L150) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/273.js#L4)

```diff
-   39568: (ff, tf, If) => {
+   37712: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => jx,
+       d: () => Zx,
+       g: () => Sx,
+       j: () => Bx,
+       l: () => ox,
+       m: () => vx,
+       o: () => Yx,
+       q: () => hx,
+       s: () => Px,
+       u: () => fx,
+       v: () => px
+     });
+     const Kx = 1179937895,
+       rx = 1313821514;
+ ... (131 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L10` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/273.js#L152-L155) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/273.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => Ef,
-       ITEM_SPRITES: () => Lf,
-       ITEM_SPRITES_WITHOUT_FILE: () => nf,
-       ITEM_SPRITE_RUNS: () => ef,
-       MAX_SPRITE_ITEM_ID: () => bf
+       packDisplayName: () => jx,
+       packModelMessage: () => Yx,
+       packModelSummary: () => dx,
+       refusedPackModels: () => Sx
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L12-L16` → after: `L157-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L157-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/273.js#L157-L308) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/273.js#L12-L16)

```diff
-     const bf = 10217,
-       ef = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       Lf = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       nf = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Ef = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var Kx = Hx(37709),
+       rx = Hx(37712);
+     const vx = "DRACO",
+       Bx = 0,
+       ox = 1,
+       fx = 0,
+       cx = 1,
+       Tx = 32768;
+ 
+     function px(xx) {
+       const Ex = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
+       let Hx = 0;
+       const Kx = () => {
+           if (Hx >= xx.byteLength) throw new RangeError("past the stream");
+           return xx[Hx++]
+         },
+ ... (136 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/274.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/274.js#L4-L6)

```diff
-   39619: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       rasterNametag: () => nf
+   37709: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Xx,
+       g: () => Fx,
+       h: () => Dx
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L8-L11` → after: `L10-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L10-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/274.js#L10-L93) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/274.js#L8-L11)

```diff
-     var bf = If(39622),
-       ef = If(39625),
-       Lf = If(39697);
-     async function nf(ff) {
+     var Kx = Hx(37712);
+     const rx = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       vx = {
+         items: 1024,
+         perFile: 1024,
+ ... (68 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L13-L33` → after: `L95-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L95-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/274.js#L95-L379) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/274.js#L13-L33)

```diff
-       await Lf.j.load();
-       const If = {
-           name: ff.name,
-           info: null,
-           colour: null !== (tf = ff.nameColour) && void 0 !== tf ? tf : "default",
-           ranks: ff.ranks,
-           effects: [],
-           health: null,
-           Od: null,
-           hideNameSeed: null,
-           player: !ff.isYou && void 0 === ff.relation
-         },
-         nf = document.createElement("canvas");
-       nf.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (5 more removed lines; see GitHub link above)
+       return `${xx.normalized?"normalized ":""}${null!==(Ex=Kx.d[xx.componentType])&&void 0!==Ex?Ex:xx.componentType} ${xx.type}`
+     }
+ 
+     function tx(xx) {
+       const Ex = Ex => {
+         var Hx;
+         return null !== (Hx = xx[Ex]) && void 0 !== Hx ? Hx : -1
+       };
+       return 255 === Ex(0) && 216 === Ex(1) ? "JPEG" : 82 === Ex(0) && 73 === Ex(1) && 87 === Ex(8) && 69 === Ex(9) ? "WebP" : 171 === Ex(0) && 75 === Ex(1) && 84 === Ex(2) && 88 === Ex(3) ? "KTX2" : "non-PNG"
+     }
+ 
+     function Ax(xx) {
+       return xx.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((Ex, Hx) => xx[Hx] === Ex)) && 73 === xx[12] && 72 === xx[13] && 68 === xx[14] && 82 === xx[15]
+     }
+ 
+     function bx(xx) {
+ ... (269 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L36-L74` → after: `L382-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L382-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/274.js#L382-L394) · [Before (L36-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/274.js#L36-L74)

```diff
-   },
-   39573: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       capturePreviewPicture: () => lf,
-       holdPreviewsLow: () => Lf.f,
-       openLiveFigure: () => Kf,
-       pageRenderBackend: () => rf.S,
-       rasterNametag: () => Jf.rasterNametag,
-       yoursOnly: () => Tf
-     });
-     var bf = If(37471),
-       ef = If(37459),
-       Lf = If(39580),
-       nf = If(39589),
-       Ef = If(5080),
-       af = If(5785);
- ... (23 more removed lines; see GitHub link above)
+ 
+     function Xx(xx) {
+       const Ex = Dx(xx.byteLength);
+       if (Ex) return Ex;
+       try {
+         const {
+           json: Ex,
+           bin: Hx
+         } = (0, Kx.v)(xx);
+         return Fx(Ex, Hx)
+       } catch (Hx) {
+         if (Hx instanceof Kx.m) return Hx.reason;
+         throw Hx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L13` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L5-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L4-L13)

```diff
-   42171: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf,
-       h: () => Lf
-     });
-     var bf = If(2759),
-       ef = If(743);
- 
-     function Lf(ff, tf) {
-       return null !== ff.gameSource && (0, bf.i)(tf, ff.gameSource)
+   41010: (xx, Ex, Hx) => {
+     function Kx() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L16-L41` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L10-L11) · [Before (L16-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L16-L41)

```diff
-     function nf(ff, tf) {
-       if (null === ff.gameSource || "" === ff.gameSource || null === tf) return !0;
-       const If = (0, ef.l)(tf) ? (0, ef.s)(tf) : null;
-       return null !== If && Lf(ff, If)
-     }
-   },
-   42117: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => Ef
-     });
-     var bf = If(726),
-       ef = If(42122),
-       Lf = If(39944);
-     async function nf(ff) {
-       const tf = await (0, ef.j)({
-         Helmet: If(42131),
- ... (10 more removed lines; see GitHub link above)
+     function rx(xx) {
+       return xx instanceof Uint8Array && (!Kx() || !Buffer.isBuffer(xx))
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L43-L92` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L13-L15) · [Before (L43-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L43-L92)

```diff
-     const Ef = new class {
-       constructor() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf,
-           tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef.t;
-         this.decode = ff, this.register = tf, this.decoded = new Map
-       }
-       warm() {
-         for (let ff = 0; ff < bf.b.length; ff++) this.part(ff).catch((tf => {
-           console.warn(`The grayscale armour ${bf.b[ff]} image didn't decode ahead of use`, tf)
-         }))
-       }
-       async load(ff, tf) {
-         const {
-           width: If,
-           height: Lf,
-           pixels: nf
- ... (34 more removed lines; see GitHub link above)
+ 
+     function vx(xx) {
+       return xx instanceof ArrayBuffer
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L129-L145` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L18-L19) · [Before (L129-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L129-L145)

```diff
-     function of(ff) {
-       const tf = (0, bf.m)();
-       tf.catch((() => {}));
-       let ef = null;
-       return {
-         glbUrl: ff,
-         lifeformAtlasUrl: async ff => (await tf).lifeformAtlasUrl(ff),
-         armourAtlasUrl: async () => (await If.e(10).then((() => If(37617)))).armourAtlasUrl,
-         capeUrl: async ff => (await tf).capeUrl(ff),
-         attachmentImageUrl: async ff => (await tf).attachmentImageUrl(ff),
-         blockImageUrl: async ff => (await tf).blockImageUrl(ff),
-         groupAtlasUrl: async ff => (await tf).groupAtlasUrl(ff),
-         particleTextureUrl: async ff => (await tf).particleTextureUrl(ff),
-         particleItemUrl: async ff => (ef ??= If.e(50).then((() => If(54298))).catch((ff => {
-           throw ef = null, ff
-         })), (await ef).particleItemUrl(ff))
- ... (1 more removed lines; see GitHub link above)
+     function Bx(xx) {
+       return !!Kx() && Buffer.isBuffer(xx)
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L147-L300` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L21-L35) · [Before (L147-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L147-L300)

```diff
-     class Cf {
-       constructor(ff, tf) {
-         var If, nf, Ef, af;
-         let df = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = ff, this.onFailure = tf, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-           (0, Lf.u)(this, ff)
-         }, this.fetchFile = null !== (Ef = df.fetchFile) && void 0 !== Ef ? Ef : ff => (0, bf.g)(ff), this.greyscaleArmour = null !== (af = df.greyscaleArmour) && void 0 !== af ? af : ef.b
-       }
-       get waiting() {
-         return this.ready.length
-       }
-       get inFlight() {
-         return this.loading.size
-       }
-       glbWritten(ff, tf) {
-         this.glbWrittenImages.set(ff, kf(tf))
- ... (138 more removed lines; see GitHub link above)
+     var ox = Hx(41018).e,
+       fx = Hx(41025).d,
+       cx = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     Ex.c = function(xx) {
+       if (!rx(xx) && !vx(xx) && !Bx(xx)) throw new TypeError(cx);
+       var Ex = !1,
+         Hx = !1;
+       rx(xx) ? Ex = !0 : vx(xx) && (Hx = !0, xx = new Uint8Array(xx));
+       var Kx, ox, Tx, px = new fx(xx),
+         hx = px.maxCompressedLength();
+       if (Ex ? (Kx = new Uint8Array(hx), Tx = px.compressToBuffer(Kx)) : Hx ? (Kx = new ArrayBuffer(hx), ox = new Uint8Array(Kx), Tx = px.compressToBuffer(ox)) : (Kx = Buffer.alloc(hx), Tx = px.compressToBuffer(Kx)), !Kx.slice) {
+         var Px = new Uint8Array(Array.prototype.slice.call(Kx, 0, Tx));
+         if (Ex) return Px;
+         if (Hx) return Px.buffer;
+         throw new Error("Not implemented")
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L304-L310` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L43-L44) · [Before (L304-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L304-L310)

```diff
-     function wf(ff) {
-       let {
-         kind: tf,
-         index: If,
-         word: bf
-       } = ff;
-       return `${tf}:${If}:${bf}`
+     function Kx(xx, Ex) {
+       return 506832829 * xx >>> Ex
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L314-L317` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L48) · [Before (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L314-L317)

```diff
-       if (null === ff) throw new Lf.b("fetch", `no URL for image ${wf(tf)}`, {
-         cause: null
-       });
-       return ff
+       return xx[Ex] + (xx[Ex + 1] << 8) + (xx[Ex + 2] << 16) + (xx[Ex + 3] << 24)
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L321-L351` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L52) · [Before (L321-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L321-L351)

```diff
-       var bf, ef, Lf;
-       const nf = new Uint8Array(16),
-         Ef = new DataView(nf.buffer);
-       return Ef.setUint8(0, ff.kind), Ef.setUint8(1, ff.index), Ef.setUint8(2, tf), Ef.setUint32(4, ff.word, !0), Ef.setUint32(8, null !== (bf = null === If || void 0 === If ? void 0 : If.id) && void 0 !== bf ? bf : 0, !0), Ef.setUint16(12, Math.min(null !== (ef = null === If ||  … [truncated]
-     }
-     const rf = 1179937895,
-       Tf = 1313821514,
-       Of = 5130562;
- 
-     function kf(ff) {
-       var tf;
-       const If = new DataView(ff.buffer, ff.byteOffset, ff.byteLength);
-       if (ff.byteLength < 20 || If.getUint32(0, !0) !== rf || If.getUint32(16, !0) !== Tf) return [];
-       let bf, ef = 20 + If.getUint32(12, !0);
-       try {
-         bf = JSON.parse((new TextDecoder).decode(ff.subarray(20, ef)))
- ... (15 more removed lines; see GitHub link above)
+       return xx[Ex] === xx[Hx] && xx[Ex + 1] === xx[Hx + 1] && xx[Ex + 2] === xx[Hx + 2] && xx[Ex + 3] === xx[Hx + 3]
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L421-L438` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L55-L60) · [Before (L421-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L421-L438)

```diff
-     function nf(ff, tf) {
-       return {
-         ...ff,
-         armourAtlasUrl: () => {
-           var If, bf;
-           return null !== (If = null === (bf = tf()) || void 0 === bf ? void 0 : bf.armourAtlasUrl()) && void 0 !== If ? If : ff.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: If => af(tf(), (ff => ff.LIFEFORM_ATLAS_PATHS[If]), (() => ff.lifeformAtlasUrl(If))),
-         groupAtlasUrl: If => af(tf(), (ff => ff.GROUP_ATLAS_PATHS[If]), (() => ff.groupAtlasUrl(If))),
-         particleItemUrl: bf => df(tf(), (async () => {
-           const ff = await If.e(50).then((() => If(54298))).catch((() => null));
-           return (null === ff || void 0 === ff ? void 0 : ff.particleItemSprite(bf)) || null
-         }), (() => ff.particleItemUrl(bf))),
-         blockImageUrl: If => df(tf(), (async () => {
-           var ff, tf;
-           return null !== (ff = null === (tf = await Ef()) || void 0 === tf ? void 0 : tf.blockImageName(If)) && void 0 !== ff ? ff : null
- ... (2 more removed lines; see GitHub link above)
+     function Bx(xx, Ex, Hx, Kx, rx) {
+       return Hx <= 60 ? (Kx[rx] = Hx - 1 << 2, rx += 1) : Hx < 256 ? (Kx[rx] = 240, Kx[rx + 1] = Hx - 1, rx += 2) : (Kx[rx] = 244, Kx[rx + 1] = Hx - 1 & 255, Kx[rx + 2] = Hx - 1 >>> 8, rx += 3),
+         function(xx, Ex, Hx, Kx, rx) {
+           var vx;
+           for (vx = 0; vx < rx; vx++) Hx[Kx + vx] = xx[Ex + vx]
+         }(xx, Ex, Kx, rx, Hx), rx + Hx
```

#### 10. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L441-L442` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L63-L64) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L441-L442)

```diff
-     function Ef() {
-       return (0, ef.m)().catch((() => null))
+     function ox(xx, Ex, Hx, Kx) {
+       return Kx < 12 && Hx < 2048 ? (xx[Ex] = 1 + (Kx - 4 << 2) + (Hx >>> 8 << 5), xx[Ex + 1] = 255 & Hx, Ex + 2) : (xx[Ex] = 2 + (Kx - 1 << 2), xx[Ex + 1] = 255 & Hx, xx[Ex + 2] = Hx >>> 8, Ex + 3)
```

#### 11. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L445-L452` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L67-L69) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L445-L452)

```diff
-     function af(ff, tf, If) {
-       return df(ff, (async () => {
-         var ff;
-         const If = await Ef(),
-           bf = null === If ? null : tf(If),
-           ef = null !== (ff = null === bf || void 0 === bf ? void 0 : bf.slice(bf.lastIndexOf("/") + 1)) && void 0 !== ff ? ff : null;
-         return "Player_Atlas" === ef ? null : ef
-       }), If)
+     function fx(xx, Ex, Hx, Kx) {
+       for (; Kx >= 68;) Ex = ox(xx, Ex, Hx, 64), Kx -= 64;
+       return Kx > 64 && (Ex = ox(xx, Ex, Hx, 60), Kx -= 60), ox(xx, Ex, Hx, Kx)
```

#### 12. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L464-L473` → after: `L72-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L72-L103) · [Before (L464-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L464-L473)

```diff
-     function Df(ff) {
-       const tf = [bf.j.ArmourAtlas, bf.j.LifeformAtlas, bf.j.GroupAtlas, bf.j.BlockImage, bf.j.Particle];
-       ff.reload(tf, (ff => {
-         switch (ff.kind) {
-           case bf.j.Particle:
-             return ff.index === bf.l.Item;
-           case bf.j.LifeformAtlas:
-             return ff.word !== sf;
-           default:
-             return !0
+     function cx(xx, Ex, ox, cx, Tx) {
+       for (var px = 1; 1 << px <= ox && px <= 14;) px += 1;
+       var hx = 32 - (px -= 1);
+       "undefined" === typeof Hx[px] && (Hx[px] = new Uint16Array(1 << px));
+       var Px, Zx = Hx[px];
+       for (Px = 0; Px < Zx.length; Px++) Zx[Px] = 0;
+       var jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Ax, bx = Ex + ox,
+         Qx = Ex,
+         nx = Ex,
+         wx = !0;
+       if (ox >= 15)
+         for (jx = bx - 15, Sx = Kx(rx(xx, Ex += 1), hx); wx;) {
+           ux = 32, dx = Ex;
+           do {
+             if (Yx = Sx, ax = ux >>> 5, ux += 1, dx = (Ex = dx) + ax, Ex > jx) {
+               wx = !1;
+ ... (16 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L475` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L105) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L475)

```diff
-       }))
+       return nx < bx && (Tx = Bx(xx, nx, bx - nx, cx, Tx)), Tx
```

#### 14. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L487-L490` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L108-L109) · [Before (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L487-L490)

```diff
-     function ef() {
-       af((() => {
-         window.location.reload()
-       }))
+     function Tx(xx) {
+       this.array = xx
```

#### 15. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L493-L494` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L131-L133) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L493-L494)

```diff
-     function Lf() {
-       return new Promise((() => {}))
+     function Kx(xx, Ex, Hx, Kx, rx) {
+       var vx;
+       for (vx = 0; vx < rx; vx++) Hx[Kx + vx] = xx[Ex + vx]
```

#### 16. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L497-L500` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L136-L138) · [Before (L497-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L497-L500)

```diff
-     function nf(ff) {
-       af((() => {
-         window.location.replace(ff(window.location.href))
-       }))
+     function rx(xx, Ex, Hx, Kx) {
+       var rx;
+       for (rx = 0; rx < Kx; rx++) xx[Ex + rx] = xx[Ex - Hx + rx]
```

#### 17. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L504-L511` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L142) · [Before (L504-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L504-L511)

```diff
-       Promise.resolve().then((() => If(109))).then((tf => {
-         let {
-           currentUrl: If
-         } = tf;
-         nf((() => If.mergeSearchParamsInto(ff)))
-       }), (() => {
-         nf((() => ff))
-       }))
+       this.array = xx, this.pos = 0
```

#### 18. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L513-L518` → after: `L144-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L144-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L144-L181) · [Before (L513-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L513-L518)

```diff
- 
-     function af(ff) {
-       null !== window.onbeforeunload ? Promise.resolve().then((() => If(2142))).then((tf => {
-         let {
-           prepareForUnloadWithoutConfirmation: If
-         } = tf;
+     vx.prototype.readUncompressedLength = function() {
+       for (var xx, Ex, Hx = 0, Kx = 0; Kx < 32 && this.pos < this.array.length;) {
+         if (xx = this.array[this.pos], this.pos += 1, (Ex = 127 & xx) << Kx >>> Kx !== Ex) return -1;
+         if (Hx |= Ex << Kx, xx < 128) return Hx;
+         Kx += 7
+       }
+       return -1
+     }, vx.prototype.uncompressToBuffer = function(xx) {
+       for (var Ex, vx, Bx, ox, fx = this.array, cx = fx.length, Tx = this.pos, px = 0; Tx < fx.length;)
+         if (Ex = fx[Tx], Tx += 1, 0 === (3 & Ex)) {
+           if ((vx = 1 + (Ex >>> 2)) > 60) {
+             if (Tx + 3 >= cx) return !1;
+             Bx = vx - 60, vx = 1 + ((vx = fx[Tx] + (fx[Tx + 1] << 8) + (fx[Tx + 2] << 16) + (fx[Tx + 3] << 24)) & Hx[Bx]), Tx += Bx
+           }
+           if (Tx + vx > cx) return !1;
+           Kx(fx, Tx, xx, px, vx), Tx += vx, px += vx
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L520` → after: `L183-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L183-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L183-L192) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L520)

```diff
-           If()
+           var vx;
+           try {
+             vx = new rx.Blob([xx])
+           } catch (cx) {
+             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
+           }
+           var Bx = rx.URL || rx.webkitURL,
+             ox = Bx.createObjectURL(vx),
+             fx = new rx[Ex](ox, Hx);
+           return Bx.revokeObjectURL(ox), fx
```

#### 20. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L522` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L194) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L522)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", bf), window.onbeforeunload = null
+           return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
```

#### 21. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L524-L527` → after: `L196-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L196-L199) · [Before (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L524-L527)

```diff
-         ff()
-       }), (() => {
-         window.onbeforeunload = null, ff()
-       })) : ff()
+       } catch (cx) {
+         if (!Kx) throw Error("Inline worker is not supported");
+         return new rx[Ex](Kx, Hx)
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L530` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L202) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L530)

```diff
-   39580: (ff, tf, If) => {
+   41181: (xx, Ex, Hx) => {
```

#### 23. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L532-L534` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L204-L206) · [Before (L532-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L532-L534)

```diff
-       c: () => Uf,
-       f: () => Df,
-       j: () => of,
+       e: () => vx,
+       i: () => rx,
+       l: () => cx,
```

#### 24. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L536-L540` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L208-L209) · [Before (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L536-L540)

```diff
-       q: () => zf,
-       r: () => Jf,
-       t: () => Cf,
-       w: () => wf,
-       x: () => Xf
+       p: () => Bx,
+       s: () => Zx
```

#### 25. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L542-L565` → after: `L211-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L211-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L211-L282) · [Before (L542-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L542-L565)

```diff
-     const bf = 30,
-       ef = 4;
-     let Lf = 0,
-       nf = [],
-       Ef = !1,
-       af = !1,
-       df = Number.NEGATIVE_INFINITY,
-       sf = [];
- 
-     function Df() {
-       0 === Lf && (Ef = !1, af = !1), Lf++;
-       let ff = !1;
-       return () => {
-         ff || (ff = !0, Lf--)
-       }
-     }
- ... (8 more removed lines; see GitHub link above)
+     var Kx = Hx(41184);
+     const rx = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       vx = [-1, 1, 2, 3, 4, 5, 6, 8],
+       Bx = xx => {
+         if (!xx || xx.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const Ex = new Kx.b(xx),
+           Hx = ox(Ex),
+           {
+             frequencyIndex: rx,
+             sampleRate: Bx
+           } = fx(Ex),
+           cx = Ex.readBits(4);
+         let Tx = null;
+         cx >= 1 && cx <= 7 && (Tx = vx[cx]);
+         let px = Hx,
+           hx = !1,
+ ... (56 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L567` → after: `L284-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L284-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L284-L301) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L567)

```diff
-         ff >= 0 && nf.splice(ff, 1)
+         return -1 === Ex ? 15 : Ex
+       },
+       Px = xx => {
+         const Ex = new Uint8Array(7),
+           Hx = new Kx.b(Ex),
+           {
+             coreObjectType: rx,
+             frequencyIndex: vx,
+             channelConfiguration: Bx
+           } = xx,
+           ox = rx - 1;
+         return Hx.writeBits(12, 4095), Hx.writeBits(1, 0), Hx.writeBits(2, 0), Hx.writeBits(1, 1), Hx.writeBits(2, ox), Hx.writeBits(4, vx), Hx.writeBits(1, 0), Hx.writeBits(3, Bx), Hx.writeBits(1, 0), Hx.writeBits(1, 0), Hx.writeBits(1, 0), Hx.writeBits(1, 0), Hx.skipBits(13), H … [truncated]
+           header: Ex,
+           bitstream: Hx
+         }
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L569-L593` → after: `L303-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L303-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L303-L310) · [Before (L569-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L569-L593)

```diff
-     }
- 
-     function uf(ff) {
-       ff && (af = !0)
-     }
- 
-     function Xf() {
-       return af
-     }
- 
-     function of(ff) {
-       Ef = ff
-     }
- 
-     function Cf() {
-       return Lf > 0
- ... (9 more removed lines; see GitHub link above)
+   },
+   41184: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Kx
+     });
+     class Kx {
+       constructor(xx) {
+         this.bytes = xx, this.pos = 0
```

#### 28. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L595-L604` → after: `L312-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L312-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L312-L358) · [Before (L595-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L595-L604)

```diff
-     }
- 
-     function Jf() {
-       if (0 === sf.length) return;
-       const ff = sf;
-       sf = [];
-       for (const If of ff) try {
-         If()
-       } catch (tf) {
-         console.warn("[bloxd-previews] an after-draw callback threw", tf)
+       seekToByte(xx) {
+         this.pos = 8 * xx
+       }
+       readBit() {
+         const xx = Math.floor(this.pos / 8),
+           Ex = this.bytes[xx] ?? 0,
+           Hx = 7 - (7 & this.pos),
+           Kx = (Ex & 1 << Hx) >> Hx;
+         return this.pos++, Kx
+       }
+       readBits(xx) {
+         if (1 === xx) return this.readBit();
+         let Ex = 0;
+         for (let Hx = 0; Hx < xx; Hx++) Ex <<= 1, Ex |= this.readBit();
+         return Ex
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L608` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L362) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L608)

```diff
-   42061: (ff, tf, If) => {
+   41193: (xx, Ex, Hx) => {
```

#### 30. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L611` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L365) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L611)

```diff
-       c: () => zf,
+       e: () => fx,
```

#### 31. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L613-L630` → after: `L367-L5756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L367-L5756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L367-L5756) · [Before (L613-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L613-L630)

```diff
-       j: () => Tf,
-       n: () => rf,
-       o: () => kf
-     });
-     var bf = If(842),
-       ef = If(22),
-       Lf = If(28),
-       nf = If(5262),
-       Ef = If(1490),
-       af = If(37282),
-       df = If(965),
-       sf = If(99),
-       Df = If(839);
- 
-     function zf() {
-       var ff;
- ... (2 more removed lines; see GitHub link above)
+       h: () => zx,
+       i: () => cx,
+       l: () => ex,
+       o: () => ZE,
+       q: () => Sx,
+       t: () => dx,
+       u: () => Nx,
+       y: () => ax,
+       A: () => lx,
+       C: () => ix,
+       G: () => Jx,
+       D: () => Gx,
+       K: () => nx,
+       M: () => Zx,
+       O: () => Qx,
+       P: () => kx,
+ ... (5374 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L632-L634` → after: `L5758-L6608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR5758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L5758-L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L5758-L6608) · [Before (L632-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L632-L634)

```diff
-             sampleCount: ff.antiAliasing ? 4 : 1,
-             n: (0, nf.v)(ff.pixelScale, tf),
-             pixelated: (0, nf.r)(ff.pixelSmoothing)
+             webvtt: "wvtt"
+           } [xx.track.source._codec]
+         }));
+         return (xx => {
+           let Ex = (xx.hasVideo ? "video/" : xx.hasAudio ? "audio/" : "application/") + (xx.isWebM ? "webm" : "x-matroska");
+           xx.codecStrings.length > 0 && (Ex += `; codecs="${[...new Set(xx.codecStrings.filter(Boolean))].join(", ")}"`);
+           return Ex
+         })({
+           isWebM: this.format instanceof UH,
+           hasVideo: this.trackDatas.some((xx => "video" === xx.type)),
+           hasAudio: this.trackDatas.some((xx => "audio" === xx.type)),
+           codecStrings: xx
+         })
+       }
+       getVideoTrackData(xx, Ex, Hx) {
+         const Kx = this.trackDatas.find((Ex => Ex.track === xx));
+ ... (835 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L636-L637` → after: `L6610-L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR6610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L6610-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L6610-L6693) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L636-L637)

```diff
-         }(ef.c.get("clientEscMenuOptions"), tf);
-       return If.sampleCount > 1 && (0, af.d)() && (If.sampleCount = 1), If.n = null !== (ff = (0, af.p)()) && void 0 !== ff ? ff : If.n, bf.i.includes((0, sf.getSoftwareRenderer)()) && (If.sampleCount = 1, If.n = Math.max(If.n, (0, nf.v)(Df.p.pixelScale, tf))), If
+         })()
+       }
+     }
+   },
+   41229: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => vx,
+       e: () => rx
+     });
+     var Kx = Hx(41168);
+     const rx = new Uint8Array(0);
+     class vx {
+       constructor(xx, Ex, Hx, Kx) {
+         let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+           Bx = arguments.length > 5 ? arguments[5] : void 0,
+           ox = arguments.length > 6 ? arguments[6] : void 0;
+ ... (68 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L639` → after: `L6695-L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L6695-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L6695-L6763) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L639)

```diff
-     let uf = null,
+   },
+   41242: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Xx,
+       f: () => Px,
+       j: () => kx,
+       k: () => yx,
+       m: () => ax
+     });
+     var Kx = Hx(41168),
+       rx = Hx(41197),
+       vx = function(xx, Ex, Hx) {
+         if (null !== Ex && void 0 !== Ex) {
+           if ("object" !== typeof Ex && "function" !== typeof Ex) throw new TypeError("Object expected.");
+           var Kx, rx;
+           if (Hx) {
+ ... (53 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L641-L645` → after: `L6765-L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L6765-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L6765-L6772) · [Before (L641-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L641-L645)

```diff
-     const of = new Set;
-     let Cf = null;
- 
-     function wf() {
-       for (const ff of of) ff()
+     "undefined" !== typeof FinalizationRegistry && (cx = new FinalizationRegistry((xx => {
+       const Ex = performance.now();
+       "video" === xx.type ? (Ex - ox >= 1e3 && (rx.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), ox = Ex), "undefined" !== typeof V … [truncated]
+     })));
+     class Tx {
+       constructor() {
+         this._referenceCount = 0, this._lastAllocationBuffer = null
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L647-L651` → after: `L6774-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L6774-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L6774-L7307) · [Before (L647-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L647-L651)

```diff
- 
-     function Uf() {
-       if (null === uf) {
-         const ff = document.createElement("div");
-         ff.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ff.setAttribute("aria-hidden", "true"), document.body.append(ff), Xf = ff, uf = new nf.d(ff, wf)
+     const px = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
+       hx = new Set(px);
+     class Px {
+       get codedWidth() {
+         return this.visibleRect.width
+       }
+       get codedHeight() {
+         return this.visibleRect.height
+       }
+       get displayWidth() {
+         return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
+       }
+       get displayHeight() {
+         return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
+       }
+       get microsecondTimestamp() {
+ ... (518 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L674-L676` → after: `L7310-L7362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR7310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L7310-L7362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L7310-L7362) · [Before (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L674-L676)

```diff
- 
-     function Of(ff, tf) {
-       ff.style.imageRendering = (0, nf.M)(tf.pixelated)
+     const Zx = [],
+       jx = [];
+     let Yx = 0;
+     const Sx = (xx, Ex) => {
+       for (const Kx of jx)
+         if (Kx.canvas.width === xx && Kx.canvas.height === Ex) return Kx.age = Yx++, {
+           canvas: Kx.canvas,
+           context: Kx.context,
+           isNew: !1
+         };
+       let Hx;
+       if ("undefined" !== typeof OffscreenCanvas) Hx = new OffscreenCanvas(xx, Ex);
+       else {
+         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
+         Hx = document.createElement("canvas"), Hx.width = xx, Hx.height = Ex
+       }
+ ... (37 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L678-L686` → after: `L7364-L7579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L7364-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L7364-L7579) · [Before (L678-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L678-L686)

```diff
- 
-     function kf(ff, tf) {
-       const If = (0, Lf.g)("appManagerUpdated|clientEscMenuOptions", (() => {
-           Of(ff, zf()), tf()
-         })),
-         bf = (0, af.z)(tf),
-         ef = (0, df.m)(tf);
-       return Uf(), of.add(tf), () => {
-         If(), bf(), ef(), of.delete(tf)
+     const Gx = xx => "undefined" !== typeof VideoFrame && xx instanceof VideoFrame,
+       ux = (xx, Ex, Hx) => {
+         const rx = Math.min(xx.left, Ex),
+           vx = Math.min(xx.top, Hx),
+           Bx = Math.min(xx.width, Ex - rx),
+           ox = Math.min(xx.height, Hx - vx);
+         return (0, Kx.K)(Bx >= 0), (0, Kx.K)(ox >= 0), {
+           left: rx,
+           top: vx,
+           width: Bx,
+           height: ox
+         }
+       },
+       ax = (xx, Ex) => {
+         if (!xx || "object" !== typeof xx) throw new TypeError(Ex + "crop, when provided, must be an object.");
+         if (!Number.isInteger(xx.left) || xx.left < 0) throw new TypeError(Ex + "crop.left must be a non-negative integer.");
+ ... (200 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L689-L696` → after: `L7582-L7588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L7582-L7588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L7582-L7588) · [Before (L689-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L689-L696)

```diff
-   },
-   42165: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Lf
-     });
-     var bf = If(42171),
-       ef = If(42163);
-     const Lf = new class {
+     class Xx {
+       get microsecondTimestamp() {
+         return Math.trunc(Kx.u * this.timestamp)
+       }
+       get microsecondDuration() {
+         return Math.trunc(Kx.u * this.duration)
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L698-L700` → after: `L7590-L7791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L7590-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L7590-L7791) · [Before (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L698-L700)

```diff
-         this.pack = ff, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ff.onWanted((() => {
-           this.release()
-         }))
+         if (this._closed = !1, lx(xx)) {
+           if (null === xx.format) throw new TypeError("AudioData with null format is not supported.");
+           this._data = xx, this.format = xx.format, this.sampleRate = xx.sampleRate, this.numberOfFrames = xx.numberOfFrames, this.numberOfChannels = xx.numberOfChannels, this.timestamp = xx.timestamp / 1e6, this.duration = xx.numberOfFrames / xx.sampleRate
+         } else if (xx instanceof Fx) {
+           if (this._data = xx, xx._referenceCount++, this.format = xx.getFormat(), !Dx.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
+           if (this.sampleRate = xx.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
+           if (this.numberOfFrames = xx.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
+           if (this.numberOfChannels = xx.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
+           if (this.timestamp = xx.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
+           this.duration = this.numberOfFrames / this.sampleRate
+         } else {
+           if (!xx || "object" !== typeof xx) throw new TypeError("Invalid AudioDataInit: must be an object.");
+           if (!Dx.has(xx.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
+           if (!Number.isFinite(xx.sampleRate) || xx.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
+           if (!Number.isInteger(xx.numberOfChannels) || 0 === xx.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
+           if (!Number.isFinite(xx?.timestamp)) throw new TypeError("init.timestamp must be a number.");
+ ... (186 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L702-L707` → after: `L7793-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR7793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L7793-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L7793-L7794) · [Before (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L702-L707)

```diff
-       setGame(ff) {
-         if (void 0 === ff && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const tf = this.inGame();
-         if (this.game = ff, this.update(), this.inGame() !== tf)
-           for (const If of this.gameListeners) If()
+       close() {
+         this._closed || (cx?.unregister(this), this._data instanceof Fx ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : lx(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
```

#### 42. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L709-L710` → after: `L7796-L7805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L7796-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L7796-L7805) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L709-L710)

```diff
-       inGame() {
-         return void 0 !== this.game
+       toAudioData() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         return this._data instanceof Fx ? this._createAudioDataFromData() : lx(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
+           format: this.format,
+           sampleRate: this.sampleRate,
+           numberOfFrames: this.numberOfFrames,
+           numberOfChannels: this.numberOfChannels,
+           timestamp: this.microsecondTimestamp,
+           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
+         })
```

#### 43. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L712-L714` → after: `L7807-L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L7807-L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L7807-L7841) · [Before (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L712-L714)

```diff
-       onGameChange(ff) {
-         return this.gameListeners.add(ff), () => {
-           this.gameListeners.delete(ff)
+       _createAudioDataFromData() {
+         if (gx(this.format)) {
+           const xx = this.allocationSize({
+               planeIndex: 0,
+               format: this.format
+             }),
+             Ex = new ArrayBuffer(xx * this.numberOfChannels);
+           for (let Hx = 0; Hx < this.numberOfChannels; Hx++) this.copyTo(new Uint8Array(Ex, Hx * xx, xx), {
+             planeIndex: Hx,
+             format: this.format
+           });
+           return new AudioData({
+             format: this.format,
+             sampleRate: this.sampleRate,
+             numberOfFrames: this.numberOfFrames,
+             numberOfChannels: this.numberOfChannels,
+ ... (19 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L717-L720` → after: `L7844-L7887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR7844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L7844-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L7844-L7887) · [Before (L717-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L717-L720)

```diff
-       unwantedLeave(ff) {
-         ff && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
+       toAudioBuffer() {
+         if (this._closed) throw new Error("AudioSample is closed.");
+         const xx = new AudioBuffer({
+             numberOfChannels: this.numberOfChannels,
+             length: this.numberOfFrames,
+             sampleRate: this.sampleRate
+           }),
+           Ex = new Float32Array(this.allocationSize({
+             planeIndex: 0,
+             format: "f32-planar"
+           }) / 4);
+         for (let Hx = 0; Hx < this.numberOfChannels; Hx++) this.copyTo(Ex, {
+           planeIndex: Hx,
+           format: "f32-planar"
+         }), xx.copyToChannel(Ex, Hx);
+         return xx
+ ... (28 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L722-L723` → after: `L7889-L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR7889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L7889-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L7889-L7912) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L722-L723)

```diff
-       rejoinHold() {
-         return this.hold
+       static fromAudioBuffer(xx, Ex) {
+         if (!(xx instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
+         const Hx = xx.numberOfChannels,
+           Kx = xx.sampleRate,
+           rx = xx.length,
+           vx = Math.floor(24e4 / Hx);
+         let Bx = 0,
+           ox = rx;
+         const fx = [];
+         for (; ox > 0;) {
+           const rx = Math.min(vx, ox),
+             cx = new Float32Array(Hx * rx);
+           for (let Ex = 0; Ex < Hx; Ex++) xx.copyFromChannel(cx.subarray(Ex * rx, (Ex + 1) * rx), Ex, Bx);
+           const Tx = new Xx({
+             format: "f32-planar",
+             sampleRate: Kx,
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L725-L726` → after: `L7914-L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L7914-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L7914-L8068) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L725-L726)

```diff
-       releaseHold(ff) {
-         null !== ff && ff === this.hold && this.release()
+     }
+     const qx = xx => {
+         switch (xx) {
+           case "u8":
+           case "u8-planar":
+             return 1;
+           case "s16":
+           case "s16-planar":
+             return 2;
+           case "s32":
+           case "s32-planar":
+           case "f32":
+           case "f32-planar":
+             return 4;
+           default:
+             throw new Error("Unknown AudioSampleFormat")
+ ... (139 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L728-L731` → after: `L8070-L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8070-L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8070-L8083) · [Before (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L728-L731)

```diff
-       release() {
-         if (null === this.hold) return;
-         const ff = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, ff && this.setGame(void 0)
+   },
+   41205: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Bx,
+       g: () => cx,
+       i: () => vx,
+       j: () => fx
+     });
+     const Kx = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
+       rx = /^WEBVTT(.|\n)*?\n{2}/,
+       vx = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
+     class Bx {
+       constructor(xx) {
+         this.preambleText = null, this.preambleEmitted = !1, this.options = xx
```

#### 48. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L733-L734` → after: `L8085-L8117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8085-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8085-L8117) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L733-L734)

```diff
-       setSettled(ff) {
-         this.settle = ff, this.update()
+       parse(xx) {
+         let Ex;
+         if (xx = xx.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Kx.lastIndex = 0, !this.preambleText) {
+           if (!rx.test(xx)) throw new Error("WebVTT preamble incorrect.");
+           Ex = Kx.exec(xx);
+           const Hx = xx.slice(0, Ex?.index ?? xx.length).trimEnd();
+           if (!Hx) throw new Error("No WebVTT preamble provided.");
+           this.preambleText = Hx, Ex && (xx = xx.slice(Ex.index), Kx.lastIndex = 0)
+         }
+         for (; Ex = Kx.exec(xx);) {
+           const Hx = xx.slice(0, Ex.index),
+             rx = Ex[1],
+             vx = Ex.index + Ex[0].length,
+             Bx = xx.indexOf("\n", vx) + 1,
+             ox = xx.slice(vx, Bx).trim();
+           let cx = xx.indexOf("\n\n", vx); - 1 === cx && (cx = xx.length);
+ ... (17 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L736-L737` → after: `L8119-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8119-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8119-L8131) · [Before (L736-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L736-L737)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, bf.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+     }
+     const ox = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
+       fx = xx => {
+         const Ex = ox.exec(xx);
+         if (!Ex) throw new Error("Expected match.");
+         return 36e5 * Number(Ex[1] || "0") + 6e4 * Number(Ex[2]) + 1e3 * Number(Ex[3]) + Number(Ex[4])
+       },
+       cx = xx => {
+         const Ex = Math.floor(xx / 36e5),
+           Hx = Math.floor(xx % 36e5 / 6e4),
+           Kx = Math.floor(xx % 6e4 / 1e3),
+           rx = xx % 1e3;
+         return Ex.toString().padStart(2, "0") + ":" + Hx.toString().padStart(2, "0") + ":" + Kx.toString().padStart(2, "0") + "." + rx.toString().padStart(3, "0")
```

#### 50. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L741` → after: `L8134-L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8134-L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8134-L8135) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L741)

```diff
-   42122: (ff, tf, If) => {
+   41213: (xx, Ex, Hx) => {
+     var Kx;
```

#### 51. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L745-L750` → after: `L8139-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8139-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8139-L8140) · [Before (L745-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L745-L750)

```diff
-       j: () => af,
-       m: () => lf,
-       p: () => Df,
-       t: () => Kf,
-       u: () => Qf,
-       x: () => Yf
+       g: () => hx,
+       j: () => Bx
```

#### 52. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L752-L773` → after: `L8142-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8142-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8142-L8147) · [Before (L752-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L752-L773)

```diff
-     var bf = If(3091);
-     const ef = 8388608,
-       Lf = 1e3,
-       nf = 3e4;
-     class Ef extends Error {
-       constructor(ff, tf, If) {
-         super(`${"fetch"===ff?"fetching":"decoding"} ${tf} failed`, If), this.stage = ff, this.source = tf, this.name = "ShellImageError"
-       }
-     }
-     async function af(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bf.D,
-         If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return zf(await df(ff, tf), "string" === typeof ff ? ff : null, If)
-     }
-     async function df(ff, tf) {
-       if ("string" !== typeof ff) return ff;
- ... (6 more removed lines; see GitHub link above)
+     var rx = Hx(41222),
+       vx = Hx(41168);
+     "undefined" !== typeof(Kx || (Kx = Hx.t(rx, 2))) && (Kx || (Kx = Hx.t(rx, 2)));
+     class Bx extends vx.m {
+       constructor() {
+         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
```

#### 53. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L775-L798` → after: `L8149-L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8149-L8150) · [Before (L775-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L775-L798)

```diff
-     }
-     let sf = null;
- 
-     function Df(ff) {
-       sf = ff
-     }
-     async function zf(ff, tf, If) {
-       const bf = sf,
-         ef = null === bf ? 0 : performance.now();
-       let Lf, nf = 0;
-       try {
-         const tf = new Blob([ff.slice()], {
-             type: "image/png"
-           }),
-           ef = createImageBitmap(tf, {
-             premultiplyAlpha: "none",
- ... (8 more removed lines; see GitHub link above)
+       _setMonotonicity(xx) {
+         !1 !== this._monotonicity && (this._monotonicity = xx)
```

#### 54. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L800-L808` → after: `L8152-L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8152-L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8152-L8155) · [Before (L800-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L800-L808)

```diff
-       if (null !== bf) try {
-         bf({
-           url: tf,
-           bytes: ff.byteLength,
-           width: Lf.width,
-           height: Lf.height,
-           startMs: ef,
-           returnedMs: nf,
-           resolvedMs: performance.now()
+       _dispatchWrite(xx, Ex) {
+         this.onwrite?.(xx, Ex), this._emit("write", {
+           start: xx,
+           end: Ex
```

#### 55. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L813-L828` → after: `L8158-L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8158-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8158-L8160) · [Before (L813-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L813-L828)

```diff
-       return Lf
-     }
-     let uf = null;
-     const Xf = new Map;
-     let of = 1;
-     const Cf = new Map,
-       wf = new Map,
-       Uf = new Map;
-     let Jf = null;
- 
-     function rf(ff) {
-       var tf;
-       if (uf = ff, null !== ff) {
-         null === (tf = ff.Dp) || void 0 === tf || tf.call(ff, kf);
-         for (const [tf, If] of Xf) Tf(ff, tf, If);
-         Xf.clear()
+       slice(xx) {
+         if (!Number.isInteger(xx) || xx < 0) throw new TypeError("offset must be a non-negative integer.");
+         return new px(this, xx)
```

#### 56. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L831-L866` → after: `L8163-L8188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8163-L8188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8163-L8188) · [Before (L831-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L831-L866)

```diff
- 
-     function Tf(ff, tf, If) {
-       Cf.has(tf) && void 0 !== ff.Bp ? ff.Bp(tf, If) : ff.Xp(tf, If)
-     }
- 
-     function Of(ff, tf) {
-       uf ? Tf(uf, ff, tf) : Xf.set(ff, tf)
-     }
- 
-     function kf(ff) {
-       const tf = Cf.get(ff);
-       void 0 === tf || tf.decoding || (tf.decoding = !0, zf(tf.bytes, tf.url, tf.orientation).then((If => {
-         tf.decoding = !1, Cf.get(ff) === tf ? (tf.failures = 0, Of(ff, If)) : If.close()
-       }), (If => {
-         tf.decoding = !1, tf.failures++, 1 === tf.failures && console.warn(`shellImages: decoding image ${ff} again failed; trying again until it decodes`, If), setTimeout((() => {
-           kf(ff)
- ... (20 more removed lines; see GitHub link above)
+     const ox = 65536,
+       fx = 2 ** 32;
+     class cx extends Bx {
+       constructor() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (super(), this.buffer = null, this._maxPos = 0, !xx || "object" !== typeof xx) throw new TypeError("BufferTarget options, when provided, must be an object.");
+         if (void 0 !== xx.onFinalize && "function" !== typeof xx.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
+         if (this._options = xx, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
+           this._buffer = new ArrayBuffer(ox, {
+             maxByteLength: fx
+           })
+         } catch {
+           this._buffer = new ArrayBuffer(ox), this._supportsResize = !1
+         } else this._buffer = new ArrayBuffer(ox);
+         this._bytes = new Uint8Array(this._buffer)
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L868-L910` → after: `L8190-L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8190-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8190-L8202) · [Before (L868-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L868-L910)

```diff
-           return Jf
-         }()) {
-         const bf = function(ff, tf, If, bf) {
-           const ef = `${If} ${ff}`,
-             Lf = wf.get(ef);
-           if (void 0 === Lf) {
-             const Lf = {
-               key: ef,
-               holders: new Set([bf]),
-               loaded: Bf(ff, tf, If, !0)
-             };
-             return wf.set(ef, Lf), Lf.loaded.then((ff => {
-               Uf.set(ff.id, Lf)
-             }), (() => {
-               wf.get(ef) === Lf && wf.delete(ef)
-             })), Lf.loaded
- ... (27 more removed lines; see GitHub link above)
+         }
+       }
+       _start() {}
+       _write(xx, Ex) {
+         this._ensureSize(Ex + xx.byteLength), this._bytes.set(xx, Ex), this._maxPos = Math.max(this._maxPos, Ex + xx.byteLength), this._dispatchWrite(Ex, Ex + xx.byteLength)
+       }
+       async _flush() {}
+       async _finalize() {
+         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
+       }
+       async _close() {}
+       _getSlice(xx, Ex) {
+         return this._bytes.slice(xx, Ex)
```

#### 58. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L913-L916` → after: `L8205-L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8205-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8205-L8214) · [Before (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L913-L916)

```diff
- 
-     function Qf(ff, tf) {
-       const If = Uf.get(tf);
-       void 0 !== If && (!If.holders.delete(ff) || If.holders.size > 0) || Af(tf)
+     class Tx extends Bx {
+       _start() {}
+       _write(xx, Ex) {
+         this._dispatchWrite(Ex, Ex + xx.byteLength)
+       }
+       async _flush() {}
+       async _finalize() {
+         this._emit("finalized")
+       }
+       async _close() {}
```

#### 59. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L918-L921` → after: `L8216-L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8216-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8216-L8233) · [Before (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L918-L921)

```diff
- 
-     function Yf(ff) {
-       const tf = Uf.get(ff);
-       void 0 !== tf && tf.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${ff} is shared: releaseHeldImage releases it once its last holder does`) : Af(ff)
+     class px extends Bx {
+       constructor(xx, Ex) {
+         super(), this._baseTarget = xx, this._offset = Ex
+       }
+       _start() {}
+       _write(xx, Ex) {
+         this._baseTarget._write(xx, this._offset + Ex), this._dispatchWrite(Ex, Ex + xx.byteLength)
+       }
+       _flush() {
+         return this._baseTarget._flush()
+       }
+       async _finalize() {
+         this._emit("finalized")
+       }
+       async _close() {}
+       _setMonotonicity(xx) {
+ ... (2 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L923-L930` → after: `L8235-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8235-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/275.js#L8235-L8303) · [Before (L923-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/275.js#L923-L930)

```diff
- 
-     function Af(ff) {
-       var tf;
-       const If = Uf.get(ff);
-       void 0 !== If && (Uf.delete(ff), wf.get(If.key) === If && wf.delete(If.key)), Cf.delete(ff);
-       const bf = Xf.get(ff);
-       if (bf) return bf.close(), void Xf.delete(ff);
-       null === (tf = uf) || void 0 === tf || tf.Qp(ff)
+     class hx {
+       constructor(xx, Ex) {
+         if (this.rootPath = xx, this.getTarget = Ex, "string" !== typeof xx) throw new TypeError("rootPath must be a string.");
+         if ("function" !== typeof Ex) throw new TypeError("getTarget must be a function.")
+       }
+     }
+   },
+   41203: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Kx
+     });
+     const Kx = "Mediabunny v1.61.3"
+   },
+   41209: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => rx
+ ... (53 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   39619: (ff, tf, If) => {
+   43653: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/276.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/276.js#L6)

```diff
-       rasterNametag: () => nf
+       default: () => vx
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L55` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/276.js#L8-L9) · [Before (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/276.js#L8-L55)

```diff
-     var bf = If(39622),
-       ef = If(39625),
-       Lf = If(39697);
-     async function nf(ff) {
-       var tf;
-       await Lf.j.load();
-       const If = {
-           name: ff.name,
-           info: null,
-           colour: null !== (tf = ff.nameColour) && void 0 !== tf ? tf : "default",
-           ranks: ff.ranks,
-           effects: [],
-           health: null,
-           Od: null,
-           hideNameSeed: null,
-           player: !ff.isYou && void 0 === ff.relation
- ... (32 more removed lines; see GitHub link above)
+     var Kx = Hx(39733),
+       rx = Hx.n(Kx);
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L58-L62` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/276.js#L12) · [Before (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/276.js#L58-L62)

```diff
-       return If(39723)
-     }
- 
-     function Lf(ff) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ff)
+       return rx()('/*! For license information please see replayMoments.worker.7b4f77c1.worker.js.LICENSE.txt */\n(()=>{var xx={11:(xx,Ex,Hx)=>{var Kx=Hx(16),rx=Hx(27);xx.exports={Protocol:Kx.Service,assemble:Kx.assembleProtocol},rx.copyOwnProperties(Kx,xx.exports)},16:(xx,Ex,Hx) … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L70-L74` → after: `L15-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L15-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/276.js#L15-L37) · [Before (L70-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/276.js#L70-L74)

```diff
-   39714: (ff, tf, If) => {
-     ff.exports = If.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   39723: (ff, tf, If) => {
-     ff.exports = If.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   39733: xx => {
+     xx.exports = function(xx, Ex, Hx, Kx) {
+       var rx = self || window;
+       try {
+         try {
+           var vx;
+           try {
+             vx = new rx.Blob([xx])
+           } catch (cx) {
+             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
+           }
+           var Bx = rx.URL || rx.webkitURL,
+             ox = Bx.createObjectURL(vx),
+             fx = new rx[Ex](ox, Hx);
+           return Bx.revokeObjectURL(ox), fx
+         } catch (cx) {
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L4)

```diff
-   42441: (ff, tf, If) => {
+   64029: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L6-L8)

```diff
-       openMobLineupPreview: () => Mf,
-       openMobPreview: () => xf,
-       openPetPreview: () => Wf
+       loadGlbAsset: () => QE,
+       loadGlbTree: () => bE
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L10-L29` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L9-L11) · [Before (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L10-L29)

```diff
-     var bf = If(41153),
-       ef = If(41432),
-       Lf = If(42449),
-       nf = If(41721),
-       Ef = If(41730),
-       af = If(41605),
-       df = If(42459),
-       sf = If(43356),
-       Df = If(43364),
-       zf = If(40236),
-       uf = If(42467),
-       Xf = If(42488),
-       of = If(42506),
-       Cf = If(42509),
-       wf = If(42619),
-       Uf = If(42522),
- ... (4 more removed lines; see GitHub link above)
+     var Kx = Hx(41574),
+       rx = Hx(799),
+       vx = Hx(1407);
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L31-L62` → after: `L13-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L13-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L13-L41) · [Before (L31-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L31-L62)

```diff
-     function kf(ff, tf) {
-       const If = function(ff) {
-         return ff.flatMap((ff => {
-           var tf;
-           let [If, bf] = ff;
-           const ef = void 0 === bf || null === (tf = (0, Tf.i)(If, bf)) || void 0 === tf ? void 0 : tf.attachments;
-           return null !== ef && void 0 !== ef ? ef : []
-         }))
-       }(tf).map((tf => function(ff, tf) {
-         const {
-           modelGlb: If,
-           texture: bf
-         } = tf, ef = (0, wf.f)(tf), Lf = `${(0,Uf.j)(If,bf)}|${ef.keepTransforms}`;
-         let nf = Of.get(Lf);
-         return nf || (nf = (0, rf.c)(ff, If, bf, ef).then(rf.e, (ff => {
-           throw Of.delete(Lf), ff
- ... (16 more removed lines; see GitHub link above)
+     function Bx(xx) {
+       return (0, rx.isThroughDiscordProxy)() ? `https://${vx.b.discordDomain}/${xx.href}` : xx.href
+     }
+     const ox = {
+       scriptUrl: Bx(new Hx.U(Hx(64033))),
+       wasmBinaryUrl: Bx(new Hx.U(Hx(64040)))
+     };
+     var fx = Hx(3148),
+       cx = Hx(39733),
+       Tx = Hx.n(cx);
+ 
+     function px() {
+       return Tx()('(()=>{class xx extends Error{}function Ex(Ex,Hx){const Kx=Ex._malloc(Hx);if(0===Kx)throw new xx(`Draco: the decoder\'s heap refused ${Hx} bytes`);return Kx}function Hx(Hx,Kx,rx,vx){let Bx=null,ox=null,fx=null;try{Bx=new Hx.Decoder,ox=new Hx.DecoderBuffer,ox.Ini … [truncated]
+     }
+     var hx = Hx(113),
+       Px = Hx(6315),
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L68-L87` → after: `L45-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L45-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L45-L72) · [Before (L68-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L68-L87)

```diff
-       if (null !== jf) return jf;
-       const ff = document.createElement("canvas");
-       ff.classList.add("MobPreviewCanvas");
-       const tf = new bf.d(ff, !0, {
-         preserveDrawingBuffer: !0
-       });
-       tf.Kx = (0, Jf.i)().Hs.engine.Kx;
-       const If = new ef.d(tf);
-       If.clearColor = new nf.g(0, 0, 0, 0), If.ambientColor = new nf.e(1, 1, 1);
-       const df = new Lf.b("Lz", Math.PI / 2, Math.PI / 2, 1, Ef.n.Zero(), If),
-         sf = new af.c("light", new Ef.n(-.1, 1, -.3), If);
-       return sf.diffuse = new nf.e(1, 1, 1), sf.specular = new nf.e(1, 1, 1), sf.groundColor = new nf.e(.5, .5, .5), If.onBeforeCameraRenderObservable.add((() => {
-         const ff = (0, Jf.i)();
-         ff.fD && ff.Hs.Cx.flushWithoutCulling()
-       })), jf = {
-         engine: tf,
- ... (4 more removed lines; see GitHub link above)
+       if (!Sx) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+       const {
+         scriptUrl: xx,
+         wasmBinaryUrl: Ex
+       } = Sx;
+       return dx ??= (0, fx.F)(Ex), dx.catch((() => {
+         dx = null
+       })), Rx.workersStarted++, Promise.all([dx, (0, Zx.k)()]).then((Ex => {
+         let [Hx] = Ex;
+         return new Promise(((Ex, Kx) => {
+           const rx = new px;
+           rx.onerror = xx => {
+             rx.onmessage = null, rx.onerror = null, rx.terminate(), Kx(new Error("Draco: the decode worker failed to start" + (xx.message ? `: ${xx.message}` : " (its script did not load)")))
+           }, rx.onmessage = xx => {
+             let {
+               data: Hx
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L91-L93` → after: `L76-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L76-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L76-L117) · [Before (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L91-L93)

```diff
-       return Rf[ff] ??= (0, Cf.m)(ff, yf().ED, !0).catch((tf => {
-         throw delete Rf[ff], tf
-       })), Rf[ff]
+       const Ex = Gx.indexOf(xx); - 1 !== Ex && Gx.splice(Ex, 1);
+       const Hx = ux.shift();
+       Hx && nx(Hx)
+     }
+ 
+     function Qx(xx, Ex) {
+       xx.busy = !0, xx.releaseTimer && (clearTimeout(xx.releaseTimer), xx.releaseTimer = null);
+       xx.worker.then((Hx => {
+         const Kx = ax++;
+         Hx.onmessage = rx => {
+           let {
+             data: vx
+           } = rx;
+           if (("decoded" === vx.id || "decodeError" === vx.id) && vx.seq === Kx) {
+             if (Hx.onmessage = null, Hx.onerror = null, "decoded" === vx.id) return Rx.decodes++, Ex.resolve({
+               indices: vx.indices,
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L97-L100` → after: `L121-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L121-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L121-L148) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L97-L100)

```diff
-       let tf = Pf.get(ff);
-       return tf || (tf = Qf.v[ff].loadModel(yf().ED, !1).then((ff => (ff.XT(!1), ff)), (tf => {
-         throw Pf.delete(ff), tf
-       })), Pf.set(ff, tf)), tf
+       const Ex = Gx.find((xx => !xx.busy));
+       if (Ex) Qx(Ex, xx);
+       else {
+         if (tx ??= (0, Px.f)() ? 1 : function(xx, Ex) {
+             const Hx = xx ? Math.max(1, Math.min(Math.floor(.5 * xx), 4)) : 1;
+             return Ex ? Math.min(Hx, jx) : Hx
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hx.isMobile)()), Gx.length < tx) {
+           const Ex = {
+             worker: Ax(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return Gx.push(Ex), Rx.mostWorkers = Math.max(Rx.mostWorkers, Gx.length), void Qx(Ex, xx)
+         }
+         ux.push(xx)
+       }
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L104-L115` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L163-L164) · [Before (L104-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L104-L115)

```diff
-       var tf, If, bf;
-       let {
-         mobType: ef,
-         variation: Lf,
-         animation: nf
-       } = ff, af = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, wf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Tf = arguments.length > 3 ? arguments[3] : void 0;
-       const Of = null !== (tf = null === af || void 0 === af ? void 0 : af.size) && void 0 !== tf ? tf : 1,
-         Sf = null !== (If = null === af || void 0 === af ? void 0 : af.cosmetics) && void 0 !== If ? If : [],
-         Vf = null !== (bf = null === af || void 0 === af ? void 0 : af.Gk) && void 0 !== bf ? bf : null;
-       let jf = !1,
-         Rf = null,
-         Pf = null;
+       const Ex = (0, qx.h)(xx.byteLength);
+       if (Ex) throw new Xx.m(Ex);
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L117-L141` → after: `L166-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L166-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L166-L175) · [Before (L117-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L117-L141)

```diff
-         engine: vf,
-         ED: Nf
-       } = yf(), Gf = Nf.onBeforeRenderObservable.add((() => {
-         var ff;
-         null === (ff = Pf) || void 0 === ff || ff.render(vf.getDeltaTime())
-       })), Zf = null === Vf ? null : hf(Vf).catch((ff => (console.error(`Mob preview: could not load ${Vf}`, ff), null)));
-       return Promise.all([mf(ef), Zf, kf(yf().ED, Sf)]).then((ff => {
-         var tf, If, bf, kf;
-         let [mf, hf, vf] = ff;
-         if (jf) return;
-         const Nf = (0, Jf.i)().Hs.Cx,
-           {
-             hitBoxDimensions: Gf
-           } = (0, sf.b)(ef),
-           Zf = Kf.d / Math.max(Gf.height, Gf.width);
-         if (Rf = (0, Cf.g)(ef, Zf * Of, !0, !0), Nf.setPosition(Rf, wf, -Gf.height * Zf / 2 + (null !== (tf = null === af || void 0 === af ? void 0 : af.lift) && void 0 !== tf ? tf : 0) * Kf.f, 0), Nf.setRotationEulerY(Rf, Af), mf.meshApi instanceof Bf.c && Sf.length > 0) {
- ... (9 more removed lines; see GitHub link above)
+         json: Hx,
+         bin: Kx
+       } = (0, Xx.v)(xx), rx = (0, qx.g)(Hx, Kx);
+       if (rx) throw new Xx.m(rx);
+       try {
+         return function(xx, Ex) {
+           var Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx;
+           const Sx = new Map,
+             dx = Hx => {
+               let Kx = Sx.get(Hx);
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L143-L144` → after: `L177-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L177-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L177-L184) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L143-L144)

```diff
-                 console.error(`Mob preview: attachment node ${Lf.modelNode} not found in ${Lf.modelGlb}`);
-                 continue
+                 var rx;
+                 const vx = xx.bufferViews[Hx],
+                   Bx = null !== (rx = vx.byteOffset) && void 0 !== rx ? rx : 0;
+                 Kx = {
+                   index: Hx,
+                   bytes: Ex.subarray(Bx, Bx + vx.byteLength),
+                   byteStride: vx.byteStride
+                 }, Sx.set(Hx, Kx)
```

#### 11. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L146-L149` → after: `L186-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L186-L191) · [Before (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L146-L149)

```diff
-               let Ef = null;
-               try {
-                 Ef = (0, Uf.c)(ff, `${ff.name}Worn`), (0, rf.j)(Ef, Lf, If, tf)
-               } catch (ef) {
+               return Kx
+             },
+             Gx = new Map,
+             ux = Ex => {
+               let Hx = Gx.get(Ex);
+               if (!Hx) {
```

#### 12. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L151` → after: `L193-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L193-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L193-L205) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L151)

```diff
-                 console.error(`Mob preview: could not wear ${Lf.modelNode} of ${Lf.modelGlb}`, ef), null === (bf = Ef) || void 0 === bf || bf.dispose()
+                 const rx = xx.accessors[Ex];
+                 Hx = {
+                   index: Ex,
+                   count: rx.count,
+                   type: rx.type,
+                   numComponents: Xx.o[rx.type],
+                   componentType: rx.componentType,
+                   normalized: null !== (Kx = rx.normalized) && void 0 !== Kx && Kx,
+                   byteOffset: rx.byteOffset,
+                   bufferView: void 0 === rx.bufferView ? null : dx(rx.bufferView),
+                   min: rx.min,
+                   max: rx.max
+                 }, Gx.set(Ex, Hx)
```

#### 13. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L153-L173` → after: `L207-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L207-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L207-L359) · [Before (L153-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L153-L173)

```diff
-             }
-           }(vf, Rf)
-         } else mf.meshApi.updateVariation(Rf, ef, null !== Lf && void 0 !== Lf ? Lf : "default");
-         null !== Vf && null !== hf && function(ff, tf, If, bf) {
-           var ef;
-           const Lf = Qf.v[ff],
-             nf = (0, Xf.m)();
-           (0, Xf.g)(Lf, null === (ef = (0, lf.b)(If).meshMetadata.heldItemPositionParams) || void 0 === ef ? void 0 : ef.itemOffset, nf);
-           const af = Yf.c * nf.ps.y,
-             sf = nf.usesQuaternion ? nf.quaternion : Ef.i.FromEulerVector(nf.rotation),
-             Df = new df.e(`${tf.name}Hand`, yf().ED);
-           Df.position.Bx((0, of.c)(nf.position, sf, af, Lf.heldModelOffsetY())), Df.rotationQuaternion = sf, Df.ps.set(nf.ps.x, af, nf.ps.z), tf.clone(`${tf.name}Held`, Df).XT(!0);
-           const zf = (0, Jf.i)().Hs.Cx;
-           zf.attachTransformNode(Df, bf, zf.getNamedNode(bf, "ArmRightMesh"))
-         }(Vf, hf, ef, Rf), Nf.set(Rf, "aOpacity", 1);
-         const xf = null !== (If = (0, lf.b)(ef).meshMetadata.lifeformTypeForModelOverride) && void 0 !== If ? If : ef;
- ... (5 more removed lines; see GitHub link above)
+               return Hx
+             },
+             ax = null !== (Hx = null === (Kx = xx.extensionsUsed) || void 0 === Kx ? void 0 : Kx.includes("KHR_draco_mesh_compression")) && void 0 !== Hx && Hx,
+             Rx = (null !== (rx = xx.meshes) && void 0 !== rx ? rx : []).map(((Ex, Hx) => {
+               const Kx = Ex.primitives.map(((Ex, Hx) => {
+                 var Kx, rx, vx;
+                 const Bx = ax ? null === (Kx = Ex.extensions) || void 0 === Kx ? void 0 : Kx.KHR_draco_mesh_compression : void 0;
+                 let ox = null;
+                 const fx = [];
+                 if (Bx) {
+                   const Hx = {
+                     vertices: xx.accessors[Ex.attributes.POSITION].count,
+                     indices: void 0 === Ex.indices ? 0 : xx.accessors[Ex.indices].count,
+                     components: {}
+                   };
+                   ox = {
+ ... (137 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L178-L203` → after: `L372-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L372-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L372-L512) · [Before (L178-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L178-L203)

```diff
-       let {
-         mobType: tf,
-         variation: If,
-         metaInfo: bf,
-         tamed: ef
-       } = ff, Lf = !1, nf = null, Ef = 0;
-       const af = (0, Jf.i)(),
-         df = af.Hs.Cx,
-         sf = ff => {
-           Ef += Vf * (ff / 1e3) % (2 * Math.PI), df.setRotationEulerY(nf, Ef)
-         };
-       return mf(tf).then((ff => {
-         if (Lf) return;
-         nf = (0, Cf.g)(tf, Sf, !0, !0), df.setPosition(nf, 0, -Sf, 0), ff.meshApi.updateVariation(nf, tf, If);
-         const Ef = {
-           wool: "Sheared" !== bf,
- ... (10 more removed lines; see GitHub link above)
+       const Ex = xx.bufferView,
+         Hx = 5125 === xx.componentType ? Uint32Array : Uint16Array,
+         Kx = Ex.bytes.buffer,
+         rx = Ex.bytes.byteOffset + (xx.byteOffset || 0);
+       return rx % Hx.BYTES_PER_ELEMENT !== 0 ? new Hx(Kx.slice(rx, rx + xx.count * Hx.BYTES_PER_ELEMENT), 0) : new Hx(Kx, rx, xx.count)
+     }
+ 
+     function kx(xx, Ex) {
+       if (xx.min && xx.max) return [new Float64Array(xx.min), new Float64Array(xx.max)];
+       const Hx = Ex.find((xx => {
+           let {
+             kind: Ex
+           } = xx;
+           return "position" === Ex
+         })),
+         Kx = Hx ? (0, Fx.g)(Hx, xx.count) : new Float32Array(0);
+ ... (125 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L207-L217` → after: `L526-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L526-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L526-L552) · [Before (L207-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L207-L217)

```diff
-       constructor(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
-         this.place = tf, this.remove = null;
-         const {
-           engine: bf,
-           ED: ef,
-           canvas: Lf,
-           camera: nf
-         } = yf();
-         ff.appendChild(Lf), nf.fov = If, nf.radius = Kf.f / (2 * Math.tan(If / 2)), bf.resize(), bf.runRenderLoop((() => {
-           ef.render()
+       constructor(xx, Ex, Hx, Kx) {
+         this.model = xx, this.decode = Ex, this.fileInfo = Hx, this.uniqueRootUrl = Kx, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const rx = new Set,
+           vx = (Ex, Hx) => {
+             const Kx = xx.nodes[Ex];
+             if (this.parents.has(Kx)) throw new Xx.j(`/nodes/${Ex}: Invalid recursive node hierarchy`);
+             this.parents.set(Kx, Hx);
+             const Bx = null === Kx.mesh ? [] : xx.meshes[Kx.mesh].primitives,
+               ox = Bx.map((xx => {
+                 const Ex = Bx.length > 1;
+                 return {
+                   name: Ex ? `${Ox(Kx)}_primitive${xx.index}` : Ox(Kx),
+                   node: Kx,
+                   primitive: xx,
+                   part: Ex,
+                   geometry: null
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L220` → after: `L555-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L555-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L555-L565) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L220)

```diff
-       show(ff) {
+       decodeGeometries() {
+         const xx = new Map;
+         return Promise.all(this.primitives.map((async Ex => {
+           const {
+             primitive: Hx
+           } = Ex, Kx = Hx.draco;
+           let rx = Kx ? xx.get(Kx.bufferView.index) : Promise.resolve(Mx(Hx));
+           rx || (rx = Ix(Hx, this.decode).then((xx => ex(Hx, xx))), xx.set(Kx.bufferView.index, rx)), Ex.geometry = await rx
+         })))
+       }
+       parentOf(xx) {
```

#### 17. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L222` → after: `L567-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L567-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L567-L580) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L222)

```diff
-         null === (tf = this.remove) || void 0 === tf || tf.call(this), this.remove = this.place(ff)
+         return null !== (Ex = this.parents.get(xx)) && void 0 !== Ex ? Ex : null
+       }
+       meshesUnder(xx) {
+         const Ex = this.model.nodes.filter((xx => this.uses.has(xx)));
+         for (const Kx of Ex) {
+           const Ex = this.uses.get(Kx),
+             Hx = Ex.find((Ex => Ex.name === xx));
+           if (Hx) return 1 === Ex.length ? this.subtree(Kx) : this.own.get(Kx).includes(Hx) ? [Hx] : []
+         }
+         const Hx = Ex.find((Ex => 1 !== this.uses.get(Ex).length && Ox(Ex) === xx));
+         return Hx ? this.subtree(Hx) : null
+       }
+       subtree(xx) {
+         return [...this.own.get(xx), ...xx.children.flatMap((xx => this.subtree(this.model.nodes[xx])))]
```

#### 18. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L224` → after: `L582-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L582-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L582-L590) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L224)

```diff
-       resize(ff, tf) {
+       worldMatrix(xx, Ex, Hx) {
+         let Kx = HE(EE(Ex ? Wx : {}), null);
+         const rx = [];
+         for (let Bx = xx.part ? xx.node : this.parentOf(xx.node); Bx; Bx = this.parentOf(Bx)) rx.unshift(Bx);
+         for (const Bx of rx) Kx = HE(EE(Bx), Kx);
+         const vx = EE(xx.part ? {} : xx.node);
+         return void 0 !== Hx && vx.scale.fill(Hx), HE(vx, Kx)
+       }
+       floats(xx) {
```

#### 19. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L226-L229` → after: `L592-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L592-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L592-L603) · [Before (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L226-L229)

```diff
-           engine: If,
-           canvas: bf
-         } = yf();
-         bf.width = ff, bf.height = tf, If.resize()
+           vertexAttributes: Ex,
+           vertexCount: Hx
+         } = xx.geometry;
+         return new Map(Ex.map((xx => [xx.kind, (0, Fx.g)(xx, Hx)])))
+       }
+       imageUrl(xx) {
+         return function(xx, Ex, Hx) {
+           let {
+             name: Kx
+           } = Ex;
+           return `data:${xx}${Kx}#image${Hx}`
+         }(this.uniqueRootUrl, this.fileInfo, xx)
```

#### 20. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L231` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L605) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L231)

```diff
-       close() {
+       textureDesc(xx, Ex) {
```

#### 21. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L233` → after: `L607-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L607-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L607-L651) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L233)

```diff
-         yf().engine.stopRenderLoop(), null === (ff = this.remove) || void 0 === ff || ff.call(this), this.remove = null
+         let {
+           texture: Kx,
+           transform: rx
+         } = xx;
+         const {
+           sampler: vx,
+           image: Bx
+         } = this.model.textures[Kx], {
+           bufferView: ox,
+           mimeType: fx,
+           name: cx
+         } = this.model.images[Bx], Tx = rx && {
+           ...rx.offset ? {
+             uOffset: rx.offset[0],
+             vOffset: rx.offset[1]
+           } : {},
+ ... (29 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L236-L259` → after: `L654-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L654-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L654-L676) · [Before (L236-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L236-L259)

```diff
-     class Zf {
-       constructor(ff) {
-         this.preview = void 0, this.view = {
-           figures: [],
-           shown: []
-         }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new Gf(ff, (() => () => {}), .3)
-       }
-       show(ff) {
-         ff.figures !== this.view.figures && this.preload(ff.figures), this.view = ff, this.place()
-       }
-       resize(ff, tf) {
-         this.preview.resize(ff, tf), this.aspect = ff / tf, this.place()
-       }
-       close() {
-         this.preview.close();
-         for (const ff of this.placed) null === ff || void 0 === ff || ff.remove();
- ... (8 more removed lines; see GitHub link above)
+     async function rE(xx, Ex, Hx, Kx, rx, vx) {
+       let Bx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const ox = function(xx, Ex, Hx) {
+           return "string" !== typeof Ex ? {
+             url: "",
+             rootUrl: xx,
+             name: Hx()
+           } : Ex ? Ex.startsWith("data:") ? {
+             url: Ex,
+             rootUrl: xx,
+             name: ""
+           } : xx ? {
+             url: xx + Ex,
+             rootUrl: xx,
+             name: Ex
+           } : {
+ ... (7 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L261` → after: `L678-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L678-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L678-L694) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L261)

```diff
-           of ff) null !== If && hf(If).catch(tf), kf(yf().ED, bf).catch(tf)
+         }(Hx, xx, rx),
+         fx = {};
+       Ex.addPendingData(fx);
+       try {
+         const Hx = Vx(await async function(xx, Ex) {
+             return "string" !== typeof Ex ? Ex : xx.url.startsWith("data:") ? (0, Xx.q)(xx.url) : await (0, Xx.s)(xx.url)
+           }(ox, xx)),
+           fx = new KE(Hx, Kx, ox, function(xx, Ex) {
+             let {
+               rootUrl: Hx,
+               name: Kx
+             } = xx;
+             return !Hx.startsWith("file:") && Kx ? Hx : `${Hx}${Ex()}/`
+           }(ox, rx));
+         return await vx(fx), Ex.importedMeshesFiles && (Ex.loadingPluginName = "pU", Bx && Ex.importedMeshesFiles.push(ox.url)), fx
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L263-L292` → after: `L696-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L696-L715) · [Before (L263-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L263-L292)

```diff
-       place() {
-         const {
-           figures: ff,
-           shown: tf
-         } = this.view, If = ff.map(((If, bf) => {
-           var ef;
-           const Lf = null !== (ef = this.placed[bf]) && void 0 !== ef ? ef : null;
-           if (!tf[bf]) return null === Lf || void 0 === Lf || Lf.remove(), null;
-           const nf = (Ef = (bf + .5) / ff.length, af = this.aspect, (.5 - Ef) * Kf.f * af);
-           var Ef, af;
-           if (null !== Lf && Lf.figure === If && Lf.x === nf) return Lf;
-           null === Lf || void 0 === Lf || Lf.remove();
-           const df = {
-             figure: If,
-             x: nf,
-             placed: !1,
- ... (14 more removed lines; see GitHub link above)
+     }
+     var vE = Hx(42952),
+       BE = Hx(42866),
+       oE = Hx(43208);
+ 
+     function fE(xx) {
+       if (null === xx || void 0 === xx || !xx.min || !xx.max) return null;
+       const [Ex, Hx, Kx] = xx.min, [rx, vx, Bx] = xx.max, {
+         BoundingInfo: ox,
+         bD: fx
+       } = (0, vE.c)();
+       return new ox(new fx(Ex, Hx, Kx), new fx(rx, vx, Bx))
+     }
+ 
+     function cE(xx) {
+       (0, BE.e)(xx) || (xx.geometry && xx.geometry.useBoundingInfoFromGeometry ? xx._updateBoundingInfo() : xx.refreshBoundingInfo(!0, !0))
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L294` → after: `L717-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L717-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L717-L725) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L294)

```diff
-       checkDrawn() {
+       viewBytes(xx) {
+         let Ex = this.viewData.get(xx.index);
+         return Ex || (Ex = this.bufferData.then((() => xx.bytes)), this.viewData.set(xx.index, Ex)), Ex
+       }
+       viewBuffer(xx) {
+         let Ex = this.viewBuffers.get(xx.index);
+         return Ex || (Ex = this.viewBytes(xx).then((xx => new((0, vE.c)().Rp)(this.xx.bS(), xx, !1))), this.viewBuffers.set(xx.index, Ex)), Ex
+       }
+       vertexBuffer(xx, Ex) {
```

#### 26. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L296-L301` → after: `L727-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L727-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L727-L794) · [Before (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L296-L301)

```diff
-           view: ff
-         } = this;
-         this.placed.every(((tf, If) => !ff.shown[If] || !0 === (null === tf || void 0 === tf ? void 0 : tf.placed))) && this.drawnView !== ff && (this.drawnView = ff, yf().ED.onAfterRenderObservable.addOnce((() => {
-           var tf;
-           this.view === ff && this.drawnView === ff && (null === (tf = ff.onDrawn) || void 0 === tf || tf.call(ff))
-         })))
+           kind: Hx,
+           data: Kx
+         } = Ex, rx = `${xx.index}:${Hx}`;
+         let vx = this.vertexBuffers.get(rx);
+         if (!vx) {
+           const Bx = xx.bufferView;
+           vx = Bx ? this.viewBuffer(Bx).then((xx => this.layoutVertexBuffer(xx, Ex))) : Promise.resolve(Kx).then((xx => new((0, vE.c)().VertexBuffer)(this.xx.bS(), xx, Hx, !1))), this.vertexBuffers.set(rx, vx)
+         }
+         return vx
+       }
+       layoutVertexBuffer(xx, Ex) {
+         let {
+           kind: Hx,
+           offset: Kx,
+           stride: rx,
+           components: vx,
+ ... (52 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L305-L306` → after: `L805-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L805-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L805-L809) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L305-L306)

```diff
-     function xf(ff) {
-       return new Gf(ff, vf)
+     function GE(xx, Ex) {
+       xx.metadata = xx.metadata || {};
+       const Hx = xx._internalMetadata = xx._internalMetadata || {},
+         Kx = Hx.pU = Hx.pU || {};
+       (Kx.pointers = Kx.pointers || []).push(Ex)
```

#### 28. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L309-L310` → after: `L812-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L812-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L812-L816) · [Before (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L309-L310)

```diff
-     function Mf(ff) {
-       return new Zf(ff)
+     function uE(xx, Ex) {
+       if (Ex && Object.keys(Ex).length > 0) {
+         const Hx = xx.metadata = xx.metadata || {};
+         (Hx.pU = Hx.pU || {}).extras = Ex
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L313-L314` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L819-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L819-L820) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L313-L314)

```diff
-     function Wf(ff) {
-       return new Gf(ff, Nf)
+     function aE(xx, Ex) {
+       Ex.position = xx.translation ? PE.l.FromArray(xx.translation) : PE.l.Zero(), Ex.rotationQuaternion = xx.rotation ? PE.e.FromArray(xx.rotation) : PE.e.Identity(), Ex.mp = xx.scale ? PE.l.FromArray(xx.scale) : PE.l.One()
```

#### 30. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L316-L324` → after: `L822-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L822-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L822-L856) · [Before (L316-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L316-L324)

```diff
-   },
-   39732: (ff, tf, If) => {
-     function bf(ff) {
-       let tf = Lf[ff];
-       const If = ff.split(" ");
-       if (If.splice(If.length - 2, 2), If.length > 0) {
-         const ff = If.join(" "),
-           bf = ef[ff];
-         bf && (tf = bf)
+     class RE {
+       constructor(xx, Ex) {
+         if (this.xx = xx, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Ex) {
+           const Ex = xx.bS(),
+             Hx = xx.h_.add((() => {
+               this.dispose()
+             })),
+             Kx = Ex.uHx.add((() => {
+               for (const xx of [...this.geometries, ...this.meshes, ...this.textures]) xx._rebuild()
+             }));
+           this.release = () => {
+             xx.h_.remove(Hx), Ex.uHx.remove(Kx)
+           }
+         }
+       }
+       getNodes() {
+ ... (19 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L328-L355` → after: `L859-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L859-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/277.js#L859-L947) · [Before (L328-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/277.js#L328-L355)

```diff
-     If.d(tf, {
-       d: () => Lf,
-       f: () => bf
-     });
-     const ef = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
- ... (12 more removed lines; see GitHub link above)
+     class tE {
+       constructor(xx, Ex, Hx, Kx, rx, vx, Bx) {
+         this.asset = xx, this.xx = Ex, this.tree = Hx, this.geometryData = rx, this.materials = vx, this.lite = Bx, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Kx ? Hx : null
+       }
+       create(xx) {
+         if (this.lite) return xx();
+         const Ex = this.xx;
+         Ex._blockEntityCollection = !!this.container;
+         try {
+           const Ex = xx();
+           return this.container && (Ex._parentContainer = this.container), Ex
+         } finally {
+           Ex._blockEntityCollection = !1
+         }
+       }
+       node(xx, Ex) {
+ ... (73 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/278.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/278.js#L4-L7)

```diff
-   41953: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => bf,
-       e: () => ef
+   64043: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => vx
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L9-L187` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/278.js#L8-L9) · [Before (L9-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/278.js#L9-L187)

```diff
-     const bf = "The world isn't loaded, so no blocks can be seen.",
-       ef = "The world isn't loaded, so nothing in it can be seen."
-   },
-   41971: (ff, tf, If) => {
-     function bf(ff) {
-       return !(!ff.lobbyLeaderboardInfo && !ff.lobbyManage)
-     }
-     If.d(tf, {
-       c: () => bf
-     })
-   },
-   41891: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => of,
-       e: () => Jf,
-       i: () => Uf,
- ... (163 more removed lines; see GitHub link above)
+     var Kx = Hx(39733),
+       rx = Hx.n(Kx);
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L190-L206` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/278.js#L12) · [Before (L190-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/278.js#L190-L206)

```diff
-       var ff;
-       const tf = null === (ff = (0, Lf.i)()) || void 0 === ff ? void 0 : ff.api.localId;
-       return void 0 === tf || tf === bf.sd ? null : String(tf)
-     }
- 
-     function Ef(ff) {
-       const tf = (0, Lf.i)();
-       if (null !== tf) return ff(tf);
-       let If = null;
-       const bf = (0, ef.q)((() => {
-         const tf = (0, Lf.i)();
-         null !== tf && null === If && (bf(), If = ff(tf))
-       }));
-       return () => {
-         var ff;
-         bf(), null === (ff = If) || void 0 === ff || ff()
- ... (1 more removed lines; see GitHub link above)
+       return rx()('/*! For license information please see bvbs3a.procGen.worker.f3ffd7d5.worker.js.LICENSE.txt */\n(()=>{var xx={60:xx=>{const Ex="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Hx=()=>Ex.now(),Kx=xx=>xx===1/0||(xx= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L536-L703` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/278.js#L15-L19) · [Before (L536-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/278.js#L536-L703)

```diff
-   41875: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => lf,
-       e: () => Kf,
-       h: () => Bf,
-       l: () => kf,
-       n: () => Tf
-     });
-     var bf = If(41959),
-       ef = If(429),
-       Lf = If(2439),
-       nf = If(2445),
-       Ef = If(5567),
-       af = If(40613),
-       df = If(1628),
-       sf = If(39900),
- ... (152 more removed lines; see GitHub link above)
+   39733: xx => {
+     xx.exports = function(xx, Ex, Hx, Kx) {
+       var rx = self || window;
+       try {
+         try {
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L705-L712` → after: `L21-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/278.js#L21-L31) · [Before (L705-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/278.js#L705-L712)

```diff
-           let {
-             pos: If,
-             Aa: bf
-           } = ff;
-           null === (tf = (0, sf.i)()) || void 0 === tf || tf.send(uf.d.OpenIronChest, (0, uf.J)({
-             jt: If,
-             Aa: bf
-           }))
+           try {
+             vx = new rx.Blob([xx])
+           } catch (cx) {
+             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
+           }
+           var Bx = rx.URL || rx.webkitURL,
+             ox = Bx.createObjectURL(vx),
+             fx = new rx[Ex](ox, Hx);
+           return Bx.revokeObjectURL(ox), fx
+         } catch (cx) {
+           return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L816-L823` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/278.js#L34-L35) · [Before (L816-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/278.js#L816-L823)

```diff
-         throw new bf(If)
-       }
-     }
- 
-     function Xf(ff, tf) {
-       Lf = {
-         running: ff,
-         shell: tf
+         if (!Kx) throw Error("Inline worker is not supported");
+         return new rx[Ex](Kx, Hx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L6` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/279.js#L4-L21) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/279.js#L4-L6)

```diff
-   39986: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => kf
+   39819: (xx, Ex, Hx) => {
+     function Kx(xx, Ex, Hx) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Ex).getContext("2d", Hx);
+       const Kx = document.createElement("canvas");
+       return Kx.width = xx, Kx.height = Ex, Kx.getContext("2d", Hx)
+     }
+ 
+     function rx(xx, Ex) {
+       return xx.getContext("2d", Ex)
+     }
+     Hx.d(Ex, {
+       d: () => rx,
+       h: () => Kx
+     })
+   },
+   40062: (xx, Ex, Hx) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L20` → after: `L23-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L23-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/279.js#L23-L183) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/279.js#L8-L20)

```diff
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(1853),
-       nf = If(1289),
-       Ef = If(120),
-       af = If(1379),
-       df = If(1768),
-       sf = If(1845),
-       Df = If(5886),
-       zf = If(1686),
-       uf = If(5823),
-       Xf = If(1474);
-     const of = 2;
+     const Kx = 1 << 20,
+       rx = 1 << 21,
+       vx = 1024,
+       Bx = 2048;
+ 
+     function ox(xx, Ex, Hx) {
+       const ox = xx + Kx,
+         fx = Ex + vx,
+         cx = Hx + Kx;
+       return ox < 0 || ox >= rx || cx < 0 || cx >= rx || fx < 0 || fx >= Bx ? -1 : (ox * rx + cx) * Bx + fx
+     }
+   },
+   40059: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx,
+       f: () => Bx,
+ ... (145 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L23-L30` → after: `L186-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L186-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/279.js#L186-L266) · [Before (L23-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/279.js#L23-L30)

```diff
-       return "firstPartyGame" === ff.type ? {
-         type: "game",
-         gameNameWithVariation: ff.gameNameWithVariation
-       } : {
-         type: "preview",
-         preview: ff.preview
-       }
-     }
+       if (0 === xx) return ox;
+       const Ex = new vx.c(Kx.cc);
+       for (let Hx = 0; Hx < Kx.cc; Hx++) Ex[Hx] = xx >>> 8 * Hx & 255;
+       return Ex
+     }
+     class cx {
+       constructor(xx, Ex) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Bx(Ex, {
+           ptr: () => xx.Jh(),
+           capacity: () => xx.rxx(),
+           reserve: Ex => xx.nxx(Ex)
+         }), this.net = new Bx(Ex, {
+           ptr: () => xx.Zxx(),
+           capacity: () => xx.Pxx(),
+           reserve: Ex => xx.wxx(Ex)
+         }), this.worker = new Bx(Ex, {
+ ... (65 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L33-L46` → after: `L269-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L269-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/279.js#L269-L917) · [Before (L33-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/279.js#L33-L46)

```diff
-       let {
-         game: tf,
-         showPlaceholder: If
-       } = ff;
-       return null !== tf ? (0, Xf.jsx)(uf.e, {
-         source: Cf(tf),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : If ? (0, Xf.jsx)(uf.b, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
-     }
+       return Xx.has(xx.site) ? xx.error instanceof WebAssembly.RuntimeError || (0, rx.j)(xx.error) : !yx.has(xx.site) && xx.error instanceof Error
+     }
+     const kx = "events",
+       Mx = [],
+       Jx = "debugLog",
+       ex = "terrainTextures",
+       mx = "setShaderPack",
+       Lx = "sunShadowTextures",
+       Ox = "joinWarm",
+       Wx = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       ix = new TextDecoder;
+ 
+ ... (633 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L50-L121` → after: `L921-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L921-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/279.js#L921-L930) · [Before (L50-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/279.js#L50-L121)

```diff
-       let {
-         category: If,
-         title: bf,
-         tintColour: ef,
-         layout: Lf,
-         gameCount: nf,
-         games: Ef,
-         landscape: af = !1
-       } = ff;
-       const df = null !== (tf = null === Ef || void 0 === Ef ? void 0 : Ef.slice(0, nf)) && void 0 !== tf ? tf : [],
-         Df = {
-           "--custom-game-place-tint": ef
-         },
-         uf = Lf.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
-         Cf = Lf.bigTiles ? 1 : of;
-       return (0, Xf.jsxs)("div", {
- ... (56 more removed lines; see GitHub link above)
+       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(xx instanceof Error) || !Bx.test(xx.message)) return {};
+       if (!("detached" in Hx)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, Kx.Y)(null === (Ex = (0, Kx.Q)(Hx, "detached")) || void 0 === Ex ? void 0 : Ex.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const fx = 500;
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L124-L209` → after: `L933-L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L933-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/279.js#L933-L950) · [Before (L124-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/279.js#L124-L209)

```diff
-       let {
-         place: tf,
-         categories: If
-       } = ff;
-       return Jf[tf]((ff => {
-         const tf = If[ff];
-         return (0, Xf.jsx)(Uf, {
-           ...tf,
-           landscape: !0
-         }, tf.id)
-       }))
-     }
-     const Tf = {
-       parkourPlace: [{
-         columnCount: 2
-       }, {
- ... (70 more removed lines; see GitHub link above)
+       let Ex = "[object Object]";
+       try {
+         Ex = String(xx)
+       } catch {}
+       if ("[object Object]" !== Ex) return Ex;
+       try {
+         var Hx, Kx;
+         return null !== (Hx = null === (Kx = JSON.stringify(xx)) || void 0 === Kx ? void 0 : Kx.slice(0, fx)) && void 0 !== Hx ? Hx : Ex
+       } catch {
+         return Ex
+       }
+     }
+   },
+   39909: (xx, Ex, Hx) => {
+     xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/280.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/280.js#L4-L6)

```diff
-   40014: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => wf
+   39761: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       ITEM_FILES_WITHOUT_SPRITE: () => ox,
+       ITEM_SPRITES: () => vx,
+       ITEM_SPRITES_WITHOUT_FILE: () => Bx,
+       ITEM_SPRITE_RUNS: () => rx,
+       MAX_SPRITE_ITEM_ID: () => Kx
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L8-L454` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/280.js#L12-L16) · [Before (L8-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/280.js#L8-L454)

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
- ... (431 more removed lines; see GitHub link above)
+     const Kx = 10217,
+       rx = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       vx = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Bx = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       ox = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/281.js#L4-L207) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   40028: (ff, tf, If) => {
+   39798: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       rasterNametag: () => Bx
+     });
+     var Kx = Hx(39806),
+       rx = Hx(39810),
+       vx = Hx(39893);
+     async function Bx(xx) {
+       var Ex;
+       await vx.j.load();
+       const Hx = {
+           name: xx.name,
+           info: null,
+           colour: null !== (Ex = xx.nameColour) && void 0 !== Ex ? Ex : "default",
+           ranks: xx.ranks,
+           effects: [],
+ ... (188 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L709-L880` → after: `L212-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L212-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/281.js#L212-L219) · [Before (L709-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/281.js#L709-L880)

```diff
-     var bf = If(37492);
-     const ef = !1,
-       Lf = 12e3,
-       nf = 101,
-       Ef = bf.e,
-       af = (() => {
-         const ff = (Lf / 1e3) ** (1 / (nf - 2)),
-           tf = 1e3 / Ef,
-           If = [0, 0];
-         for (let bf = 2; bf <= nf; bf++) If.push(If[bf - 1] + Math.round(tf * ff ** (bf - 2)) * Ef);
-         return If
-       })();
- 
-     function df(ff) {
-       return ff < nf ? af[ff + 1] - af[ff] : Lf
-     }
- ... (156 more removed lines; see GitHub link above)
+     const Kx = 4e5,
+       rx = 2;
+ 
+     function vx(xx, Ex, Hx) {
+       let [vx, Bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Ex], ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kx, fx = Math.min(Number.isFinite(Hx) && Hx > 0 ? Hx : 1, rx);
+       const cx = Math.max(0, vx, xx) * Math.max(0, Bx, Ex) * fx * fx;
+       return cx > ox && (fx *= Math.sqrt(ox / cx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, Ex) * fx))]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L4)

```diff
-   40084: (ff, tf, If) => {
+   42365: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L6-L10` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L6-L7) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L6-L10)

```diff
-       d: () => sf,
-       e: () => Ef,
-       h: () => df,
-       l: () => af,
-       n: () => Jf
+       c: () => Bx,
+       d: () => vx
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L12-L33` → after: `L9-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L9-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L9-L80) · [Before (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L12-L33)

```diff
-     var bf = If(736),
-       ef = If(2164),
-       Lf = If(6964);
-     class nf {
-       constructor(ff, tf) {
-         this.width = ff, this.capacity = tf, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ff * tf)
-       }
-       push(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const If = this.data,
-           bf = this.next * this.width;
-         for (let ef = 0; ef < this.width; ef++) If[bf + ef] = ff[tf + ef];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (6 more removed lines; see GitHub link above)
+     var Kx = Hx(2801),
+       rx = Hx(742);
+ 
+     function vx(xx, Ex) {
+       return null !== xx.gameSource && (0, Kx.i)(Ex, xx.gameSource)
+     }
+ 
+     function Bx(xx, Ex) {
+       if (null === xx.gameSource || "" === xx.gameSource || null === Ex) return !0;
+       const Hx = (0, rx.l)(Ex) ? (0, rx.p)(Ex) : null;
+       return null !== Hx && vx(xx, Hx)
+     }
+   },
+   42315: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => ox
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L37-L38` → after: `L83-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L83-L91) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L37-L38)

```diff
-       lines() {
-         return this.rows().map((ff => ff.join(",")))
+       part(xx) {
+         const Ex = this.decoded.get(xx);
+         if (void 0 !== Ex) return Ex;
+         const Hx = this.decode(xx).catch((Ex => {
+           throw this.decoded.delete(xx), Ex instanceof rx.b ? Ex : new rx.b("decode", `grayscale armour ${Kx.b[xx]}`, {
+             cause: Ex
+           })
+         }));
+         return this.decoded.set(xx, Hx), Hx
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L41-L48` → after: `L94-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L94-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L94-L110) · [Before (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L41-L48)

```diff
-     const Ef = 16,
-       af = {
-         idle: 0,
-         ls: 1,
-         hff: 2,
-         vff: 3,
-         cz: 4
-       },
+   },
+   42306: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ox,
+       f: () => Sx,
+       g: () => px,
+       j: () => hx,
+       n: () => Yx
+     });
+     var Kx = Hx(40137),
+       rx = Hx(40131),
+       vx = Hx(42315),
+       Bx = Hx(42323);
+     const ox = 396,
+       fx = 1,
+       cx = 2,
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L50-L53` → after: `L112-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L112-L120) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L50-L53)

```diff
-         none: 0,
-         skipped: 1,
-         paced: 2,
-         drawn: 3
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+         BlockImage: 8,
+         GreyscaleArmour: 9
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L56-L67` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L123-L124) · [Before (L56-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L56-L67)

```diff
-         lockGained: 1,
-         lockLost: 2,
-         lockError: 3,
-         visible: 4,
-         hidden: 5,
-         focus: 6,
-         blur: 7,
-         jsClient: 8,
-         wasmClient: 9,
-         droppedCopies: 10,
-         stepsLost: 11,
-         cameraSetsLost: 12
+         File: 0,
+         Item: 1
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L69-L74` → after: `L126-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L126-L128) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L69-L74)

```diff
-       Df = 12e3,
-       zf = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit", "menu", "lookFrozen", "lockless", "unpointedDrops", "menuDrops", "frozenDrops"],
-       uf = ["timeStamp", "nowMs", "movementX", "movementY", "locked"],
-       Xf = ["nowMs", "dtMs", "heading", "pitch", "kind"],
-       of = ["nowMs", "source", "headingBefore", "pitchBefore", "headingAfter", "pitchAfter"],
-       Cf = ["nowMs", "change", "count"];
+       Px = 0,
+       Zx = 1,
+       jx = 2;
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L77` → after: `L131-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L131-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L131-L146) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L77)

```diff
-       return "js" === ff ? sf.jsClient : sf.wasmClient
+       const Ex = (0, Kx.m)();
+       Ex.catch((() => {}));
+       let rx = null;
+       return {
+         glbUrl: xx,
+         lifeformAtlasUrl: async xx => (await Ex).lifeformAtlasUrl(xx),
+         armourAtlasUrl: async () => (await Hx.e(10).then((() => Hx(37714)))).armourAtlasUrl,
+         capeUrl: async xx => (await Ex).capeUrl(xx),
+         attachmentImageUrl: async xx => (await Ex).attachmentImageUrl(xx),
+         blockImageUrl: async xx => (await Ex).blockImageUrl(xx),
+         groupAtlasUrl: async xx => (await Ex).groupAtlasUrl(xx),
+         particleTextureUrl: async xx => (await Ex).particleTextureUrl(xx),
+         particleItemUrl: async xx => (rx ??= Hx.e(50).then((() => Hx(54482))).catch((xx => {
+           throw rx = null, xx
+         })), (await rx).particleItemUrl(xx))
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L80-L81` → after: `L149-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L149-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L149-L283) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L80-L81)

```diff
-       constructor() {
-         this.steps = new nf(Ef, Df), this.events = new nf(uf.length, Df), this.frames = new nf(Xf.length, Df), this.cameraSets = new nf(Lf.g, 256), this.changes = new nf(Cf.length, 256)
+       constructor(xx, Ex) {
+         var Hx, ox, fx, cx, Tx;
+         let px = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = xx, this.onFailure = Ex, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+         const hx = null !== (Hx = px.pace) && void 0 !== Hx ? Hx : rx.e,
+           Px = null !== (ox = px.load) && void 0 !== ox ? ox : (xx, Ex, Hx) => (0, Bx.k)(this, xx, px.fetchImage, Ex, Hx);
+         this.load = (xx, Ex, Hx) => hx((() => Px(xx, Ex, Hx))), this.release = null !== (fx = px.release) && void 0 !== fx ? fx : xx => {
+           (0, Bx.r)(this, xx)
+         }, this.fetchFile = null !== (cx = px.fetchFile) && void 0 !== cx ? cx : xx => (0, Kx.k)(xx), this.greyscaleArmour = null !== (Tx = px.greyscaleArmour) && void 0 !== Tx ? Tx : vx.d
+       }
+       get waiting() {
+         return this.ready.length
+       }
+       get inFlight() {
+         return this.loading.size
+       }
+ ... (119 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L86` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L369) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L86)

```diff
-         this.rings = null, this.sample = new Float64Array(uf.length), this.startedClient = null, this.startedAtMs = 0
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
```

#### 12. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L88-L89` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L371-L372) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L88-L89)

```diff
-       get client() {
-         return this.startedClient
+       get current() {
+         return void 0 === this.session ? this.page : this.session
```

#### 13. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L91-L92` → after: `L374-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L374-L377) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L91-L92)

```diff
-       start(ff, tf) {
-         this.startedClient = ff, this.startedAtMs = performance.now(), null !== this.rings ? this.change(wf(ff)) : tf && this.allocate()
+       setPageFiles(xx) {
+         this.change((() => {
+           this.page = xx
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L94-L95` → after: `L379-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L379-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L379-L384) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L94-L95)

```diff
-       lockGained() {
-         this.allocate(), this.change(sf.lockGained)
+       setSessionFiles(xx) {
+         const Ex = void 0 !== this.session && void 0 === xx;
+         if (this.change((() => {
+             this.session = xx
+           })), Ex)
+           for (const Hx of [...this.pageListeners]) Hx()
```

#### 15. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L97-L98` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L386-L387) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L97-L98)

```diff
-       allocate() {
-         null === this.rings && (this.rings = new Uf, null !== this.startedClient && this.changeAt(this.startedAtMs, wf(this.startedClient), 1))
+       showsPage() {
+         return void 0 === this.session
```

#### 16. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L100-L102` → after: `L389-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L389-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L389-L392) · [Before (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L100-L102)

```diff
-       step(ff, tf) {
-         var If;
-         ff[tf + 6] !== af.cz && (null === (If = this.rings) || void 0 === If || If.steps.push(ff, tf))
+       onPageShown(xx) {
+         return this.pageListeners.add(xx), () => {
+           this.pageListeners.delete(xx)
+         }
```

#### 17. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L104-L106` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L394-L395) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L104-L106)

```diff
-       cameraSet(ff, tf) {
-         var If;
-         null === (If = this.rings) || void 0 === If || If.cameraSets.push(ff, tf)
+       setFollower(xx) {
+         this.follower = xx, this.startFollower()
```

#### 18. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L108-L112` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L397-L400) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L108-L112)

```diff
-       mouseMove(ff, tf) {
-         const If = this.rings;
-         if (null === If) return;
-         const bf = this.sample;
-         bf[0] = ff.timeStamp, bf[1] = performance.now(), bf[2] = ff.movementX, bf[3] = ff.movementY, bf[4] = tf ? 1 : 0, If.events.push(bf)
+       wanted() {
+         this.isWanted = !0;
+         for (const xx of [...this.wantedListeners]) xx();
+         this.startFollower()
```

#### 19. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L114-L118` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L402-L405) · [Before (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L114-L118)

```diff
-       frame(ff, tf, If, bf) {
-         const ef = this.rings;
-         if (null === ef || bf === df.none) return;
-         const Lf = this.sample;
-         Lf[0] = performance.now(), Lf[1] = ff, Lf[2] = tf, Lf[3] = If, Lf[4] = bf, ef.frames.push(Lf)
+       onWanted(xx) {
+         return this.wantedListeners.add(xx), () => {
+           this.wantedListeners.delete(xx)
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L120-L122` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L407-L410) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L120-L122)

```diff
-       change(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.changeAt(performance.now(), ff, tf)
+       onChange(xx) {
+         return this.listeners.add(xx), () => {
+           this.listeners.delete(xx)
+         }
```

#### 21. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L124-L128` → after: `L412-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L412-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L412-L416) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L124-L128)

```diff
-       changeAt(ff, tf, If) {
-         const bf = this.rings;
-         if (null === bf) return;
-         const ef = this.sample;
-         ef[0] = ff, ef[1] = tf, ef[2] = If, bf.changes.push(ef)
+       startFollower() {
+         const xx = this.follower;
+         this.isWanted && null !== xx && (this.follower = null, xx((() => {
+           this.follower = xx
+         })))
```

#### 22. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L130-L133` → after: `L418-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L418-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L418-L421) · [Before (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L130-L133)

```diff
-       dumpText() {
-         var ff, tf;
-         const If = this.rings;
-         return [`look records (${this.startedClient}): ${zf.join(",")}`, ...null !== (ff = null === If || void 0 === If ? void 0 : If.steps.lines()) && void 0 !== ff ? ff : [], `mousemove events: ${uf.join(",")}`, ...null !== (tf = null === If || void 0 === If ? void 0 : If.event … [truncated]
+       change(xx) {
+         const Ex = this.current;
+         if (xx(), this.current !== Ex)
+           for (const Hx of this.listeners) Hx()
```

#### 23. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L135-L173` → after: `L423-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L423-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L423-L441) · [Before (L135-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L135-L173)

```diff
-       toJson(ff, tf) {
-         var If;
-         const ef = ff - 6e4,
-           Lf = this.rings,
-           nf = function(ff, tf) {
-             var If;
-             let bf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const Lf = null !== (If = null === ff || void 0 === ff ? void 0 : ff.rows(bf, ef)) && void 0 !== If ? If : [];
-             return {
-               columns: tf,
-               fromMs: 0 === Lf.length ? null : Lf[0][bf],
-               rows: Lf
-             }
-           };
-         return {
-           version: bf.e,
- ... (23 more removed lines; see GitHub link above)
+     };
+ 
+     function Bx(xx, Ex) {
+       return {
+         ...xx,
+         armourAtlasUrl: () => {
+           var Hx, Kx;
+           return null !== (Hx = null === (Kx = Ex()) || void 0 === Kx ? void 0 : Kx.armourAtlasUrl()) && void 0 !== Hx ? Hx : xx.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: Hx => fx(Ex(), (xx => xx.LIFEFORM_ATLAS_PATHS[Hx]), (() => xx.lifeformAtlasUrl(Hx))),
+         groupAtlasUrl: Hx => fx(Ex(), (xx => xx.GROUP_ATLAS_PATHS[Hx]), (() => xx.groupAtlasUrl(Hx))),
+         particleItemUrl: Kx => cx(Ex(), (async () => {
+           const xx = await Hx.e(50).then((() => Hx(54482))).catch((() => null));
+           return (null === xx || void 0 === xx ? void 0 : xx.particleItemSprite(Kx)) || null
+         }), (() => xx.particleItemUrl(Kx))),
+         blockImageUrl: Hx => cx(Ex(), (async () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L175-L179` → after: `L443-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L443-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L443-L462) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L175-L179)

```diff
-       save(ff) {
-         const tf = JSON.stringify(this.toJson(performance.now(), ff));
-         (0, ef.c)(new Blob([tf], {
-           type: "application/json"
-         }), `bloxd-mouse-look-${(new Date).toISOString().replace(/[:.]/g,"-")}.json`)
+     }
+ 
+     function ox() {
+       return (0, rx.m)().catch((() => null))
+     }
+ 
+     function fx(xx, Ex, Hx) {
+       return cx(xx, (async () => {
+         var xx;
+         const Hx = await ox(),
+           Kx = null === Hx ? null : Ex(Hx),
+           rx = null !== (xx = null === Kx || void 0 === Kx ? void 0 : Kx.slice(Kx.lastIndexOf("/") + 1)) && void 0 !== xx ? xx : null;
+         return "Player_Atlas" === rx ? null : rx
+       }), Hx)
+     }
+     async function cx(xx, Ex, Hx) {
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L183-L189` → after: `L482-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L482-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L482-L487) · [Before (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L183-L189)

```diff
-   40075: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       LOOK_DEBUG_HEADER: () => sf,
-       endLookDebugTake: () => wf,
-       noteLookDroppedCopy: () => Uf,
-       saveLookCapture: () => Jf,
-       startLookDebug: () => Cf
+   42240: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx,
+       h: () => ox,
+       k: () => rx,
+       o: () => vx
```

#### 26. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L191-L197` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L489) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L191-L197)

```diff
-     var bf = If(6964),
-       ef = If(2847),
-       Lf = If(2364);
-     const nf = new Map(Object.entries(bf.l).map((ff => {
-       let [tf, If] = ff;
-       return [If, tf]
-     })));
+     const Kx = 1e3;
```

#### 27. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L199-L200` → after: `L491-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L491-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L491-L494) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L199-L200)

```diff
-     function Ef(ff) {
-       return (0, Lf.u)(ff).toFixed(1)
+     function rx() {
+       fx((() => {
+         window.location.reload()
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L203-L204` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L497-L498) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L203-L204)

```diff
-     function af(ff, tf) {
-       return `camera set by ${nf.get(ff[tf+1])}: heading ${`${Ef(ff[tf+2])} -> ${Ef(ff[tf+4])}`} deg, pitch ${`${Ef(ff[tf+3])} -> ${Ef(ff[tf+5])}`} deg, at ${ff[tf].toFixed(1)} ms`
+     function vx() {
+       return new Promise((() => {}))
```

#### 29. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L210` → after: `L502-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L502-L504) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L210)

```diff
-       return Number.isFinite(ff) ? String(Math.round(10 * ff) / 10) : String(ff)
+       fx((() => {
+         window.location.replace(xx(window.location.href))
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L214` → after: `L508-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L508-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L508-L515) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L214)

```diff
-       return Number.isFinite(ff) ? ff.toFixed(1) : String(ff)
+       Promise.resolve().then((() => Hx(127))).then((Ex => {
+         let {
+           currentUrl: Hx
+         } = Ex;
+         Bx((() => Hx.mergeSearchParamsInto(xx)))
+       }), (() => {
+         Bx((() => xx))
+       }))
```

#### 31. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L216-L221` → after: `L517-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L517-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L517-L560) · [Before (L216-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L216-L221)

```diff
-     class uf {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.hff = 0, this.pastLimit = 0, this.lockSkips = 0, this.cz = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.hff > 0 || this.dropped > 0 || this.cameraSets > 0
+ 
+     function fx(xx) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => Hx(2185))).then((Ex => {
+         let {
+           prepareForUnloadWithoutConfirmation: Hx
+         } = Ex;
+         try {
+           Hx()
+         } catch (Kx) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Kx), window.onbeforeunload = null
+         }
+         xx()
+       }), (() => {
+         window.onbeforeunload = null, xx()
+       })) : xx()
+     }
+ ... (28 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L223-L224` → after: `L562-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L562-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L562-L572) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L223-L224)

```diff
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
+     }
+ 
+     function Px() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rx;
+       Bx + ox.length === 0 && (fx = !1);
+       const Ex = {
+         fps: xx
+       };
+       return ox.push(Ex), () => {
+         const xx = ox.indexOf(Ex);
+         xx >= 0 && ox.splice(xx, 1)
```

#### 33. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L226-L227` → after: `L574-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L574-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L574-L598) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L226-L227)

```diff
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
+     }
+ 
+     function Zx(xx) {
+       xx && (cx = !0)
+     }
+ 
+     function jx() {
+       return cx
+     }
+ 
+     function Yx(xx) {
+       fx = xx
+     }
+ 
+     function Sx() {
+       return Bx > 0
+ ... (9 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L229-L230` → after: `L600-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L600-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L600-L609) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L229-L230)

```diff
-       hasEvent() {
-         return this.hff > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+     }
+ 
+     function ux() {
+       if (0 === px.length) return;
+       const xx = px;
+       px = [];
+       for (const Hx of xx) try {
+         Hx()
+       } catch (Ex) {
+         console.warn("[bloxd-previews] an after-draw callback threw", Ex)
```

#### 35. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L233-L294` → after: `L612-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L612-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L612-L639) · [Before (L233-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L233-L294)

```diff
-     class Xf {
-       constructor() {
-         var ff = this;
-         this.topicOn = (0, ef.n)("look"), this.remote = (0, ef.r)(), this.tally = new uf, this.takes = null, this.started = !1, this.unlookedAtMs = -1 / 0, this.record = function(tf) {
-           let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           if (df.n.step(tf, If), !ff.topicOn) return;
-           const bf = tf[If],
-             ef = tf[If + 1],
-             Lf = tf[If + 2],
-             nf = tf[If + 3],
-             Ef = tf[If + 4],
-             af = tf[If + 5],
-             sf = tf[If + 6],
-             uf = tf[If + 7],
-             Xf = tf[If + 8],
-             of = tf[If + 9],
- ... (46 more removed lines; see GitHub link above)
+   },
+   42252: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Rx,
+       d: () => hx,
+       f: () => Gx,
+       h: () => ax,
+       l: () => ux,
+       n: () => tx
+     });
+     var Kx = Hx(852),
+       rx = Hx(25),
+       vx = Hx(30),
+       Bx = Hx(5400),
+       ox = Hx(1520),
+       fx = Hx(37380),
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L296-L301` → after: `L641-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L641-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L641-L656) · [Before (L296-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L296-L301)

```diff
-           const tf = ff.looked > 0 ? ff.dtSum / ff.looked : NaN,
-             If = [`${ff.frames} frames (${ff.looked} looked, ${ff.idle} idle${"wasm"===df.n.client?`, ${ff.cz} carried`:""})`, `dt avg ${zf(tf)} min ${zf(ff.dtMin)} max ${zf(ff.dtMax)}, ${ff.longFrames} long`, `${ff.events} mousemoves (max ${Df(ff.eventMax)} px, ${ff.bigEvents} b … [truncated]
-           ff.dropped > 0 && If.push(`${ff.dropped} doubled spike copies dropped`), ff.cameraSets > 0 && If.push(`${ff.cameraSets} camera sets`), ff.cameraSetsLost > 0 && If.push(`${ff.cameraSetsLost} camera set records lost`), ff.lost > 0 && If.push(`${ff.lost} records lost`), ff … [truncated]
-           const bf = [];
-           ff.events > 0 && bf.push(`moves by pointer: ${Array.from(ff.pointers,(ff=>{let[tf,If]=ff;return`${tf} ${If}`})).join(", ")}`), "wasm" === df.n.client && bf.push(`menu ${ff.menuFrames}, frozen ${ff.frozenFrames}, lockless ${ff.locklessFrames} frames`, `moves dropped: unp … [truncated]
-         }
+         }(rx.d.get("clientEscMenuOptions"), Ex);
+       return Hx.sampleCount > 1 && (0, fx.c)() && (Hx.sampleCount = 1), Hx.n = null !== (xx = (0, fx.n)()) && void 0 !== xx ? xx : Hx.n, Kx.g.includes((0, Tx.getSoftwareRenderer)()) && (Hx.sampleCount = 1, Hx.n = Math.max(Hx.n, (0, Bx.s)(px.v.pixelScale, Ex))), Hx
+     }
+     let Px = null,
+       Zx = null;
+     const jx = new Set;
+     let Yx = null;
+ 
+     function Sx() {
+       for (const xx of jx) xx()
+     }
+ 
+     function dx() {
+       if (null === Px) {
+         const xx = document.createElement("div");
+         xx.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", xx.setAttribute("aria-hidden", "true"), document.body.append(xx), Zx = xx, Px = new Bx.d(xx, Sx)
```

#### 37. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L303-L319` → after: `L658-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L658-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L658-L719) · [Before (L303-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L303-L319)

```diff
-       start(ff, tf) {
-         if (df.n.start(ff, null !== document.pointerLockElement), this.takes = tf, this.topicOn) {
-           const {
-             screen: tf
-           } = window;
-           (0, ef.i)("look", `start: ${ff} client, dpr ${window.devicePixelRatio}, screen ${tf.width}x${tf.height}, pointer lock ${document.pointerLockElement?"held":"free"}`)
-         }
-         if (!this.started) {
-           if (this.started = !0, window.addEventListener("mousemove", this.onMouseMove, {
-               capture: !0,
-               passive: !0
-             }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilityc … [truncated]
-             for (const ff of ["pointermove", "pointerdown", "pointerup"]) window.addEventListener(ff, this.onPointer, {
-               capture: !0,
-               passive: !0
-             });
- ... (1 more removed lines; see GitHub link above)
+       return Px
+     }
+ 
+     function Gx(xx) {
+       const Ex = (0, Bx.l)(),
+         [Hx, Kx] = dx().size(Ex);
+       return (0, Bx.h)(Hx, Kx, Ex, xx.n)
+     }
+ 
+     function ux(xx) {
+       var Ex, Hx, Kx, rx;
+       const vx = (0, Bx.l)(),
+         [fx, cx] = dx().size(vx);
+       if (fx <= 0 || cx <= 0) return null;
+       const Tx = (0, Bx.h)(fx, cx, vx, hx().n);
+       return (0, Bx.f)(xx, Tx), xx.style.left = `${null!==(Ex=null===(Hx=Yx)||void 0===Hx?void 0:Hx.rect.left)&&void 0!==Ex?Ex:0}px`, xx.style.top = `${null!==(Kx=null===(rx=Yx)||void 0===rx?void 0:rx.rect.top)&&void 0!==Kx?Kx:0}px`, (0, ox.fb)(xx.style, Yx), Tx
+ ... (46 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L322-L324` → after: `L722-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L722-L725) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L322-L324)

```diff
-       outlier(ff) {
-         const tf = this.tally;
-         tf.outliers >= 20 ? tf.suppressed++ : (tf.outliers++, (0, ef.i)("look", ff))
+       unwantedLeave(xx) {
+         xx && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
```

#### 39. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L326-L328` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L727-L728) · [Before (L326-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L326-L328)

```diff
-       eventOutlier(ff) {
-         const tf = this.tally;
-         tf.eventLines >= 10 ? tf.suppressed++ : (tf.eventLines++, (0, ef.i)("look", ff))
+       rejoinHold() {
+         return this.hold
```

#### 40. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L330-L341` → after: `L730-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L730-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L730-L739) · [Before (L330-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L330-L341)

```diff
-       takeRecords() {
-         if (null === this.takes) return;
-         const ff = this.takes.look();
-         if (ff.length >= sf) {
-           this.counted(df.d.stepsLost, ff[0]), this.counted(df.d.droppedCopies, ff[1]);
-           for (let tf = sf; tf + df.e <= ff.length; tf += df.e) this.record(ff, tf)
-         }
-         const tf = this.takes.cameraSets();
-         if (tf.length >= bf.d) {
-           this.counted(df.d.cameraSetsLost, tf[0]);
-           for (let ff = bf.d; ff + bf.g <= tf.length; ff += bf.g) df.n.cameraSet(tf, ff), this.topicOn && (this.tally.cameraSets++, this.outlier(af(tf, ff)))
-         }
+       releaseHold(xx) {
+         null !== xx && xx === this.hold && this.release()
+       }
+       release() {
+         if (null === this.hold) return;
+         const xx = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, xx && this.setGame(void 0)
+       }
+       setSettled(xx) {
+         this.settle = xx, this.update()
```

#### 41. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L343-L344` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L741-L742) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L343-L344)

```diff
-       droppedCopy() {
-         this.counted(df.d.droppedCopies, 1)
+       update() {
+         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Kx.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
```

#### 42. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L346-L350` → after: `L744-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L744-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L744-L765) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L346-L350)

```diff
-       counted(ff, tf) {
-         if (0 === tf) return;
-         if (df.n.change(ff, tf), !this.topicOn) return;
-         const If = this.tally;
-         ff === df.d.droppedCopies ? If.dropped += tf : ff === df.d.stepsLost ? If.lost += tf : If.cameraSetsLost += tf
+     }(rx.g)
+   },
+   42323: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => cx,
+       f: () => Rx,
+       i: () => Tx,
+       k: () => nx,
+       l: () => Px,
+       p: () => Qx,
+       r: () => Dx,
+       v: () => Fx
+     });
+     var Kx = Hx(3148),
+       rx = Hx(5356);
+     const vx = 8388608,
+ ... (6 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L352-L353` → after: `L767-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L767-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L767-L780) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L352-L353)

```diff
-       endTake() {
-         this.takeRecords(), this.takes = null
+     }
+     async function Tx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.F,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return Zx(await px(xx, Ex), "string" === typeof xx ? xx : null, Hx)
+     }
+     async function px(xx, Ex) {
+       if ("string" !== typeof xx) return xx;
+       try {
+         return await Ex(xx)
+       } catch (Hx) {
+         throw new cx("fetch", xx, {
+           cause: Hx
+         })
```

#### 44. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L356` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L783) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L356)

```diff
-     let of = null;
+     let hx = null;
```

#### 45. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L359-L360` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L786) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L359-L360)

```diff
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       return of ??= new Xf, of.start(ff, tf), of.record
+       hx = xx
```

#### 46. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L363` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L830) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L363)

```diff
-     function wf() {
+     function Rx(xx) {
```

#### 47. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L365` → after: `L832-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L832-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L832-L836) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L365)

```diff
-       null === (ff = of) || void 0 === ff || ff.endTake()
+       if (jx = xx, null !== xx) {
+         null === (Ex = xx.Y_) || void 0 === Ex || Ex.call(xx, bx);
+         for (const [Ex, Hx] of Yx) tx(xx, Ex, Hx);
+         Yx.clear()
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L368-L370` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L839-L840) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L368-L370)

```diff
-     function Uf() {
-       var ff;
-       null === (ff = of) || void 0 === ff || ff.droppedCopy()
+     function tx(xx, Ex, Hx) {
+       dx.has(Ex) && void 0 !== xx.A_ ? xx.A_(Ex, Hx) : xx.S_(Ex, Hx)
```

#### 49. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L372` → after: `L842-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L842-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L842-L931) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L372)

```diff
-     async function Jf(ff) {
+ 
+     function Ax(xx, Ex) {
+       jx ? tx(jx, xx, Ex) : Yx.set(xx, Ex)
+     }
+ 
+     function bx(xx) {
+       const Ex = dx.get(xx);
+       void 0 === Ex || Ex.decoding || (Ex.decoding = !0, Zx(Ex.bytes, Ex.url, Ex.orientation).then((Hx => {
+         Ex.decoding = !1, dx.get(xx) === Ex ? (Ex.failures = 0, Ax(xx, Hx)) : Hx.close()
+       }), (Hx => {
+         Ex.decoding = !1, Ex.failures++, 1 === Ex.failures && console.warn(`shellImages: decoding image ${xx} again failed; trying again until it decodes`, Hx), setTimeout((() => {
+           bx(xx)
+         }), Math.min(ox * 2 ** (Ex.failures - 1), fx))
+       })))
+     }
+ 
+ ... (74 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L374-L382` → after: `L933-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L933-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/282.js#L933-L937) · [Before (L374-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/282.js#L374-L382)

```diff
-       null === (tf = of) || void 0 === tf || tf.takeRecords();
-       const {
-         clientHintsRead: bf,
-         debugDeviceLines: ef
-       } = await If.e(39).then((() => If(37085)));
-       await bf, df.n.save({
-         ...ff,
-         device: ef()
-       })
+       const Hx = ux.get(xx);
+       void 0 !== Hx && (ux.delete(xx), Gx.get(Hx.key) === Hx && Gx.delete(Hx.key)), dx.delete(xx);
+       const Kx = Yx.get(xx);
+       if (Kx) return Kx.close(), void Yx.delete(xx);
+       null === (Ex = jx) || void 0 === Ex || Ex.b_(xx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/283.js#L4-L46) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/283.js#L4)

```diff
-   40092: (ff, tf, If) => {
+   39798: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       rasterNametag: () => Bx
+     });
+     var Kx = Hx(39806),
+       rx = Hx(39810),
+       vx = Hx(39893);
+     async function Bx(xx) {
+       var Ex;
+       await vx.j.load();
+       const Hx = {
+           name: xx.name,
+           info: null,
+           colour: null !== (Ex = xx.nameColour) && void 0 !== Ex ? Ex : "default",
+           ranks: xx.ranks,
+           effects: [],
+ ... (27 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L6-L13` → after: `L48-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L48-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/283.js#L48-L55) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/283.js#L6-L13)

```diff
-       showInterestPopup: () => af
-     });
-     If(6378);
-     var bf = If(77),
-       ef = If(1641),
-       Lf = If(6386),
-       nf = If(6041),
-       Ef = If(1474);
+       d: () => rx,
+       h: () => Kx
+     })
+   },
+   39904: (xx, Ex, Hx) => {
+     function Kx() {
+       return Hx(39909)
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L16-L32` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/283.js#L58) · [Before (L16-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/283.js#L16-L32)

```diff
-       const ff = {
-         saved: !1
-       };
-       return ef.NotificationProvider.showCustomPopup({
-         body: tf => (0, Ef.jsx)(df, {
-           onSave: If => {
-             ff.saved = !0, (0, nf.j)(If), tf()
-           },
-           onSkip: tf
-         }),
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           ff.saved || (0, nf.n)("popup")
-         }
- ... (1 more removed lines; see GitHub link above)
+       return Hx(39915)
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L36-L46` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/283.js#L62) · [Before (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/283.js#L36-L46)

```diff
-       let {
-         onSave: tf,
-         onSkip: If
-       } = ff;
-       return (0, bf.useEffect)((() => {
-         (0, nf.i)()
-       }), []), (0, Ef.jsx)(Lf.d, {
-         onSave: tf,
-         onSkip: If,
-         padDefaultFocus: !0
-       })
+       return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L14` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L4-L8) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L4-L14)

```diff
-   40113: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Dt,
-       i: () => Ot,
-       k: () => Ct,
-       o: () => ut,
-       q: () => wt,
-       u: () => ot,
-       w: () => kt,
-       z: () => Xt,
-       D: () => Jt
+   42630: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       openMobLineupPreview: () => mx,
+       openMobPreview: () => ex,
+       openPetPreview: () => Lx
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L16-L147` → after: `L10-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L10-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L10-L29) · [Before (L16-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L16-L147)

```diff
-     const bf = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       ef = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       Lf = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       nf = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       Ef = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       af = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       df = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       sf = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       Df = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       zf = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       uf = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       Xf = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       of = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       Cf = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       wf = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       Uf = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (116 more removed lines; see GitHub link above)
+     var Kx = Hx(41346),
+       rx = Hx(41626),
+       vx = Hx(42637),
+       Bx = Hx(41937),
+       ox = Hx(41945),
+       fx = Hx(41821),
+       cx = Hx(42647),
+       Tx = Hx(43533),
+       px = Hx(43541),
+       hx = Hx(40411),
+       Px = Hx(42656),
+       Zx = Hx(42670),
+       jx = Hx(42688),
+       Yx = Hx(42694),
+       Sx = Hx(42829),
+       dx = Hx(42711),
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L149-L152` → after: `L31-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L31-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L31-L52) · [Before (L149-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L149-L152)

```diff
-     function zt(ff) {
-       const tf = st.get(ff);
-       if (void 0 === tf) throw new Error(`Invalid sound name ${ff} (not in any sound group)`);
-       return tf
+     function tx(xx, Ex) {
+       const Hx = function(xx) {
+         return xx.flatMap((xx => {
+           var Ex;
+           let [Hx, Kx] = xx;
+           const rx = void 0 === Kx || null === (Ex = (0, ax.m)(Hx, Kx)) || void 0 === Ex ? void 0 : Ex.attachments;
+           return null !== rx && void 0 !== rx ? rx : []
+         }))
+       }(Ex).map((Ex => function(xx, Ex) {
+         const {
+           modelGlb: Hx,
+           texture: Kx
+         } = Ex, rx = (0, Sx.d)(Ex), vx = `${(0,dx.i)(Hx,Kx)}|${rx.keepTransforms}`;
+         let Bx = Rx.get(vx);
+         return Bx || (Bx = (0, ux.g)(xx, Hx, Kx, rx).then(ux.k, (xx => {
+           throw Rx.delete(vx), xx
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L155-L156` → after: `L67-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L67-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L67-L87) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L155-L156)

```diff
-     function ut(ff) {
-       return zt(ff).group
+     function Ix() {
+       if (null !== qx) return qx;
+       const xx = document.createElement("canvas");
+       xx.classList.add("MobPreviewCanvas");
+       const Ex = new Kx.d(xx, !0, {
+         preserveDrawingBuffer: !0
+       });
+       Ex.uC = (0, Gx.e)().Op.engine.uC;
+       const Hx = new rx.c(Ex);
+       Hx.clearColor = new Bx.h(0, 0, 0, 0), Hx.ambientColor = new Bx.e(1, 1, 1);
+       const cx = new vx.e("sh", Math.PI / 2, Math.PI / 2, 1, ox.l.Zero(), Hx),
+         Tx = new fx.b("light", new ox.l(-.1, 1, -.3), Hx);
+       return Tx.diffuse = new Bx.e(1, 1, 1), Tx.specular = new Bx.e(1, 1, 1), Tx.groundColor = new Bx.e(.5, .5, .5), Hx.onBeforeCameraRenderObservable.add((() => {
+         const xx = (0, Gx.e)();
+         xx.Wp && xx.Op.YC.flushWithoutCulling()
+       })), qx = {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L160` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L91-L93) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L160)

```diff
-       return zt(ff).file
+       return gx[xx] ??= (0, Yx.l)(xx, Ix().xx, !0).catch((Ex => {
+         throw delete gx[xx], Ex
+       })), gx[xx]
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L164` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L97-L100) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L164)

```diff
-       return st.has(ff)
+       let Ex = Vx.get(xx);
+       return Ex || (Ex = nx.v[xx].loadModel(Ix().xx, !1).then((xx => (xx.JQ(!1), xx)), (Ex => {
+         throw Vx.delete(xx), Ex
+       })), Vx.set(xx, Ex)), Ex
```
