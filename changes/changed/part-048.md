# Changed — Bundle Modifications Report (Part 048 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `48 / 117` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 047](part-047.md) · [Part 049 →](part-049.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 54. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L611-L626` → after: `L705-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L705-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L705-L732) · [Before (L611-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L611-L626)

```diff
-       placedBy(ff) {
-         var tf;
-         return (null === (tf = bf.i[ff]) || void 0 === tf ? void 0 : tf.meta.rootName) === Lf.e ? Lf.h : null
-       }
-       shape(ff, tf, If, ef, Ef, df) {
-         var sf, Df, zf;
-         const uf = null !== (sf = null === (Df = bf.i[Ef]) || void 0 === Df ? void 0 : Df.name) && void 0 !== sf ? sf : "",
-           Xf = df || uf !== Lf.h ? null !== (zf = (0, nf.A)(uf)) && void 0 !== zf ? zf : "water" : function(ff, tf, If, bf) {
-             return Cf.some(((ef, Lf) => {
-               let [Ef, df, sf] = ef;
-               const Df = Uf(ff(tf + Ef, If + df, bf + sf), "cryo");
-               return null !== Df && "port" !== Df.kind && (0, nf.D)(af, Df, wf[Lf])
-             })) ? "cryo" : "water"
-           }(ff, tf, If, ef),
-           of = function(ff, tf, If, bf) {
-             let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
+     }
+     class hx {
+       constructor(xx, Ex) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = xx => (0, vx.g)(xx) || null !== this.shown.getAchievementSet(xx), this.isKeyShown = xx => {
+           var Ex;
+           const Hx = null === (Ex = (0, vx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope;
+           return void 0 !== Hx && ((0, vx.g)(Hx) || null !== this.shown.getDefinition(xx))
+         }, this.isCounterShown = xx => {
+           const Ex = (0, vx.i)(xx);
+           if (!Ex) return !1;
+           if ((0, vx.g)(Ex.scope)) return !0;
+           const Hx = this.shown.getAchievementSet(Ex.scope);
+           return null !== Hx && Object.hasOwn(Hx.counters, Ex.name)
+         };
+         const Hx = xx.sets.filter((Hx => Hx !== xx.globalSet && (0, rx.j)(Ex, Hx.scope))).map(px),
+           Kx = function(xx, Ex) {
+ ... (12 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L628-L638` → after: `L734-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L734-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L734-L752) · [Before (L628-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L628-L638)

```diff
-             return Cf.forEach(((Ef, df) => {
-               let [sf, Df, zf] = Ef;
-               const uf = Uf(ff(tf + sf, If + Df, bf + zf), ef);
-               uf && (0, nf.D)(af, uf, wf[df]) && (Lf |= 1 << df)
-             })), Lf
-           }(ff, tf, If, ef, Xf),
-           Jf = df ? function(ff) {
-             var tf;
-             return !0 === (null === (tf = Of(ff)) || void 0 === tf ? void 0 : tf.full)
-           }(uf) : Kf(ff, tf, If, ef, Xf, of);
-         return (0, bf.l)((0, Lf.p)(Xf, of, Jf))
+             for (; hx < vx.length && vx[hx].target <= px;) px += (0, ox._)(xx.achievements[vx[hx].id]), hx++;
+             if (rx.push(...vx.slice(hx).map((xx => xx.id))), 0 === rx.length) return xx;
+             const Px = {
+               ...xx.achievements
+             };
+             for (const ox of rx) delete Px[ox];
+             return {
+               ...xx,
+               achievements: Px
+             }
+           }(px(xx.globalSet), Hx),
+           hx = [Kx, ...Hx],
+           Px = hx.length === xx.sets.length && hx.every((Ex => xx.sets.includes(Ex)));
+         this.shown = Px ? xx : new Bx.b(hx), this.scopes = hx.map((xx => {
+           let {
+             scope: Ex
+ ... (3 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L642` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L766) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L642)

```diff
-   43089: (ff, tf, If) => {
+   42492: (xx, Ex, Hx) => {
```

#### 57. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L644-L645` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L768) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L644-L645)

```diff
-       c: () => bf,
-       e: () => Lf
+       b: () => ox
```

#### 58. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L647-L666` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L770-L771) · [Before (L647-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L647-L666)

```diff
-     const bf = ["Chest", "Loot Chest", "Moonstone Chest"],
-       ef = [{
-         name: "Workbench",
-         exactMatch: !0
-       }, {
-         name: "Furnace",
-         exactMatch: !0
-       }, {
-         name: "Artisan Bench",
-         exactMatch: !0
-       }, {
-         name: "Potion Table",
-         exactMatch: !0
-       }, {
-         name: "Salvaging Table",
-         exactMatch: !0
- ... (4 more removed lines; see GitHub link above)
+     var Kx = Hx(4199),
+       rx = Hx(4202);
```

#### 59. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L668-L669` → after: `L773-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L773-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/318.js#L773-L789) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/318.js#L668-L669)

```diff
-     function Lf(ff) {
-       return ef.find((tf => tf.exactMatch ? ff === tf.name : ff.includes(tf.name)))
+     function vx(xx, Ex) {
+       var Hx, vx;
+       const Bx = (0, Kx.i)(Ex),
+         ox = Bx && xx.getAchievementSet(Bx.scope),
+         fx = null === (Hx = xx.getDefinition(Ex)) || void 0 === Hx || null === (vx = Hx.progress) || void 0 === vx ? void 0 : vx.counter;
+       return ox && void 0 !== fx ? (0, rx.W)(ox, fx).map((xx => (0, Kx.f)(ox.scope, xx))) : []
+     }
+ 
+     function Bx(xx, Ex, Hx) {
+       const Kx = xx.indexOf(Ex);
+       return Kx >= 0 && Kx < xx.indexOf(Hx) ? Hx : Ex
+     }
+ 
+     function ox(xx, Ex, Hx) {
+       const Kx = vx(xx, Ex),
+         rx = Hx.map((xx => Bx(Kx, xx, Ex)));
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   43400: (ff, tf, If) => {
+   42505: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L6-L7)

```diff
-       b: () => Tf,
-       d: () => Jf
+       b: () => tE
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L9-L19` → after: `L8-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L8-L84) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L9-L19)

```diff
-     var bf = If(41363),
-       ef = If(41365),
-       Lf = If(41167),
-       nf = If(41332),
-       Ef = If(41360),
-       af = If(41357),
-       df = If(41225),
-       sf = If(41233),
-       Df = If(41446),
-       zf = If(41545),
-       uf = If(41414);
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(40228),
+       ox = Hx(1391),
+       fx = Hx(1700),
+       cx = Hx(6476),
+       Tx = Hx(42513),
+       px = Hx(40215),
+       hx = Hx(40225),
+       Px = Hx(1482);
+ 
+     function Zx(xx) {
+       let {
+         badge: Ex,
+         rarities: Hx,
+ ... (61 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L22-L30` → after: `L87-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L87-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L87-L121) · [Before (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L22-L30)

```diff
-       let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const bf = tf.width,
-         ef = tf.height;
-       if (ff instanceof Float32Array) {
-         let tf = ff.byteLength / ff.BYTES_PER_ELEMENT;
-         const If = new Uint8Array(tf);
-         for (; --tf >= 0;) {
-           let bf = ff[tf];
-           bf < 0 ? bf = 0 : bf > 1 && (bf = 1), If[tf] = 255 * bf
+       return null !== Ex && xx.achName.toLowerCase() === Ex.toLowerCase()
+     }
+     var tx = Hx(5087),
+       Ax = Hx(4567),
+       bx = Hx(1326),
+       Qx = Hx(2011),
+       nx = Hx(42537);
+ 
+     function wx(xx) {
+       let {
+         friends: Ex,
+         achievementKey: Hx,
+         companion: rx
+       } = xx;
+       const {
+         t: Bx,
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L32-L36` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L123) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L32-L36)

```diff
-         ff = If
-       }
-       const Lf = document.createElement("canvas");
-       Lf.width = bf, Lf.height = ef;
-       const nf = Lf.getContext("2d");
+       }(Ex, Hx, rx);
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L38-L45` → after: `L125-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L125-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L125-L170) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L38-L45)

```diff
-       const Ef = nf.createImageData(bf, ef);
-       if (Ef.data.set(ff), nf.putImageData(Ef, 0, 0), If) {
-         const ff = document.createElement("canvas");
-         ff.width = bf, ff.height = ef;
-         const tf = ff.getContext("2d");
-         return tf ? (tf.translate(0, ef), tf.scale(1, -1), tf.drawImage(Lf, 0, 0), ff.toDataURL("image/png")) : null
-       }
-       return Lf.toDataURL("image/png")
+       const dx = (null === px || void 0 === px ? void 0 : px.key) === Hx ? function(xx, Ex) {
+           return xx.filter((xx => !Rx(xx, Ex)))
+         }(px.friends, rx) : null,
+         Gx = dx && dx.length > 0 ? dx : null,
+         tx = null !== Gx && void 0 !== Gx ? Gx : Sx.named,
+         Ax = Gx ? 0 : Sx.count - Sx.named.length,
+         wx = Gx ? Gx.length : Sx.count;
+       return (0, Px.jsxs)("div", {
+         className: "AchievementFriendsLine",
+         children: [(0, Px.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, Px.jsx)(fx.c, {
+             name: "user-group"
+           }), Dx(Bx, wx.toLocaleString(cx.code), 1 === wx, Sx.others)]
+         }), tx.length > 0 && (0, Px.jsxs)("span", {
+           className: vx()("AchievementFriendsLineNames", {
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L48-L54` → after: `L173-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L173-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L173-L178) · [Before (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L48-L54)

```diff
-     function of(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const bf = ff.getInternalTexture();
-       if (!bf) return null;
-       const ef = ff._readPixelsSync(tf, If);
-       return ef ? Xf(ef, ff.getSize(), bf.invertY) : null
+     function Dx(xx, Ex, Hx, Kx) {
+       return Kx ? Hx ? xx("achievements:otherFriendsHaveOne") : xx("achievements:otherFriendsHaveMany", {
+         count: Ex
+       }) : Hx ? xx("achievements:friendsHaveOne") : xx("achievements:friendsHaveMany", {
+         count: Ex
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L56-L62` → after: `L180-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L180-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L180-L217) · [Before (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L56-L62)

```diff
-     async function Cf(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const bf = ff.getInternalTexture();
-       if (!bf) return null;
-       const ef = await ff.readPixels(tf, If);
-       return ef ? Xf(ef, ff.getSize(), bf.invertY) : null
+ 
+     function Fx(xx) {
+       let {
+         friend: Ex
+       } = xx;
+       const Hx = (0, Kx.useRef)(null);
+       return (0, Kx.useEffect)((() => () => {
+         Ax.c.release(Hx)
+       }), []), (0, Px.jsx)("button", {
+         ref: Hx,
+         type: "button",
+         className: "AchievementFriendName",
+         [Ax.g]: !0,
+         onClick: () => {
+           const xx = (0, tx.c)(Ex.achName);
+           Ax.c.toggle(Hx, {
+ ... (22 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L64-L66` → after: `L219-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L219-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L219-L241) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L64-L66)

```diff
-     var wf = If(41766),
-       Uf = If(41379);
-     let Jf = (() => {
+     var qx = Hx(42541),
+       gx = Hx(42549),
+       Vx = Hx(42558),
+       Ix = Hx(42560),
+       lx = Hx(1475);
+ 
+     function yx(xx) {
+       let {
+         badge: Ex,
+         snapshot: Hx,
+         context: rx,
+         shownKey: Bx,
+         onShowTier: Zx,
+         onClose: Yx,
+         nowMs: Gx
+       } = xx;
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L68-L150` → after: `L243-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L243-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L243-L334) · [Before (L68-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L68-L150)

```diff
-         let tf, If, Xf, Jf, rf, Tf, Of, kf, Kf, lf, Bf, Qf, Yf, Af = Ef.d,
-           Sf = [],
-           Vf = [],
-           jf = [],
-           Rf = [],
-           Pf = [],
-           yf = [],
-           mf = [],
-           hf = [],
-           vf = [],
-           Nf = [],
-           Gf = [],
-           Zf = [],
-           xf = [],
-           Mf = [],
-           Wf = [],
- ... (67 more removed lines; see GitHub link above)
+         null === Bx || ex.current || (null === (xx = Vx.current) || void 0 === xx || xx.focus());
+         ex.current = !1
+       }), [Bx]), (0, Px.jsxs)(lx.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         ref: gx,
+         className: vx()("AchievementCabinetDetail", (0, dx.f)(Rx.difficulty), {
+           MoreBelow: yx
+         }),
+         children: [(0, Px.jsx)(jx.W, {
+           className: "AchievementCabinetDetailClose",
+           ariaLabel: ux("notifications:close"),
+           onClick: Yx,
+           children: (0, Px.jsx)(fx.c, {
+             name: "xmark"
+ ... (76 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L152-L157` → after: `L336-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L336-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L336-L577) · [Before (L152-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L152-L157)

```diff
-             else if (kf && kf.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = lf, this._delayedOnError = Bf;
-             else {
-               try {
-                 this._texture = Kf.createTexture(this.url, Ef, this._invertY, kf, af, lf, Bf, this._buffer, void 0, this._format, this._forcedExtension, of, Cf, Uf, rf)
-               } catch (Qf) {
-                 throw Bf("error loading", Qf), Qf
+             })
+           }, xx.key)))
+         })]
+       })
+     }
+ 
+     function Ux(xx) {
+       let {
+         view: Ex
+       } = xx;
+       const {
+         t: Hx,
+         selectedLanguage: Kx
+       } = (0, ox.J)();
+       return null !== Ex.unlockedAt ? (0, Px.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+ ... (226 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L159` → after: `L579-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L579-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L579-L825) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L159)

```diff
-               uf && (this._buffer = null)
+             }, xx.scope)
+           })), Tx.length > 0 && (0, Px.jsx)(zx, {
+             name: fx("achievements:creatorGames"),
+             count: fx("achievements:creatorUnlockedCount", {
+               count: Tx.reduce(((xx, Ex) => xx + Ex.unlocked), 0)
+             }),
+             mastered: !1,
+             onClick: Bx
+           })]
+         }), Yx && (0, Px.jsx)(ix, {
+           direction: 1,
+           onClick: Sx
+         })]
+       })
+     }
+ 
+ ... (231 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L162-L208` → after: `L832-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L832-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L832-L852) · [Before (L162-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L162-L208)

```diff
-           updateURL(ff) {
-             let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               If = arguments.length > 2 ? arguments[2] : void 0,
-               bf = arguments.length > 3 ? arguments[3] : void 0;
-             this.url && (this.releaseInternalTexture(), this.pW().markAllMaterialsAsDirty(1, (ff => ff.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ff), this.url = ff, this._buffer = tf, this._forcedExtension = bf, this.delayLoadState = 4;
-             const ef = this._delayedOnLoad;
-             this._delayedOnLoad = () => {
-               ef ? ef() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), If && If()
-             }, this.delayLoad()
-           }
-           delayLoad() {
-             if (4 !== this.delayLoadState) return;
-             const ff = this.pW();
-             if (!ff) return;
-             let tf = this.url;
-             !tf && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (tf = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(tf, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
- ... (31 more removed lines; see GitHub link above)
+         },
+         Rx = xx => {
+           const Ex = function(xx, Ex) {
+             switch (Ex.type) {
+               case "press": {
+                 if ("idle" !== xx.phase) return fE(xx, oE);
+                 const {
+                   pointerId: Hx,
+                   x: Kx,
+                   y: rx
+                 } = Ex;
+                 return fE({
+                   phase: "pending",
+                   pointerId: Hx,
+                   startX: Kx,
+                   startY: rx,
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L210-L211` → after: `L854-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L854-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L854-L901) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L210-L211)

```diff
-               default:
-                 nf.e.IdentityToRef(this._cachedReflectionTextureMatrix)
+               case "pointerDown":
+                 return "idle" === xx.phase || Ex.pointerId === xx.pointerId ? fE(xx, oE) : cE(xx);
+               case "move": {
+                 if ("idle" === xx.phase || Ex.pointerId !== xx.pointerId) return fE(xx, oE);
+                 const {
+                   x: Hx,
+                   y: Kx
+                 } = Ex;
+                 if ("pending" === xx.phase) return TE(xx, Hx, Kx) ? cE(xx) : fE({
+                   ...xx,
+                   x: Hx,
+                   y: Kx
+                 }, oE);
+                 const rx = xx.moved || TE(xx, Hx, Kx);
+                 return fE({
+                   ...xx,
+ ... (32 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L213-L243` → after: `L903-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L903-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L903-L1009) · [Before (L213-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L213-L243)

```diff
-             return If && tf.markAllMaterialsAsDirty(1, (ff => ff.hasTexture(this))), this._cachedReflectionTextureMatrix
-           }
-           clone() {
-             const tf = {
-               noMipmap: this._noMipmap,
-               invertY: this._invertY,
-               samplingMode: this.samplingMode,
-               onLoad: void 0,
-               onError: void 0,
-               buffer: this._texture ? this._texture._buffer : void 0,
-               deleteBuffer: this._deleteBuffer,
-               format: this.textureFormat,
-               mimeType: this.mimeType,
-               loaderOptions: this._loaderOptions,
-               creationFlags: this._creationFlags,
-               useSRGBBuffer: this._useSRGBBuffer
- ... (15 more removed lines; see GitHub link above)
+           }(fx, xx);
+           fx = Ex.state, ax(Ex.effect)
+         },
+         {
+           signal: tx
+         } = jx;
+       return window.addEventListener("pointerdown", (xx => {
+         Rx({
+           type: "pointerDown",
+           pointerId: xx.pointerId
+         })
+       }), {
+         capture: !0,
+         signal: tx
+       }), window.addEventListener("pointermove", (xx => {
+         Rx({
+ ... (91 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L245-L246` → after: `L1011-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1011-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L1011-L1071) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L245-L246)

```diff
-           getClassName() {
-             return "Texture"
+         }), [xx]);
+         const ox = (0, Kx.useCallback)((xx => {
+             var Ex;
+             null !== (Ex = rx.current) && void 0 !== Ex && Ex.dragging() && xx.cancelable && xx.preventDefault()
+           }), []),
+           fx = (0, Kx.useCallback)((xx => {
+             null === xx || void 0 === xx || xx.addEventListener("touchmove", ox, {
+               passive: !1
+             })
+           }), [ox]);
+         return {
+           press: (Ex, Kx, vx) => {
+             if (!Ex.isPrimary || null !== rx.current) return;
+             if (Bx.current.swiped && performance.now() - Bx.current.lastScrollAt < ZE) return;
+             const fx = SE(Ex, Kx, vx, xx.current, ox, (() => Hx.current), (() => {
+               rx.current === fx && (rx.current = null)
+ ... (45 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L248-L249` → after: `L1073-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1073-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L1073-L1112) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L248-L249)

```diff
-           dispose() {
-             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
+         }),
+         Sx = xx => ({
+           ref: hx.scrollBlocker,
+           draggable: fx,
+           onPointerDown: Ex => {
+             cx("mouse" === Ex.pointerType), "mouse" !== Ex.pointerType && hx.press(Ex.nativeEvent, Ex.currentTarget, xx)
+           },
+           onDragStart: Ex => {
+             ! function(xx) {
+               xx.dataTransfer.effectAllowed = "move", xx.dataTransfer.setData("text/plain", "")
+             }(Ex), clearTimeout(Tx.current), Tx.current = setTimeout((() => {
+               vx(xx)
+             }))
+           },
+           onDragEnd: px
+         });
+ ... (24 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L251-L336` → after: `L1114-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1114-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L1114-L1154) · [Before (L251-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L251-L336)

```diff
-           static Parse(tf, If, bf) {
-             if (tf.customType) {
-               const ff = Df.b.Instantiate(tf.customType).Parse(tf, If, bf);
-               return tf.samplingMode && ff.updateSamplingMode && ff._samplingMode && ff._samplingMode !== tf.samplingMode && ff.updateSamplingMode(tf.samplingMode), ff
-             }
-             if (tf.isCube && !tf.isRenderTarget) return ff._CubeTextureParser(tf, If, bf);
-             const ef = void 0 !== tf.internalTextureUniqueId;
-             if (!tf.name && !tf.isRenderTarget && !ef) return null;
-             let Lf;
-             if (ef) {
-               const ff = If.mC().getLoadedTexturesCache();
-               for (const If of ff)
-                 if (If.uniqueId === tf.internalTextureUniqueId) {
-                   Lf = If;
-                   break
-                 }
- ... (70 more removed lines; see GitHub link above)
+         },
+         off: () => null === Ex ? {} : Yx("off")
+       }
+     }
+     const GE = "(max-width: 600px)",
+       uE = .6,
+       aE = 120;
+ 
+     function RE(xx, Ex) {
+       return Ex.offsetHeight + (parseFloat(getComputedStyle(xx).rowGap) || 0)
+     }
+ 
+     function tE(xx) {
+       let {
+         snapshot: Ex,
+         context: Hx,
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L338-L340` → after: `L1156-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1156-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L1156-L1169) · [Before (L338-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L338-L340)

```diff
-           static CreateFromBase64String(tf, If, bf, ef, Lf) {
-             let nf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ff.TRILINEAR_SAMPLINGMODE;
-             return new ff("data:" + If, bf, ef, Lf, nf, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, tf, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
+         }), [Bx, ox, fx, vx]);
+         const Tx = (0, Kx.useRef)(null);
+         return (0, Kx.useLayoutEffect)((() => {
+           if (null === Hx) return;
+           const xx = Tx.current;
+           if (Tx.current = vx, !1 !== xx || !vx) return;
+           const Ex = ox.current,
+             Kx = fx.current,
+             rx = cx.current,
+             Bx = null === rx || void 0 === rx ? void 0 : rx.querySelector(".AchievementCabinetBadge.Picked");
+           if (Ex && Kx && rx && Bx) {
+             const xx = Bx.getBoundingClientRect(),
+               Hx = rx.getBoundingClientRect().top - xx.top;
+             Hx > 0 && Hx < RE(Ex, Kx) + xx.height && (rx.scrollTop -= Hx)
```

#### 20. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L342-L352` → after: `L1171-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1171-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L1171-L1284) · [Before (L342-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L342-L352)

```diff
-           static LoadFromDataString(tf, If, bf) {
-             let ef = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               Lf = arguments.length > 4 ? arguments[4] : void 0,
-               nf = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-               Ef = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ff.TRILINEAR_SAMPLINGMODE,
-               af = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-               df = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-               sf = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
-               Df = arguments.length > 10 ? arguments[10] : void 0,
-               zf = arguments.length > 11 ? arguments[11] : void 0;
-             return "data:" !== tf.substring(0, 5) && (tf = "data:" + tf), new ff(tf, bf, Lf, nf, Ef, af, df, If, ef, sf, void 0, void 0, Df, zf)
+         }), [ox, fx, cx, vx, Hx]), vx
+       }({
+         cabinet: Ax,
+         column: Rx,
+         showcase: tx,
+         shelves: ax
+       }, wx && Ex.showcase.length > 0), Fx = (0, Kx.useMemo)((() => (0, qx.g)(Ex, bx)), [Ex, bx]), {
+         after: Xx
+       } = (0, cx.h)(ax, "y", `${nx}|${Dx}|${Fx.length>0}`), {
+         saveShowcase: Vx
+       } = Hx, Ix = (0, gx.e)(), Ux = dE(Ex.showcase, Vx && !Ix ? xx => {
+         Vx(xx).catch((xx => {
+           console.warn("Couldn't save the achievement showcase", xx)
+         }))
+       } : null, ax), kx = (0, Kx.useMemo)((() => Qx.map((xx => ({
+         set: xx,
+ ... (98 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L354-L441` → after: `L1286-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1286-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L1286-L1369) · [Before (L354-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L354-L441)

```diff
-         }, (() => {
-           const Lf = "function" === typeof Symbol && Symbol.metadata ? Object.create(Af[Symbol.metadata] ?? null) : void 0;
-           tf = [(0, ef.J)()], If = [(0, ef.J)()], Xf = [(0, ef.J)()], Jf = [(0, ef.J)()], rf = [(0, ef.J)()], Tf = [(0, ef.J)()], Of = [(0, ef.J)()], kf = [(0, ef.J)()], Kf = [(0, ef.J)()], lf = [(0, ef.J)()], Bf = [(0, ef.J)()], Qf = [(0, ef.J)()], Yf = [(0, ef.J)()], (0, bf.j)( … [truncated]
-             kind: "getter",
-             name: "isBlocking",
-             static: !1,
-             private: !1,
-             access: {
-               has: ff => "isBlocking" in ff,
-               get: ff => ff.isBlocking
-             },
-             metadata: Lf
-           }, null, Sf), (0, bf.j)(null, null, tf, {
-             kind: "field",
-             name: "url",
-             static: !1,
- ... (72 more removed lines; see GitHub link above)
+         }), (0, Px.jsxs)("div", {
+           className: "AchievementCabinetPanes",
+           children: [(0, Px.jsxs)("div", {
+             ...Ux.off(),
+             ref: Rx,
+             className: "AchievementCabinetShelvesColumn",
+             children: [Dx && KE, (0, Px.jsxs)("div", {
+               ref: ax,
+               className: vx()("AchievementCabinetShelves", {
+                 MoreBelow: Xx
+               }),
+               children: [!Dx && KE, kx.map((xx => {
+                 let {
+                   set: Kx,
+                   badges: rx,
+                   mastered: vx,
+ ... (68 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L443-L493` → after: `L1371-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L1371-L1372) · [Before (L443-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L443-L493)

```diff
-             metadata: Lf
-           }, Zf, xf), (0, bf.j)(null, null, Of, {
-             kind: "field",
-             name: "vAng",
-             static: !1,
-             private: !1,
-             access: {
-               has: ff => "vAng" in ff,
-               get: ff => ff.vAng,
-               set: (ff, tf) => {
-                 ff.vAng = tf
-               }
-             },
-             metadata: Lf
-           }, Mf, Wf), (0, bf.j)(null, null, kf, {
-             kind: "field",
- ... (35 more removed lines; see GitHub link above)
+             onClose: () => {
+               Nx(!1)
```

#### 23. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L495-L518` → after: `L1374-L1647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1374-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L1374-L1647) · [Before (L495-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L495-L518)

```diff
-             metadata: Lf
-           }, Hf, ft), (0, bf.j)(null, null, Bf, {
-             kind: "field",
-             name: "wRotationCenter",
-             static: !1,
-             private: !1,
-             access: {
-               has: ff => "wRotationCenter" in ff,
-               get: ff => ff.wRotationCenter,
-               set: (ff, tf) => {
-                 ff.wRotationCenter = tf
-               }
-             },
-             metadata: Lf
-           }, tt, It), (0, bf.j)(null, null, Qf, {
-             kind: "field",
- ... (8 more removed lines; see GitHub link above)
+             nowMs: bx
+           }, EE.key)]
+         })]
+       })
+     }
+   },
+   42520: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => px,
+       g: () => Tx,
+       j: () => cx
+     });
+     var Kx = Hx(76),
+       rx = Hx(1391),
+       vx = Hx(1772),
+       Bx = Hx(42513),
+ ... (258 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L521-L536` → after: `L1675-L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1675-L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L1675-L1816) · [Before (L521-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L521-L536)

```diff
-             metadata: Lf
-           }, bt, et), Lf && Object.defineProperty(ff, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Lf
-           })
-         })(), ff.SerializeBuffers = !0, ff.ForceSerializeBuffers = !1, ff.OnTextureLoadErrorObservable = new Lf.e, ff._SerializeInternalTextureUniqueId = !1, ff._CubeTextureParser = (ff, tf, If) => {
-           throw (0, df.h)("CubeTexture")
-         }, ff._CreateMirror = (ff, tf, If, bf) => {
-           throw (0, df.h)("MirrorTexture")
-         }, ff._CreateRenderTargetTexture = (ff, tf, If, bf, ef) => {
-           throw (0, df.h)("RenderTargetTexture")
-         }, ff.NEAREST_SAMPLINGMODE = 1, ff.NEAREST_NEAREST_MIPLINEAR = 8, ff.BILINEAR_SAMPLINGMODE = 2, ff.LINEAR_LINEAR_MIPNEAREST = 11, ff.TRILINEAR_SAMPLINGMODE = 3, ff.LINEAR_LINEAR_MIPLINEAR = 3, ff.NEAREST_NEAREST_MIPNEAREST = 4, ff.NEAREST_LINEAR_MIPNEAREST = 5, ff.NEAREST … [truncated]
-       })(),
-       rf = !1;
+             fx = await rx.d.makeSocialApiRequest("/social/claim-achievements", Ex, ox, {
+               retries: 0
+             });
+           if (Hx.push(...fx.achClaimed), fx.achPass) {
+             const {
+               achPassSeasonId: xx,
+               achPassXp: Hx,
+               achPassGainedXp: Kx
+             } = fx.achPass;
+             Bx.c.noteClaimedXp(Ex, xx, Hx, Kx)
+           }
+         }
+       } finally {
+         (0, ox.f)()
+       }
+       return Hx
+ ... (126 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L539` → after: `L1819-L1969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L1819-L1969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/319.js#L1819-L1969) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/319.js#L539)

```diff
-       rf || (rf = !0, (0, af.d)("BABYLON.Texture", Jf), Uf.e._TextureParser = Jf.Parse)
+       const {
+         userContext: xx,
+         isUserContextUpdating: Ex
+       } = (0, vx.c)(), [Hx, fx] = (0, Kx.useState)(null);
+       return (0, Kx.useEffect)((() => {
+         if (Ex) return;
+         let Hx = !0;
+         return fx(null),
+           function(xx, Ex) {
+             var Hx;
+             if ((null === (Hx = ox) || void 0 === Hx ? void 0 : Hx.userContext) === xx && Ex - ox.requestedAtMs < Bx) return ox.response;
+             const Kx = rx.d.makeSocialApiRequest("/social/get-friends-achievements", xx, {}),
+               vx = {
+                 userContext: xx,
+                 response: Kx,
+                 requestedAtMs: Ex
+ ... (135 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/320.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/320.js#L4)

```diff
-   52859: (ff, tf, If) => {
+   42609: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/320.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/320.js#L6)

```diff
-       default: () => bf
+       BloxdInformation: () => Px
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L63` → after: `L8-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/320.js#L8-L151) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/320.js#L8-L63)

```diff
-     const bf = {
-       welcome: If.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: If.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: If.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: If.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: If.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: If.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: If.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: If.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: If.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: If.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: If.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: If.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: If.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: If.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: If.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var Kx = Hx(1391),
+       rx = Hx(76),
+       vx = Hx(113),
+       Bx = Hx(1772),
+       ox = Hx(799),
+       fx = Hx(1700),
+       cx = Hx(1482);
+     const Tx = (0, rx.lazy)((() => Promise.all([Hx.e(163), Hx.e(686)]).then((() => Hx(8941))))),
+       px = (0, rx.lazy)((() => Hx.e(166).then((() => Hx(8955)))));
+ 
+     function hx() {
+       return (0, cx.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, cx.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+ ... (128 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   53250: (ff, tf, If) => {
+   42616: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/321.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/321.js#L6)

```diff
-       default: () => Ft
+       blankPhotoCode: () => fx,
+       reportBlankPhoto: () => cx
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L1232` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/321.js#L9-L24) · [Before (L8-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/321.js#L8-L1232)

```diff
-     var bf = If(53256),
-       ef = If(53297),
-       Lf = If(53304),
-       nf = If(77),
-       Ef = If(88),
-       af = If(53321),
-       df = If(53323),
-       sf = If(6929),
-       Df = If(53332),
-       zf = If(2373),
-       uf = If(53340),
-       Xf = If(53353),
-       of = If.n(Xf),
-       Cf = If(53311),
-       wf = If(53317),
-       Uf = If(1776),
- ... (1209 more removed lines; see GitHub link above)
+     var Kx = Hx(2225),
+       rx = Hx(1520),
+       vx = Hx(113),
+       Bx = Hx(937),
+       ox = Hx(6321);
+ 
+     function fx(xx, Ex, Hx, Kx, rx) {
+       return `${xx}-${Ex}-${null===Hx?"noloss":Hx>=Kx?"loss_photo":`loss_${(0,ox.d)(Kx-Hx)}`}-${rx}`
+     }
+ 
+     function cx(xx, Ex, Hx, ox) {
+       var cx, Tx;
+       const px = (0, vx.getOperatingSystem)(),
+         hx = "ios" === px ? `ios_${(0,Bx.d)()}` : px,
+         Px = fx(null !== (cx = null === (Tx = (0, rx.W)().gameRender()) || void 0 === Tx ? void 0 : Tx.renderer) && void 0 !== cx ? cx : "unknown", hx, ox, Hx, Ex);
+       (0, Kx.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${xx} times on ${(0,vx.getBrowserName)()}, then ${Ex}`), Px)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L4-L12)

```diff
-   53256: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Pt,
-       g: () => Bt,
-       h: () => rt,
-       l: () => af,
-       o: () => yt,
-       p: () => df,
-       q: () => Xt
+   42628: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       LobbyManageView: () => uE
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L14-L47` → after: `L8-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L8-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L8-L52) · [Before (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L14-L47)

```diff
-     var bf = If(53258),
-       ef = If(53267),
-       Lf = If(53282);
-     class nf {
-       constructor(ff, tf, If, bf) {
-         this.state = ff, this.pos = tf, this.explicit = If, this.view = bf, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(ff) {
-         let tf = (0, Lf.mb)(this.state).resolveInner(this.pos, -1);
-         for (; tf && ff.indexOf(tf.name) < 0;) tf = tf.parent;
-         return tf ? {
-           from: tf.from,
-           to: this.pos,
-           text: this.state.sliceDoc(tf.from, this.pos),
-           type: tf.type
-         } : null
- ... (18 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(1811),
+       vx = Hx(40989),
+       Bx = Hx(4049),
+       ox = Hx(4053),
+       fx = Hx(4028),
+       cx = Hx(40522);
+ 
+     function Tx() {
+       const [xx, Ex] = (0, Kx.useState)(new Map);
+       return {
+         get: Ex => xx.get(Ex),
+         hold: (0, Kx.useCallback)(((xx, Hx, Kx) => {
+           Ex((Ex => new Map(Ex).set(xx, Hx))), Kx.then((() => {
+             Ex((Ex => {
+               const Hx = new Map(Ex);
+ ... (29 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L50-L53` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L55-L58) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L50-L53)

```diff
-     function Ef(ff) {
-       let tf = Object.keys(ff).join(""),
-         If = /\w/.test(tf);
-       return If && (tf = tf.replace(/\w/g, "")), `[${If?"\\w":""}${tf.replace(/[^\w\s]/g,"\\$&")}]`
+     function wx(xx, Ex, Hx, Kx, rx) {
+       return rx - Kx < 6e4 ? xx(`${Hx}JustNow`) : xx(Hx, {
+         time: (0, Qx.cb)((0, Px.r)(Ex, Hx), Kx, rx)
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L57-L80` → after: `L65-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L65-L75) · [Before (L57-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L57-L80)

```diff
-       let tf = ff.map((ff => "string" == typeof ff ? {
-           label: ff
-         } : ff)),
-         [If, bf] = tf.every((ff => /^\w+$/.test(ff.label))) ? [/\w*$/, /\w+$/] : function(ff) {
-           let tf = Object.create(null),
-             If = Object.create(null);
-           for (let {
-               label: ef
-             }
-             of ff) {
-             tf[ef[0]] = !0;
-             for (let ff = 1; ff < ef.length; ff++) If[ef[ff]] = !0
-           }
-           let bf = Ef(tf) + Ef(If) + "*$";
-           return [new RegExp("^" + bf), new RegExp(bf)]
-         }(tf);
- ... (8 more removed lines; see GitHub link above)
+       let {
+         status: Ex
+       } = xx;
+       return (0, Xx.jsx)("span", {
+         className: hx()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !Ex.ok
+         }),
+         children: (0, Xx.jsx)(Dx.c, {
+           text: Ex.text
+         })
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L83-L95` → after: `L78-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L78-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L78-L115) · [Before (L83-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L83-L95)

```diff
-     function df(ff, tf) {
-       return If => {
-         for (let tf = (0, Lf.mb)(If.state).resolveInner(If.pos, -1); tf; tf = tf.parent) {
-           if (ff.indexOf(tf.name) > -1) return null;
-           if (tf.type.isTop) break
-         }
-         return tf(If)
-       }
-     }
-     class sf {
-       constructor(ff, tf, If, bf) {
-         this.completion = ff, this.source = tf, this.match = If, this.score = bf
-       }
+     function gx(xx) {
+       let {
+         names: Ex,
+         cap: Hx,
+         filterFrom: rx,
+         moreLabel: vx,
+         reveal: Bx = null,
+         renderRow: ox
+       } = xx;
+       const {
+         t: fx
+       } = (0, Px.J)(), [cx, Tx] = (0, Kx.useState)(!1), [px, hx] = (0, Kx.useState)(""), jx = cx || null !== Bx && Ex.indexOf(Bx) >= Hx, Sx = (jx || Ex.length <= Hx) && null !== rx && Ex.length > rx, dx = px.trim().toLowerCase();
+       let Gx = jx ? Ex : Ex.slice(0, Hx);
+       return Sx && "" !== dx && (Gx = Gx.filter((xx => xx.toLowerCase().includes(dx)))), (0, Xx.jsxs)(Xx.Fragment, {
+         children: [Sx && (0, Xx.jsx)(Fx.b, {
+           className: "LobbyManageFilter",
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L99` → after: `L119-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L119-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L119-L165) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L99)

```diff
-       return ff.selection.main.from
+       let {
+         value: Ex,
+         placeholder: Hx,
+         ariaLabel: rx,
+         maxLength: vx,
+         wide: Bx = !1,
+         onSave: ox
+       } = xx;
+       const fx = (0, Kx.useRef)(null),
+         [cx, Tx] = (0, Kx.useState)(0),
+         px = (0, Kx.useRef)(!0),
+         Px = (0, Kx.useRef)(null),
+         Zx = (0, Kx.useRef)({
+           value: Ex,
+           onSave: ox
+         });
+ ... (31 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L102-L103` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L175-L176) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L102-L103)

```diff
-     function zf(ff, tf) {
-       var If;
+     function yx(xx) {
+       var Ex, Hx, vx;
```

#### 8. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L105-L107` → after: `L178-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L178-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L178-L383) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L105-L107)

```diff
-         source: bf
-       } = ff, ef = tf && "^" != bf[0], Lf = "$" != bf[bf.length - 1];
-       return ef || Lf ? new RegExp(`${ef?"^":""}(?:${bf})${Lf?"$":""}`, null !== (If = ff.flags) && void 0 !== If ? If : ff.ignoreCase ? "i" : "") : ff
+         name: Bx,
+         place: ox,
+         openedIn: fx,
+         isYou: cx,
+         manage: px,
+         hiddenNames: hx,
+         zIndex: jx
+       } = xx;
+       const {
+         t: Yx,
+         selectedLanguage: Sx
+       } = (0, Px.J)(), [dx, Gx] = (0, Kx.useState)(null), {
+         state: Qx
+       } = px, Dx = `player:${Bx}`, Fx = (0, ax.j)(ox, null !== Qx.gamemodes), gx = px.statusOf(Dx), Vx = px.isPending(Dx), yx = Tx(), Ux = Date.now(), kx = xx => {
+         var Ex, Hx;
+         return null !== (Ex = null === (Hx = (xx => Qx.roles.find((Ex => Ex.role === xx)))(xx)) || void 0 === Hx ? void 0 : Hx.label) && void 0 !== Ex ? Ex : xx
+ ... (190 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L109` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L385) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L109)

```diff
-     const uf = bf.c.define();
+     var Ux = Hx(5175);
```

#### 10. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L111` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L387-L388) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L111)

```diff
-     function Xf(ff, tf, If, ef) {
+     function kx(xx) {
+       var Ex, Hx, rx, vx;
```

#### 11. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L113-L132` → after: `L390-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L390-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L390-L510) · [Before (L113-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L113-L132)

```diff
-         main: Lf
-       } = ff.selection, nf = If - Lf.from, Ef = ef - Lf.from;
-       return {
-         ...ff.changeByRange((af => {
-           if (af != Lf && If != ef && ff.sliceDoc(af.from + nf, af.from + Ef) != ff.sliceDoc(If, ef)) return {
-             range: af
-           };
-           let df = ff.toText(tf);
-           return {
-             changes: {
-               from: af.from + nf,
-               to: ef == Lf.from ? af.to : af.from + Ef,
-               insert: df
-             },
-             range: bf.k.cursor(af.from + nf + df.length)
-           }
- ... (4 more removed lines; see GitHub link above)
+         manage: Bx,
+         focusRequest: ox,
+         onFocused: fx
+       } = xx;
+       const {
+         t: cx
+       } = (0, Px.J)(), Tx = (0, Gx.m)("players"), px = (0, Gx.m)("hiddenPlayerNames"), hx = (0, Kx.useRef)(null), {
+         state: jx
+       } = Bx, Sx = null === Tx.localId ? null : null !== (Ex = null === (Hx = Tx.byId[Tx.localId]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : null, [dx] = (0, Kx.useState)((() => (0, ax.u)(jx, Sx))), Rx = (0, ax.n)(dx, jx, Sx), [tx, Ax] = (0, Kx.useState)(!1), b … [truncated]
+       (0, Kx.useEffect)((() => {
+         var xx, Ex;
+         if (null === ox) return;
+         const Hx = null === (xx = hx.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-lobby-manage-row="${CSS.escape(ox.name)}"]`);
+         null === Hx || void 0 === Hx || Hx.scrollIntoView({
+           block: "center"
+         }), null === Hx || void 0 === Hx || null === (Ex = Hx.querySelector(".ProfilePreview")) || void 0 === Ex || Ex.focus({
+ ... (105 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L134` → after: `L512-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L512-L520) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L134)

```diff
-     const of = new WeakMap;
+     var Mx = Hx(6524),
+       Jx = Hx(2003),
+       ex = Hx(40761),
+       mx = Hx(40783),
+       Lx = Hx(40776),
+       Ox = Hx(40770),
+       Wx = Hx(2822),
+       ix = Hx(40791),
+       zx = Hx(40794);
```

#### 13. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L137-L139` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L523-L525) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L137-L139)

```diff
-       if (!Array.isArray(ff)) return ff;
-       let tf = of.get(ff);
-       return tf || of.set(ff, tf = af(ff)), tf
+       const Ex = new Set;
+       for (const Hx of xx) Ex.add(Hx.toLowerCase());
+       return Ex
```

#### 14. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L141-L152` → after: `L527-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L527-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L527-L559) · [Before (L141-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L141-L152)

```diff
-     const wf = bf.F.define(),
-       Uf = bf.F.define();
-     class Jf {
-       constructor(ff) {
-         this.pattern = ff, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
-         for (let tf = 0; tf < ff.length;) {
-           let If = (0, bf.P)(ff, tf),
-             ef = (0, bf.Q)(If);
-           this.chars.push(If);
-           let Lf = ff.slice(tf, tf + ef),
-             nf = Lf.toUpperCase();
-           this.folded.push((0, bf.P)(nf == Lf ? Lf.toLowerCase() : nf, 0)), tf += ef
+ 
+     function Cx(xx) {
+       var Ex, Hx;
+       let {
+         state: rx,
+         lobbyName: vx,
+         listed: Bx,
+         isListed: ox,
+         wG: fx,
+         qD: cx,
+         statusOf: Tx
+       } = xx;
+       const {
+         t: px,
+         selectedLanguage: hx
+       } = (0, Px.J)(), Zx = (0, Jx.j)(), jx = (0, Gx.m)("players"), Sx = null === jx.localId ? null : null !== (Ex = null === (Hx = jx.byId[jx.localId]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : null, dx = (0, Kx.useMemo)((() => (0, Ox.f)(Zx.friends, vx, rx.her … [truncated]
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L154-L178` → after: `L561-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L561-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L561-L578) · [Before (L154-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L154-L178)

```diff
-         this.astral = ff.length != this.chars.length
-       }
-       ret(ff, tf) {
-         return this.score = ff, this.matched = tf, this
-       }
-       match(ff) {
-         if (0 == this.pattern.length) return this.ret(-100, []);
-         if (ff.length < this.pattern.length) return null;
-         let {
-           chars: tf,
-           folded: If,
-           any: ef,
-           precise: Lf,
-           byWord: nf
-         } = this;
-         if (1 == tf.length) {
- ... (9 more removed lines; see GitHub link above)
+       }({
+         refused: rx.refused.map((xx => xx.name)),
+         listed: Bx,
+         here: rx.here.map((xx => xx.name)),
+         friends: dx.flatMap((xx => "here" === xx.place ? [] : [xx.friend.name])),
+         excluded: [...null === Sx ? [] : [Sx], ...[...rx.here, ...rx.away].flatMap((xx => "none" === xx.role || (0, Ox.j)(Bx, xx.name) ? [] : [xx.name]))]
+       }), [Rx] = (0, Kx.useState)(ax), [bx, Qx] = (0, Kx.useState)([]), nx = function(xx, Ex, Hx) {
+         const Kx = Nx(Hx),
+           rx = Nx([...Hx, ...xx.refused, ...xx.listed, ...xx.suggested]),
+           vx = Hx => [...xx[Hx].filter((xx => !Kx.has(xx.toLowerCase()))), ...Ex[Hx].filter((xx => {
+             const Ex = xx.toLowerCase();
+             return !rx.has(Ex) && (rx.add(Ex), !0)
+           }))];
+         return {
+           added: [...Hx],
+           refused: vx("refused"),
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L180-L187` → after: `L580-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L580-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L580-L602) · [Before (L180-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L180-L187)

```diff
-         let Ef = ff.indexOf(this.pattern);
-         if (0 == Ef) return this.ret(ff.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
-         let af = tf.length,
-           df = 0;
-         if (Ef < 0) {
-           for (let Lf = 0, nf = Math.min(ff.length, 200); Lf < nf && df < af;) {
-             let nf = (0, bf.P)(ff, Lf);
-             nf != tf[df] && nf != If[df] || (ef[df++] = Lf), Lf += (0, bf.Q)(nf)
+       }(Rx, ax, bx), Dx = (xx, Ex) => {
+         var Hx, Kx;
+         const vx = xx.toLowerCase(),
+           Bx = ux.get(vx),
+           cx = rx.here.find((xx => xx.name.toLowerCase() === vx)),
+           Px = rx.refused.find((xx => xx.name.toLowerCase() === vx)),
+           Zx = null !== (Hx = null === Tx || void 0 === Tx ? void 0 : Tx(xx)) && void 0 !== Hx ? Hx : null;
+         let jx = null;
+         Zx ? jx = (0, Xx.jsx)(qx, {
+           status: Zx
+         }) : Px ? jx = wx(px, hx.code, "lobbyManage:triedToJoinAgo", Px.at, Date.now()) : Bx && cx ? jx = px("lobbyManage:friendHere") : Bx ? jx = "online" === Bx.place ? px("lobbyManage:friendOnline") : px("lobbyManage:friend") : cx && (jx = px("lobbyManage:hereStatus"));
+         let Yx = null !== (Kx = null === Bx || void 0 === Bx ? void 0 : Bx.friend) && void 0 !== Kx ? Kx : (0, Ax.k)(xx, null);
+         return !Bx && null !== cx && void 0 !== cx && cx.id && (Yx = (0, tx.h)(cx.id, cx.name).playerSocialPreview), (0, Xx.jsx)(ix.d, {
+           playerSocialPreview: Yx,
+           isFriend: void 0 !== Bx,
+           hideFriendBadge: !0,
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L189-L255` → after: `L604-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L604-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L604-L638) · [Before (L189-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L189-L255)

```diff
-           if (df < af) return null
-         }
-         let sf = 0,
-           Df = 0,
-           zf = !1,
-           uf = 0,
-           Xf = -1,
-           of = -1,
-           Cf = /[a-z]/.test(ff),
-           wf = !0;
-         for (let Uf = 0, Jf = Math.min(ff.length, 200), rf = 0; Uf < Jf && Df < af;) {
-           let ef = (0, bf.P)(ff, Uf);
-           Ef < 0 && (sf < af && ef == tf[sf] && (Lf[sf++] = Uf), uf < af && (ef == tf[uf] || ef == If[uf] ? (0 == uf && (Xf = Uf), of = Uf + 1, uf++) : uf = 0));
-           let df, Jf = ef < 255 ? ef >= 48 && ef <= 57 || ef >= 97 && ef <= 122 ? 2 : ef >= 65 && ef <= 90 ? 1 : 0 : (df = (0, bf.bb)(ef)) != df.toLowerCase() ? 1 : df != df.toUpperCase() ? 2 : 0;
-           (!Uf || 1 == Jf && Cf || 0 == rf && 0 != Jf) && (tf[Df] == ef || If[Df] == ef && (zf = !0) ? nf[Df++] = Uf : nf.length && (wf = !1)), rf = Jf, Uf += (0, bf.Q)(ef)
-         }
- ... (51 more removed lines; see GitHub link above)
+         }, vx)
+       }, Fx = [...nx.added, ...nx.refused];
+       return (0, Xx.jsxs)(Ux.e, {
+         className: "LobbyManageBox",
+         children: [(0, Xx.jsx)(Yx.e, {
+           label: px("worldSocial:whitelist"),
+           meta: Bx.length
+         }), (0, Xx.jsx)(zx.b, {
+           label: px("lobbyManage:add"),
+           icon: "user-check",
+           placeholder: px("socialBar:enterPlayerName"),
+           onSubmit: async xx => {
+             const Ex = await cx(xx);
+             return Ex.ok && Qx((Ex => [xx, ...Ex])), Ex
+           }
+         }), Fx.length > 0 && (0, Xx.jsx)("div", {
+ ... (19 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L263-L281` → after: `L642-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L642-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L642-L703) · [Before (L263-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L263-L281)

```diff
-     function kf(ff, tf, If, bf, Lf, nf) {
-       let Ef, af, df = ff.textDirection == ef.d.RTL,
-         sf = df,
-         Df = !1,
-         zf = "top",
-         uf = tf.left - Lf.left,
-         Xf = Lf.right - tf.right,
-         of = bf.right - bf.left,
-         Cf = bf.bottom - bf.top;
-       if (sf && uf < Math.min(of, Xf) ? sf = !1 : !sf && Xf < Math.min(of, uf) && (sf = !0), of <= (sf ? uf : Xf)) Ef = Math.max(Lf.top, Math.min(If.top, Lf.bottom - Cf)) - tf.top, af = Math.min(400, sf ? uf : Xf);
-       else {
-         Df = !0, af = Math.min(400, (df ? tf.right : Lf.right - tf.left) - 30);
-         let ff = Lf.bottom - tf.bottom;
-         ff >= Cf || ff > tf.top ? Ef = If.bottom - tf.top : (zf = "bottom", Ef = tf.bottom - If.top)
-       }
-       return {
- ... (3 more removed lines; see GitHub link above)
+     function sx(xx) {
+       let {
+         manage: Ex,
+         listing: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, Px.J)(), vx = (xx, Hx) => ((0, rx.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: xx
+       }), Ex.send({
+         type: "setListing",
+         field: xx,
+         value: Hx
+       }, `listing:${xx}`)), Bx = xx => {
+         const Hx = Ex.statusOf(`listing:${xx}`);
+ ... (46 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L285-L288` → after: `L706-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L706-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L706-L719) · [Before (L285-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L285-L288)

```diff
-     function lf(ff, tf, If) {
-       if (ff <= If) return {
-         from: 0,
-         to: ff
+     function xE(xx) {
+       let {
+         value: Ex,
+         ariaLabel: Hx,
+         onSave: rx
+       } = xx;
+       const vx = (0, Kx.useRef)(null),
+         Bx = (0, Kx.useRef)({
+           value: Ex,
+           onSave: rx
+         });
+       Bx.current = {
+         value: Ex,
+         onSave: rx
```

#### 20. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L290-L456` → after: `L721-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L721-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L721-L734) · [Before (L290-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L290-L456)

```diff
-       if (tf < 0 && (tf = 0), tf <= ff >> 1) {
-         let ff = Math.floor(tf / If);
-         return {
-           from: ff * If,
-           to: (ff + 1) * If
-         }
-       }
-       let bf = Math.floor((ff - tf) / If);
-       return {
-         from: ff - (bf + 1) * If,
-         to: ff - bf * If
-       }
-     }
-     class Bf {
-       constructor(ff, tf, If) {
-         this.view = ff, this.stateField = tf, this.applyCompletion = If, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
- ... (151 more removed lines; see GitHub link above)
+       const ox = (0, Kx.useRef)(null),
+         fx = (0, Kx.useRef)(!1),
+         cx = xx => {
+           fx.current && xx.value !== Bx.current.value && xx.value !== ox.current && (ox.current = xx.value, Bx.current.onSave(xx.value))
+         };
+       return (0, Kx.useEffect)((() => {
+         vx.current && document.activeElement !== vx.current && (vx.current.value = Ex)
+       }), [Ex]), (0, Kx.useEffect)((() => {
+         const xx = vx.current,
+           Ex = () => {
+             cx(xx)
+           };
+         return xx.addEventListener("change", Ex), () => {
+           xx.removeEventListener("change", Ex), cx(xx)
```

#### 21. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L458-L491` → after: `L736-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L736-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L736-L746) · [Before (L458-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L458-L491)

```diff
-         return bf.top > Math.min(ef.bottom, tf.bottom) - 10 || bf.bottom < Math.max(ef.top, tf.top) + 10 ? null : this.view.state.facet(Tf).positionInfo(this.view, tf, bf, If, ef, this.dom)
-       }
-       placeInfo(ff) {
-         this.info && (ff ? (ff.style && (this.info.style.cssText = ff.style), this.info.className = "cm-tooltip cm-completionInfo " + (ff.class || "")) : this.info.style.cssText = "top: -1e6px")
-       }
-       createListBox(ff, tf, If) {
-         const bf = document.createElement("ul");
-         bf.id = tf, bf.setAttribute("role", "listbox"), bf.setAttribute("aria-expanded", "true"), bf.setAttribute("aria-label", this.view.state.phrase("Completions")), bf.addEventListener("mousedown", (ff => {
-           ff.target == bf && ff.preventDefault()
-         }));
-         let ef = null;
-         for (let Lf = If.from; Lf < If.to; Lf++) {
-           let {
-             completion: nf,
-             match: Ef
-           } = ff[Lf], {
- ... (18 more removed lines; see GitHub link above)
+       }), []), (0, Xx.jsx)("input", {
+         ref: vx,
+         type: "color",
+         className: "LobbyManageColour",
+         defaultValue: Ex,
+         "aria-label": Hx,
+         onInput: () => {
+           fx.current = !0
+         },
+         onBlur: xx => {
+           cx(xx.currentTarget)
```

#### 22. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L493-L500` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L748) · [Before (L493-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L493-L500)

```diff
-         return If.from && bf.classList.add("cm-completionListIncompleteTop"), If.to < ff.length && bf.classList.add("cm-completionListIncompleteBottom"), bf
-       }
-       destroyInfo() {
-         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
-       }
-       destroy() {
-         this.destroyInfo()
-       }
+       })
```

#### 23. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L503-L504` → after: `L751-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L751-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L751-L766) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L503-L504)

```diff
-     function Qf(ff, tf) {
-       return If => new Bf(If, ff, tf)
+     function EE(xx) {
+       let {
+         manage: Ex
+       } = xx;
+       const {
+         lobbyName: Hx,
+         shownLobbyName: Kx
+       } = (0, Gx.m)("connectedGame");
+       return Ex.state.you.canSetVisibility && null !== Hx ? (0, Xx.jsx)(KE, {
+         manage: Ex,
+         lobbyName: Hx,
+         worldCode: null !== Kx && void 0 !== Kx ? Kx : Hx
+       }, Hx) : (0, Xx.jsx)(rE, {
+         manage: Ex,
+         lobbyName: null !== Hx && void 0 !== Hx ? Hx : ""
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L508` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L770) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L508)

```diff
-       return 100 * (ff.boost || 0) + (ff.apply ? 10 : 0) + (ff.info ? 5 : 0) + (ff.type ? 1 : 0)
+       return xx.map((xx => xx.toLowerCase())).sort().join(",")
```

#### 25. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L510-L574` → after: `L772-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L772-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L772-L803) · [Before (L510-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L510-L574)

```diff
-     class Af {
-       constructor(ff, tf, If, bf, ef, Lf) {
-         this.options = ff, this.attrs = tf, this.tooltip = If, this.timestamp = bf, this.selected = ef, this.disabled = Lf
-       }
-       setSelected(ff, tf) {
-         return ff == this.selected || ff >= this.options.length ? this : new Af(this.options, Rf(tf, ff), this.tooltip, this.timestamp, ff, this.disabled)
-       }
-       static build(ff, tf, If, bf, ef, Lf) {
-         if (bf && !Lf && ff.some((ff => ff.isPending))) return bf.setDisabled();
-         let nf = function(ff, tf) {
-           let If = [],
-             bf = null,
-             ef = null,
-             Lf = ff => {
-               If.push(ff);
-               let {
- ... (49 more removed lines; see GitHub link above)
+ 
+     function KE(xx) {
+       var Ex;
+       let {
+         manage: Hx,
+         lobbyName: vx,
+         worldCode: Bx
+       } = xx;
+       const {
+         t: ox
+       } = (0, Px.J)(), {
+         settings: fx,
+         loading: cx,
+         change: Tx,
+         retry: px,
+         refresh: hx
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L576-L585` → after: `L805-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L805-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L805-L904) · [Before (L576-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L576-L585)

```diff
-           return Ef
-         }(ff, tf);
-         if (!nf.length) return bf && ff.some((ff => ff.isPending)) ? bf.setDisabled() : null;
-         let Ef = tf.facet(Tf).selectOnOpen ? 0 : -1;
-         if (bf && bf.selected != Ef && -1 != bf.selected) {
-           let ff = bf.options[bf.selected].completion;
-           for (let tf = 0; tf < nf.length; tf++)
-             if (nf[tf].completion == ff) {
-               Ef = tf;
-               break
+         }), Hx
+       }, tx = (xx, Ex) => {
+         null !== Ex && "error" in Ex && Hx.showStatus(xx, {
+           ok: !1,
+           text: [ox(Ex.error)]
+         })
+       }, Ax = async xx => {
+         if (null === fx || xx === fx.visibility) return;
+         (0, rx.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: xx
+         });
+         const Ex = "whitelist" === xx ? (0, Ox.d)((0, Ox.f)(Zx.friends, vx, Sx.here.map((xx => xx.name))), Wx.g.getRecentlyInvited(vx), fx.whitelist) : [],
+           Hx = await Rx({
+             setVisibility: xx
+           }, (Ex => ({
+ ... (84 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L15403-L15753` → after: `L907-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L907-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L907-L911) · [Before (L15403-L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L15403-L15753)

```diff
-           close: {
-             pos: bf - Xf - Ef.length,
-             margin: /\s/.test(Lf.charAt(Cf - 1)) ? 1 : 0
-           }
-         } : null
-       }(tf, bf[If], ff.from, ff.to)));
-       if (2 != ff && !ef.every((ff => ff))) return {
-         changes: tf.changes(If.map(((ff, tf) => ef[tf] ? [] : [{
-           from: ff.from,
-           insert: bf[tf].open + " "
-         }, {
-           from: ff.to,
-           insert: " " + bf[tf].close
-         }])))
-       };
-       if (1 != ff && ef.some((ff => ff))) {
- ... (335 more removed lines; see GitHub link above)
+           statusOf: xx => Hx.statusOf(`whitelist:${xx.toLowerCase()}`)
+         }), "public" === (null === fx || void 0 === fx ? void 0 : fx.visibility) && null !== Sx.listing && (0, Xx.jsx)(sx, {
+           manage: Hx,
+           listing: Sx.listing
+         })]
```

#### 28. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L15812-L15944` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L916) · [Before (L15812-L15944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L15812-L15944)

```diff
-       let tf, If = ff.scrollDOM.clientHeight < ff.scrollDOM.scrollHeight - 2,
-         bf = 0,
-         ef = 0;
-       if (If) {
-         for (let tf of ff.state.facet(Ef.f.scrollMargins)) {
-           let If = tf(ff);
-           (null === If || void 0 === If ? void 0 : If.top) && (bf = Math.max(null === If || void 0 === If ? void 0 : If.top, bf)), (null === If || void 0 === If ? void 0 : If.bottom) && (ef = Math.max(null === If || void 0 === If ? void 0 : If.bottom, ef))
-         }
-         tf = ff.scrollDOM.clientHeight - bf - ef
-       } else tf = (ff.dom.ownerDocument.defaultView || window).innerHeight;
-       return {
-         marginTop: bf,
-         marginBottom: ef,
-         selfScroll: If,
-         height: Math.max(ff.defaultLineHeight, tf - 5)
-       }
- ... (117 more removed lines; see GitHub link above)
+       var Ex;
```

#### 29. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L15947-L15955` → after: `L925-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L925-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L925-L975) · [Before (L15947-L15955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L15947-L15955)

```diff
-       } = ff, bf = If.selection, ef = If.selection.zD.slice();
-       for (let Lf of If.selection.zD) {
-         let bf = If.doc.lineAt(Lf.head);
-         if (tf ? bf.to < ff.state.doc.length : bf.from > 0)
-           for (let If = Lf;;) {
-             let Lf = ff.moveVertically(If, tf);
-             if (Lf.head < bf.from || Lf.head > bf.to) {
-               ef.some((ff => ff.head == Lf.head)) || ef.push(Lf);
-               break
+       } = Hx, ox = Tx(), fx = null !== (Ex = Bx.whitelist) && void 0 !== Ex ? Ex : [];
+       return (0, Xx.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, Xx.jsxs)(Ux.e, {
+           className: "LobbyManageBox",
+           children: [(0, Xx.jsx)(Yx.e, {
+             label: vx("worldSocial:whoCanJoin")
+           }), (0, Xx.jsx)("div", {
+             className: "LobbyManageModeText",
+             children: vx(`worldSocial:${Bx.visibility}`)
+           })]
+         }), "whitelist" === Bx.visibility && Bx.you.canEditWhitelist && (0, Xx.jsx)(Cx, {
+           state: Bx,
+           lobbyName: Kx,
+           listed: fx,
+           isListed: xx => {
+ ... (35 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L15957-L16001` → after: `L977-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L977-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L977-L983) · [Before (L15957-L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L15957-L16001)

```diff
-             if (Lf.head == If.head) break;
-             If = Lf
-           }
-       }
-       return ef.length != bf.zD.length && (ff.dispatch(Zf(If, nf.k.create(ef, ef.length - 1))), !0)
-     }
- 
-     function Bt(ff, tf) {
-       if (ff.state.readOnly) return !1;
-       let If = "delete.selection",
-         {
-           state: bf
-         } = ff,
-         ef = bf.changeByRange((bf => {
-           let {
-             from: ef,
- ... (29 more removed lines; see GitHub link above)
+           },
+           statusOf: xx => Hx.statusOf(`whitelist:${xx.toLowerCase()}`)
+         }), "public" === Bx.visibility && null !== Bx.listing && (0, Xx.jsx)(sx, {
+           manage: Hx,
+           listing: Bx.listing
+         })]
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16003-L16036` → after: `L985-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L985-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L985-L1008) · [Before (L16003-L16036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16003-L16036)

```diff
-     const Yt = (ff, tf, If) => Bt(ff, (bf => {
-         let ef, Lf, Ef = bf.from,
-           {
-             state: df
-           } = ff,
-           sf = df.doc.lineAt(Ef);
-         if (If && !tf && Ef > sf.from && Ef < sf.from + 200 && !/[^ \t]/.test(ef = sf.text.slice(0, Ef - sf.from))) {
-           if ("\t" == ef[ef.length - 1]) return Ef - 1;
-           let ff = (0, nf.V)(ef, df.tabSize) % (0, af.S)(df) || (0, af.S)(df);
-           for (let tf = 0; tf < ff && " " == ef[ef.length - 1 - tf]; tf++) Ef--;
-           Lf = Ef
-         } else Lf = (0, nf.Y)(sf.text, Ef - sf.from, tf, tf) + sf.from, Lf == Ef && sf.number != (tf ? df.doc.lines : 1) ? Lf += tf ? 1 : -1 : !tf && /[\ufe00-\ufe0f]/.test(sf.text.slice(Lf - sf.from, Ef - sf.from)) && (Lf = (0, nf.Y)(sf.text, Lf - sf.from, !1, !1) + sf.from);
-         return Lf
-       })),
-       At = ff => Yt(ff, !1, !0),
-       St = ff => Yt(ff, !0, !1),
- ... (18 more removed lines; see GitHub link above)
+     var vE = Hx(9104),
+       BE = Hx(1670);
+     const oE = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
+     const fE = (0, Kx.memo)((function(xx) {
+       var Ex;
+       let {
+         rule: Hx,
+         value: Kx,
+         status: rx,
+         pending: vx,
+         hiddenNames: Bx,
+         pC: ox,
+         onAction: fx
+       } = xx;
+       const {
+         t: cx
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16038-L16104` → after: `L1010-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1010-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1010-L1020) · [Before (L16038-L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16038-L16104)

```diff
-       })),
-       jt = ff => Vt(ff, !1);
- 
-     function Rt(ff) {
-       let tf = [],
-         If = -1;
-       for (let bf of ff.selection.zD) {
-         let ef = ff.doc.lineAt(bf.from),
-           Lf = ff.doc.lineAt(bf.to);
-         if (bf.empty || bf.to != Lf.from || (Lf = ff.doc.lineAt(bf.to - 1)), If >= ef.number) {
-           let ff = tf[tf.length - 1];
-           ff.to = Lf.to, ff.zD.push(bf)
-         } else tf.push({
-           from: ef.from,
-           to: Lf.to,
-           zD: [bf]
- ... (51 more removed lines; see GitHub link above)
+       }(xx.label)))), dx = rx && (0, Xx.jsx)("div", {
+         className: "LobbyManageRuleStatus",
+         children: (0, Xx.jsx)(qx, {
+           status: rx
+         })
+       }), Gx = (0, Xx.jsxs)("div", {
+         className: "SliderText",
+         children: [hx, void 0 !== Zx && (0, Xx.jsx)(BE.d, {
+           className: "SettingsTextInputCircleInfo",
+           hoverInfo: Zx
+         })]
```

#### 33. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16106-L16114` → after: `L1022-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1022-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1022-L1097) · [Before (L16106-L16114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16106-L16114)

```diff
-       let ef = ff.changes(bf);
-       return tf(ff.update({
-         changes: ef,
-         selection: ff.selection.map(ef, If ? 1 : -1),
-         scrollIntoView: !0,
-         userEvent: "input.copyline"
-       })), !0
-     }
-     const mt = ht(!1);
+       return "toggle" === Hx.kind ? (0, Xx.jsxs)(Xx.Fragment, {
+         children: [(0, Xx.jsx)(vE.d, {
+           label: hx,
+           checked: !0 === Kx,
+           circleInfoText: Zx,
+           disabled: vx,
+           onClick: Tx
+         }), dx]
+       }) : "choice" === Hx.kind && Yx.length <= 3 ? (0, Xx.jsxs)(Xx.Fragment, {
+         children: [(0, Xx.jsx)(vE.h, {
+           label: hx,
+           options: Yx,
+           value: String(Kx),
+           circleInfoText: Zx,
+           onChange: Tx
+         }), dx]
+ ... (60 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16117-L16143` → after: `L1100-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1100-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1100-L1121) · [Before (L16117-L16143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16117-L16143)

```diff
-       return tf => {
-         let {
-           state: If,
-           dispatch: bf
-         } = tf;
-         if (If.readOnly) return !1;
-         let ef = If.changeByRange((tf => {
-           let {
-             from: bf,
-             to: ef
-           } = tf, Lf = If.doc.lineAt(bf), Ef = !ff && bf == ef && function(ff, tf) {
-             if (/\(\)|\[\]|\{\}/.test(ff.sliceDoc(tf - 1, tf + 1))) return {
-               from: tf,
-               to: tf
-             };
-             let If, bf = (0, af.mb)(ff).resolveInner(tf),
- ... (11 more removed lines; see GitHub link above)
+       let {
+         names: Ex,
+         pending: Hx,
+         onAction: rx
+       } = xx;
+       const {
+         t: vx
+       } = (0, Px.J)(), Bx = (0, Kx.useRef)(null), [ox, fx] = (0, Kx.useState)(""), cx = () => {
+         const xx = ox.trim();
+         "" !== xx && (rx(xx, "add"), Bx.current && (Bx.current.value = ""), fx(""))
+       };
+       return (0, Xx.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [Ex.map((xx => (0, Xx.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, Xx.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16145-L16156` → after: `L1123-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1123-L1125) · [Before (L16145-L16156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16145-L16156)

```diff
-             Df = (0, af.W)(sf, bf);
-           for (null == Df && (Df = (0, nf.V)(/^\s*/.exec(If.doc.lineAt(bf).text)[0], If.tabSize)); ef < Lf.to && /\s/.test(Lf.text[ef - Lf.from]);) ef++;
-           Ef ? ({
-             from: bf,
-             to: ef
-           } = Ef) : bf > Lf.from && bf < Lf.from + 100 && !/\S/.test(Lf.text.slice(0, bf)) && (bf = Lf.from);
-           let zf = ["", (0, af.cb)(If, Df)];
-           return Ef && zf.push((0, af.cb)(If, sf.lineIndent(Lf.from, -1))), {
-             changes: {
-               from: bf,
-               to: ef,
-               insert: nf.J.of(zf)
+             disabled: Hx,
+             onClick: () => {
+               rx(xx, "remove")
```

#### 36. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16158-L16165` → after: `L1127-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1127-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1127-L1149) · [Before (L16158-L16165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16158-L16165)

```diff
-             range: nf.k.cursor(bf + 1 + zf[1].length)
-           }
-         }));
-         return bf(If.update(ef, {
-           scrollIntoView: !0,
-           userEvent: "input"
-         })), !0
-       }
+             children: (0, Xx.jsx)(Zx.c, {
+               name: "xmark"
+             })
+           })]
+         }, xx))), (0, Xx.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [(0, Xx.jsx)(Fx.b, {
+             domRef: Bx,
+             placeholderText: vx("lobbyManage:namePlaceholder"),
+             ariaLabel: vx("lobbyManage:namePlaceholder"),
+             maxLength: 32,
+             onValueChange: xx => {
+               fx(xx)
+             },
+             onEnter: cx
+           }), (0, Xx.jsx)(ux.i, {
+ ... (7 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16169-L16176` → after: `L1160-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1160-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1160-L1171) · [Before (L16169-L16176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16169-L16176)

```diff
-       let If = -1;
-       return ff.changeByRange((bf => {
-         let ef = [];
-         for (let nf = bf.from; nf <= bf.to;) {
-           let Lf = ff.doc.lineAt(nf);
-           Lf.number > If && (bf.empty || bf.to > Lf.from) && (tf(Lf, ef, bf), If = Lf.number), nf = Lf.to + 1
-         }
-         let Lf = ff.changes(ef);
+       return TE.map((Hx => {
+         let {
+           group: Kx,
+           title: rx
+         } = Hx;
+         const vx = xx.filter((xx => xx.group === Kx && void 0 === xx.parent)).map((Hx => {
+           const Kx = !0 === Ex(Hx) ? xx.filter((xx => xx.parent === Hx.key)) : [];
+           return {
+             rule: Hx,
+             children: Kx
+           }
+         }));
```

#### 38. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16178-L16179` → after: `L1173-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1173-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1173-L1175) · [Before (L16178-L16179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16178-L16179)

```diff
-           changes: ef,
-           range: nf.k.range(Lf.mapPos(bf.anchor, 1), Lf.mapPos(bf.head, 1))
+           group: Kx,
+           title: rx,
+           items: vx
```

#### 39. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16183-L16197` → after: `L1179-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1179-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1179-L1181) · [Before (L16183-L16197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16183-L16197)

```diff
-     const Nt = ff => {
-         let {
-           state: tf,
-           dispatch: If
-         } = ff;
-         return !tf.readOnly && (If(tf.update(vt(tf, ((ff, If) => {
-           If.push({
-             from: ff.from,
-             insert: tf.facet(af.db)
-           })
-         })), {
-           userEvent: "input.indent"
-         })), !0)
-       },
-       Gt = ff => {
+ 
+     function hE(xx) {
+       return xx.flatMap((xx => {
```

#### 40. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16199-L16200` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1183) · [Before (L16199-L16200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16199-L16200)

```diff
-           state: tf,
-           dispatch: If
+           items: Ex
```

#### 41. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16202-L16239` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1185) · [Before (L16202-L16239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16202-L16239)

```diff
-         return !tf.readOnly && (If(tf.update(vt(tf, ((ff, If) => {
-           let bf = /^\s*/.exec(ff.text)[0];
-           if (!bf) return;
-           let ef = (0, nf.V)(bf, tf.tabSize),
-             Lf = 0,
-             Ef = (0, af.cb)(tf, Math.max(0, ef - (0, af.S)(tf)));
-           for (; Lf < bf.length && Lf < Ef.length && bf.charCodeAt(Lf) == Ef.charCodeAt(Lf);) Lf++;
-           If.push({
-             from: ff.from + Lf,
-             to: ff.from + bf.length,
-             insert: Ef.slice(Lf)
-           })
-         })), {
-           userEvent: "delete.dedent"
-         })), !0)
-       },
- ... (22 more removed lines; see GitHub link above)
+         return Ex.flatMap((xx => {
```

#### 42. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16241-L16251` → after: `L1187-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1187-L1188) · [Before (L16241-L16251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16241-L16251)

```diff
-             state: tf,
-             dispatch: If
-           } = ff;
-           return yt(tf, If, !1)
-         }
-       }, {
-         key: "Alt-ArrowDown",
-         run: ff => {
-           let {
-             state: tf,
-             dispatch: If
+             rule: Ex,
+             children: Hx
```

#### 43. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16253-L16257` → after: `L1190-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1190-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1190-L1248) · [Before (L16253-L16257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16253-L16257)

```diff
-           return Pt(tf, If, !0)
-         }
-       }, {
-         key: "Shift-Alt-ArrowDown",
-         run: ff => {
+           return [Ex, ...Hx]
+         }))
+       }))
+     }
+ 
+     function PE(xx) {
+       let {
+         manage: Ex,
+         rowsShown: Hx
+       } = xx;
+       const {
+         t: vx
+       } = (0, Px.J)(), Bx = (0, Gx.m)("hiddenPlayerNames"), {
+         rules: ox
+       } = Ex.state, fx = Tx(), cx = xx => {
+         const Ex = fx.get(xx.key);
+ ... (43 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16259-L16260` → after: `L1250-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1250-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1250-L1252) · [Before (L16259-L16260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16259-L16260)

```diff
-             state: tf,
-             dispatch: If
+             group: Ex,
+             title: Hx,
+             items: rx
```

#### 45. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16262-L16289` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1254) · [Before (L16262-L16289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16262-L16289)

```diff
-           return yt(tf, If, !0)
-         }
-       }, {
-         key: "Mod-Alt-ArrowUp",
-         run: ff => lt(ff, !1)
-       }, {
-         key: "Mod-Alt-ArrowDown",
-         run: ff => lt(ff, !0)
-       }, {
-         key: "Escape",
-         run: ff => {
-           let {
-             state: tf,
-             dispatch: If
-           } = ff, bf = tf.selection, ef = null;
-           return bf.zD.length > 1 ? ef = nf.k.create([bf.main]) : bf.main.empty || (ef = nf.k.create([nf.k.cursor(bf.main.head)])), !!ef && (If(Zf(tf, ef)), !0)
- ... (12 more removed lines; see GitHub link above)
+           const Bx = rx.filter((xx => {
```

#### 46. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16291-L16292` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1256) · [Before (L16291-L16292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16291-L16292)

```diff
-               from: If,
-               to: bf
+               rule: Ex
```

#### 47. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16294` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1258) · [Before (L16294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16294)

```diff
-             return nf.k.range(If, Math.min(bf + 1, tf.doc.length))
+             return jx(Ex)
```

#### 48. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16296-L16314` → after: `L1260-L1263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1260-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1260-L1263) · [Before (L16296-L16314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16296-L16314)

```diff
-           return If(tf.update({
-             selection: nf.k.create(bf),
-             userEvent: "select"
-           })), !0
-         }
-       }, {
-         key: "Mod-i",
-         run: ff => {
-           let {
-             state: tf,
-             dispatch: If
-           } = ff, bf = Gf(tf.selection, (ff => {
-             let If = (0, af.mb)(tf),
-               bf = If.resolveStack(ff.from, 1);
-             if (ff.empty) {
-               let tf = If.resolveStack(ff.from, -1);
- ... (3 more removed lines; see GitHub link above)
+           return 0 === Bx.length ? null : (0, Xx.jsxs)(Kx.Fragment, {
+             children: [(0, Xx.jsx)(Yx.e, {
+               label: vx(Hx)
+             }), Bx.map((xx => {
```

#### 49. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16316` → after: `L1265-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1265-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1265-L1266) · [Before (L16316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16316)

```diff
-                 node: If
+                 rule: Ex,
+                 children: Hx
```

#### 50. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16318-L16588` → after: `L1268-L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1268-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1268-L1273) · [Before (L16318-L16588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16318-L16588)

```diff
-               if ((If.from < ff.from && If.to >= ff.to || If.to > ff.to && If.from <= ff.from) && tf.next) return nf.k.range(If.to, If.from)
-             }
-             return ff
-           }));
-           return !bf.eq(tf.selection) && (If(Zf(tf, bf)), !0)
-         },
-         preventDefault: !0
-       }, {
-         key: "Mod-[",
-         run: Gt
-       }, {
-         key: "Mod-]",
-         run: Nt
-       }, {
-         key: "Mod-Alt-\\",
-         run: ff => {
- ... (255 more removed lines; see GitHub link above)
+               return 0 === Hx.length ? ax(Ex) : (0, Xx.jsxs)("div", {
+                 className: "SettingBoxGroup",
+                 children: [ax(Ex), Hx.filter(jx).map(ax)]
+               }, Ex.key)
+             }))]
+           }, Ex)
```

#### 51. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16590-L16725` → after: `L1275-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1275-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1275-L1280) · [Before (L16590-L16725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16590-L16725)

```diff
-       }, {
-         key: "Ctrl-Alt-h",
-         run: jt
-       }, {
-         key: "Ctrl-o",
-         run: ff => {
-           let {
-             state: tf,
-             dispatch: If
-           } = ff;
-           if (tf.readOnly) return !1;
-           let bf = tf.changeByRange((ff => ({
-             changes: {
-               from: ff.from,
-               to: ff.to,
-               insert: nf.J.of(["", ""])
- ... (120 more removed lines; see GitHub link above)
+       })
+     }
+     const ZE = {
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
```

#### 52. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16727-L16728` → after: `L1282-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1282-L1284) · [Before (L16727-L16728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16727-L16728)

```diff
-         ".cm-activeLine": {
-           backgroundColor: "#6699ff0b"
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
```

#### 53. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16730-L16731` → after: `L1286-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1286-L1288) · [Before (L16730-L16731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16730-L16731)

```diff
-         ".cm-selectionMatch": {
-           backgroundColor: "#aafe661a"
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
```

#### 54. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16733-L16734` → after: `L1290-L1364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1290-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1290-L1364) · [Before (L16733-L16734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16733-L16734)

```diff
-         "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
-           backgroundColor: "#bad0f847"
+         leaderboard: {
+           icon: "trophy",
+           title: "lobbyManage:leaderboard"
+         }
+       },
+       jE = 5,
+       YE = (0, Kx.memo)((function(xx) {
+         let {
+           page: Ex,
+           manage: Hx,
+           leaderboard: rx,
+           focusRequest: vx,
+           onFocused: Bx,
+           ruleRowsShown: ox
+         } = xx;
+         return "leaderboard" === Ex ? (0, Xx.jsx)(Kx.Suspense, {
+ ... (59 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16736-L16739` → after: `L1366-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1366-L1368) · [Before (L16736-L16739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16736-L16739)

```diff
-         ".cm-gutters": {
-           backgroundColor: dI,
-           color: II,
-           border: "none"
+         lx = () => {
+           var xx, Ex;
+           fx.current.style.scrollPaddingTop = `${null!==(xx=null===(Ex=Tx.current)||void 0===Ex?void 0:Ex.offsetHeight)&&void 0!==xx?xx:0}px`
```

#### 56. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16741-L16742` → after: `L1370-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1370-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1370-L1381) · [Before (L16741-L16742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16741-L16742)

```diff
-         ".cm-activeLineGutter": {
-           backgroundColor: aI
+         yx = xx => {
+           const Ex = fx.current,
+             Hx = px.current.get(xx);
+           if (void 0 === Hx) return;
+           const Kx = document.activeElement,
+             rx = Vx.current,
+             vx = null === rx ? null : Hx.querySelector(`[data-lobby-manage-row="${CSS.escape(rx.name)}"]`);
+           lx(), Kx instanceof HTMLElement && null !== vx && void 0 !== vx && vx.contains(Kx) ? Kx.scrollIntoView({
+             block: "center"
+           }) : null === Hx.previousElementSibling ? Ex.scrollTop = 0 : Hx.scrollIntoView({
+             block: "start"
+           }), ux.current = Ex.scrollTop
```

#### 57. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16744-L16747` → after: `L1383-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1383-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1383-L1387) · [Before (L16744-L16747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16744-L16747)

```diff
-         ".cm-foldPlaceholder": {
-           backgroundColor: "transparent",
-           border: "none",
-           color: "#ddd"
+         Ux = xx => {
+           (0, rx.reportAnalyticsClick)({
+             id: "lobby_manage.page",
+             value: xx
+           }), Ix(xx), yx(xx)
```

#### 58. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16749-L16751` → after: `L1389-L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1389-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1389-L1398) · [Before (L16749-L16751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16749-L16751)

```diff
-         ".cm-tooltip": {
-           border: "none",
-           backgroundColor: cI
+         kx = () => {
+           var xx, Ex;
+           const Hx = fx.current,
+             Kx = Hx.getBoundingClientRect().top + (null !== (xx = null === (Ex = Tx.current) || void 0 === Ex ? void 0 : Ex.offsetHeight) && void 0 !== xx ? xx : 0),
+             rx = vx.map((xx => {
+               var Ex, Hx;
+               return (null !== (Ex = null === (Hx = px.current.get(xx)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().top) && void 0 !== Ex ? Ex : 1 / 0) - Kx
+             })),
+             Bx = !qx && Hx.scrollTop + Hx.clientHeight >= Hx.scrollHeight - 1;
+           Rx(vx[(0, ox.f)(rx, Bx)])
```

#### 59. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16753-L16755` → after: `L1400-L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1400-L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1400-L1436) · [Before (L16753-L16755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16753-L16755)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:before": {
-           borderTopColor: "transparent",
-           borderBottomColor: "transparent"
+         Mx = () => {
+           null !== Gx.current && (Ix(null), kx())
+         };
+       (0, Kx.useLayoutEffect)((() => {
+         null !== Bx && vx.includes(Bx.page) && Ux(Bx.page)
+       }), [null === Bx || void 0 === Bx ? void 0 : Bx.seq]), (0, Kx.useLayoutEffect)((() => {
+         null === Gx.current || vx.includes(Gx.current) || Mx()
+       }));
+       const {
+         onFocused: Jx
+       } = xx, ex = (0, Kx.useCallback)((xx => {
+         null !== Gx.current && yx(Gx.current), Jx(xx)
+       }), [Jx]);
+       (0, Kx.useLayoutEffect)((() => {
+         const xx = Gx.current;
+         null !== xx && (!qx || vx.indexOf(nx[wx - 1]) < vx.indexOf(xx)) && yx(xx)
+ ... (21 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16757-L16759` → after: `L1438-L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1438-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1438-L1441) · [Before (L16757-L16759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16757-L16759)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:after": {
-           borderTopColor: cI,
-           borderBottomColor: cI
+         onFocus: xx => {
+           var Ex;
+           const Hx = null === Gx.current ? null : px.current.get(Gx.current);
+           !Hx || Hx.contains(xx.target) || null !== (Ex = Tx.current) && void 0 !== Ex && Ex.contains(xx.target) || Mx()
```

#### 61. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16761-L16842` → after: `L1443-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1443-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1443-L1490) · [Before (L16761-L16842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16761-L16842)

```diff
-         ".cm-tooltip-autocomplete": {
-           "& > ul > li[aria-selected]": {
-             backgroundColor: aI,
-             color: tI
-           }
-         }
-       }, {
-         dark: !0
-       }),
-       uI = af.e.define([{
-         tag: gt.l.keyword,
-         color: nI
-       }, {
-         tag: [gt.l.name, gt.l.deleted, gt.l.character, gt.l.propertyName, gt.l.macroName],
-         color: Ft
-       }, {
- ... (66 more removed lines; see GitHub link above)
+         children: [vx.length > 1 && (0, Xx.jsx)("div", {
+           ref: Tx,
+           className: "LobbyManageChips",
+           children: (0, Xx.jsx)(Sx.d, {
+             options: vx.map((xx => ({
+               value: xx,
+               label: (0, Xx.jsx)(SE, {
+                 page: xx
+               }),
+               ariaLabel: Hx(ZE[xx].title)
+             }))),
+             value: tx,
+             padTabs: "2",
+             ariaLabel: Hx("lobbyManageEntry:manageLobby"),
+             reselectable: !0,
+             onChange: Ux
+ ... (32 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16844-L16854` → after: `L1492-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1492-L1493) · [Before (L16844-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16844-L16854)

```diff
-         }
-       }
-       cancel() {
-         this.isCancelled = !0, this.callbacks.length = 0
-       }
-       reset() {
-         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
-       }
-       get isDone() {
-         return this.isCancelled || this.isTimeExhausted
-       }
+         })]
+       })
```

#### 63. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16856-L16874` → after: `L1495-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1495-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1495-L1499) · [Before (L16856-L16874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16856-L16874)

```diff
-     class wI {
-       constructor() {
-         this.interval = null, this.latches = new Set
-       }
-       add(ff) {
-         this.latches.add(ff), this.start()
-       }
-       remove(ff) {
-         this.latches.delete(ff), 0 === this.latches.size && this.stop()
-       }
-       start() {
-         null === this.interval && (this.interval = setInterval((() => {
-           this.latches.forEach((ff => {
-             ff.tD(), ff.isDone && this.remove(ff)
-           }))
-         }), 1))
- ... (3 more removed lines; see GitHub link above)
+ 
+     function GE(xx) {
+       return void 0 === (null === xx || void 0 === xx ? void 0 : xx.page) ? null : {
+         page: xx.page,
+         seq: xx.seq
```

#### 64. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16882-L16983` → after: `L1504-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1504-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1504-L1524) · [Before (L16882-L16983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16882-L16983)

```diff
-       var {
-         value: tf,
-         selection: If,
-         onChange: bf,
-         onStatistics: ef,
-         onCreateEditor: af,
-         onUpdate: df,
-         extensions: sf = rI,
-         autoFocus: Df,
-         theme: zf = "light",
-         height: uf = null,
-         minHeight: Xf = null,
-         maxHeight: of = null,
-         width: Cf = null,
-         minWidth: wf = null,
-         maxWidth: Uf = null,
- ... (86 more removed lines; see GitHub link above)
+       let {
+         leaderboard: Ex
+       } = xx;
+       const Hx = function() {
+           const xx = (0, fx.l)("lobbyManage"),
+             [Ex, Hx] = (0, Kx.useReducer)((xx => xx + 1), 0),
+             [rx] = (0, Kx.useState)((() => new cx.d(Hx)));
+           return (0, Kx.useEffect)((() => {
+             const xx = rx.nextDeadline();
+             if (null === xx) return;
+             const Ex = setTimeout((() => {
+               rx.expire(Date.now()), Hx()
+             }), Math.max(0, xx - Date.now()));
+             return () => {
+               clearTimeout(Ex)
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L16985-L17006` → after: `L1526-L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1526-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1526-L1540) · [Before (L16985-L17006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L16985-L17006)

```diff
-             bf = lf ? nf.l.fromJSON(lf.json, ff, lf.fields) : nf.l.create(ff);
-           if (Vf(bf), !Yf) {
-             var ef = new Ef.f({
-               state: bf,
-               parent: Bf,
-               root: Kf
-             });
-             Af(ef), af && af(ef, bf)
-           }
-         }
-         return () => {
-           Yf && (Vf(void 0), Af(void 0))
-         }
-       }), [Bf, Sf]), (0, Lf.useEffect)((() => {
-         ff.container && Qf(ff.container)
-       }), [ff.container]), (0, Lf.useEffect)((() => () => {
- ... (6 more removed lines; see GitHub link above)
+             statusOf: xx => rx.statusOf(xx, Date.now()),
+             showStatus: (xx, Ex) => {
+               rx.show(xx, Ex)
+             },
+             isPending: xx => rx.isPending(xx)
+           }), [xx, Ex, rx])
+         }(),
+         Tx = (0, ox.g)((0, vx.c)()),
+         px = (0, Bx.l)(),
+         [hx, Px] = (0, Kx.useState)((() => GE(px))),
+         [Zx, jx] = (0, Kx.useState)(null);
+       return (0, Kx.useEffect)((() => {
+         null === px && (0, rx.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
```

#### 66. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L17008-L17223` → after: `L1542-L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1542-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/322.js#L1542-L1557) · [Before (L17008-L17223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/322.js#L17008-L17223)

```diff
-       }), [zf, sf, uf, Xf, of, Cf, wf, Uf, Jf, rf, Tf, Of, kf, bf, df]), (0, Lf.useEffect)((() => {
-         if (void 0 !== tf) {
-           var ff = Yf ? Yf.state.doc.toString() : "";
-           if (Yf && tf !== ff) {
-             var If = () => {
-               Yf && tf !== Yf.state.doc.toString() && Yf.dispatch({
-                 changes: {
-                   from: 0,
-                   to: Yf.state.doc.toString().length,
-                   insert: tf || ""
-                 },
-                 annotations: [JI.of(!0)]
-               })
-             };
-             jf.current && !jf.current.isDone ? Rf.current = If : If()
-           }
- ... (200 more removed lines; see GitHub link above)
+       }), []), (0, Kx.useEffect)((() => {
+         null !== px && (Px((xx => (null === xx || void 0 === xx ? void 0 : xx.seq) === px.seq ? xx : GE(px))), void 0 !== px.focusName && "players" === px.page ? jx({
+           name: px.focusName,
+           seq: px.seq
+         }) : (0, Bx.i)(px.seq))
+       }), [null === px || void 0 === px ? void 0 : px.seq]), null === Hx ? null : (0, Xx.jsx)("div", {
+         className: "LobbyManage Menu",
+         children: (0, Xx.jsx)(dE, {
+           pages: (0, ox.e)(Hx.state, Tx),
+           manage: Hx,
+           leaderboard: Ex,
+           focusRequest: Zx,
+           onFocused: Bx.i,
+           landing: hx
+         })
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   53258: (ff, tf, If) => {
+   43457: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L7-L8` → after: `L7-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L7-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L7-L50) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L7-L8)

```diff
-       e: () => Vf,
-       ChangeSet: () => jf,
+       f: () => Kx,
+       j: () => cx,
+       k: () => rx,
+       o: () => Bx,
+       r: () => ox,
+       s: () => fx
+     });
+     const Kx = 1.001,
+       rx = .501,
+       vx = .025,
+       Bx = .75,
+       ox = .375,
+       fx = 1 - (1 - Bx) / (1 - ox);
+     const cx = .08,
+       Tx = 4;
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L11-L12` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L54) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L11-L12)

```diff
-       l: () => yt,
-       p: () => Mf,
+       n: () => vx,
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L15-L28` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L57-L58) · [Before (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L15-L28)

```diff
-       y: () => xt,
-       u: () => it,
-       C: () => ht,
-       F: () => kt,
-       G: () => ft,
-       J: () => of,
-       N: () => Kt,
-       P: () => Bf,
-       Q: () => Yf,
-       R: () => mt,
-       V: () => bI,
-       Y: () => lf,
-       $: () => eI,
-       bb: () => Qf
+       v: () => tx,
+       w: () => ax
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L30-L31` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L60) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L30-L31)

```diff
-     let bf = [],
-       ef = [];
+     var Kx = Hx(12141);
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L34-L43` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L63) · [Before (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L34-L43)

```diff
-       if (ff < 768) return !1;
-       for (let tf = 0, If = bf.length;;) {
-         let Lf = tf + If >> 1;
-         if (ff < bf[Lf]) If = Lf;
-         else {
-           if (!(ff >= ef[Lf])) return !0;
-           tf = Lf + 1
-         }
-         if (tf == If) return !1
-       }
+       return Math.floor(xx).toLocaleString("en-US")
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L47-L52` → after: `L74-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L74-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L74-L85) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L47-L52)

```diff
-       return ff >= 127462 && ff <= 127487
-     }(() => {
-       let ff = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
-       for (let tf = 0, If = 0; tf < ff.length; tf++)(tf % 2 ? ef : bf).push(If += ff[tf])
-     })();
-     const Ef = 8205;
+       const Ex = xx.split("|")[0];
+       return (0, Kx.j)(Ex) ? Ex === Kx.c ? "cryo" : "water" : null
+     }
+     const Px = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ],
+       Zx = 63;
```

#### 8. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L54-L55` → after: `L87-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L87-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L87-L105) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L54-L55)

```diff
-     function af(ff, tf) {
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? df : sf)(ff, tf, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function jx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const Hx = Ex ? function(xx, Ex, Hx) {
+         const Kx = Px.findIndex((Kx => {
+           let [rx, vx, Bx] = Kx;
+           return rx === xx && vx === Ex && Bx === Hx
+         }));
+         return Kx < 0 ? 0 : 1 << Kx
+       }(Ex[0], Ex[1], Ex[2]) : 0;
+       return "maker" === xx ? {
+         kind: xx,
+         faces: Hx
+       } : "user" === xx ? {
+         kind: xx,
+         faces: Zx & ~Hx
+       } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L58-L76` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L108-L109) · [Before (L58-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L58-L76)

```diff
-     function df(ff, tf, If) {
-       if (tf == ff.length) return tf;
-       tf && zf(ff.charCodeAt(tf)) && uf(ff.charCodeAt(tf - 1)) && tf--;
-       let bf = Df(ff, tf);
-       for (tf += Xf(bf); tf < ff.length;) {
-         let ef = Df(ff, tf);
-         if (bf == Ef || ef == Ef || If && Lf(ef)) tf += Xf(ef), bf = ef;
-         else {
-           if (!nf(ef)) break;
-           {
-             let If = 0,
-               bf = tf - 2;
-             for (; bf >= 0 && nf(Df(ff, bf));) If++, bf -= 2;
-             if (If % 2 == 0) break;
-             tf += 2
-           }
- ... (3 more removed lines; see GitHub link above)
+     function Yx(xx) {
+       return "pipe" === xx || "tank" === xx || "maker" === xx
```

#### 10. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L80-L85` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L113) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L80-L85)

```diff
-       for (; tf > 0;) {
-         let bf = df(ff, tf - 2, If);
-         if (bf < tf) return bf;
-         tf--
-       }
-       return 0
+       return 0 !== (xx.faces & 1 << Hx) && 0 !== (Ex.faces & 1 << (1 ^ Hx)) && (Yx(xx.kind) || Yx(Ex.kind))
```

#### 11. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L89-L92` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L171) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L89-L92)

```diff
-       let If = ff.charCodeAt(tf);
-       if (!uf(If) || tf + 1 == ff.length) return If;
-       let bf = ff.charCodeAt(tf + 1);
-       return zf(bf) ? bf - 56320 + (If - 55296 << 10) + 65536 : If
+       return 1e3 * (null !== Ex && void 0 !== Ex ? Ex : 0) / xx.opMs
```

#### 12. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L96-L97` → after: `L175-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L175-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L175-L205) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L96-L97)

```diff
-       return ff >= 56320 && ff < 57344
-     }
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const Hx = ux(Gx["Coolant Mixer"], px) * Ex;
+       return xx <= 0 ? 0 : Math.ceil(xx / Hx - 1e-9)
+     }
+     const Rx = "baf2Water",
+       tx = "baf2WaterRequest"
+   },
+   43483: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Vx,
+       f: () => Ix
+     });
+     var Kx = Hx(12047),
+       rx = Hx(12090);
+     const vx = [
+       [1, 0, 0],
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L100` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L208-L209) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L100)

```diff
-       return ff >= 55296 && ff < 56320
+       let [Ex, Hx] = xx;
+       return [-Hx, Ex]
```

#### 14. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L103-L236` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L212-L213) · [Before (L103-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L103-L236)

```diff
-     function Xf(ff) {
-       return ff < 65536 ? 1 : 2
-     }
-     class of {
-       lineAt(ff) {
-         if (ff < 0 || ff > this.length) throw new RangeError(`Invalid position ${ff} in document of length ${this.length}`);
-         return this.lineInner(ff, !1, 1, 0)
-       }
-       line(ff) {
-         if (ff < 1 || ff > this.lines) throw new RangeError(`Invalid line number ${ff} in ${this.lines}-line document`);
-         return this.lineInner(ff, !0, 1, 0)
-       }
-       replace(ff, tf, If) {
-         [ff, tf] = Kf(this, ff, tf);
-         let bf = [];
-         return this.decompose(0, ff, bf, 2), If.length && If.decompose(0, If.length, bf, 3), this.decompose(tf, this.length, bf, 1), wf.from(bf, this.length - (tf - ff) + If.length)
- ... (118 more removed lines; see GitHub link above)
+     function px(xx, Ex) {
+       return xx[0] === Ex[0] && xx[1] === Ex[1]
```

#### 15. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L325-L330` → after: `L216-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L216-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L216-L242) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L325-L330)

```diff
-         function sf(ff) {
-           let tf;
-           if (ff.lines > ef && ff instanceof wf)
-             for (let If of ff.children) sf(If);
-           else ff.lines > Lf && (Ef > Lf || !Ef) ? (Df(), nf.push(ff)) : ff instanceof Cf && Ef && (tf = df[df.length - 1]) instanceof Cf && ff.lines + tf.lines <= 32 ? (Ef += ff.lines, af += ff.length + 1, df[df.length - 1] = new Cf(tf.text.concat(ff.text), tf.length + 1 + ff.le … [truncated]
-         }
+     function hx(xx, Ex) {
+       return xx[0] * Ex[0] + xx[1] * Ex[1] === 0
+     }
+     const Px = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var Zx = Hx(12133);
+ 
+     function jx(xx, Ex, Hx, Kx, rx) {
+       return Ex < Zx.q || Ex >= Zx.q + Zx.s || Math.floor(xx / Zx.z) === Math.floor(Kx / Zx.z) && Math.floor(Hx / Zx.z) === Math.floor(rx / Zx.z)
+     }
+     const Yx = "Splitter",
+       Sx = "Sorting Gate",
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L332-L337` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L244-L246) · [Before (L332-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L332-L337)

```diff
-         function Df() {
-           0 != Ef && (nf.push(1 == df.length ? df[0] : wf.from(df, af)), af = -1, Ef = df.length = 0)
-         }
-         for (let zf of ff) sf(zf);
-         return Df(), 1 == nf.length ? nf[0] : new wf(nf, tf)
-       }
+     function Rx(xx) {
+       var Ex, Hx;
+       return null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : ""
```

#### 17. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L340-L348` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L249-L250) · [Before (L340-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L340-L348)

```diff
-     function Uf(ff, tf) {
-       let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let ef = 0, Lf = 0, nf = !0; Lf < ff.length && ef <= bf; Lf++) {
-         let Ef = ff[Lf],
-           af = ef + Ef.length;
-         af >= If && (af > bf && (Ef = Ef.slice(0, bf - ef)), ef < If && (Ef = Ef.slice(If - ef)), nf ? (tf[tf.length - 1] += Ef, nf = !1) : tf.push(Ef)), ef = af + 1
-       }
-       return tf
+     function tx(xx) {
+       return Rx(xx) === Zx.h && (0, Zx.U)(Kx.h[xx].name)
```

#### 18. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L351-L437` → after: `L261-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L261-L266) · [Before (L351-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L351-L437)

```diff
-     function Jf(ff, tf, If) {
-       return Uf(ff, [""], tf, If)
-     }
-     of.empty = new Cf([""], 0);
-     class rf {
-       constructor(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = tf, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ff], this.offsets = [tf > 0 ? 1 : (ff instanceof Cf ? ff.text.length : ff.children.length) << 1]
-       }
-       nextInner(ff, tf) {
-         for (this.done = this.lineBreak = !1;;) {
-           let If = this.nodes.length - 1,
-             bf = this.nodes[If],
-             ef = this.offsets[If],
-             Lf = ef >> 1,
-             nf = bf instanceof Cf ? bf.text.length : bf.children.length;
- ... (71 more removed lines; see GitHub link above)
+     function nx(xx) {
+       var Ex, Hx;
+       const rx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta;
+       return (null === rx || void 0 === rx ? void 0 : rx.rootName) !== bx.o ? null : {
+         rot: null !== (Hx = rx.rot) && void 0 !== Hx ? Hx : 1,
+         half: (0, bx.e)(rx.rootName, rx.metaStr)
```

#### 19. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L441-L446` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L270-L271) · [Before (L441-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L441-L446)

```diff
-     function Kf(ff, tf, If) {
-       return [tf = Math.max(0, Math.min(ff.length, tf)), Math.max(tf, Math.min(ff.length, If))]
-     }
- 
-     function lf(ff, tf) {
-       return af(ff, tf, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function wx(xx, Ex, Hx, Kx) {
+       return nx(xx(Ex, Hx, Kx))
```

#### 20. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L450-L460` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L275) · [Before (L450-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L450-L460)

```diff
-       let If = ff.charCodeAt(tf);
-       if (!((bf = If) >= 55296 && bf < 56320) || tf + 1 == ff.length) return If;
-       var bf;
-       let ef = ff.charCodeAt(tf + 1);
-       return function(ff) {
-         return ff >= 56320 && ff < 57344
-       }(ef) ? ef - 56320 + (If - 55296 << 10) + 65536 : If
-     }
- 
-     function Qf(ff) {
-       return ff <= 65535 ? String.fromCharCode(ff) : (ff -= 65536, String.fromCharCode(55296 + (ff >> 10), 56320 + (1023 & ff)))
+       return null !== Ex ? (0, bx.b)(bx.o, xx, Ex) : 1 === xx ? bx.o : `${bx.o}|meta|rot${xx}`
```

#### 21. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L463-L464` → after: `L278-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L278-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L278-L284) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L463-L464)

```diff
-     function Yf(ff) {
-       return ff < 65536 ? 1 : 2
+     function Fx(xx, Ex, Hx, Kx, rx) {
+       let {
+         rot: vx,
+         half: Bx
+       } = rx;
+       const [ox, fx] = (0, bx.k)(vx, Bx), cx = wx(xx, Ex + ox, Hx, Kx + fx);
+       return null !== cx && cx.rot === vx && cx.half === bx.p[Bx]
```

#### 22. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L466-L514` → after: `L286-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L286-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L286-L290) · [Before (L466-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L466-L514)

```diff
-     const Af = /\r\n?|\n/;
-     var Sf = function(ff) {
-       return ff[ff.Simple = 0] = "Simple", ff[ff.TrackDel = 1] = "TrackDel", ff[ff.TrackBefore = 2] = "TrackBefore", ff[ff.TrackAfter = 3] = "TrackAfter", ff
-     }(Sf || (Sf = {}));
-     class Vf {
-       constructor(ff) {
-         this.sections = ff
-       }
-       get length() {
-         let ff = 0;
-         for (let tf = 0; tf < this.sections.length; tf += 2) ff += this.sections[tf];
-         return ff
-       }
-       get newLength() {
-         let ff = 0;
-         for (let tf = 0; tf < this.sections.length; tf += 2) {
- ... (33 more removed lines; see GitHub link above)
+     var Xx = Hx(12166);
+     var qx = Hx(43492);
+     const gx = [new class {
+       constructor() {
+         this.reshapeOffsets = Px
```

#### 23. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L516-L533` → after: `L292-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L292-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L292-L312) · [Before (L516-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L516-L533)

```diff
-       mapPos(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
-           If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sf.Simple,
-           bf = 0,
-           ef = 0;
-         for (let Lf = 0; Lf < this.sections.length;) {
-           let nf = this.sections[Lf++],
-             Ef = this.sections[Lf++],
-             af = bf + nf;
-           if (Ef < 0) {
-             if (af > ff) return ef + (ff - bf);
-             ef += nf
-           } else {
-             if (If != Sf.Simple && af >= ff && (If == Sf.TrackDel && bf < ff && af > ff || If == Sf.TrackBefore && bf < ff || If == Sf.TrackAfter && af > ff)) return null;
-             if (af > ff || af == ff && tf < 0 && !nf) return ff == bf || tf < 0 ? ef : ef + Ef;
-             ef += Ef
- ... (2 more removed lines; see GitHub link above)
+       handles(xx) {
+         var Ex;
+         return "Stairs" === (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.model)
+       }
+       affects(xx) {
+         return this.handles(xx)
+       }
+       shape(xx, Ex, Hx, rx, vx) {
+         const Bx = this.stairsOf(vx),
+           ox = this.cornerAt(xx, Ex, Hx, rx, Bx),
+           cx = Bx.half === fx.e.top ? "top" : "bot";
+         return (0, Kx.l)(`${Kx.h[vx].meta.rootName}|meta|rot${Bx.rot}|${cx}${null===ox?"":`|${ox}`}`)
+       }
+       stairsOf(xx) {
+         const {
+           rot: Ex,
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L538-L545` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L315-L317) · [Before (L538-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L538-L545)

```diff
-       touchesRange(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff;
-         for (let If = 0, bf = 0; If < this.sections.length && bf <= tf;) {
-           let ef = bf + this.sections[If++];
-           if (this.sections[If++] >= 0 && bf <= tf && ef >= ff) return !(bf < ff && ef > tf) || "cover";
-           bf = ef
-         }
-         return !1
+       stairsAt(xx, Ex, Hx, Kx) {
+         const rx = xx(Ex, Hx, Kx);
+         return this.handles(rx) ? this.stairsOf(rx) : null
```

#### 25. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L547-L552` → after: `L319-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L319-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L319-L333) · [Before (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L547-L552)

```diff
-       toString() {
-         let ff = "";
-         for (let tf = 0; tf < this.sections.length;) {
-           let If = this.sections[tf++],
-             bf = this.sections[tf++];
-           ff += (ff ? " " : "") + If + (bf >= 0 ? ":" + bf : "")
+       cornerAt(xx, Ex, Hx, Kx, rx) {
+         let {
+           rot: vx,
+           half: Bx
+         } = rx;
+         const ox = cx[vx],
+           fx = rx => {
+             let [ox, fx] = rx;
+             const cx = this.stairsAt(xx, Ex + ox, Hx, Kx + fx);
+             return null !== cx && cx.rot === vx && cx.half === Bx
+           },
+           Px = this.stairsAt(xx, Ex + ox[0], Hx, Kx + ox[1]);
+         if (null !== Px && Px.half === Bx) {
+           const xx = cx[Px.rot];
+           if (hx(ox, xx) && !fx([-xx[0], -xx[1]])) return px(xx, Tx(ox)) ? "outerLeft" : "outerRight"
```

#### 26. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L554-L590` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L335-L338) · [Before (L554-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L554-L590)

```diff
-         return ff
-       }
-       toJSON() {
-         return this.sections
-       }
-       static fromJSON(ff) {
-         if (!Array.isArray(ff) || ff.length % 2 || ff.some((ff => "number" != typeof ff))) throw new RangeError("Invalid JSON representation of ChangeDesc");
-         return new Vf(ff)
-       }
-       static create(ff) {
-         return new Vf(ff)
-       }
-     }
-     class jf extends Vf {
-       constructor(ff, tf) {
-         super(ff), this.inserted = tf
- ... (21 more removed lines; see GitHub link above)
+         const Zx = this.stairsAt(xx, Ex - ox[0], Hx, Kx - ox[1]);
+         if (null !== Zx && Zx.half === Bx) {
+           const xx = cx[Zx.rot];
+           if (hx(ox, xx) && !fx(xx)) return px(xx, Tx(ox)) ? "innerLeft" : "innerRight"
```

#### 27. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L592` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L340) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L592)

```diff
-         return new jf(tf, If)
+         return null
```

#### 28. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L594-L595` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L342-L344) · [Before (L594-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L594-L595)

```diff
-       compose(ff) {
-         return this.empty ? ff : ff.empty ? this : hf(this, ff, !0)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = vx, this.rootIds = new Set(rx.h.map((xx => (0, Kx.l)(xx))))
```

#### 29. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L597-L599` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L346-L349) · [Before (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L597-L599)

```diff
-       map(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return ff.empty ? this : mf(this, ff, tf, !0)
+       handles(xx) {
+         var Ex;
+         const Hx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta;
+         return void 0 !== Hx && this.rootIds.has(Hx.rootId)
```

#### 30. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L601-L602` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L351-L352) · [Before (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L601-L602)

```diff
-       iterChanges(ff) {
-         yf(this, ff, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+       affects(xx) {
+         return this.handles(xx)
```

#### 31. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L604-L605` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L354-L355) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L604-L605)

```diff
-       get desc() {
-         return Vf.create(this.sections)
+       placedBy(xx) {
+         return Kx.h[xx].meta.rootName === rx.n ? null : rx.n
```

#### 32. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L607-L625` → after: `L357-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L357-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L357-L392) · [Before (L607-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L607-L625)

```diff
-       filter(ff) {
-         let tf = [],
-           If = [],
-           bf = [],
-           ef = new vf(this);
-         ff: for (let Lf = 0, nf = 0;;) {
-           let Ef = Lf == ff.length ? 1e9 : ff[Lf++];
-           for (; nf < Ef || nf == Ef && 0 == ef.len;) {
-             if (ef.done) break ff;
-             let ff = Math.min(ef.len, Ef - nf);
-             Rf(bf, ff, -1);
-             let Lf = -1 == ef.ins ? -1 : 0 == ef.off ? ef.ins : 0;
-             Rf(tf, ff, Lf), Lf > 0 && Pf(If, tf, ef.text), ef.forward(ff), nf += ff
-           }
-           let af = ff[Lf++];
-           for (; nf < af;) {
- ... (3 more removed lines; see GitHub link above)
+       shape(xx, Ex, Hx, vx, Bx) {
+         const {
+           rootId: ox,
+           rootName: fx,
+           rot: cx
+         } = Kx.h[Bx].meta;
+         let Tx = 0;
+         return rx.v[cx].forEach(((rx, Bx) => {
+           var fx;
+           let [px, hx, Px] = rx;
+           const Zx = null === (fx = Kx.h[xx(Ex + px, Hx + hx, vx + Px)]) || void 0 === fx ? void 0 : fx.meta;
+           (null === Zx || void 0 === Zx ? void 0 : Zx.rootId) === ox && Zx.rot === cx && (Tx |= 1 << Bx)
+         })), (0, Kx.l)((0, rx.f)(fx, cx, Tx))
+       }
+     }, ...Bx.b.map((xx => new ox.b(xx))), new class {
+       constructor() {
+ ... (20 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L627-L631` → after: `L394-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L394-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L394-L421) · [Before (L627-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L627-L631)

```diff
-         }
-         return {
-           changes: new jf(tf, If),
-           filtered: Vf.create(bf)
-         }
+           return (0, Kx.l)((0, Zx.$)(vx, !1))
+         }(xx, Ex, Hx, rx, fx) : (0, Kx.l)((0, Zx.O)(ox, fx, function(xx, Ex, Hx, rx, vx) {
+           const [Bx, ox] = Zx.f[vx - 1], fx = (vx, Bx) => function(xx, Ex, Hx) {
+             var rx;
+             const vx = null === (rx = Kx.h[xx]) || void 0 === rx ? void 0 : rx.meta;
+             if (!vx) return !1;
+             const Bx = vx.rootName,
+               ox = Gx.has(Bx) || tx(xx);
+             if (!ox && !ux.has(Bx) && Bx !== Yx) return !1;
+             const [fx, cx] = Zx.f[vx.rot - 1];
+             if (ox && fx === -Ex && cx === -Hx) return !0;
+             if (ux.has(Bx)) return fx === Ex && cx === Hx;
+             const Tx = Kx.h[xx].name;
+             return (Bx === Yx ? (0, Zx.Y)(Tx, fx, cx) : Bx === Sx ? [(0, Zx.P)(Tx, fx, cx)] : []).some((xx => {
+               let [Kx, rx] = xx;
+               return Kx === -Ex && rx === -Hx
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L633-L638` → after: `L423-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L423-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L423-L443) · [Before (L633-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L633-L638)

```diff
-       toJSON() {
-         let ff = [];
-         for (let tf = 0; tf < this.sections.length; tf += 2) {
-           let If = this.sections[tf],
-             bf = this.sections[tf + 1];
-           bf < 0 ? ff.push(If) : 0 == bf ? ff.push([If]) : ff.push([If].concat(this.inserted[tf >> 1].toJSON()))
+       handles(xx) {
+         var Ex;
+         return (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootId) === this.rootId
+       }
+       affects(xx) {
+         return this.handles(xx)
+       }
+       shape(xx, Ex, Hx, rx, vx, Bx, ox) {
+         const fx = nx(vx);
+         return Bx ? (0, Kx.l)(Dx(fx.rot, this.reshapedHalf(xx, Ex, Hx, rx, fx))) : (0, Kx.l)(Dx(fx.rot, ox ? null : this.placedHalf(xx, Ex, Hx, rx, fx.rot)))
+       }
+       placedHalf(xx, Ex, Hx, Kx, rx) {
+         const [vx, Bx] = Ax.b[rx];
+         for (const [ox, fx] of [
+             ["right", 1],
+             ["left", -1]
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L640` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L445) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L640)

```diff
-         return ff
+         return null
```

#### 36. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L642-L652` → after: `L447-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L447-L451) · [Before (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L642-L652)

```diff
-       static of (ff, tf, If) {
-         let bf = [],
-           ef = [],
-           Lf = 0,
-           nf = null;
- 
-         function Ef() {
-           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !bf.length) return;
-           Lf < tf && Rf(bf, tf - Lf, -1);
-           let ff = new jf(bf, ef);
-           nf = nf ? nf.compose(ff.map(nf)) : ff, bf = [], ef = [], Lf = 0
+       reshapedHalf(xx, Ex, Hx, Kx, rx) {
+         if (null !== rx.half && Fx(xx, Ex, Hx, Kx, rx)) return rx.half;
+         for (const vx of ["right", "left"]) {
+           const [Bx, ox] = (0, bx.k)(rx.rot, vx), fx = wx(xx, Ex + Bx, Hx, Kx + ox);
+           if (null !== fx && fx.rot === rx.rot && fx.half === bx.p[vx]) return vx
```

#### 37. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L654-L672` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L453) · [Before (L654-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L654-L672)

```diff
-         return function ff(af) {
-           if (Array.isArray(af))
-             for (let tf of af) ff(tf);
-           else if (af instanceof jf) {
-             if (af.length != tf) throw new RangeError(`Mismatched change set length (got ${af.length}, expected ${tf})`);
-             Ef(), nf = nf ? nf.compose(af.map(nf)) : af
-           } else {
-             let {
-               from: ff,
-               to: nf = ff,
-               insert: df
-             } = af;
-             if (ff > nf || ff < 0 || nf > tf) throw new RangeError(`Invalid change range ${ff} to ${nf} (in doc of length ${tf})`);
-             let sf = df ? "string" == typeof df ? of.of(df.split(If || Af)) : df : of.empty,
-               Df = sf.length;
-             if (ff == nf && 0 == Df) return;
- ... (3 more removed lines; see GitHub link above)
+         return null
```

#### 38. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L674-L675` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L455-L457) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L674-L675)

```diff
-       static empty(ff) {
-         return new jf(ff ? [ff, -1] : [], [])
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = []
```

#### 39. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L677-L693` → after: `L459-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L459-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L459-L462) · [Before (L677-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L677-L693)

```diff
-       static fromJSON(ff) {
-         if (!Array.isArray(ff)) throw new RangeError("Invalid JSON representation of ChangeSet");
-         let tf = [],
-           If = [];
-         for (let bf = 0; bf < ff.length; bf++) {
-           let ef = ff[bf];
-           if ("number" == typeof ef) tf.push(ef, -1);
-           else {
-             if (!Array.isArray(ef) || "number" != typeof ef[0] || ef.some(((ff, tf) => tf && "string" != typeof ff))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == ef.length) tf.push(ef[0], 0);
-             else {
-               for (; If.length < bf;) If.push(of.empty);
-               If[bf] = of.of(ef.slice(1)), tf.push(ef[0], If[bf].length)
-             }
-           }
-         }
- ... (1 more removed lines; see GitHub link above)
+       handles(xx) {
+         var Ex;
+         const Hx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootId;
+         return void 0 !== Hx && !0 === Kx.h[Hx].connectedTexture
```

#### 40. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L695-L696` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L464-L465) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L695-L696)

```diff
-       static createSet(ff, tf) {
-         return new jf(ff, tf)
+       affects() {
+         return !1
```

#### 41. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L700-L713` → after: `L485-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L485-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L485-L488) · [Before (L700-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L700-L713)

```diff
-     function Rf(ff, tf, If) {
-       let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == tf && If <= 0) return;
-       let ef = ff.length - 2;
-       ef >= 0 && If <= 0 && If == ff[ef + 1] ? ff[ef] += tf : ef >= 0 && 0 == tf && 0 == ff[ef] ? ff[ef + 1] += If : bf ? (ff[ef] += tf, ff[ef + 1] += If) : ff.push(tf, If)
-     }
- 
-     function Pf(ff, tf, If) {
-       if (0 == If.length) return;
-       let bf = tf.length - 2 >> 1;
-       if (bf < ff.length) ff[ff.length - 1] = ff[ff.length - 1].append(If);
-       else {
-         for (; ff.length < bf;) ff.push(of.empty);
-         ff.push(If)
+     function Ix(xx) {
+       for (const Kx of gx) {
+         var Ex, Hx;
+         if (Kx.handles(xx)) return null !== (Ex = null === (Hx = Kx.placedBy) || void 0 === Hx ? void 0 : Hx.call(Kx, xx)) && void 0 !== Ex ? Ex : null
```

#### 42. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L718-L729` → after: `L510-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L510-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L510-L513) · [Before (L718-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L718-L729)

```diff
-       let bf = ff.inserted;
-       for (let ef = 0, Lf = 0, nf = 0; nf < ff.sections.length;) {
-         let Ef = ff.sections[nf++],
-           af = ff.sections[nf++];
-         if (af < 0) ef += Ef, Lf += Ef;
-         else {
-           let df = ef,
-             sf = Lf,
-             Df = of.empty;
-           for (; df += Ef, sf += af, af && bf && (Df = Df.append(bf[nf - 2 >> 1])), !(If || nf == ff.sections.length || ff.sections[nf + 1] < 0);) Ef = ff.sections[nf++], af = ff.sections[nf++];
-           tf(ef, df, Lf, sf, Df), ef = df, Lf = sf
-         }
+       const Kx = new Set([vx.e, vx.c, px, ...Ex, ...Hx, ...xx ? [Bx.i] : []]);
+       return {
+         makers: new Set(Ex),
+         roots: Kx
```

#### 43. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L733-L773` → after: `L538-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L538-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L538-L548) · [Before (L733-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L733-L773)

```diff
-     function mf(ff, tf, If) {
-       let bf = [],
-         ef = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         Lf = new vf(ff),
-         nf = new vf(tf),
-         Ef = 0;
-       for (let af = -1;;) {
-         if (++Ef > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (Lf.done && nf.len || nf.done && Lf.len) throw new Error("Mismatched change set lengths");
-         if (-1 == Lf.ins && -1 == nf.ins) {
-           let ff = Math.min(Lf.len, nf.len);
-           Rf(bf, ff, -1), Lf.forward(ff), nf.forward(ff)
-         } else if (nf.ins >= 0 && (Lf.ins < 0 || af == Lf.i || 0 == Lf.off && (nf.len < Lf.len || nf.len == Lf.len && !If))) {
-           let ff = nf.len;
-           for (Rf(bf, nf.ins, -1); ff;) {
-             if (++Ef > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
- ... (25 more removed lines; see GitHub link above)
+     function dx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const Hx = Kx.h[xx],
+         rx = null === Hx || void 0 === Hx ? void 0 : Hx.meta.rootName,
+         hx = Px[Ex];
+       if (!rx || !hx.roots.has(rx)) return null;
+       if ((0, vx.j)(rx)) return (0, Bx.E)(Hx.name) === Ex ? fx : null;
+       if (rx === Bx.i) return cx;
+       if (rx === px) return Hx.name.endsWith("|Water") ? Tx : null;
+       const [Zx, jx] = ox.f[(Hx.meta.rot || 1) - 1];
+       return (0, Bx.H)(hx.makers.has(rx) ? "maker" : "user", [-Zx, 0, -jx])
```

#### 44. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L776-L886` → after: `L551-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L551-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L551-L562) · [Before (L776-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L776-L886)

```diff
-     function hf(ff, tf) {
-       let If = [],
-         bf = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         ef = new vf(ff),
-         Lf = new vf(tf),
-         nf = 0;
-       for (let Ef = !1;;) {
-         if (++nf > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (ef.done && Lf.done) return bf ? jf.createSet(If, bf) : Vf.create(If);
-         if (0 == ef.ins) Rf(If, ef.len, 0, Ef), ef.next();
-         else if (0 != Lf.len || Lf.done) {
-           if (ef.done || Lf.done) throw new Error("Mismatched change set lengths");
-           {
-             let ff = Math.min(ef.len2, Lf.len),
-               tf = If.length;
-             if (-1 == ef.ins) {
- ... (95 more removed lines; see GitHub link above)
+     function Gx(xx, Ex, Hx, rx) {
+       let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+         makers: ox
+       } = Px[vx];
+       return Yx.some(((cx, Tx) => {
+         var px, hx;
+         let [Px, Zx, jx] = cx;
+         const Yx = xx(Ex + Px, Hx + Zx, rx + jx),
+           Gx = dx(Yx, vx);
+         return null !== Gx && ox.has(null !== (px = null === (hx = Kx.h[Yx]) || void 0 === hx ? void 0 : hx.meta.rootName) && void 0 !== px ? px : "") && !(0, Bx.L)(fx, Gx, Sx[Tx])
+       }))
```

#### 45. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L888-L966` → after: `L564-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L564-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L564-L567) · [Before (L888-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L888-L966)

```diff
-     class Gf {
-       constructor(ff, tf) {
-         this.zD = ff, this.mainIndex = tf
-       }
-       map(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return ff.empty ? this : Gf.create(this.zD.map((If => If.map(ff, tf))), this.mainIndex)
-       }
-       eq(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.zD.length != ff.zD.length || this.mainIndex != ff.mainIndex) return !1;
-         for (let If = 0; If < this.zD.length; If++)
-           if (!this.zD[If].eq(ff.zD[If], tf)) return !1;
-         return !0
-       }
-       get main() {
- ... (63 more removed lines; see GitHub link above)
+ 
+     function ux(xx) {
+       const Ex = Kx.h[xx];
+       return Ex ? (0, Bx.E)(Ex.name) : null
```

#### 46. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L969-L971` → after: `L571-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L571-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L571-L599) · [Before (L969-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L969-L971)

```diff
-     function Zf(ff, tf) {
-       for (let If of ff.zD)
-         if (If.to > tf) throw new RangeError("Selection points outside of document")
+     function Rx(xx) {
+       if (!ax) {
+         ax = new Map;
+         for (const xx of ["water", "cryo"])
+           for (let Ex = 0; Ex < 64; Ex++)
+             for (const Hx of [!1, !0]) ax.set((0, vx.m)(xx, Ex, Hx), {
+               Th: xx,
+               mask: Ex,
+               full: Hx
+             })
+       }
+       return ax.get(xx)
+     }
+     const tx = new Map(Array.from({
+       length: vx.i + 1
+     }, ((xx, Ex) => [(0, vx.n)(Ex), Ex])));
+ ... (13 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L975-L979` → after: `L602-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L602-L603) · [Before (L975-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L975-L979)

```diff
-       constructor(ff, tf, If, bf, ef) {
-         this.combine = ff, this.compareInput = tf, this.compare = If, this.isStatic = bf, this.id = xf++, this.default = ff([]), this.extensions = "function" == typeof ef ? ef(this) : ef
-       }
-       get reader() {
-         return this
+       constructor() {
+         this.reshapeOffsets = Yx
```

#### 48. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L981-L983` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L605-L606) · [Before (L981-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L981-L983)

```diff
-       static define() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         return new Mf(ff.combine || (ff => ff), ff.compareInput || ((ff, tf) => ff === tf), ff.compare || (ff.combine ? (ff, tf) => ff === tf : Wf), !!ff.static, ff.enables)
+       handles(xx) {
+         return null !== ux(xx)
```

#### 49. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L985-L986` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L608-L610) · [Before (L985-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L985-L986)

```diff
-       of(ff) {
-         return new qf([], this, 0, ff)
+       affects(xx) {
+         var Ex, Hx;
+         return Zx.has(null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : "")
```

#### 50. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L988-L1008` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L612) · [Before (L988-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L988-L1008)

```diff
-       compute(ff, tf) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new qf(ff, this, 1, tf)
-       }
-       computeN(ff, tf) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new qf(ff, this, 2, tf)
-       }
-       from(ff, tf) {
-         return tf || (tf = ff => ff), this.compute([ff], (If => tf(If.field(ff))))
-       }
-     }
- 
-     function Wf(ff, tf) {
-       return ff == tf || ff.length == tf.length && ff.every(((ff, If) => ff === tf[If]))
-     }
- ... (5 more removed lines; see GitHub link above)
+       placedBy(xx) {
```

#### 51. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1010-L1090` → after: `L614-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L614-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L614-L646) · [Before (L1010-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L1010-L1090)

```diff
-         let If = this.value,
-           bf = this.facet.compareInput,
-           ef = this.id,
-           Lf = ff[ef] >> 1,
-           nf = 2 == this.type,
-           Ef = !1,
-           af = !1,
-           df = [];
-         for (let sf of this.dependencies) "doc" == sf ? Ef = !0 : "selection" == sf ? af = !0 : 0 == (1 & (null !== (tf = ff[sf.id]) && void 0 !== tf ? tf : 1)) && df.push(ff[sf.id]);
-         return {
-           create: ff => (ff.values[Lf] = If(ff), 1),
-           update(ff, tf) {
-             if (Ef && tf.docChanged || af && (tf.docChanged || tf.selection) || pf(ff, df)) {
-               let tf = If(ff);
-               if (nf ? !gf(tf, ff.values[Lf], bf) : !bf(tf, ff.values[Lf])) return ff.values[Lf] = tf, 1
-             }
- ... (65 more removed lines; see GitHub link above)
+         return (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootName) === vx.c ? vx.e : null
+       }
+       shape(xx, Ex, Hx, rx, ox, cx) {
+         var Tx, px, hx;
+         const Px = null !== (Tx = null === (px = Kx.h[ox]) || void 0 === px ? void 0 : px.name) && void 0 !== Tx ? Tx : "",
+           Zx = cx || Px !== vx.e ? null !== (hx = (0, Bx.E)(Px)) && void 0 !== hx ? hx : "water" : function(xx, Ex, Hx, Kx) {
+             return Yx.some(((rx, vx) => {
+               let [ox, cx, Tx] = rx;
+               const px = dx(xx(Ex + ox, Hx + cx, Kx + Tx), "cryo");
+               return null !== px && "port" !== px.kind && (0, Bx.L)(fx, px, Sx[vx])
+             })) ? "cryo" : "water"
+           }(xx, Ex, Hx, rx),
+           jx = function(xx, Ex, Hx, Kx) {
+             let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
+               vx = 0;
+             return Yx.forEach(((ox, cx) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1092-L1430` → after: `L648-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L648-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L648-L667) · [Before (L1092-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L1092-L1430)

```diff
-     class ft {
-       constructor(ff, tf, If, bf, ef) {
-         this.id = ff, this.createF = tf, this.updateF = If, this.compareF = bf, this.spec = ef, this.provides = void 0
-       }
-       static define(ff) {
-         let tf = new ft(xf++, ff.create, ff.update, ff.compare || ((ff, tf) => ff === tf), ff);
-         return ff.provide && (tf.provides = ff.provide(tf)), tf
-       }
-       create(ff) {
-         let tf = ff.facet(Hf).find((ff => ff.field == this));
-         return ((null === tf || void 0 === tf ? void 0 : tf.create) || this.createF)(ff)
-       }
-       slot(ff) {
-         let tf = ff[this.id] >> 1;
-         return {
-           create: ff => (ff.values[tf] = this.create(ff), 1),
- ... (323 more removed lines; see GitHub link above)
+     const Kx = ["Chest", "Loot Chest", "Moonstone Chest"],
+       rx = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+         name: "Furnace",
+         exactMatch: !0
+       }, {
+         name: "Artisan Bench",
+         exactMatch: !0
+       }, {
+         name: "Potion Table",
+         exactMatch: !0
+       }, {
+         name: "Salvaging Table",
+         exactMatch: !0
+ ... (4 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1433-L2145` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/323.js#L670) · [Before (L1433-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/323.js#L1433-L2145)

```diff
-       return null == ff ? At : Array.isArray(ff) ? ff : [ff]
-     }
-     var Vt = function(ff) {
-       return ff[ff.Word = 0] = "Word", ff[ff.Space = 1] = "Space", ff[ff.Other = 2] = "Other", ff
-     }(Vt || (Vt = {}));
-     const jt = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
-     let Rt;
-     try {
-       Rt = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
-     } catch (LI) {}
- 
-     function Pt(ff) {
-       return tf => {
-         if (!/\S/.test(tf)) return Vt.Space;
-         if (function(ff) {
-             if (Rt) return Rt.test(ff);
- ... (697 more removed lines; see GitHub link above)
+       return rx.find((Ex => Ex.exactMatch ? xx === Ex.name : xx.includes(Ex.name)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L22` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/324.js#L4) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/324.js#L4-L22)

```diff
-   53347: ff => {
-     function tf(ff) {
-       var tf = new Error("Cannot find module '" + ff + "'");
-       throw tf.code = "MODULE_NOT_FOUND", tf
-     }
-     tf.keys = () => [], tf.resolve = tf, tf.id = 53347, ff.exports = tf
-   },
-   53419: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => bf,
-       e: () => ef
-     });
-     const bf = "Sends one question to the AI",
-       ef = {
-         title: bf,
-         "data-asks-ai": !0
- ... (3 more removed lines; see GitHub link above)
+   43572: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L24` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/324.js#L6-L7) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/324.js#L24)

```diff
-       e: () => bf
+       d: () => ax,
+       f: () => Gx
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L26-L2598` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/324.js#L9-L19) · [Before (L26-L2598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/324.js#L26-L2598)

```diff
-     const bf = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (2557 more removed lines; see GitHub link above)
+     var Kx = Hx(41556),
+       rx = Hx(41563),
+       vx = Hx(41363),
+       Bx = Hx(41527),
+       ox = Hx(41554),
+       fx = Hx(41552),
+       cx = Hx(41432),
+       Tx = Hx(41442),
+       px = Hx(41651),
+       hx = Hx(41760),
+       Px = Hx(41612);
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L2600-L4081` → after: `L21-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L21-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/324.js#L21-L46) · [Before (L2600-L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/324.js#L2600-L4081)

```diff
- 	// Not defined on client, must be defined on server
- 	boughtCallback?: (
- 		playerId: PlayerId,
- 		cost: number,
- 		currency: string,
- 		categoryKey: ShopCategoryKey,
- 		itemKey: ShopItemKey,
- 		userInput: string,
- 		amount: number | undefined,
- 	) => void
- 	sell?: boolean // Optional, defaults to false. If true, the sign of "cost" is flipped. So a "cost" of -25 would give the player 25 currency AND be displayed as "25" (instead of -25)
- 	sortPriority?: number // Descending, bigger number means closer to the top
- 	hidden?: boolean
- 	smp?: SmpShopItemMeta // Set by the SMP marketplace plugin only, for its own shop screens
- 	loadout?: LoadoutShopItemMeta // Set by Cube Warfare only, for its loadout screen
- 	bedwars?: BedwarsShopItemMeta // Set by classic Bedwars only, for its shop skin
- ... (1466 more removed lines; see GitHub link above)
+     function Zx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const Kx = Ex.width,
+         rx = Ex.height;
+       if (xx instanceof Float32Array) {
+         let Ex = xx.byteLength / xx.BYTES_PER_ELEMENT;
+         const Hx = new Uint8Array(Ex);
+         for (; --Ex >= 0;) {
+           let Kx = xx[Ex];
+           Kx < 0 ? Kx = 0 : Kx > 1 && (Kx = 1), Hx[Ex] = 255 * Kx
+         }
+         xx = Hx
+       }
+       const vx = document.createElement("canvas");
+       vx.width = Kx, vx.height = rx;
+       const Bx = vx.getContext("2d");
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4336-L4337` → after: `L49-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L49-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/324.js#L49-L539) · [Before (L4336-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/324.js#L4336-L4337)

```diff
-       var tf = new Error("Cannot find module '" + ff + "'");
-       throw tf.code = "MODULE_NOT_FOUND", tf
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Kx = xx.getInternalTexture();
+       if (!Kx) return null;
+       const rx = xx._readPixelsSync(Ex, Hx);
+       return rx ? Zx(rx, xx.getSize(), Kx.invertY) : null
+     }
+     async function Yx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const Kx = xx.getInternalTexture();
+       if (!Kx) return null;
+       const rx = await xx.readPixels(Ex, Hx);
+       return rx ? Zx(rx, xx.getSize(), Kx.invertY) : null
+     }
+     var Sx = Hx(41962),
+ ... (475 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4339-L4348` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/324.js#L541) · [Before (L4339-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/324.js#L4339-L4348)

```diff
-     tf.keys = () => [], tf.resolve = tf, tf.id = 53397, ff.exports = tf
-   },
-   53342: () => {},
-   53387: () => {},
-   53369: () => {},
-   53406: () => {},
-   53384: () => {},
-   53377: () => {},
-   53360: () => {},
-   53393: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/325.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/325.js#L4-L6)

```diff
-   53332: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => bf
+   53031: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => Kx
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L8-L7377` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/325.js#L8-L64) · [Before (L8-L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/325.js#L8-L7377)

```diff
-     const bf = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7354 more removed lines; see GitHub link above)
+     const Kx = {
+       welcome: Hx.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Hx.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Hx.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Hx.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Hx.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Hx.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Hx.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Hx.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Hx.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Hx.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Hx.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Hx.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Hx.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Hx.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Hx.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L9` → after: `L4-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L4-L58) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L4-L9)

```diff
-   53340: (ff, tf, If) => {
-     function bf() {
-       return bf = Object.assign ? Object.assign.bind() : function(ff) {
-         for (var tf = 1; tf < arguments.length; tf++) {
-           var If = arguments[tf];
-           for (var bf in If)({}).hasOwnProperty.call(If, bf) && (ff[bf] = If[bf])
+   53411: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => iE
+     });
+     var Kx = Hx(53415),
+       rx = Hx(53462),
+       vx = Hx(53464),
+       Bx = Hx(76),
+       ox = Hx(89),
+       fx = Hx(53482),
+       cx = Hx(53485),
+       Tx = Hx(7126),
+       px = Hx(53494),
+       hx = Hx(2395),
+       Px = Hx(53501),
+       Zx = Hx(53517),
+ ... (39 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L12` → after: `L61-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L61-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L61-L70) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L12)

```diff
-       }, bf.apply(null, arguments)
+       }
+       eq(xx) {
+         return this.colour === xx.colour && this.playerName === xx.playerName && this.showName === xx.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L14-L16` → after: `L72-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L72-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L72-L153) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L14-L16)

```diff
-     If.d(tf, {
-       b: () => zf,
-       f: () => Ef
+ 
+     function Lx(xx, Ex) {
+       const Hx = [],
+         Kx = [];
+       for (const [, Bx] of xx) {
+         const xx = Ex - Bx.lastMoved < kx;
+         if (Hx.push({
+             pos: Bx.head,
+             decoration: wx.c.widget({
+               widget: new mx(Bx.colour, Bx.playerName, xx),
+               side: 1
+             })
+           }), Bx.anchor !== Bx.head) {
+           const xx = Math.min(Bx.anchor, Bx.head),
+             Ex = Math.max(Bx.anchor, Bx.head);
+           Kx.push({
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L18-L32` → after: `L155-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L155-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L155-L223) · [Before (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L18-L32)

```diff
-     var ef = !1;
-     try {
-       ef = "undefined" !== typeof localStorage
-     } catch (Xf) {}
-     var Lf = "undefined" !== typeof process,
-       nf = ef && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Lf && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(ff) {
-         return ""
+     const Wx = nx.L.define(),
+       ix = wx.c.mark({
+         class: "CodeInsertFlash"
+       }),
+       zx = nx.P.define({
+         create: () => wx.c.none,
+         update(xx, Ex) {
+           let Hx = xx.map(Ex.changes);
+           for (const Kx of Ex.effects) Kx.is(Wx) && (Hx = Kx.value ? wx.c.set(ix.range(Kx.value.from, Kx.value.to)) : wx.c.none);
+           return Hx
+         },
+         provide: xx => wx.h.mK.from(xx)
+       }),
+       Nx = nx.P.define({
+         create: () => !1,
+         update: (xx, Ex) => xx || void 0 !== Ex.annotation(nx.V.userEvent) && !Ex.annotation(nx.V.remote)
+ ... (53 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L35-L61` → after: `L256-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L256-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L256-L276) · [Before (L35-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L35-L61)

```diff
-     function Ef(ff, tf, If, ef, Lf) {
-       void 0 === ef && (ef = {});
-       var nf = bf({}, sf(If), ef),
-         Ef = function(ff, tf, If, ef, Lf) {
-           var nf = [].concat(tf),
-             Ef = uf(ff, If, ef),
-             af = Ef.compilerHost,
-             df = Ef.updateFile,
-             sf = Ef.deleteFile,
-             Df = new Map,
-             zf = 0,
-             Xf = bf({}, af, {
-               getProjectVersion: function() {
-                 return zf.toString()
-               },
-               getCompilationSettings: function() {
- ... (11 more removed lines; see GitHub link above)
+     function rE(xx, Ex) {
+       const {
+         t: Hx
+       } = (0, KE.J)();
+       (0, tx.g)("CodeEditorInsertText", (Kx => {
+         let {
+           text: rx,
+           focus: vx
+         } = Kx;
+         const Bx = xx.current,
+           ox = null !== Bx && void 0 !== Bx && Bx.dom.isConnected ? function(xx, Ex) {
+             if (!sx(xx)) return null;
+             const {
+               from: Hx,
+               to: Kx
+             } = xx.selection.main, rx = Hx + Ex.length;
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L63-L64` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L278-L279) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L63-L64)

```diff
-               getScriptVersion: function(ff) {
-                 return Df.get(ff) || "0"
+               selection: {
+                 anchor: rx
```

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L66` → after: `L281-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L281-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L281-L297) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L66)

```diff
-               writeFile: ff.writeFile
+               effects: [wx.h.scrollIntoView(rx, {
+                 y: "center"
+               }), Wx.of({
+                 from: Hx,
+                 to: rx
+               })],
+               userEvent: "input"
+             }
+           }(Bx.state, rx) : null;
+         null !== Bx && null !== ox ? (Bx.dispatch(ox), vx && Bx.focus(), setTimeout((() => {
+           Bx.dom.isConnected && Bx.dispatch({
+             effects: Wx.of(null)
+           })
+         }), 1500)) : (0, HE.j)(rx).then((() => {
+           Ex({
+             message: Hx("codeEditorWorld:pickCopied", {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L68-L95` → after: `L299-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L299-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L299-L363) · [Before (L68-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L68-L95)

```diff
-             of = {
-               languageServiceHost: Xf,
-               updateFile: function(ff) {
-                 zf++, Df.set(ff.fileName, zf.toString()), nf.includes(ff.fileName) || nf.push(ff.fileName), df(ff)
-               },
-               deleteFile: function(ff) {
-                 zf++, Df.set(ff.fileName, zf.toString());
-                 var tf = nf.indexOf(ff.fileName); - 1 !== tf && nf.splice(tf, 1), sf(ff)
-               }
-             };
-           return of
-         }(ff, tf, nf, If, Lf),
-         af = Ef.languageServiceHost,
-         df = Ef.updateFile,
-         Df = Ef.deleteFile,
-         zf = If.createLanguageService(af),
- ... (12 more removed lines; see GitHub link above)
+             type: "success"
+           })
+         }), (xx => {
+           console.error("Pick could not copy the coordinates", xx), Ex({
+             message: Hx("codeEditorWorld:pickPlaceCursor", {
+               coords: rx
+             }),
+             type: "warning"
+           })
+         }))
+       }))
+     }
+     var vE = Hx(53455);
+     const BE = "#e45649",
+       oE = "#383a42",
+       fE = "#696c77",
+ ... (49 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L97-L98` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L365-L366) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L97-L98)

```diff
-         createFile: function(ff, tf) {
-           df(If.createSourceFile(ff, tf, nf.target, !1))
+         ".cm-activeLineGutter": {
+           backgroundColor: TE
```

#### 10. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L100-L110` → after: `L368-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L368-L371) · [Before (L100-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L100-L110)

```diff
-         updateFile: function(ff, tf, bf) {
-           var ef = zf.getProgram().getSourceFile(ff);
-           if (!ef) throw new Error("Did not find a source file for " + ff);
-           var Lf = ef.text,
-             nf = null != bf ? bf : If.createTextSpan(0, Lf.length),
-             Ef = Lf.slice(0, nf.start) + tf + Lf.slice(nf.start + nf.length),
-             af = If.updateSourceFile(ef, Ef, {
-               span: nf,
-               newLength: tf.length
-             });
-           df(af)
+         ".cm-foldPlaceholder": {
+           backgroundColor: "transparent",
+           border: "none",
+           color: "#555"
```

#### 11. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L112-L114` → after: `L373-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L373-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L373-L389) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L112-L114)

```diff
-         deleteFile: function(ff) {
-           var tf = zf.getProgram().getSourceFile(ff);
-           tf && Df(tf)
+         ".cm-tooltip": {
+           border: "none",
+           backgroundColor: hE
+         },
+         ".cm-tooltip .cm-tooltip-arrow:before": {
+           borderTopColor: "transparent",
+           borderBottomColor: "transparent"
+         },
+         ".cm-tooltip .cm-tooltip-arrow:after": {
+           borderTopColor: hE,
+           borderBottomColor: hE
+         },
+         ".cm-tooltip-autocomplete": {
+           "& > ul > li[aria-selected]": {
+             backgroundColor: TE,
+             color: oE
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L116` → after: `L391-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L391-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L391-L523) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L116)

```diff
-       }
+       }, {
+         dark: !1
+       }),
+       jE = lx.c.define([{
+         tag: vE.k.keyword,
+         color: "#a626a4"
+       }, {
+         tag: [vE.k.name, vE.k.deleted, vE.k.character, vE.k.propertyName, vE.k.macroName],
+         color: BE
+       }, {
+         tag: [vE.k.function(vE.k.variableName), vE.k.labelName],
+         color: "#4078f2"
+       }, {
+         tag: [vE.k.color, vE.k.constant(vE.k.name), vE.k.standard(vE.k.name)],
+         color: cE
+       }, {
+ ... (117 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L119-L120` → after: `L526-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L526-L529) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L119-L120)

```diff
-     function af(ff) {
-       throw new Error("Method '" + ff + "' is not implemented.")
+     function tE(xx, Ex, Hx) {
+       const Kx = Hx || "\n",
+         rx = xx.getSourceFile(Ex);
+       (null === rx || void 0 === rx ? void 0 : rx.text) !== Kx && (rx && xx.deleteFile(Ex), xx.createFile(Ex, Kx))
```

#### 14. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L124-L128` → after: `L534-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L534-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L534-L588) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L124-L128)

```diff
-       return function() {
-         for (var If = arguments.length, bf = new Array(If), ef = 0; ef < If; ef++) bf[ef] = arguments[ef];
-         var Lf = tf.apply(void 0, bf),
-           Ef = "string" === typeof Lf ? Lf.slice(0, 80) + "..." : Lf;
-         return nf.apply(void 0, ["> " + ff].concat(bf)), nf("< " + Ef), Lf
+       let Hx;
+       const Kx = new Map;
+       return rx => {
+         var vx, Bx, ox;
+         null === (vx = Hx) || void 0 === vx || vx.disconnect(), Hx = new nE;
+         const fx = Hx.whenVisible,
+           cx = xx.languageService.getCompletionsAtPosition(Ex, rx.pos, {}),
+           Tx = xx.getSourceFile(Ex);
+         if (!cx) return {
+           from: rx.pos,
+           options: []
+         };
+         let px = null !== (Bx = null === (ox = cx.optionalReplacementSpan) || void 0 === ox ? void 0 : ox.start) && void 0 !== Bx ? Bx : rx.pos;
+         if (!cx.optionalReplacementSpan) {
+           const xx = rx.state.doc.sliceString(0, rx.pos);
+           for (; px > 0 && /[\w$]/.test(xx[px - 1]);) px--
+ ... (39 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L131-L147` → after: `L591-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L591-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L591-L630) · [Before (L131-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L131-L147)

```diff
-     var sf = function(ff) {
-         return bf({}, ff.getDefaultCompilerOptions(), {
-           jsx: ff.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: ff.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
-           skipDefaultLibCheck: !0
-         }, ff.versionMajorMinor && Number(ff.versionMajorMinor.split(".")[0]) >= 6 ? {
-           ignoreDeprecations: "6.0"
-         } : {
-           moduleResolution: ff.ModuleResolutionKind.NodeJs
-         })
-       },
-       Df = function(ff) {
- ... (1 more removed lines; see GitHub link above)
+     const QE = {
+       position: 80,
+       render(xx) {
+         const Ex = AE.get(xx);
+         if (!Ex) return null;
+         const Hx = document.createElement("span");
+         return Hx.className = "cm-completionDetail", Hx.textContent = Ex.knownType.get(Ex.typeKey) || "\xa0", Ex.whenVisible(Hx, (() => {
+           const xx = Ex.details();
+           if (xx) {
+             const Kx = jx().displayPartsToString(xx.displayParts);
+             Ex.knownType.set(Ex.typeKey, Kx), Hx.textContent = Kx || "\xa0"
+           }
+         })), Hx
+       }
+     };
+     class nE {
+ ... (24 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L151-L195` → after: `L634-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L634-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L634-L656) · [Before (L151-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L151-L195)

```diff
-       return {
-         args: [],
-         createDirectory: function() {
-           return af("createDirectory")
-         },
-         directoryExists: df("directoryExists", (function(tf) {
-           return Array.from(ff.keys()).some((function(ff) {
-             return ff.startsWith(tf)
-           }))
-         })),
-         exit: function() {
-           return af("exit")
-         },
-         fileExists: df("fileExists", (function(tf) {
-           return ff.has(tf) || ff.has(Df(tf))
-         })),
- ... (29 more removed lines; see GitHub link above)
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+ 
+       function Hx(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Kx = [];
+         for (const rx of xx) {
+           let xx;
+           xx = "punctuation" === rx.kind ? XE.text : "parameterName" === rx.kind ? XE.parameterName : Ex, Kx.push({
+             str: rx.text,
+             style: {
+               color: xx,
+               opacity: Hx ? .5 : void 0
+             }
+           })
+         }
+         return Kx
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L201-L218` → after: `L678-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L678-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/326.js#L678-L703) · [Before (L201-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/326.js#L201-L218)

```diff
-       var ef = new Map;
-       return {
-         compilerHost: bf({}, ff, {
-           getCanonicalFileName: function(ff) {
-             return ff
-           },
-           getDefaultLibFileName: function() {
-             return "/" + If.getDefaultLibFileName(tf)
-           },
-           getNewLine: function() {
-             return ff.newLine
-           },
-           getSourceFile: function(bf, Lf) {
-             var nf, Ef;
-             return ef.get(bf) || (Ef = If.createSourceFile(bf, ff.readFile(bf), null != (nf = null != Lf ? Lf : tf.target) ? nf : sf(If).target, !1), ef.set(Ef.fileName, Ef), Ef)
-           },
- ... (2 more removed lines; see GitHub link above)
+       return () => {
+         let Kx = [...Ex.languageService.getSemanticDiagnostics(Hx), ...Ex.languageService.getSyntacticDiagnostics(Hx)];
+         return Kx = Kx.filter((xx => !(0, Ax.F)(xx.start) && !(0, Ax.F)(xx.length) && !VE.has(xx.code))), xx || (Kx = Kx.filter((xx => !IE.has(xx.code)))), Kx.map((xx => ({
+           from: xx.start,
+           to: xx.start + xx.length,
+           message: "string" === typeof xx.messageText ? xx.messageText : xx.messageText.messageText,
+           severity: lE.has(xx.code) ? "warning" : "error"
+         })))
+       }
+     }
+ 
+     function JE(xx) {
+       return Ex => {
+         const Hx = document.createElement("div");
+         Hx.className = "CodeEditorTooltip";
+         let Kx = !1;
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (705 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L2269` → after: `L4-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4-L79) · [Before (L4-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4-L2269)

```diff
-   53353: (ff, tf, If) => {
-     var bf = "/index.js",
-       ef = {};
-     (ff => {
-       var tf = Object.defineProperty,
-         ef = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ff, If) => {
-           for (var bf in If) tf(ff, bf, {
-             get: If[bf],
-             enumerable: !0
-           })
-         }),
-         Lf = {};
-       ef(Lf, {
-         ANONYMOUS: () => W7,
-         AccessFlags: () => dL,
-         AssertionLevel: () => TI,
- ... (2250 more removed lines; see GitHub link above)
+   53415: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => qE,
+       g: () => AE,
+       h: () => dE,
+       j: () => fx,
+       l: () => gE,
+       n: () => cx,
+       o: () => hE
+     });
+     var Kx = Hx(53421),
+       rx = Hx(53423),
+       vx = Hx(53441);
+     class Bx {
+       constructor(xx, Ex, Hx, Kx) {
+         this.state = xx, this.pos = Ex, this.explicit = Hx, this.view = Kx, this.abortListeners = [], this.abortOnDocChange = !1
+ ... (60 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2272-L2277` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L83-L89) · [Before (L2272-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2272-L2277)

```diff
-       function zf(ff, tf) {
-         if (void 0 !== ff)
-           for (let If = 0; If < ff.length; If++) {
-             const bf = tf(ff[If], If);
-             if (bf) return bf
-           }
+     function cx(xx, Ex) {
+       return Hx => {
+         for (let Ex = (0, vx.sb)(Hx.state).resolveInner(Hx.pos, -1); Ex; Ex = Ex.parent) {
+           if (xx.indexOf(Ex.name) > -1) return null;
+           if (Ex.type.isTop) break
+         }
+         return Ex(Hx)
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2279-L2284` → after: `L91-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L91-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L91-L127) · [Before (L2279-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2279-L2284)

```diff
- 
-       function uf(ff, tf) {
-         if (void 0 !== ff)
-           for (let If = ff.length - 1; If >= 0; If--) {
-             const bf = tf(ff[If], If);
-             if (bf) return bf
+     }
+     class Tx {
+       constructor(xx, Ex, Hx, Kx) {
+         this.completion = xx, this.source = Ex, this.match = Hx, this.score = Kx
+       }
+     }
+ 
+     function px(xx) {
+       return xx.selection.main.from
+     }
+ 
+     function hx(xx, Ex) {
+       var Hx;
+       let {
+         source: Kx
+       } = xx, rx = Ex && "^" != Kx[0], vx = "$" != Kx[Kx.length - 1];
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2286-L2292` → after: `L129-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L129-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L129-L176) · [Before (L2286-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2286-L2292)

```diff
-       }
- 
-       function Xf(ff, tf) {
-         if (void 0 !== ff)
-           for (let If = 0; If < ff.length; If++) {
-             const bf = tf(ff[If], If);
-             if (void 0 !== bf) return bf
+         })),
+         scrollIntoView: !0,
+         userEvent: "input.complete"
+       }
+     }
+     const jx = new WeakMap;
+ 
+     function Yx(xx) {
+       if (!Array.isArray(xx)) return xx;
+       let Ex = jx.get(xx);
+       return Ex || jx.set(xx, Ex = fx(xx)), Ex
+     }
+     const Sx = Kx.L.define(),
+       dx = Kx.L.define();
+     class Gx {
+       constructor(xx) {
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2294-L2307` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L178) · [Before (L2294-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2294-L2307)

```diff
-       }
- 
-       function of(ff, tf) {
-         for (const If of ff) {
-           const ff = tf(If);
-           if (void 0 !== ff) return ff
-         }
-       }
- 
-       function Cf(ff, tf, If) {
-         let bf = If;
-         if (ff) {
-           let If = 0;
-           for (const ef of ff) bf = tf(bf, ef, If), If++
+           return this.ret(Bx, [0, vx])
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2309-L2345` → after: `L180-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L180-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L180-L187) · [Before (L2309-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2309-L2345)

```diff
-         return bf
-       }
- 
-       function wf(ff, tf, If) {
-         const bf = [];
-         Jb.assertEqual(ff.length, tf.length);
-         for (let ef = 0; ef < ff.length; ef++) bf.push(If(ff[ef], tf[ef], ef));
-         return bf
-       }
- 
-       function Uf(ff, tf) {
-         if (ff.length <= 1) return ff;
-         const If = [];
-         for (let bf = 0, ef = ff.length; bf < ef; bf++) 0 !== bf && If.push(tf), If.push(ff[bf]);
-         return If
-       }
- ... (21 more removed lines; see GitHub link above)
+         let ox = xx.indexOf(this.pattern);
+         if (0 == ox) return this.ret(xx.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
+         let fx = Ex.length,
+           cx = 0;
+         if (ox < 0) {
+           for (let vx = 0, Bx = Math.min(xx.length, 200); vx < Bx && cx < fx;) {
+             let Bx = (0, Kx.Y)(xx, vx);
+             Bx != Ex[cx] && Bx != Hx[cx] || (rx[cx++] = vx), vx += (0, Kx.ab)(Bx)
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2349-L2361` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L259-L261) · [Before (L2349-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2349-L2361)

```diff
-       function Of(ff, tf, If) {
-         if (void 0 === ff) return -1;
-         for (let bf = If ?? 0; bf < ff.length; bf++)
-           if (tf(ff[bf], bf)) return bf;
-         return -1
-       }
- 
-       function kf(ff, tf, If) {
-         if (void 0 === ff) return -1;
-         for (let bf = If ?? ff.length - 1; bf >= 0; bf--)
-           if (tf(ff[bf], bf)) return bf;
-         return -1
-       }
+     function Rx(xx, Ex) {
+       return xx ? Ex ? xx + " " + Ex : xx : Ex
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2363-L2368` → after: `L263-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L263-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L263-L365) · [Before (L2363-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2363-L2368)

```diff
-       function Kf(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OI;
-         if (void 0 !== ff)
-           for (let bf = 0; bf < ff.length; bf++)
-             if (If(ff[bf], tf)) return !0;
-         return !1
+     function tx(xx, Ex, Hx, Kx, vx, Bx) {
+       let ox, fx, cx = xx.textDirection == rx.f.RTL,
+         Tx = cx,
+         px = !1,
+         hx = "top",
+         Px = Ex.left - vx.left,
+         Zx = vx.right - Ex.right,
+         jx = Kx.right - Kx.left,
+         Yx = Kx.bottom - Kx.top;
+       if (Tx && Px < Math.min(jx, Zx) ? Tx = !1 : !Tx && Zx < Math.min(jx, Px) && (Tx = !0), jx <= (Tx ? Px : Zx)) ox = Math.max(vx.top, Math.min(Hx.top, vx.bottom - Yx)) - Ex.top, fx = Math.min(400, Tx ? Px : Zx);
+       else {
+         px = !0, fx = Math.min(400, (cx ? Ex.right : vx.right - Ex.left) - 30);
+         let xx = vx.bottom - Ex.bottom;
+         xx >= Yx || xx > Ex.top ? ox = Hx.bottom - Ex.top : (hx = "bottom", ox = Ex.bottom - Hx.top)
+       }
+       return {
+ ... (87 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2370-L2374` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L367-L368) · [Before (L2370-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2370-L2374)

```diff
- 
-       function lf(ff, tf, If) {
-         for (let bf = If ?? 0; bf < ff.length; bf++)
-           if (Kf(tf, ff.charCodeAt(bf))) return bf;
-         return -1
+       mount() {
+         this.updateSel()
```

#### 10. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2376-L2383` → after: `L370-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L370-L373) · [Before (L2376-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2376-L2383)

```diff
- 
-       function Bf(ff, tf) {
-         let If = 0;
-         if (void 0 !== ff)
-           for (let bf = 0; bf < ff.length; bf++) {
-             tf(ff[bf], bf) && If++
-           }
-         return If
+       showOptions(xx, Ex) {
+         this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(xx, Ex, this.range)), this.list.addEventListener("scroll", (() => {
+           this.info && this.view.requestMeasure(this.placeInfoReq)
+         }))
```

#### 11. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2385-L2398` → after: `L375-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L375-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L375-L385) · [Before (L2385-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2385-L2398)

```diff
- 
-       function Qf(ff, tf) {
-         if (void 0 !== ff) {
-           const If = ff.length;
-           let bf = 0;
-           for (; bf < If && tf(ff[bf]);) bf++;
-           if (bf < If) {
-             const ef = ff.slice(0, bf);
-             for (bf++; bf < If;) {
-               const If = ff[bf];
-               tf(If) && ef.push(If), bf++
-             }
-             return ef
-           }
+       update(xx) {
+         var Ex;
+         let Hx = xx.state.field(this.stateField),
+           Kx = xx.startState.field(this.stateField);
+         if (this.updateTooltipClass(xx.state), Hx != Kx) {
+           let {
+             options: rx,
+             selected: vx,
+             disabled: Bx
+           } = Hx.open;
+           Kx.open && Kx.open.options == rx || (this.range = bx(rx.length, vx, xx.state.facet(ax).maxRenderedOptions), this.showOptions(rx, Hx.id)), this.updateSel(), Bx != (null === (Ex = Kx.open) || void 0 === Ex ? void 0 : Ex.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2402-L2406` → after: `L388-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L388-L394) · [Before (L2402-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2402-L2406)

```diff
- 
-       function Yf(ff, tf) {
-         let If = 0;
-         for (let bf = 0; bf < ff.length; bf++) tf(ff[bf], bf, ff) && (ff[If] = ff[bf], If++);
-         ff.length = If
+       updateTooltipClass(xx) {
+         let Ex = this.tooltipClass(xx);
+         if (Ex != this.currentClass) {
+           for (let xx of this.currentClass.split(" ")) xx && this.dom.classList.remove(xx);
+           for (let xx of Ex.split(" ")) xx && this.dom.classList.add(xx);
+           this.currentClass = Ex
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2408-L2410` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L396-L397) · [Before (L2408-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2408-L2410)

```diff
- 
-       function Af(ff) {
-         ff.length = 0
+       positioned(xx) {
+         this.space = xx, this.info && this.view.requestMeasure(this.placeInfoReq)
```

#### 14. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2412-L2417` → after: `L399-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L399-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L399-L416) · [Before (L2412-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2412-L2417)

```diff
- 
-       function Sf(ff, tf) {
-         let If;
-         if (void 0 !== ff) {
-           If = [];
-           for (let bf = 0; bf < ff.length; bf++) If.push(tf(ff[bf], bf))
+       updateSel() {
+         let xx = this.view.state.field(this.stateField),
+           Ex = xx.open;
+         (Ex.selected > -1 && Ex.selected < this.range.from || Ex.selected >= this.range.to) && (this.range = bx(Ex.options.length, Ex.selected, this.view.state.facet(ax).maxRenderedOptions), this.showOptions(Ex.options, xx.id));
+         let Hx = this.updateSelectedOption(Ex.selected);
+         if (Hx) {
+           this.destroyInfo();
+           let {
+             completion: Kx
+           } = Ex.options[Ex.selected], {
+             info: vx
+           } = Kx;
+           if (!vx) return;
+           let Bx = "string" === typeof vx ? document.createTextNode(vx) : vx(Kx);
+           if (!Bx) return;
+           "then" in Bx ? Bx.then((Ex => {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2425-L2435` → after: `L419-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L419-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L419-L455) · [Before (L2425-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2425-L2435)

```diff
- 
-       function jf(ff, tf) {
-         if (void 0 !== ff)
-           for (let If = 0; If < ff.length; If++) {
-             const bf = ff[If],
-               ef = tf(bf, If);
-             if (bf !== ef) {
-               const bf = ff.slice(0, If);
-               for (bf.push(ef), If++; If < ff.length; If++) bf.push(tf(ff[If], If));
-               return bf
-             }
+       addInfoPane(xx, Ex) {
+         this.destroyInfo();
+         let Hx = this.info = document.createElement("div");
+         if (Hx.className = "cm-tooltip cm-completionInfo", Hx.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != xx.nodeType) Hx.appendChild(xx), this.infoDestroy = null;
+         else {
+           let {
+             dom: Ex,
+             destroy: Kx
+           } = xx;
+           Hx.appendChild(Ex), this.infoDestroy = Kx || null
+         }
+         this.dom.appendChild(Hx), this.view.requestMeasure(this.placeInfoReq)
+       }
+       updateSelectedOption(xx) {
+         let Ex = null;
+         for (let Hx = this.list.firstChild, Kx = this.range.from; Hx; Hx = Hx.nextSibling, Kx++) "LI" == Hx.nodeName && Hx.id ? Kx == xx ? Hx.hasAttribute("aria-selected") || (Hx.setAttribute("aria-selected", "true"), Ex = Hx) : Hx.hasAttribute("aria-selected") && (Hx.removeAttri … [truncated]
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2446` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L458) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2446)

```diff
-         return tf
+         return Kx.top > Math.min(rx.bottom, Ex.bottom) - 10 || Kx.bottom < Math.max(rx.top, Ex.top) + 10 ? null : this.view.state.facet(ax).positionInfo(this.view, Ex, Kx, Hx, rx, this.dom)
```

#### 17. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2448-L2456` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L460-L461) · [Before (L2448-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2448-L2456)

```diff
- 
-       function Pf(ff, tf) {
-         let If;
-         if (void 0 !== ff)
-           for (let bf = 0; bf < ff.length; bf++) {
-             const ef = tf(ff[bf], bf);
-             ef && (If = LI(ef) ? zt(If, ef) : ct(If, ef))
-           }
-         return If ?? df
+       placeInfo(xx) {
+         this.info && (xx ? (xx.style && (this.info.style.cssText = xx.style), this.info.className = "cm-tooltip cm-completionInfo " + (xx.class || "")) : this.info.style.cssText = "top: -1e6px")
```

#### 18. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2458-L2464` → after: `L463-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L463-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L463-L482) · [Before (L2458-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2458-L2464)

```diff
- 
-       function yf(ff, tf) {
-         const If = [];
-         if (void 0 !== ff)
-           for (let bf = 0; bf < ff.length; bf++) {
-             const ef = tf(ff[bf], bf);
-             ef && (LI(ef) ? zt(If, ef) : If.push(ef))
+       createListBox(xx, Ex, Hx) {
+         const Kx = document.createElement("ul");
+         Kx.id = Ex, Kx.setAttribute("role", "listbox"), Kx.setAttribute("aria-expanded", "true"), Kx.setAttribute("aria-label", this.view.state.phrase("Completions")), Kx.addEventListener("mousedown", (xx => {
+           xx.target == Kx && xx.preventDefault()
+         }));
+         let rx = null;
+         for (let vx = Hx.from; vx < Hx.to; vx++) {
+           let {
+             completion: Bx,
+             match: ox
+           } = xx[vx], {
+             section: fx
+           } = Bx;
+           if (fx) {
+             let xx = "string" == typeof fx ? fx : fx.name;
+             if (xx != rx && (vx > Hx.from || 0 == Hx.from))
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2466-L2482` → after: `L484-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L484-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L484-L490) · [Before (L2466-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2466-L2482)

```diff
-         return If
-       }
- 
-       function* mf(ff, tf) {
-         for (const If of ff) {
-           const ff = tf(If);
-           ff && (yield* ff)
-         }
-       }
- 
-       function hf(ff, tf) {
-         let If;
-         if (void 0 !== ff)
-           for (let bf = 0; bf < ff.length; bf++) {
-             const ef = ff[bf],
-               Lf = tf(ef, bf);
- ... (1 more removed lines; see GitHub link above)
+           const cx = Kx.appendChild(document.createElement("li"));
+           cx.id = Ex + "-" + vx, cx.setAttribute("role", "option");
+           let Tx = this.optionClass(Bx);
+           Tx && (cx.className = Tx);
+           for (let xx of this.optionContent) {
+             let Ex = xx(Bx, this.view.state, this.view, ox);
+             Ex && cx.appendChild(Ex)
```

#### 20. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2494` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L493) · [Before (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2494)

```diff
-         return If
+         return Hx.from && Kx.classList.add("cm-completionListIncompleteTop"), Hx.to < xx.length && Kx.classList.add("cm-completionListIncompleteBottom"), Kx
```

#### 21. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2496-L2504` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L495-L496) · [Before (L2496-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2496-L2504)

```diff
- 
-       function Nf(ff, tf) {
-         const If = [];
-         if (void 0 !== ff)
-           for (let bf = 0; bf < ff.length; bf++) {
-             const ef = tf(ff[bf], bf);
-             void 0 !== ef && If.push(ef)
-           }
-         return If
+       destroyInfo() {
+         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
```

#### 22. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2506-L2511` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L498-L499) · [Before (L2506-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2506-L2511)

```diff
- 
-       function* Gf(ff, tf) {
-         for (const If of ff) {
-           const ff = tf(If);
-           void 0 !== ff && (yield ff)
-         }
+       destroy() {
+         this.destroyInfo()
```

#### 23. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2514-L2518` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L503-L505) · [Before (L2514-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2514-L2518)

```diff
-       function Zf(ff, tf, If) {
-         if (ff.has(tf)) return ff.get(tf);
-         const bf = If();
-         return ff.set(tf, bf), bf
-       }
+     function nx(xx, Ex) {
+       return Hx => new Qx(Hx, xx, Ex)
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2520-L2521` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L507-L512) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2520-L2521)

```diff
-       function xf(ff, tf) {
-         return !ff.has(tf) && (ff.add(tf), !0)
+     function wx(xx) {
+       return 100 * (xx.boost || 0) + (xx.apply ? 10 : 0) + (xx.info ? 5 : 0) + (xx.type ? 1 : 0)
+     }
+     class Dx {
+       constructor(xx, Ex, Hx, Kx, rx, vx) {
+         this.options = xx, this.attrs = Ex, this.tooltip = Hx, this.timestamp = Kx, this.selected = rx, this.disabled = vx
```

#### 25. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2523-L2525` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L514-L515) · [Before (L2523-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2523-L2525)

```diff
- 
-       function* Mf(ff) {
-         yield ff
+       setSelected(xx, Ex) {
+         return xx == this.selected || xx >= this.options.length ? this : new Dx(this.options, gx(Ex, xx), this.tooltip, this.timestamp, xx, this.disabled)
```

#### 26. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2527-L2543` → after: `L517-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L517-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L517-L566) · [Before (L2527-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2527-L2543)

```diff
- 
-       function Wf(ff, tf, If) {
-         let bf;
-         if (void 0 !== ff) {
-           bf = [];
-           const ef = ff.length;
-           let Lf, nf, Ef = 0,
-             af = 0;
-           for (; Ef < ef;) {
-             for (; af < ef;) {
-               if (nf = tf(ff[af], af), 0 === af) Lf = nf;
-               else if (nf !== Lf) break;
-               af++
-             }
-             if (Ef < af) {
-               const tf = If(ff.slice(Ef, af), Lf, Ef, af);
- ... (1 more removed lines; see GitHub link above)
+       static build(xx, Ex, Hx, Kx, rx, vx) {
+         if (Kx && !vx && xx.some((xx => xx.isPending))) return Kx.setDisabled();
+         let Bx = function(xx, Ex) {
+           let Hx = [],
+             Kx = null,
+             rx = null,
+             vx = xx => {
+               Hx.push(xx);
+               let {
+                 section: Ex
+               } = xx.completion;
+               if (Ex) {
+                 Kx || (Kx = []);
+                 let xx = "string" == typeof Ex ? Ex : Ex.name;
+                 Kx.some((Ex => Ex.name == xx)) || Kx.push("string" == typeof Ex ? {
+                   name: xx
+ ... (34 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2548` → after: `L588-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L588-L592) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2548)

```diff
-         return bf
+         return new Dx(Bx, gx(Hx, ox), {
+           pos: xx.reduce(((xx, Ex) => Ex.hasResult() ? Math.min(xx, Ex.from) : xx), 1e8),
+           create: Jx,
+           above: rx.aboveCursor
+         }, Kx ? Kx.timestamp : Date.now(), ox, !1)
```

#### 28. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2550-L2557` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L594-L598) · [Before (L2550-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2550-L2557)

```diff
- 
-       function qf(ff, tf) {
-         if (void 0 === ff) return;
-         const If = new Map;
-         return ff.forEach(((ff, bf) => {
-           const [ef, Lf] = tf(bf, ff);
-           If.set(ef, Lf)
-         })), If
+       map(xx) {
+         return new Dx(this.options, this.attrs, {
+           ...this.tooltip,
+           pos: xx.mapPos(this.tooltip.pos)
+         }, this.timestamp, this.selected, this.disabled)
```

#### 29. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2559-L2566` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L600-L601) · [Before (L2559-L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2559-L2566)

```diff
- 
-       function gf(ff, tf) {
-         if (void 0 !== ff) {
-           if (void 0 === tf) return ff.length > 0;
-           for (let If = 0; If < ff.length; If++)
-             if (tf(ff[If])) return !0
-         }
-         return !1
+       setDisabled() {
+         return new Dx(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
```

#### 30. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2568-L2572` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L603-L606) · [Before (L2568-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2568-L2572)

```diff
- 
-       function pf(ff, tf, If) {
-         let bf;
-         for (let ef = 0; ef < ff.length; ef++) tf(ff[ef]) ? bf = void 0 === bf ? ef : bf : void 0 !== bf && (If(bf, ef), bf = void 0);
-         void 0 !== bf && If(bf, ff.length)
+     }
+     class Fx {
+       constructor(xx, Ex, Hx) {
+         this.active = xx, this.id = Ex, this.open = Hx
```

#### 31. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2574-L2576` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L608-L609) · [Before (L2574-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2574-L2576)

```diff
- 
-       function Ff(ff, tf) {
-         return void 0 === tf || 0 === tf.length ? ff : void 0 === ff || 0 === ff.length ? tf : [...ff, ...tf]
+       static start() {
+         return new Fx(Vx, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
```

#### 32. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2579` → after: `L644-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L644-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L644-L681) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2579)

```diff
-       function Hf(ff, tf) {
+     function gx(xx, Ex) {
+       let Hx = {
+         "aria-autocomplete": "list",
+         "aria-haspopup": "listbox",
+         "aria-controls": xx
+       };
+       return Ex > -1 && (Hx["aria-activedescendant"] = xx + "-" + Ex), Hx
+     }
+     const Vx = [];
+ 
+     function Ix(xx, Ex) {
+       if (xx.isUserEvent("input.complete")) {
+         let Hx = xx.annotation(Px);
+         if (Hx && Ex.activateOnCompletion(Hx)) return 12
+       }
+       let Hx = xx.isUserEvent("input.type");
+ ... (22 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2582-L2584` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L684-L685) · [Before (L2582-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2582-L2584)

```diff
- 
-       function ft(ff) {
-         return ff.map(Hf)
+       updateFor(xx, Ex) {
+         return this.map(xx.changes)
```

#### 34. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2586-L2599` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L687-L688) · [Before (L2586-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2586-L2599)

```diff
- 
-       function tt(ff, tf, If) {
-         const bf = ft(ff);
-         ! function(ff, tf, If) {
-           tf.sort(((tf, bf) => If(ff[tf], ff[bf]) || BI(tf, bf)))
-         }(ff, bf, If);
-         let ef = ff[bf[0]];
-         const Lf = [bf[0]];
-         for (let nf = 1; nf < bf.length; nf++) {
-           const If = bf[nf],
-             Ef = ff[If];
-           tf(ef, Ef) || (Lf.push(If), ef = Ef)
-         }
-         return Lf.sort(), Lf.map((tf => ff[tf]))
+       map(xx) {
+         return this
```

#### 35. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2601-L2607` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L690-L691) · [Before (L2601-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2601-L2607)

```diff
- 
-       function It(ff, tf, If) {
-         return 0 === ff.length ? [] : 1 === ff.length ? ff.slice() : If ? tt(ff, tf, If) : function(ff, tf) {
-           const If = [];
-           for (let bf = 0; bf < ff.length; bf++) ut(If, ff[bf], tf);
-           return If
-         }(ff, tf)
+       touches(xx) {
+         return xx.changes.touchesRange(px(xx.state))
```

#### 36. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2609-L2611` → after: `L693-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L693-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L693-L696) · [Before (L2609-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2609-L2611)

```diff
- 
-       function bt() {
-         return []
+     }
+     class yx extends lx {
+       constructor(xx, Ex, Hx, Kx, rx, vx) {
+         super(xx, 3, Ex), this.limit = Hx, this.result = Kx, this.from = rx, this.to = vx
```

#### 37. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2613-L2625` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L698-L699) · [Before (L2613-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2613-L2625)

```diff
- 
-       function et(ff, tf, If, bf, ef) {
-         if (0 === ff.length) return ff.push(tf), !0;
-         const Lf = At(ff, tf, XI, If);
-         if (Lf < 0) {
-           if (bf && !ef) {
-             const If = ~Lf;
-             if (If > 0 && bf(tf, ff[If - 1])) return !1;
-             if (If < ff.length && bf(tf, ff[If])) return ff.splice(If, 1, tf), !0
-           }
-           return ff.splice(~Lf, 0, tf), !0
-         }
-         return !!ef && (ff.splice(Lf, 0, tf), !0)
+       hasResult() {
+         return !0
```

#### 38. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2627-L2640` → after: `L701-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L701-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L701-L836) · [Before (L2627-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2627-L2640)

```diff
- 
-       function Lt(ff, tf, If) {
-         return function(ff, tf) {
-           if (0 === ff.length) return df;
-           let If = ff[0];
-           const bf = [If];
-           for (let ef = 1; ef < ff.length; ef++) {
-             const Lf = ff[ef];
-             switch (tf(Lf, If)) {
-               case !0:
-               case 0:
-                 continue;
-               case -1:
-                 return Jb.fail("Array is unsorted.")
+       updateFor(xx, Ex) {
+         var Hx;
+         if (!(3 & Ex)) return this.map(xx.changes);
+         let Kx = this.result;
+         Kx.map && !xx.changes.empty && (Kx = Kx.map(Kx, xx.changes));
+         let rx = xx.changes.mapPos(this.from),
+           vx = xx.changes.mapPos(this.to, 1),
+           ox = px(xx.state);
+         if (ox > vx || !Kx || 2 & Ex && (px(xx.startState) == this.from || ox < this.limit)) return new lx(this.source, 4 & Ex ? 1 : 0);
+         let fx = xx.changes.mapPos(this.limit);
+         return function(xx, Ex, Hx, Kx) {
+           if (!xx) return !1;
+           let rx = Ex.sliceDoc(Hx, Kx);
+           return "function" == typeof xx ? xx(rx, Hx, Kx, Ex) : hx(xx, !0).test(rx)
+         }(Kx.validFor, xx.state, rx, vx) ? new yx(this.source, this.explicit, fx, Kx, rx, vx) : Kx.update && (Kx = Kx.update(Kx, rx, vx, new Bx(xx.state, ox, !1))) ? new yx(this.source, this.explicit, fx, Kx, Kx.from, null !== (Hx = Kx.to) && void 0 !== Hx ? Hx : px(xx.state)) :  … [truncated]
+       }
+ ... (120 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2642` → after: `L838-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L838-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L838-L984) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2642)

```diff
-             bf.push(If = Lf)
+             let Bx = Kx.active.find((xx => xx.source == vx.active.source));
+             if (Bx && Bx.isPending)
+               if (null == vx.done) {
+                 let xx = new lx(vx.active.source, 0);
+                 for (let Ex of vx.updates) xx = xx.update(Ex, Hx);
+                 xx.isPending || Ex.push(xx)
+               } else this.startQuery(Bx)
+           }(Ex.length || Kx.open && Kx.open.disabled) && this.view.dispatch({
+             effects: Ux.of(Ex)
+           })
+         }
+       }, {
+         eventHandlers: {
+           blur(xx) {
+             let Ex = this.view.state.field(kx, !1);
+             if (Ex && Ex.tooltip && this.view.state.facet(ax).closeOnBlur) {
+ ... (131 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2644-L2654` → after: `L986-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L986-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L986-L1077) · [Before (L2644-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2644-L2654)

```diff
-           return bf
-         }(ot(ff, tf), If ?? tf ?? jI)
-       }
- 
-       function nt(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OI;
-         if (void 0 === ff || void 0 === tf) return ff === tf;
-         if (ff.length !== tf.length) return !1;
-         for (let bf = 0; bf < ff.length; bf++)
-           if (!If(ff[bf], tf[bf], bf)) return !1;
-         return !0
+         },
+         ".cm-completionIcon-class": {
+           "&:after": {
+             content: "'\u25cb'"
+           }
+         },
+         ".cm-completionIcon-interface": {
+           "&:after": {
+             content: "'\u25cc'"
+           }
+         },
+         ".cm-completionIcon-variable": {
+           "&:after": {
+             content: "'\ud835\udc65'"
+           }
+         },
+ ... (76 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2656-L2662` → after: `L1079-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1079-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1079-L1103) · [Before (L2656-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2656-L2662)

```diff
- 
-       function Et(ff) {
-         let tf;
-         if (void 0 !== ff)
-           for (let If = 0; If < ff.length; If++) {
-             const bf = ff[If];
-             (tf ?? !bf) && (tf ?? (tf = ff.slice(0, If)), bf && tf.push(bf))
+       static parse(xx) {
+         let Ex, Hx = [],
+           Kx = [],
+           rx = [];
+         for (let vx of xx.split(/\r\n?|\n/)) {
+           for (; Ex = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(vx);) {
+             let xx = Ex[1] ? +Ex[1] : null,
+               Bx = Ex[2] || Ex[3] || "",
+               ox = -1,
+               fx = Bx.replace(/\\[{}]/g, (xx => xx[1]));
+             for (let Ex = 0; Ex < Hx.length; Ex++)(null != xx ? Hx[Ex].seq == xx : fx && Hx[Ex].name == fx) && (ox = Ex);
+             if (ox < 0) {
+               let Ex = 0;
+               for (; Ex < Hx.length && (null == xx || null != Hx[Ex].seq && Hx[Ex].seq < xx);) Ex++;
+               Hx.splice(Ex, 0, {
+                 seq: xx,
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2664` → after: `L1105-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1105-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1105-L1110) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2664)

```diff
-         return tf ?? ff
+           vx = vx.replace(/\\([{}])/g, ((xx, Ex, Hx) => {
+             for (let vx of rx) vx.line == Kx.length && vx.from > Hx && (vx.from--, vx.to--);
+             return Ex
+           })), Kx.push(vx)
+         }
+         return new sx(Kx, rx)
```

#### 43. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2666-L2679` → after: `L1112-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1112-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1112-L1120) · [Before (L2666-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2666-L2679)

```diff
- 
-       function dt(ff, tf, If) {
-         if (!tf || !ff || 0 === tf.length || 0 === ff.length) return tf;
-         const bf = [];
-         ff: for (let ef = 0, Lf = 0; Lf < tf.length; Lf++) {
-           Lf > 0 && Jb.assertGreaterThanOrEqual(If(tf[Lf], tf[Lf - 1]), 0);
-           tf: for (const nf = ef; ef < ff.length; ef++) switch (ef > nf && Jb.assertGreaterThanOrEqual(If(ff[ef], ff[ef - 1]), 0), If(tf[Lf], ff[ef])) {
-             case -1:
-               bf.push(tf[Lf]);
-               continue ff;
-             case 0:
-               continue ff;
-             case 1:
-               continue tf
+     }
+     let xE = rx.c.widget({
+         widget: new class extends rx.n {
+           toDOM() {
+             let xx = document.createElement("span");
+             return xx.className = "cm-snippetFieldPosition", xx
+           }
+           ignoreEvent() {
+             return !1
```

#### 44. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2682` → after: `L1123-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1123-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1123-L1129) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2682)

```diff
-         return bf
+       }),
+       EE = rx.c.mark({
+         class: "cm-snippetField"
+       });
+     class HE {
+       constructor(xx, Ex) {
+         this.Ph = xx, this.active = Ex, this.deco = rx.c.set(xx.map((xx => (xx.from == xx.to ? xE : EE).range(xx.from, xx.to))), !0)
```

#### 45. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2684-L2686` → after: `L1131-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1131-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1131-L1138) · [Before (L2684-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2684-L2686)

```diff
- 
-       function ct(ff, tf) {
-         return void 0 === tf ? ff : void 0 === ff ? [tf] : (ff.push(tf), ff)
+       map(xx) {
+         let Ex = [];
+         for (let Hx of this.Ph) {
+           let Kx = Hx.map(xx);
+           if (!Kx) return null;
+           Ex.push(Kx)
+         }
+         return new HE(Ex, this.active)
```

#### 46. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2688-L2690` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1140-L1141) · [Before (L2688-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2688-L2690)

```diff
- 
-       function st(ff, tf) {
-         return void 0 === ff ? tf : void 0 === tf ? ff : LI(ff) ? LI(tf) ? Ff(ff, tf) : ct(ff, tf) : LI(tf) ? ct(tf, ff) : [ff, tf]
+       selectionInsideField(xx) {
+         return xx.Ph.every((xx => this.Ph.some((Ex => Ex.field == this.active && Ex.from <= xx.from && Ex.to >= xx.to))))
```

#### 47. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2693-L2694` → after: `L1160-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1160-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1160-L1186) · [Before (L2693-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2693-L2694)

```diff
-       function Dt(ff, tf) {
-         return tf < 0 ? ff.length + tf : tf
+     function BE(xx, Ex) {
+       return Kx.o.create(xx.filter((xx => xx.field == Ex)).map((xx => Kx.o.range(xx.from, xx.to))))
+     }
+ 
+     function oE(xx) {
+       let Ex = sx.parse(xx);
+       return (xx, Hx, rx, vx) => {
+         let {
+           text: Bx,
+           Ph: ox
+         } = Ex.instantiate(xx.state, rx), {
+           main: fx
+         } = xx.state.selection, cx = {
+           changes: {
+             from: rx,
+             to: vx == fx.from ? fx.to : vx,
+ ... (11 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2697-L2701` → after: `L1190-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1190-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1190-L1272) · [Before (L2697-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2697-L2701)

```diff
-       function zt(ff, tf, If, bf) {
-         if (void 0 === tf || 0 === tf.length) return ff;
-         if (void 0 === ff) return tf.slice(If, bf);
-         If = void 0 === If ? 0 : Dt(tf, If), bf = void 0 === bf ? tf.length : Dt(tf, bf);
-         for (let ef = If; ef < bf && ef < tf.length; ef++) void 0 !== tf[ef] && ff.push(tf[ef]);
+     function fE(xx) {
+       return Ex => {
+         let {
+           state: Hx,
+           dispatch: Kx
+         } = Ex, rx = Hx.field(vE, !1);
+         if (!rx || xx < 0 && 0 == rx.active) return !1;
+         let vx = rx.active + xx,
+           Bx = xx > 0 && !rx.Ph.some((Ex => Ex.field == vx + xx));
+         return Kx(Hx.update({
+           selection: BE(rx.Ph, vx),
+           effects: KE.of(Bx ? null : new HE(rx.Ph, vx)),
+           scrollIntoView: !0
+         })), !0
+       }
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2705-L2706` → after: `L1591-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1591-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1591-L1655) · [Before (L2705-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2705-L2706)

```diff
-       function ut(ff, tf, If) {
-         return !Kf(ff, tf, If) && (ff.push(tf), !0)
+     function cx() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [fx, Bx.of(Object.assign({
+         generatedID: Math.floor(1e9 * Math.random()).toString(36)
+       }, xx))]
+     }
+ 
+     function Tx(xx, Ex) {
+       let {
+         version: Hx,
+         unconfirmed: cx
+       } = xx.field(fx), {
+         clientID: Tx
+       } = xx.facet(Bx);
+       Hx += Ex.length;
+       let px = [],
+ ... (49 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2708-L2710` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1657-L1658) · [Before (L2708-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2708-L2710)

```diff
- 
-       function Xt(ff, tf, If) {
-         return void 0 !== ff ? (ut(ff, tf, If), ff) : [tf]
+       get context() {
+         return this.curContext ? this.curContext.context : null
```

#### 51. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2712-L2714` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1660-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1660-L1661) · [Before (L2712-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2712-L2714)

```diff
- 
-       function ot(ff, tf) {
-         return 0 === ff.length ? df : ff.slice().sort(tf)
+       pushState(xx, Ex) {
+         this.stack.push(this.state, Ex, this.bufferBase + this.buffer.length), this.state = xx
```

#### 52. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2716-L2718` → after: `L1663-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1663-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1663-L1714) · [Before (L2716-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2716-L2718)

```diff
- 
-       function* Ct(ff) {
-         for (let tf = ff.length - 1; tf >= 0; tf--) yield ff[tf]
+       reduce(xx) {
+         var Ex;
+         let Hx = xx >> 19,
+           Kx = 65535 & xx,
+           {
+             parser: rx
+           } = this.p,
+           vx = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
+           Bx = rx.dynamicPrecedence(Kx);
+         if (Bx && (this.score += Bx), 0 == Hx) return this.pushState(rx.getGoto(this.state, Kx, !0), this.reducePos), Kx < rx.minRepeatTerm && this.storeNode(Kx, this.reducePos, this.reducePos, vx ? 8 : 4, !0), void this.reduceContext(Kx, this.reducePos);
+         let ox = this.stack.length - 3 * (Hx - 1) - (262144 & xx ? 6 : 0),
+           fx = ox ? this.stack[ox - 2] : this.p.Ph[0].from,
+           cx = this.reducePos - fx;
+         cx >= 2e3 && !(null === (Ex = this.p.parser.nodeSet.types[Kx]) || void 0 === Ex ? void 0 : Ex.isAnonymous) && (fx == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = cx) : this.p.lastBigReductionSize < cx && (this.p.bigReductionCou … [truncated]
+         let Tx = ox ? this.stack[ox - 1] : 0,
+           px = this.bufferBase + this.buffer.length - Tx;
+ ... (36 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2720-L2724` → after: `L1716-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1716-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1716-L1769) · [Before (L2720-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2720-L2724)

```diff
- 
-       function wt(ff, tf, If, bf) {
-         for (; If < bf;) {
-           if (ff[If] !== tf[If]) return !1;
-           If++
+       shift(xx, Ex, Hx, Kx) {
+         if (131072 & xx) this.pushState(65535 & xx, this.pos);
+         else if (0 == (262144 & xx)) {
+           let rx = xx,
+             {
+               parser: vx
+             } = this.p;
+           this.pos = Kx;
+           let Bx = vx.stateFlag(rx, 1);
+           !Bx && (Kx > Hx || Ex <= vx.maxNode) && (this.reducePos = Kx), this.pushState(rx, Bx ? Hx : Math.min(Hx, this.reducePos)), this.shiftContext(Ex, Hx), Ex <= vx.maxNode && this.buffer.push(Ex, Hx, Kx, 4)
+         } else this.pos = Kx, this.shiftContext(Ex, Hx), Ex <= this.p.parser.maxNode && this.buffer.push(Ex, Hx, Kx, 4)
+       }
+       apply(xx, Ex, Hx, Kx) {
+         65536 & xx ? this.reduce(xx) : this.shift(xx, Ex, Hx, Kx)
+       }
+       useNode(xx, Ex) {
+ ... (38 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2726` → after: `L1771-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1771-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1771-L1778) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2726)

```diff
-         return !0
+         let Hx = [];
+         for (let Kx = 0; Kx < Ex.length && Hx.length < 4; Kx += 2) {
+           let xx = Ex[Kx + 1];
+           if (xx == this.state) continue;
+           let rx = this.split();
+           rx.pushState(xx, this.pos), rx.storeNode(0, rx.pos, rx.pos, 4, !0), rx.shiftContext(Ex[Kx], this.pos), rx.reducePos = this.pos, rx.score -= 200, Hx.push(rx)
+         }
+         return Hx
```

#### 55. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2728-L2733` → after: `L1780-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1780-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1780-L1796) · [Before (L2728-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2728-L2733)

```diff
-       var Ut = Array.prototype.at ? (ff, tf) => null == ff ? void 0 : ff.at(tf) : (ff, tf) => {
-         if (void 0 !== ff && (tf = Dt(ff, tf)) < ff.length) return ff[tf]
-       };
- 
-       function Jt(ff) {
-         return void 0 === ff || 0 === ff.length ? void 0 : ff[0]
+       forceReduce() {
+         let {
+           parser: xx
+         } = this.p, Ex = xx.stateSlot(this.state, 5);
+         if (0 == (65536 & Ex)) return !1;
+         if (!xx.validAction(this.state, Ex)) {
+           let Hx = Ex >> 19,
+             Kx = 65535 & Ex,
+             rx = this.stack.length - 3 * Hx;
+           if (rx < 0 || xx.getGoto(this.stack[rx], Kx, !1) < 0) {
+             let xx = this.findForcedReduction();
+             if (null == xx) return !1;
+             Ex = xx
+           }
+           this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2735-L2738` → after: `L1798-L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1798-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1798-L1817) · [Before (L2735-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2735-L2738)

```diff
- 
-       function rt(ff) {
-         if (void 0 !== ff)
-           for (const tf of ff) return tf
+       findForcedReduction() {
+         let {
+           parser: xx
+         } = this.p, Ex = [], Hx = (Kx, rx) => {
+           if (!Ex.includes(Kx)) return Ex.push(Kx), xx.allActions(Kx, (Ex => {
+             if (393216 & Ex);
+             else if (65536 & Ex) {
+               let Hx = (Ex >> 19) - rx;
+               if (Hx > 1) {
+                 let Kx = 65535 & Ex,
+                   rx = this.stack.length - 3 * Hx;
+                 if (rx >= 0 && xx.getGoto(this.stack[rx], Kx, !1) >= 0) return Hx << 19 | 65536 | Kx
+               }
+             } else {
+               let xx = Hx(Ex, rx + 1);
+               if (null != xx) return xx
+ ... (4 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2740-L2742` → after: `L1819-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1819-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1819-L1824) · [Before (L2740-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2740-L2742)

```diff
- 
-       function Tt(ff) {
-         return Jb.assert(0 !== ff.length), ff[0]
+       forceAll() {
+         for (; !this.p.parser.stateFlag(this.state, 2);)
+           if (!this.forceReduce()) {
+             this.storeNode(0, this.pos, this.pos, 4, !0);
+             break
+           } return this
```

#### 58. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2744-L2747` → after: `L1826-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1826-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1826-L1831) · [Before (L2744-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2744-L2747)

```diff
- 
-       function Ot(ff) {
-         for (const tf of ff) return tf;
-         Jb.fail("iterator is empty")
+       get deadEnd() {
+         if (3 != this.stack.length) return !1;
+         let {
+           parser: xx
+         } = this.p;
+         return 65535 == xx.data[xx.stateSlot(this.state, 1)] && !xx.stateSlot(this.state, 4)
```

#### 59. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2749-L2751` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1833-L1834) · [Before (L2749-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2749-L2751)

```diff
- 
-       function kt(ff) {
-         return void 0 === ff || 0 === ff.length ? void 0 : ff[ff.length - 1]
+       restart() {
+         this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
```

#### 60. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2753-L2755` → after: `L1836-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1836-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1836-L1840) · [Before (L2753-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2753-L2755)

```diff
- 
-       function Kt(ff) {
-         return Jb.assert(0 !== ff.length), ff[ff.length - 1]
+       sameState(xx) {
+         if (this.state != xx.state || this.stack.length != xx.stack.length) return !1;
+         for (let Ex = 0; Ex < this.stack.length; Ex += 3)
+           if (this.stack[Ex] != xx.stack[Ex]) return !1;
+         return !0
```

#### 61. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2757-L2759` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1842-L1843) · [Before (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2757-L2759)

```diff
- 
-       function lt(ff) {
-         return void 0 !== ff && 1 === ff.length ? ff[0] : void 0
+       get parser() {
+         return this.p.parser
```

#### 62. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2761-L2763` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1845-L1846) · [Before (L2761-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2761-L2763)

```diff
- 
-       function Bt(ff) {
-         return Jb.checkDefined(lt(ff))
+       dialectEnabled(xx) {
+         return this.p.parser.dialect.flags[xx]
```

#### 63. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2765-L2767` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1848-L1849) · [Before (L2765-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2765-L2767)

```diff
- 
-       function Qt(ff) {
-         return void 0 !== ff && 1 === ff.length ? ff[0] : ff
+       shiftContext(xx, Ex) {
+         this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, xx, this, this.p.stream.reset(Ex)))
```

#### 64. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2769-L2772` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1851-L1852) · [Before (L2769-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2769-L2772)

```diff
- 
-       function Yt(ff, tf, If) {
-         const bf = ff.slice(0);
-         return bf[tf] = If, bf
+       reduceContext(xx, Ex) {
+         this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, xx, this, this.p.stream.reset(Ex)))
```

#### 65. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2774-L2776` → after: `L1854-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1854-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1854-L1856) · [Before (L2774-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2774-L2776)

```diff
- 
-       function At(ff, tf, If, bf, ef) {
-         return St(ff, If(tf), If, bf, ef)
+       emitContext() {
+         let xx = this.buffer.length - 1;
+         (xx < 0 || -3 != this.buffer[xx]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
```

#### 66. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2778-L2795` → after: `L1858-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1858-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1858-L1860) · [Before (L2778-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2778-L2795)

```diff
- 
-       function St(ff, tf, If, bf, ef) {
-         if (!gf(ff)) return -1;
-         let Lf = ef ?? 0,
-           nf = ff.length - 1;
-         for (; Lf <= nf;) {
-           const ef = Lf + (nf - Lf >> 1);
-           switch (bf(If(ff[ef], ef), tf)) {
-             case -1:
-               Lf = ef + 1;
-               break;
-             case 0:
-               return ef;
-             case 1:
-               nf = ef - 1
-           }
- ... (2 more removed lines; see GitHub link above)
+       emitLookAhead() {
+         let xx = this.buffer.length - 1;
+         (xx < 0 || -4 != this.buffer[xx]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
```

#### 67. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2797-L2807` → after: `L1862-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1862-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1862-L1865) · [Before (L2797-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2797-L2807)

```diff
- 
-       function Vt(ff, tf, If, bf, ef) {
-         if (ff && ff.length > 0) {
-           const Lf = ff.length;
-           if (Lf > 0) {
-             let nf = void 0 === bf || bf < 0 ? 0 : bf;
-             const Ef = void 0 === ef || nf + ef > Lf - 1 ? Lf - 1 : nf + ef;
-             let af;
-             for (arguments.length <= 2 ? (af = ff[nf], nf++) : af = If; nf <= Ef;) af = tf(af, ff[nf], nf), nf++;
-             return af
-           }
+       updateContext(xx) {
+         if (xx != this.curContext.context) {
+           let Ex = new vx(this.curContext.tracker, xx);
+           Ex.hash != this.curContext.hash && this.emitContext(), this.curContext = Ex
```

#### 68. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2811-L2814` → after: `L1868-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1868-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1868-L1869) · [Before (L2811-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2811-L2814)

```diff
-       var jt = Object.prototype.hasOwnProperty;
- 
-       function Rt(ff, tf) {
-         return jt.call(ff, tf)
+       setLookAhead(xx) {
+         return !(xx <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = xx, !0)
```

#### 69. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2816-L2818` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1871-L1872) · [Before (L2816-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2816-L2818)

```diff
- 
-       function Pt(ff, tf) {
-         return jt.call(ff, tf) ? ff[tf] : void 0
+       close() {
+         this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
```

#### 70. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2820-L2824` → after: `L1874-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1874-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1874-L1877) · [Before (L2820-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2820-L2824)

```diff
- 
-       function yt(ff) {
-         const tf = [];
-         for (const If in ff) jt.call(ff, If) && tf.push(If);
-         return tf
+     }
+     class vx {
+       constructor(xx, Ex) {
+         this.tracker = xx, this.context = Ex, this.hash = xx.strict ? xx.hash(Ex) : 0
```

#### 71. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2826-L2833` → after: `L1879-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1879-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1879-L1882) · [Before (L2826-L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2826-L2833)

```diff
- 
-       function mt(ff) {
-         const tf = [];
-         do {
-           const If = Object.getOwnPropertyNames(ff);
-           for (const ff of If) ut(tf, ff)
-         } while (ff = Object.getPrototypeOf(ff));
-         return tf
+     }
+     class Bx {
+       constructor(xx) {
+         this.start = xx, this.state = xx.state, this.stack = xx.stack, this.base = this.stack.length
```

#### 72. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2835-L2839` → after: `L1884-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1884-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1884-L1889) · [Before (L2835-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2835-L2839)

```diff
- 
-       function ht(ff) {
-         const tf = [];
-         for (const If in ff) jt.call(ff, If) && tf.push(ff[If]);
-         return tf
+       reduce(xx) {
+         let Ex = 65535 & xx,
+           Hx = xx >> 19;
+         0 == Hx ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Hx - 1);
+         let Kx = this.start.p.parser.getGoto(this.stack[this.base - 3], Ex, !0);
+         this.state = Kx
```

#### 73. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2841-L2845` → after: `L1891-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1891-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1891-L1894) · [Before (L2841-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2841-L2845)

```diff
- 
-       function vt(ff, tf) {
-         const If = new Array(ff);
-         for (let bf = 0; bf < ff; bf++) If[bf] = tf(bf);
-         return If
+     }
+     class ox {
+       constructor(xx, Ex, Hx) {
+         this.stack = xx, this.pos = Ex, this.index = Hx, this.buffer = xx.buffer, 0 == this.index && this.maybeNext()
```

#### 74. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2847-L2851` → after: `L1896-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1896-L1898) · [Before (L2847-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2847-L2851)

```diff
- 
-       function Nt(ff, tf) {
-         const If = [];
-         for (const bf of ff) If.push(tf ? tf(bf) : bf);
-         return If
+       static create(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.bufferBase + xx.buffer.length;
+         return new ox(xx, Ex, Ex - xx.bufferBase)
```

#### 75. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2853-L2859` → after: `L1900-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1900-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1900-L1902) · [Before (L2853-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2853-L2859)

```diff
- 
-       function Gt(ff) {
-         for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
-         for (const ef of If)
-           if (void 0 !== ef)
-             for (const tf in ef) Rt(ef, tf) && (ff[tf] = ef[tf]);
-         return ff
+       maybeNext() {
+         let xx = this.stack.parent;
+         null != xx && (this.index = this.stack.bufferBase - xx.bufferBase, this.stack = xx, this.buffer = xx.buffer)
```

#### 76. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2861-L2872` → after: `L1904-L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1904-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1904-L1914) · [Before (L2861-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2861-L2872)

```diff
- 
-       function Zt(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OI;
-         if (ff === tf) return !0;
-         if (!ff || !tf) return !1;
-         for (const bf in ff)
-           if (jt.call(ff, bf)) {
-             if (!jt.call(tf, bf)) return !1;
-             if (!If(ff[bf], tf[bf])) return !1
-           } for (const bf in tf)
-           if (jt.call(tf, bf) && !jt.call(ff, bf)) return !1;
-         return !0
+       get id() {
+         return this.buffer[this.index - 4]
+       }
+       get start() {
+         return this.buffer[this.index - 3]
+       }
+       get end() {
+         return this.buffer[this.index - 2]
+       }
+       get size() {
+         return this.buffer[this.index - 1]
```

#### 77. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2875-L2881` → after: `L1924-L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1924-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1924-L1968) · [Before (L2875-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2875-L2881)

```diff
-       function xt(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XI;
-         const bf = new Map;
-         for (let ef = 0; ef < ff.length; ef++) {
-           const Lf = ff[ef],
-             nf = tf(Lf);
-           void 0 !== nf && bf.set(nf, If(Lf))
+     function fx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
+       if ("string" != typeof xx) return xx;
+       let Hx = null;
+       for (let Kx = 0, rx = 0; Kx < xx.length;) {
+         let vx = 0;
+         for (;;) {
+           let Ex = xx.charCodeAt(Kx++),
+             Hx = !1;
+           if (126 == Ex) {
+             vx = 65535;
+             break
+           }
+           Ex >= 92 && Ex--, Ex >= 34 && Ex--;
+           let rx = Ex - 32;
+           if (rx >= 46 && (rx -= 46, Hx = !0), vx += rx, Hx) break;
+ ... (29 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2885-L2891` → after: `L1972-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1972-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1972-L1990) · [Before (L2885-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2885-L2891)

```diff
- 
-       function it(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XI;
-         const bf = [];
-         for (let ef = 0; ef < ff.length; ef++) {
-           const Lf = ff[ef];
-           bf[tf(Lf)] = If(Lf)
+       clipPos(xx) {
+         if (xx >= this.range.from && xx < this.range.to) return xx;
+         for (let Ex of this.Ph)
+           if (Ex.to > xx) return Math.max(xx, Ex.from);
+         return this.end
+       }
+       peek(xx) {
+         let Ex, Hx, Kx = this.chunkOff + xx;
+         if (Kx >= 0 && Kx < this.chunk.length) Ex = this.pos + xx, Hx = this.chunk.charCodeAt(Kx);
+         else {
+           let Kx = this.resolveOffset(xx, 1);
+           if (null == Kx) return -1;
+           if (Ex = Kx, Ex >= this.chunk2Pos && Ex < this.chunk2Pos + this.chunk2.length) Hx = this.chunk2.charCodeAt(Ex - this.chunk2Pos);
+           else {
+             let xx = this.rangeIndex,
+               Kx = this.range;
+ ... (3 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2893` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1992) · [Before (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2893)

```diff
-         return bf
+         return Ex >= this.token.lookAhead && (this.token.lookAhead = Ex + 1), Hx
```

#### 80. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2895-L2901` → after: `L1994-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1994-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L1994-L2014) · [Before (L2895-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2895-L2901)

```diff
- 
-       function Mt(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XI;
-         const bf = fI();
-         for (let ef = 0; ef < ff.length; ef++) {
-           const Lf = ff[ef];
-           bf.add(tf(Lf), If(Lf))
+       acceptToken(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = Ex ? this.resolveOffset(Ex, -1) : this.pos;
+         if (null == Hx || Hx < this.token.start) throw new RangeError("Token end out of bounds");
+         this.token.value = xx, this.token.end = Hx
+       }
+       acceptTokenTo(xx, Ex) {
+         this.token.value = xx, this.token.end = Ex
+       }
+       getChunk() {
+         if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
+           let {
+             chunk: xx,
+             chunkPos: Ex
+           } = this;
+           this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = xx, this.chunk2Pos = Ex, this.chunkOff = this.pos - this.chunkPos
+ ... (5 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2905-L2908` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2017-L2018) · [Before (L2905-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2905-L2908)

```diff
- 
-       function Wt(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XI;
-         return Nt(Mt(ff, tf).values(), If)
+       readNext() {
+         return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
```

#### 82. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2910-L2919` → after: `L2020-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2020-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2020-L2026) · [Before (L2910-L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2910-L2919)

```diff
- 
-       function qt(ff, tf) {
-         const If = {};
-         if (void 0 !== ff)
-           for (let bf = 0; bf < ff.length; bf++) {
-             const ef = ff[bf],
-               Lf = `${tf(ef)}`;
-             (If[Lf] ?? (If[Lf] = [])).push(ef)
-           }
-         return If
+       advance() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         for (this.chunkOff += xx; this.pos + xx >= this.range.to;) {
+           if (this.rangeIndex == this.Ph.length - 1) return this.setDone();
+           xx -= this.range.to - this.pos, this.range = this.Ph[++this.rangeIndex], this.pos = this.range.from
+         }
+         return this.pos += xx, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
```

#### 83. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2921-L2925` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2028-L2029) · [Before (L2921-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2921-L2925)

```diff
- 
-       function gt(ff) {
-         const tf = {};
-         for (const If in ff) jt.call(ff, If) && (tf[If] = ff[If]);
-         return tf
+       setDone() {
+         return this.pos = this.chunkPos = this.end, this.range = this.Ph[this.rangeIndex = this.Ph.length - 1], this.chunk = "", this.next = -1
```

#### 84. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2927-L2931` → after: `L2031-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2031-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2031-L2048) · [Before (L2927-L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2927-L2931)

```diff
- 
-       function pt(ff, tf) {
-         const If = {};
-         for (const bf in tf) jt.call(tf, bf) && (If[bf] = tf[bf]);
-         for (const bf in ff) jt.call(ff, bf) && (If[bf] = ff[bf]);
+       reset(xx, Ex) {
+         if (Ex ? (this.token = Ex, Ex.start = xx, Ex.lookAhead = xx + 1, Ex.value = Ex.extended = -1) : this.token = Tx, this.pos != xx) {
+           if (this.pos = xx, xx == this.end) return this.setDone(), this;
+           for (; xx < this.range.from;) this.range = this.Ph[--this.rangeIndex];
+           for (; xx >= this.range.to;) this.range = this.Ph[++this.rangeIndex];
+           xx >= this.chunkPos && xx < this.chunkPos + this.chunk.length ? this.chunkOff = xx - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
+         }
+         return this
+       }
+       read(xx, Ex) {
+         if (xx >= this.chunkPos && Ex <= this.chunkPos + this.chunk.length) return this.chunk.slice(xx - this.chunkPos, Ex - this.chunkPos);
+         if (xx >= this.chunk2Pos && Ex <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(xx - this.chunk2Pos, Ex - this.chunk2Pos);
+         if (xx >= this.range.from && Ex <= this.range.to) return this.input.read(xx, Ex);
+         let Hx = "";
+         for (let Kx of this.Ph) {
+           if (Kx.from >= Ex) break;
+ ... (2 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2934-L2936` → after: `L2051-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2051-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2051-L2054) · [Before (L2934-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2934-L2936)

```diff
- 
-       function Ft(ff, tf) {
-         for (const If in tf) jt.call(tf, If) && (ff[If] = tf[If])
+     }
+     class hx {
+       constructor(xx, Ex) {
+         this.data = xx, this.id = Ex
```

#### 86. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2938-L2940` → after: `L2056-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2056-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2056-L2086) · [Before (L2938-L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2938-L2940)

```diff
- 
-       function Ht(ff, tf) {
-         return null == tf ? void 0 : tf.bind(ff)
+       token(xx, Ex) {
+         let {
+           parser: Hx
+         } = Ex.p;
+         jx(this.data, xx, Ex, this.id, Hx.data, Hx.tokenPrecTable)
+       }
+     }
+     hx.prototype.contextual = hx.prototype.fallback = hx.prototype.extend = !1;
+     class Px {
+       constructor(xx, Ex, Hx) {
+         this.precTable = Ex, this.elseToken = Hx, this.data = "string" == typeof xx ? fx(xx) : xx
+       }
+       token(xx, Ex) {
+         let Hx = xx.pos,
+           Kx = 0;
+         for (;;) {
+ ... (15 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2943-L2945` → after: `L2090-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2090-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2090-L2170) · [Before (L2943-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2943-L2945)

```diff
-       function fI() {
-         const ff = new Map;
-         return ff.add = tI, ff.remove = II, ff
+     function jx(xx, Ex, Hx, Kx, rx, vx) {
+       let Bx = 0,
+         ox = 1 << Kx,
+         {
+           dialect: fx
+         } = Hx.p.parser;
+       xx: for (; 0 != (ox & xx[Bx]);) {
+         let Hx = xx[Bx + 1];
+         for (let px = Bx + 3; px < Hx; px += 2)
+           if ((xx[px + 1] & ox) > 0) {
+             let Hx = xx[px];
+             if (fx.allows(Hx) && (-1 == Ex.token.value || Ex.token.value == Hx || Sx(Hx, Ex.token.value, rx, vx))) {
+               Ex.acceptToken(Hx);
+               break
+             }
+           } let Kx = Ex.next,
+ ... (65 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2947-L2950` → after: `L2172-L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2172-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2172-L2206) · [Before (L2947-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2947-L2950)

```diff
- 
-       function tI(ff, tf) {
-         let If = this.get(ff);
-         return void 0 !== If ? If.push(tf) : this.set(ff, If = [tf]), If
+       nextFragment() {
+         let xx = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
+         if (xx) {
+           for (this.safeFrom = xx.openStart ? ux(xx.tree, xx.from + xx.offset, 1) - xx.offset : xx.from, this.safeTo = xx.openEnd ? ux(xx.tree, xx.to + xx.offset, -1) - xx.offset : xx.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
+           this.trees.push(xx.tree), this.start.push(-xx.offset), this.index.push(0), this.nextStart = this.safeFrom
+         } else this.nextStart = 1e9
+       }
+       nodeAt(xx) {
+         if (xx < this.nextStart) return null;
+         for (; this.fragment && this.safeTo <= xx;) this.nextFragment();
+         if (!this.fragment) return null;
+         for (;;) {
+           let Ex = this.trees.length - 1;
+           if (Ex < 0) return this.nextFragment(), null;
+           let Hx = this.trees[Ex],
+             rx = this.index[Ex];
+ ... (19 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2952-L2955` → after: `L2208-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2208-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2208-L2211) · [Before (L2952-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2952-L2955)

```diff
- 
-       function II(ff, tf) {
-         const If = this.get(ff);
-         void 0 !== If && (fb(If, tf), If.length || this.delete(ff))
+     }
+     class Rx {
+       constructor(xx, Ex) {
+         this.stream = Ex, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = xx.tokenizers.map((xx => new cx))
```

#### 90. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2957-L2963` → after: `L2213-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2213-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2213-L2232) · [Before (L2957-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2957-L2963)

```diff
- 
-       function bI(ff) {
-         const tf = (null == ff ? void 0 : ff.slice()) ?? [];
-         let If = 0;
- 
-         function bf() {
-           return If === tf.length
+       getActions(xx) {
+         let Ex = 0,
+           Hx = null,
+           {
+             parser: Kx
+           } = xx.p,
+           {
+             tokenizers: rx
+           } = Kx,
+           vx = Kx.stateSlot(xx.state, 3),
+           Bx = xx.curContext ? xx.curContext.hash : 0,
+           ox = 0;
+         for (let fx = 0; fx < rx.length; fx++) {
+           if (0 == (1 << fx & vx)) continue;
+           let Kx = rx[fx],
+             cx = this.tokens[fx];
+ ... (4 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2965-L2974` → after: `L2234-L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2234-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2234-L2258) · [Before (L2965-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2965-L2974)

```diff
-         return {
-           enqueue: function() {
-             tf.push(...arguments)
-           },
-           dequeue: function() {
-             if (bf()) throw new Error("Queue is empty");
-             const ff = tf[If];
-             if (tf[If] = void 0, If++, If > 100 && If > tf.length >> 1) {
-               const ff = tf.length - If;
-               tf.copyWithin(0, If), tf.length = ff, If = 0
+         for (; this.actions.length > Ex;) this.actions.pop();
+         return ox && xx.setLookAhead(ox), Hx || xx.pos != this.stream.end || (Hx = new cx, Hx.value = xx.p.parser.eofTerm, Hx.start = Hx.end = xx.pos, Ex = this.addActions(xx, Hx.value, Hx.end, Ex)), this.mainToken = Hx, this.actions
+       }
+       getMainToken(xx) {
+         if (this.mainToken) return this.mainToken;
+         let Ex = new cx,
+           {
+             pos: Hx,
+             p: Kx
+           } = xx;
+         return Ex.start = Hx, Ex.end = Math.min(Hx + 1, Kx.stream.end), Ex.value = Hx == Kx.stream.end ? Kx.parser.eofTerm : 0, Ex
+       }
+       updateCachedToken(xx, Ex, Hx) {
+         let Kx = this.stream.clipPos(Hx.pos);
+         if (Ex.token(this.stream.reset(Kx, xx), Hx), xx.value > -1) {
+           let {
+ ... (9 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2976-L2979` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2260) · [Before (L2976-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2976-L2979)

```diff
-             return ff
-           },
-           Ms: bf
-         }
+         } else xx.value = 0, xx.end = this.stream.clipPos(Kx + 1)
```

#### 93. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2981-L2987` → after: `L2262-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2262-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2262-L2307) · [Before (L2981-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2981-L2987)

```diff
- 
-       function eI(ff, tf) {
-         const If = new Map;
-         let bf = 0;
- 
-         function* ef() {
-           for (const ff of If.values()) LI(ff) ? yield* ff: yield ff
+       putAction(xx, Ex, Hx, Kx) {
+         for (let rx = 0; rx < Kx; rx += 3)
+           if (this.actions[rx] == xx) return Kx;
+         return this.actions[Kx++] = xx, this.actions[Kx++] = Ex, this.actions[Kx++] = Hx, Kx
+       }
+       addActions(xx, Ex, Hx, Kx) {
+         let {
+           state: rx
+         } = xx, {
+           parser: vx
+         } = xx.p, {
+           data: Bx
+         } = vx;
+         for (let ox = 0; ox < 2; ox++)
+           for (let xx = vx.stateSlot(rx, ox ? 2 : 1);; xx += 3) {
+             if (65535 == Bx[xx]) {
+ ... (30 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2989-L3003` → after: `L2309-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2309-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2309-L2318) · [Before (L2989-L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L2989-L3003)

```diff
-         const Lf = {
-           has(bf) {
-             const ef = ff(bf);
-             if (!If.has(ef)) return !1;
-             const Lf = If.get(ef);
-             return LI(Lf) ? Kf(Lf, bf, tf) : tf(Lf, bf)
-           },
-           add(ef) {
-             const Lf = ff(ef);
-             if (If.has(Lf)) {
-               const ff = If.get(Lf);
-               if (LI(ff)) Kf(ff, ef, tf) || (ff.push(ef), bf++);
-               else {
-                 const nf = ff;
-                 tf(nf, ef) || (If.set(Lf, [nf, ef]), bf++)
+         for (let vx = 0; vx < Hx.length; vx++) {
+           let Bx = Hx[vx];
+           for (;;) {
+             if (this.tokens.mainToken = null, Bx.pos > Kx) rx.push(Bx);
+             else {
+               if (this.advanceStack(Bx, rx, Hx)) continue;
+               {
+                 xx || (xx = [], Ex = []), xx.push(Bx);
+                 let Hx = this.tokens.getMainToken(Bx);
+                 Ex.push(Hx.value, Hx.end)
```

#### 95. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3018-L3023` → after: `L2321-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2321-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2321-L2330) · [Before (L3018-L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3018-L3023)

```diff
-             return !1
-           },
-           clear() {
-             If.clear(), bf = 0
-           },
-           get size() {
+             break
+           }
+         }
+         if (!rx.length) {
+           let Ex = xx && function(xx) {
+             let Ex = null;
+             for (let Hx of xx) {
+               let xx = Hx.p.stoppedAt;
+               (Hx.pos == Hx.p.stream.end || null != xx && Hx.pos > xx) && Hx.p.parser.stateFlag(Hx.state, 2) && (!Ex || Ex.score < Hx.score) && (Ex = Hx)
+             }
```

#### 96. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3025-L3031` → after: `L2332-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2332-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2332-L2356) · [Before (L3025-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3025-L3031)

```diff
-           },
-           forEach(ff) {
-             for (const tf of Nt(If.values()))
-               if (LI(tf))
-                 for (const If of tf) ff(If, If, Lf);
-               else {
-                 ff(tf, tf, Lf)
+           }(xx);
+           if (Ex) return dx && console.log("Finish with " + this.stackID(Ex)), this.stackToTree(Ex);
+           if (this.parser.strict) throw dx && xx && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Kx);
+           this.recovering || (this.recovering = 5)
+         }
+         if (this.recovering && xx) {
+           let Hx = null != this.stoppedAt && xx[0].pos > this.stoppedAt ? xx[0] : this.runRecovery(xx, Ex, rx);
+           if (Hx) return dx && console.log("Force-finish " + this.stackID(Hx)), this.stackToTree(Hx.forceAll())
+         }
+         if (this.recovering) {
+           let xx = 1 == this.recovering ? 1 : 3 * this.recovering;
+           if (rx.length > xx)
+             for (rx.sort(((xx, Ex) => Ex.score - xx.score)); rx.length > xx;) rx.pop();
+           rx.some((xx => xx.reducePos > Kx)) && this.recovering--
+         } else if (rx.length > 1) {
+           xx: for (let xx = 0; xx < rx.length - 1; xx++) {
+ ... (9 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3033-L3042` → after: `L2358-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2358-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2358-L2364) · [Before (L3033-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3033-L3042)

```diff
-           },
-           keys: () => ef(),
-           values: () => ef(),
-           * entries() {
-             for (const ff of ef()) yield [ff, ff]
-           },
-           [Symbol.iterator]: () => ef(),
-           [Symbol.toStringTag]: If[Symbol.toStringTag]
-         };
-         return Lf
+             }
+           }
+           rx.length > 12 && (rx.sort(((xx, Ex) => Ex.score - xx.score)), rx.splice(12, rx.length - 12))
+         }
+         this.minStackPos = rx[0].pos;
+         for (let vx = 1; vx < rx.length; vx++) rx[vx].pos < this.minStackPos && (this.minStackPos = rx[vx].pos);
+         return null
```

#### 98. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3044-L3046` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2366-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2366-L2368) · [Before (L3044-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3044-L3046)

```diff
- 
-       function LI(ff) {
-         return Array.isArray(ff)
+       stopAt(xx) {
+         if (null != this.stoppedAt && this.stoppedAt < xx) throw new RangeError("Can't move stoppedAt forward");
+         this.stoppedAt = xx
```

#### 99. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3048-L3050` → after: `L2370-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2370-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2370-L2404) · [Before (L3048-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3048-L3050)

```diff
- 
-       function nI(ff) {
-         return LI(ff) ? ff : [ff]
+       advanceStack(xx, Ex, Hx) {
+         let rx = xx.pos,
+           {
+             parser: vx
+           } = this,
+           Bx = dx ? this.stackID(xx) + " -> " : "";
+         if (null != this.stoppedAt && rx > this.stoppedAt) return xx.forceReduce() ? xx : null;
+         if (this.fragments) {
+           let Ex = xx.curContext && xx.curContext.tracker.strict,
+             Hx = Ex ? xx.curContext.hash : 0;
+           for (let ox = this.fragments.nodeAt(rx); ox;) {
+             let rx = this.parser.nodeSet.types[ox.type.id] == ox.type ? vx.getGoto(xx.state, ox.type.id) : -1;
+             if (rx > -1 && ox.length && (!Ex || (ox.prop(Kx.i.contextHash) || 0) == Hx)) return xx.useNode(ox, rx), dx && console.log(Bx + this.stackID(xx) + ` (via reuse of ${vx.getName(ox.type.id)})`), !0;
+             if (!(ox instanceof Kx.y) || 0 == ox.children.length || ox.positions[0] > 0) break;
+             let fx = ox.children[0];
+             if (!(fx instanceof Kx.y && 0 == ox.positions[0])) break;
+ ... (19 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3052-L3054` → after: `L2406-L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2406-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2406-L2411) · [Before (L3052-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3052-L3054)

```diff
- 
-       function EI(ff) {
-         return "string" === typeof ff
+       advanceFully(xx, Ex) {
+         let Hx = xx.pos;
+         for (;;) {
+           if (!this.advanceStack(xx, null, null)) return !1;
+           if (xx.pos > Hx) return Ax(xx, Ex), !0
+         }
```

#### 101. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3056-L3058` → after: `L2413-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2413-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2413-L2434) · [Before (L3056-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3056-L3058)

```diff
- 
-       function aI(ff) {
-         return "number" === typeof ff
+       runRecovery(xx, Ex, Hx) {
+         let Kx = null,
+           rx = !1;
+         for (let vx = 0; vx < xx.length; vx++) {
+           let Bx = xx[vx],
+             ox = Ex[vx << 1],
+             fx = Ex[1 + (vx << 1)],
+             cx = dx ? this.stackID(Bx) + " -> " : "";
+           if (Bx.deadEnd) {
+             if (rx) continue;
+             if (rx = !0, Bx.restart(), dx && console.log(cx + this.stackID(Bx) + " (restarted)"), this.advanceFully(Bx, Hx)) continue
+           }
+           let Tx = Bx.split(),
+             px = cx;
+           for (let xx = 0; xx < 10 && Tx.forceReduce(); xx++) {
+             if (dx && console.log(px + this.stackID(Tx) + " (via force-reduce)"), this.advanceFully(Tx, Hx)) break;
+ ... (6 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3060-L3062` → after: `L2436-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2436-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2436-L2446) · [Before (L3060-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3060-L3062)

```diff
- 
-       function dI(ff, tf) {
-         return void 0 !== ff && tf(ff) ? ff : void 0
+       stackToTree(xx) {
+         return xx.close(), Kx.y.build({
+           buffer: ox.create(xx),
+           nodeSet: this.parser.nodeSet,
+           topID: this.topTerm,
+           maxBufferLength: this.parser.bufferLength,
+           reused: this.reused,
+           start: this.Ph[0].from,
+           length: xx.pos - this.Ph[0].from,
+           minRepeatType: this.parser.minRepeatTerm
+         })
```

#### 103. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3064-L3066` → after: `L2448-L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2448-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2448-L2450) · [Before (L3064-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3064-L3066)

```diff
- 
-       function cI(ff, tf) {
-         return void 0 !== ff && tf(ff) ? ff : Jb.fail(`Invalid cast. The supplied value ${ff} did not pass the test '${Jb.getFunctionName(tf)}'.`)
+       stackID(xx) {
+         let Ex = (Gx || (Gx = new WeakMap)).get(xx);
+         return Ex || Gx.set(xx, Ex = String.fromCodePoint(this.nextStackID++)), Ex + xx
```

#### 104. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3069-L3073` → after: `L2454-L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2454-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2454-L2478) · [Before (L3069-L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3069-L3073)

```diff
-       function sI(ff) {}
- 
-       function DI() {
-         return !1
-       }
+     function Ax(xx, Ex) {
+       for (let Hx = 0; Hx < Ex.length; Hx++) {
+         let Kx = Ex[Hx];
+         if (Kx.pos == xx.pos && Kx.sameState(xx)) return void(Ex[Hx].score < xx.score && (Ex[Hx] = xx))
+       }
+       Ex.push(xx)
+     }
+     class bx {
+       constructor(xx, Ex, Hx) {
+         this.source = xx, this.flags = Ex, this.disabled = Hx
+       }
+       allows(xx) {
+         return !this.disabled || 0 == this.disabled[xx]
+       }
+     }
+     const Qx = xx => xx;
+ ... (9 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3075-L3076` → after: `L2480-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2480-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2480-L2508) · [Before (L3075-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3075-L3076)

```diff
-       function zI() {
-         return !0
+         function vx(xx, Ex, Hx) {
+           rx[xx].push([Ex, Ex.deserialize(String(Hx))])
+         }
+         if (xx.nodeProps)
+           for (let ox of xx.nodeProps) {
+             let xx = ox[0];
+             "string" == typeof xx && (xx = Kx.i[xx]);
+             for (let Ex = 1; Ex < ox.length;) {
+               let Hx = ox[Ex++];
+               if (Hx >= 0) vx(Hx, xx, ox[Ex++]);
+               else {
+                 let Kx = ox[Ex + -Hx];
+                 for (let rx = -Hx; rx > 0; rx--) vx(ox[Ex++], xx, Kx);
+                 Ex++
+               }
+             }
+ ... (13 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3078-L3081` → after: `L2510-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2510-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2510-L2512) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3078-L3081)

```diff
- 
-       function uI() {}
- 
-       function XI(ff) {
+       createParse(xx, Ex, Hx) {
+         let Kx = new tx(this, xx, Ex, Hx);
+         for (let rx of this.wrappers) Kx = rx(Kx, xx, Ex, Hx);
```

#### 107. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3084-L3086` → after: `L2515-L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2515-L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2515-L2542) · [Before (L3084-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3084-L3086)

```diff
- 
-       function oI(ff) {
-         return ff.toLowerCase()
+       getGoto(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Kx = this.goto;
+         if (Ex >= Kx[0]) return -1;
+         for (let rx = Kx[Ex + 1];;) {
+           let Ex = Kx[rx++],
+             vx = 1 & Ex,
+             Bx = Kx[rx++];
+           if (vx && Hx) return Bx;
+           for (let Hx = rx + (Ex >> 1); rx < Hx; rx++)
+             if (Kx[rx] == xx) return Bx;
+           if (vx) return -1
+         }
+       }
+       hasAction(xx, Ex) {
+         let Hx = this.data;
+ ... (12 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3088-L3091` → after: `L2544-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2544-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2544-L2545) · [Before (L3088-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3088-L3091)

```diff
-       var CI = /[^\u0130\u0131\u00DFa-z0-9\\/:\-_. ]+/g;
- 
-       function wI(ff) {
-         return CI.test(ff) ? ff.replace(CI, oI) : ff
+       stateSlot(xx, Ex) {
+         return this.states[6 * xx + Ex]
```

#### 109. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3093-L3095` → after: `L2547-L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2547-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2547-L2548) · [Before (L3093-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3093-L3095)

```diff
- 
-       function UI() {
-         throw new Error("Not implemented")
+       stateFlag(xx, Ex) {
+         return (this.stateSlot(xx, 0) & Ex) > 0
```

#### 110. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3097-L3100` → after: `L2550-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2550-L2551) · [Before (L3097-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3097-L3100)

```diff
- 
-       function JI(ff) {
-         let tf;
-         return () => (ff && (tf = ff(), ff = void 0), tf)
+       validAction(xx, Ex) {
+         return !!this.allActions(xx, (xx => xx == Ex || null))
```

#### 111. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3102-L3108` → after: `L2553-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2553-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2553-L2561) · [Before (L3102-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3102-L3108)

```diff
- 
-       function rI(ff) {
-         const tf = new Map;
-         return If => {
-           const bf = `${typeof If}:${If}`;
-           let ef = tf.get(bf);
-           return void 0 !== ef || tf.has(bf) || (ef = ff(If), tf.set(bf, ef)), ef
+       allActions(xx, Ex) {
+         let Hx = this.stateSlot(xx, 4),
+           Kx = Hx ? Ex(Hx) : void 0;
+         for (let rx = this.stateSlot(xx, 1); null == Kx; rx += 3) {
+           if (65535 == this.data[rx]) {
+             if (1 != this.data[rx + 1]) break;
+             rx = wx(this.data, rx + 2)
+           }
+           Kx = Ex(wx(this.data, rx + 1))
```

#### 112. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3111-L3114` → after: `L2565-L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2565-L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2565-L2577) · [Before (L3111-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3111-L3114)

```diff
-       var TI = (ff => (ff[ff.None = 0] = "None", ff[ff.Normal = 1] = "Normal", ff[ff.Aggressive = 2] = "Aggressive", ff[ff.VeryAggressive = 3] = "VeryAggressive", ff))(TI || {});
- 
-       function OI(ff, tf) {
-         return ff === tf
+       nextStates(xx) {
+         let Ex = [];
+         for (let Hx = this.stateSlot(xx, 1);; Hx += 3) {
+           if (65535 == this.data[Hx]) {
+             if (1 != this.data[Hx + 1]) break;
+             Hx = wx(this.data, Hx + 2)
+           }
+           if (0 == (1 & this.data[Hx + 2])) {
+             let xx = this.data[Hx + 1];
+             Ex.some(((Ex, Hx) => 1 & Hx && Ex == xx)) || Ex.push(this.data[Hx], xx)
+           }
+         }
+         return Ex
```

#### 113. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3116-L3118` → after: `L2579-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2579-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2579-L2596) · [Before (L3116-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3116-L3118)

```diff
- 
-       function kI(ff, tf) {
-         return ff === tf || void 0 !== ff && void 0 !== tf && ff.toUpperCase() === tf.toUpperCase()
+       configure(xx) {
+         let Ex = Object.assign(Object.create(nx.prototype), this);
+         if (xx.props && (Ex.nodeSet = this.nodeSet.extend(...xx.props)), xx.top) {
+           let Hx = this.topRules[xx.top];
+           if (!Hx) throw new RangeError(`Invalid top rule name ${xx.top}`);
+           Ex.top = Hx
+         }
+         return xx.tokenizers && (Ex.tokenizers = this.tokenizers.map((Ex => {
+           let Hx = xx.tokenizers.find((xx => xx.from == Ex));
+           return Hx ? Hx.to : Ex
+         }))), xx.specializers && (Ex.specializers = this.specializers.slice(), Ex.specializerSpecs = this.specializerSpecs.map(((Hx, Kx) => {
+           let rx = xx.specializers.find((xx => xx.from == Hx.external));
+           if (!rx) return Hx;
+           let vx = Object.assign(Object.assign({}, Hx), {
+             external: rx.to
+           });
+ ... (2 more added lines; see GitHub link above)
```
