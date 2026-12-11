# Changed — Bundle Modifications Report (Part 045 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `45 / 117` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 044](part-044.md) · [Part 046 →](part-046.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L167-L168` → after: `L103-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L103-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L103-L174) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L167-L168)

```diff
-     function Ct(ff, tf) {
-       return wt(ff).includes(tf)
+     function Ux(xx) {
+       var Ex, Hx, Kx;
+       let {
+         mobType: rx,
+         variation: vx,
+         animation: Bx
+       } = xx, fx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Sx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ax = arguments.length > 3 ? arguments[3] : void 0;
+       const Rx = null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.size) && void 0 !== Ex ? Ex : 1,
+         Fx = null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.cosmetics) && void 0 !== Hx ? Hx : [],
+         Xx = null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.dD) && void 0 !== Kx ? Kx : null;
+       let qx = !1,
+         gx = null,
+         Vx = null;
+       const {
+         engine: Ux,
+         xx: kx
+ ... (56 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L172-L173` → after: `L178-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L178-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L178-L302) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L172-L173)

```diff
-       if (!(ff in ct)) throw new Error(`Invalid sound group ${ff}`);
-       return Object.keys(ct[ff].sounds)
+       let {
+         mobType: Ex,
+         variation: Hx,
+         metaInfo: Kx,
+         tamed: rx
+       } = xx, vx = !1, Bx = null, ox = 0;
+       const fx = (0, Gx.e)(),
+         cx = fx.Op.YC,
+         Tx = xx => {
+           ox += Xx * (xx / 1e3) % (2 * Math.PI), cx.setRotationEulerY(Bx, ox)
+         };
+       return lx(Ex).then((xx => {
+         if (vx) return;
+         Bx = (0, Yx.f)(Ex, Fx, !0, !0), cx.setPosition(Bx, 0, -Fx, 0), xx.meshApi.updateVariation(Bx, Ex, Hx);
+         const ox = {
+           wool: "Sheared" !== Kx,
+ ... (109 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L178-L179` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L306) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L178-L179)

```diff
-       let tf = Ut.get(ff);
-       return void 0 === tf && (tf = [...st.keys()].filter((tf => tf.startsWith(ff))), Ut.set(ff, tf)), tf
+       return new Mx(xx, Ux)
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L185-L195` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L310) · [Before (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L185-L195)

```diff
-       const tf = Jt(ff),
-         If = tf[Math.floor(Math.random() * tf.length)];
-       if (tf.length > 1) {
-         const tf = function(ff, tf) {
-           const If = `${tf}\n${ff}`;
-           let bf = Tt.get(If);
-           return void 0 === bf && (bf = Jt(ff).filter((ff => st.get(ff).group === tf)), Tt.set(If, bf)), bf
-         }(ff, st.get(If).group);
-         tf.length > 1 ? rt.set(If, tf) : rt.delete(If)
-       }
-       return If
+       return new Jx(xx)
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L199` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L314) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L199)

```diff
-       return rt.get(ff)
+       return new Mx(xx, kx)
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L202` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L317-L327) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L202)

```diff
-   40118: (ff, tf, If) => {
+   39928: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       let Ex = vx[xx];
+       const Hx = xx.split(" ");
+       if (Hx.splice(Hx.length - 2, 2), Hx.length > 0) {
+         const xx = Hx.join(" "),
+           Kx = rx[xx];
+         Kx && (Ex = Kx)
+       }
+       return Ex
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L204-L205` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L329-L330) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L204-L205)

```diff
-       d: () => bf,
-       f: () => Lf
+       c: () => vx,
+       e: () => Kx
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L207-L221` → after: `L332-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/284.js#L332-L356) · [Before (L207-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/284.js#L207-L221)

```diff
-     const bf = "__default",
-       ef = ["end", "stop", "playerror"];
- 
-     function Lf(ff, tf) {
-       const If = () => {
-         if (function(ff) {
-             return "loaded" === ff.state() && !ff.playing() && !ff._playLock
-           }(ff)) {
-           for (const tf of ef) ff.off(tf, If);
-           ff.unload(), null === tf || void 0 === tf || tf()
-         }
-       };
-       for (const bf of ef) ff.on(bf, If);
-       If()
-     }
+     const rx = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L4-L6)

```diff
-   40210: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       PartyStripFigures: () => of
+   42139: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Kx,
+       f: () => rx
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L8-L110` → after: `L9-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L9-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L9-L203) · [Before (L8-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L8-L110)

```diff
-     var bf = If(77),
-       ef = If(6439),
-       Lf = If(37459),
-       nf = If(40216),
-       Ef = If(40238),
-       af = If(6428),
-       df = If(39580),
-       sf = If(39595),
-       Df = If(6436);
- 
-     function zf(ff) {
-       return (0, df.c)(ff)
-     }
-     class uf {
-       constructor(ff, tf, If) {
-         this.container = ff, this.onDone = If, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.tD = () => {
- ... (87 more removed lines; see GitHub link above)
+     const Kx = "The world isn't loaded, so no blocks can be seen.",
+       rx = "The world isn't loaded, so nothing in it can be seen."
+   },
+   42146: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
+     }
+     Hx.d(Ex, {
+       e: () => Kx
+     })
+   },
+   42086: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => jx,
+       f: () => Gx,
+       g: () => dx,
+ ... (179 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L112-L125` → after: `L205-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L205-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L205-L224) · [Before (L112-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L112-L125)

```diff
-         zf.current = !1, null === (ff = Df.current) || void 0 === ff || ff.call(Df, !1)
-       }), [Uf]);
-       const Jf = void 0 !== df;
-       return (0, bf.useEffect)((() => {
-         if (!Jf) return;
-         const ff = new uf(sf.current, tf, df);
-         return zf.current && ff.drawn(), of.current = ff, () => {
-           ff.stop(), of.current = null
-         }
-       }), [Jf, wf]), (0, Xf.jsx)("div", {
-         className: "PartyStripFigures",
-         ref: sf
-       })
-     }))
+         Kx(), null === (xx = Hx) || void 0 === xx || xx()
+       }
+     }
+ 
+     function fx(xx, Ex, Hx) {
+       return {
+         current: () => {
+           const Hx = (0, vx.i)();
+           return null === Hx ? Ex : xx(Hx)()
+         },
+         watch: Ex => ox((Kx => {
+           const rx = xx(Kx);
+           let vx = rx();
+           return Ex(vx), Hx((() => {
+             const xx = rx();
+             xx !== vx && (vx = xx, Ex(xx))
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L127` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L226) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L127)

```diff
-   40238: (ff, tf, If) => {
+   42121: (xx, Ex, Hx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L131-L143` → after: `L230-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L230-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L230-L532) · [Before (L131-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L131-L143)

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
+     var Kx = Hx(40091),
+       rx = Hx(42129),
+       vx = Hx(42136);
+ 
+     function Bx() {
+       var xx, Ex;
+       return null !== (xx = null === (Ex = (0, Kx.i)()) || void 0 === Ex ? void 0 : Ex.itemBridgeSources) && void 0 !== xx ? xx : vx.c
+     }
+ 
+     function ox(xx) {
+       return {
+         current: () => Bx().states[xx].current(),
+         watch: Ex => (0, rx.k)((Hx => {
+           const Kx = Hx.itemBridgeSources.states[xx];
+           return Ex(Kx.current()), Kx.watch(Ex)
+         }))
+ ... (287 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L145-L150` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L534) · [Before (L145-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L145-L150)

```diff
-       }), [ff, tf]), (0, bf.useEffect)((() => {
-         nf <= 0 || Ef <= 0 || Lf.current.resize(nf, Ef)
-       }), [nf, Ef]), (0, bf.useEffect)((() => {
-         Lf.current.show(If)
-       }), [If])
-     }
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L152` → after: `L536-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L536-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L536-L761) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L152)

```diff
-   40216: (ff, tf, If) => {
+   42071: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => bx,
+       e: () => Ax,
+       g: () => Qx,
+       j: () => tx,
+       k: () => ax
+     });
+     var Kx = Hx(42141),
+       rx = Hx(444),
+       vx = Hx(2460),
+       Bx = Hx(2472),
+       ox = Hx(5728),
+       fx = Hx(40808),
+       cx = Hx(1646),
+       Tx = Hx(40091),
+ ... (210 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L155-L156` → after: `L764-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L764-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L764-L771) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L155-L156)

```diff
-       f: () => Df,
-       i: () => af
+       g: () => Sx,
+       i: () => jx,
+       j: () => Yx,
+       l: () => hx,
+       m: () => Px,
+       p: () => Tx,
+       r: () => px,
+       v: () => Zx
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L158-L159` → after: `L773-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L773-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L773-L784) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L158-L159)

```diff
-     var bf = If(40228),
-       ef = If(40223);
+     class Kx extends Error {
+       constructor(xx) {
+         super(`the join's code did not load: ${xx instanceof Error?xx.message:String(xx)}`, {
+           cause: xx
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === xx || void 0 === xx ? void 0 : xx.request
+       }
+     }
+     let rx = null,
+       vx = null,
+       Bx = null;
+     const ox = [];
+     let fx = null;
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L162-L216` → after: `L787-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L787-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L787-L818) · [Before (L162-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L162-L216)

```diff
-       let [If, bf, ef] = ff;
-       return [0, .5, 1].map((ff => ({
-         timeFraction: ff,
-         rotation: {
-           nn: "catmull-rom-spline",
-           point: [If, bf, ef + (.5 === ff ? tf : 0)]
-         }
-       })))
-     }
- 
-     function nf(ff, tf, If) {
-       return {
-         HL: 3200,
-         loop: !0,
-         tn: {
-           Root: {
- ... (39 more removed lines; see GitHub link above)
+       try {
+         xx(Ex)
+       } catch (Hx) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", Hx)
+       }
+     }
+ 
+     function Tx() {
+       return fx
+     }
+ 
+     function px(xx) {
+       null === fx ? ox.push(xx) : cx(xx, fx)
+     }
+ 
+     function hx(xx) {
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L219-L224` → after: `L821-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L821-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/285.js#L821-L843) · [Before (L219-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/285.js#L219-L224)

```diff
-       return bf.set(ff, tf), ff
-     }
- 
-     function Lf(ff) {
-       var tf;
-       return null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : null
+       vx = {
+         running: xx,
+         shell: Ex
+       }
+     }
+ 
+     function jx() {
+       return Bx
+     }
+     async function Yx(xx) {
+       const Ex = vx;
+       if ((null === Ex || void 0 === Ex ? void 0 : Ex.running) !== xx) throw new Error("the core's session has ended");
+       const Hx = await hx(Ex.shell.audio).catch((xx => {
+         throw new Kx(xx)
+       }));
+       if (null !== Bx) return Bx;
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   53241: (ff, tf, If) => {
+   40192: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L6)

```diff
-       PostMatchWinners: () => uf
+       default: () => nx
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L8)

```diff
-     var bf = If(77),
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(76),
+       Bx = Hx(1857),
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L10-L19` → after: `L13-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L13-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L13-L34) · [Before (L10-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L10-L19)

```diff
-       Lf = If.n(ef),
-       nf = If(37459),
-       Ef = If(40216),
-       af = If(40238),
-       df = If(2455),
-       sf = If(40501),
-       Df = If(40510),
-       zf = If(1474);
-     const uf = (0, bf.memo)((function(ff) {
-       var tf, If;
+       fx = Hx(139),
+       cx = Hx(1391),
+       Tx = Hx(2457),
+       px = Hx(1772),
+       hx = Hx(1845),
+       Px = Hx(6036),
+       Zx = Hx(1700),
+       jx = Hx(5980),
+       Yx = Hx(1482);
+     const Sx = 2;
+ 
+     function dx(xx) {
+       return "firstPartyGame" === xx.type ? {
+         type: "game",
+         gameNameWithVariation: xx.gameNameWithVariation
+       } : {
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L21` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L36-L37) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L21)

```diff
-         view: ef
+         game: Ex,
+         showPlaceholder: Hx
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L23-L41` → after: `L39-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L39-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L39-L63) · [Before (L23-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L23-L41)

```diff
-       const uf = (0, df.i)("players"),
-         Xf = (0, bf.useRef)(null),
-         of = ef.winners.slice(0, (0, sf.v)(ef)),
-         Cf = ef.winners.length - of.length,
-         wf = (0, bf.useMemo)((() => of.map((ff => ({
-           cosmetics: (0, sf.d)(ff, uf.byId),
-           size: 1.15,
-           Gk: null,
-           animation: Ef.i
-         })))), [ef.Vs]),
-         Uf = (0, bf.useMemo)((() => ({
-           figures: wf,
-           shown: wf.map((() => !0))
-         })), [wf]);
-       return (0, af.c)(Xf, nf.c, Uf), (0, zf.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (3 more removed lines; see GitHub link above)
+       return null !== Ex ? (0, Yx.jsx)(jx.d, {
+         source: dx(Ex),
+         gameWidth: "100%",
+         useLongRatio: !0,
+         entrySource: "customGamePlace"
+       }) : Hx ? (0, Yx.jsx)(jx.c, {
+         gameWidth: "100%",
+         useLongRatio: !0
+       }) : null
+     }
+ 
+     function ux(xx) {
+       var Ex;
+       let {
+         category: Hx,
+         title: Kx,
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L43-L47` → after: `L65-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L65-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L65-L79) · [Before (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L43-L47)

```diff
-         children: [(0, zf.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, zf.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: Xf
+         px = vx.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
+         Px = vx.bigTiles ? 1 : Sx;
+       return (0, Yx.jsxs)("div", {
+         className: "CustomGamePlacePanel AnimFadeIn",
+         style: Tx,
+         children: [(0, Yx.jsx)("h2", {
+           className: "CustomGamePlacePanelHeading",
+           children: (0, Yx.jsxs)(hx.LinkPreserveSearch, {
+             to: `/custom-games/${encodeURIComponent(Hx)}`,
+             className: "CustomGamePlacePanelTitle SmallTextBold",
+             children: [(0, Yx.jsx)("span", {
+               children: Kx
+             }), (0, Yx.jsx)(Zx.c, {
+               name: "arrow-up"
+             })]
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L50-L64` → after: `L82-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L82-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L82-L95) · [Before (L50-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L50-L64)

```diff
-           className: "PostMatchWinnersNames",
-           children: of.map((ff => (0, zf.jsxs)("div", {
-             className: Lf()("PostMatchWinnersName", {
-               IsLocal: ff.isLocal
-             }),
-             children: [(0, zf.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: ff.name
-             }), (0, zf.jsx)(Df.e, {
-               row: ff
-             })]
-           }, ff.index)))
-         }), Cf > 0 && (0, zf.jsxs)("div", {
-           className: "PostMatchWinnersMore SmallTextBold",
-           children: ["+", Cf]
+           className: "CustomGamePlacePanelGames",
+           style: {
+             gridTemplateColumns: `repeat(${fx?vx.columnCount:Px}, ${fx?px:"minmax(0, 1fr)"})`,
+             rowGap: fx && vx.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
+           },
+           children: Array.from({
+             length: Bx
+           }, ((xx, Ex) => {
+             var Hx;
+             return (0, Yx.jsx)(Gx, {
+               game: null !== (Hx = cx[Ex]) && void 0 !== Hx ? Hx : null,
+               showPlaceholder: !ox
+             }, Ex)
+           }))
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L67` → after: `L98-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L98-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L98-L231) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L67)

```diff
-     }))
+     }
+     const ax = {
+       parkourPlace: xx => (0, Yx.jsxs)("div", {
+         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
+         children: [(0, Yx.jsxs)("div", {
+           className: "CustomGamePlaceUpper",
+           children: [(0, Yx.jsxs)("div", {
+             className: "CustomGamePlaceMain",
+             children: [(0, Yx.jsxs)("div", {
+               className: "CustomGamePlaceRow",
+               children: [xx(0), xx(2)]
+             }), xx(1)]
+           }), xx(4)]
+         }), (0, Yx.jsxs)("div", {
+           className: "CustomGamePlaceRow",
+           children: [xx(3), xx(5)]
+ ... (118 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L69` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L233) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L69)

```diff
-   40238: (ff, tf, If) => {
+   40180: (xx, Ex, Hx) => {
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L73-L162` → after: `L237-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L237-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L237-L253) · [Before (L73-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L73-L162)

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
- ... (74 more removed lines; see GitHub link above)
+     var Kx = Hx(1475),
+       rx = Hx(1299),
+       vx = Hx(1311),
+       Bx = Hx.n(vx),
+       ox = Hx(76),
+       fx = Hx(1834),
+       cx = Hx(4617),
+       Tx = Hx(1391),
+       px = Hx(3806),
+       hx = Hx(1781),
+       Px = Hx(4559),
+       Zx = Hx(4338),
+       jx = Hx(4667),
+       Yx = Hx(1326),
+       Sx = Hx(1482);
+     const dx = 15e3,
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L166` → after: `L257-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L257-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/286.js#L257-L519) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/286.js#L166)

```diff
-       return null !== (tf = bf.get(ff)) && void 0 !== tf ? tf : null
+       let {
+         eventName: Hx,
+         inPlace: vx = !1,
+         children: ux
+       } = xx;
+       const {
+         t: Rx
+       } = (0, Tx.J)(), tx = rx.i[Hx], [Ax, bx] = (0, ox.useState)((() => Date.now() >= tx.endsAt.getTime())), [Qx, nx] = (0, ox.useState)("overall"), wx = function(xx, Ex) {
+         const {
+           userContext: Hx,
+           isUserContextUpdating: Kx
+         } = (0, Yx.c)(), rx = `${xx}:${Ex}`, [vx, Bx] = (0, ox.useState)({
+           requestKey: rx,
+           leaderboard: {
+             status: "loading"
+           }
+ ... (247 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/287.js#L4)

```diff
-   40230: (ff, tf, If) => {
+   40215: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L7-L8` → after: `L152-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L152-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/287.js#L152-L159) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/287.js#L7-L8)

```diff
-       h: () => nf,
-       l: () => ef
+       g: () => Sx,
+       i: () => Zx,
+       m: () => tx,
+       o: () => dx,
+       p: () => Gx,
+       t: () => Bx,
+       v: () => Yx,
+       z: () => Rx
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L10-L69` → after: `L161-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L161-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/287.js#L161-L314) · [Before (L10-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/287.js#L10-L69)

```diff
-     const bf = 1024,
-       ef = 16,
-       Lf = 36e4;
-     class nf {
-       constructor(ff) {
-         this.boneCount = ff, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * ff), this.position = new Float64Array(3 * ff), this.scale = new Float64Array(3 * ff).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let ff = 0; ff < this.boneCount; ff++)
-           if (0 !== this.touched[ff])
-             for (let tf = 3 * ff; tf < 3 * ff + 3; tf++) {
-               const ff = this.rotation[tf],
-                 If = this.position[tf],
-                 nf = this.scale[tf];
-               ff >= -36e4 && ff <= Lf || (this.rotation[tf] = af(ff, Lf)), If >= -1024 && If <= bf || (this.position[tf] = af(If, bf)), nf >= -ef && nf <= ef || (this.scale[tf] = af(nf, ef, 1))
-             }
- ... (44 more removed lines; see GitHub link above)
+     var Kx = Hx(4202),
+       rx = Hx(4199),
+       vx = Hx(4727);
+ 
+     function Bx(xx, Ex) {
+       return xx(`achievements:set_${Ex}`)
+     }
+     const ox = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+     };
+ ... (138 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L72` → after: `L317-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L317-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/287.js#L317-L321) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/287.js#L72)

```diff
-   40228: (ff, tf, If) => {
+   40204: (xx, Ex, Hx) => {
+     const Kx = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
+     (0, Hx(1391).d)(Kx)
+   },
+   40234: (xx, Ex, Hx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L75` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/287.js#L324-L325) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/287.js#L75)

```diff
-       e: () => Ef
+       f: () => jx,
+       h: () => Rx
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L77-L80` → after: `L327-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L327-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/287.js#L327-L346) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/287.js#L77-L80)

```diff
-     var bf = If(40236),
-       ef = If(452),
-       Lf = If(2364),
-       nf = If(40230);
+     var Kx = Hx(76),
+       rx = Hx(2037),
+       vx = Hx.n(rx),
+       Bx = Hx(727),
+       ox = Hx(735),
+       fx = Hx(2225),
+       cx = Hx(1834),
+       Tx = Hx(2056),
+       px = Hx(2047),
+       hx = Hx(1326);
+     const Px = new(vx())({
+         ttl: 6e4,
+         max: 100
+       }),
+       Zx = new Set;
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L83-L102` → after: `L349-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L349-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/287.js#L349-L395) · [Before (L83-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/287.js#L83-L102)

```diff
-       if ("HL" in ff) return lf.createAnimationScript(ff);
-       return new sf(ff).createAnimationScript()
-     }
- 
-     function af(ff, tf, If, ef) {
-       const Lf = ff.HL <= 0 ? 1 : tf + If * Math.max(0, ef) / ff.HL;
-       return ff.fn === bf.k.LoopOnLastFrame ? Lf % 1 : ff.fn === bf.k.NoLoop && Lf >= 1 ? null : Math.min(1, Lf)
-     }
-     class df {
-       createAnimationScript(ff) {
-         const {
-           HL: tf,
-           loop: If,
-           tn: bf
-         } = ff;
-         return {
- ... (4 more removed lines; see GitHub link above)
+       var Ex, Hx, Kx;
+       return `${null!==(Ex=xx.playerUrlId)&&void 0!==Ex?Ex:""}|${null!==(Hx=xx.playerLowerCaseName)&&void 0!==Hx?Hx:""}|${null!==(Kx=xx.achScope)&&void 0!==Kx?Kx:""}|${!0===xx.achAll}`
+     }
+     const Sx = new Set([420, 435]),
+       dx = new WeakSet;
+     const Gx = 1500;
+ 
+     function ux(xx, Ex) {
+       const Hx = Yx(Ex),
+         Kx = Px.get(Hx);
+       if ((null === Kx || void 0 === Kx ? void 0 : Kx.userContext) === xx) return Kx.response;
+       const rx = async function(xx, Ex) {
+         try {
+           return await xx()
+         } catch (Kx) {
+           var Hx;
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L104-L113` → after: `L397-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L397-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/287.js#L397-L452) · [Before (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/287.js#L104-L113)

```diff
-       createLoopMode(ff) {
-         switch (ff) {
-           case !1:
-             return bf.k.NoLoop;
-           case !0:
-             return bf.k.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return bf.k.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${ff}`)
+     }
+ 
+     function Rx(xx) {
+       const {
+         userContext: Ex,
+         isUserContextUpdating: Hx
+       } = (0, hx.c)(), rx = null === xx || void 0 === xx ? void 0 : xx.playerUrlId, vx = null === xx || void 0 === xx ? void 0 : xx.playerLowerCaseName, Bx = null === xx || void 0 === xx ? void 0 : xx.achScope, ox = null === xx || void 0 === xx ? void 0 : xx.achAll, fx = xx && Yx … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [px, Px] = (0, Kx.useState)(0);
+       return (0, Kx.useEffect)((() => {
+         const xx = () => {
+           Px((xx => xx + 1))
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L115-L390` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/287.js#L454) · [Before (L115-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/287.js#L115-L390)

```diff
-       createNodeSkeletonAnimationScript(ff) {
-         if (null === ff) return null;
-         const tf = {};
-         for (const If in ff) {
-           const bf = ff[If];
-           tf[If] = this.createNodeAnimationScript(bf)
-         }
-         return tf
-       }
-       createNodeAnimationScript(ff) {
-         const {
-           timeline: tf
-         } = ff, If = tf.filter((ff => Number.isFinite(ff.timeFraction)));
-         return If.sort(((ff, tf) => ff.timeFraction - tf.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(If, "rotation", uf),
-           position: this.createTimelineFromKeyframes(If, "position", of),
- ... (260 more removed lines; see GitHub link above)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/288.js#L4)

```diff
-   40247: (ff, tf, If) => {
+   40221: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/288.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/288.js#L6)

```diff
-       settleGuestBackupConflict: () => uf
+       b: () => Tx,
+       e: () => hx,
+       g: () => px
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8-L34` → after: `L10-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L10-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/288.js#L10-L70) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/288.js#L8-L34)

```diff
-     var bf = If(1364),
-       ef = If(2346),
-       Lf = If(1494),
-       nf = If(2291),
-       Ef = If(22),
-       af = If(2701),
-       df = If(1387),
-       sf = If(1112),
-       Df = If(1303),
-       zf = If(2716);
-     async function uf() {
-       try {
-         await nf.b;
-         const tf = await Df.userContextManager.getCurrentUserContext(),
-           If = sf.d.heldConflict();
-         if (null === If) return;
- ... (11 more removed lines; see GitHub link above)
+     var Kx = Hx(4202);
+ 
+     function rx(xx) {
+       return Number.isInteger(xx) && xx > 0 && xx <= Kx.q
+     }
+ 
+     function vx(xx, Ex, Hx, vx) {
+       const fx = (0, Kx.ob)(Ex);
+       return void 0 === Ex.reward || vx && rx(Ex.reward) || fx.push(`reward must be an integer 1-${Kx.q}, in a set with a reward`), (0, Kx.jb)(xx) || fx.push(`id must match ${Kx.h} and not be a prototype key`), Ex.progress && (Object.hasOwn(Hx, Ex.progress.counter) || fx.push(`pr … [truncated]
+     }
+     const Bx = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function ox(xx) {
+       return void 0 === xx || /(Z|[+-]\d\d:\d\d)$/.test(xx) && !Number.isNaN(Date.parse(xx))
+     }
+ 
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L36-L37` → after: `L72-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L72-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/288.js#L72-L837) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/288.js#L36-L37)

```diff
-         await async function(ff, tf) {
-           if ("reason" in tf) {
+         if (Px.length > 0) {
+           const Ex = `Invalid achievement set "${xx.scope}":\n${Px.join("\n")}`;
+           0, console.error(Ex)
+         }
+         return {
+           scope: xx.scope,
+           games: xx.games,
+           earnIn: null !== (cx = xx.earnIn) && void 0 !== cx ? cx : "publicLobbies",
+           seedVersion: null !== (Tx = xx.seedVersion) && void 0 !== Tx ? Tx : null,
+           killsPerVictim: null !== (px = xx.killsPerVictim) && void 0 !== px ? px : 3,
+           reward: jx,
+           launchedAt: xx.launchedAt,
+           counters: hx,
+           achievements: Sx
+         }
+       }({
+ ... (750 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L39` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/288.js#L839-L840) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/288.js#L39)

```diff
-             return "hasProgress" === tf.reason && (null === (If = sf.d.heldConflict()) || void 0 === If ? void 0 : If.pageAccountId) !== ff.pageAccountId ? void of ("held", ff) : (await sf.d.settle(), void of ("hasProgress" === tf.reason ? "ls" : tf.reason, ff))
+             const Kx = null !== (Ex = this.setsByGame.get(Hx)) && void 0 !== Ex ? Ex : [];
+             Kx.push(xx), this.setsByGame.set(Hx, Kx)
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L41-L60` → after: `L842-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L842-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/288.js#L842-L875) · [Before (L41-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/288.js#L41-L60)

```diff
-           if (!Xf(await Df.userContextManager.getCurrentUserContext(), ff)) return void of ("held", ff);
-           const {
-             backup: bf
-           } = ff;
-           of("yielded", ff);
-           const {
-             gameAccountReleased: ef
-           } = tf, Lf = await (0, zf.k)(bf, {
-             leftKeepsGameAccount: !ef,
-             gameAccountReleased: ef
-           });
-           if (Lf !== bf.accountId) return void console.error(`The app's guest backup gave the device ${bf.accountId}, but it signed in as ${Lf}`);
-           (0, af.h)(await Df.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(If, bf)
-       } catch (ff) {
-         console.error("Failed to settle the app's guest backup's conflict:", ff)
- ... (4 more removed lines; see GitHub link above)
+       }
+       getAchievementSet(xx) {
+         var Ex;
+         return null !== (Ex = this.setByScope.get(xx)) && void 0 !== Ex ? Ex : null
+       }
+       getAchievementSetsForGame(xx) {
+         var Ex;
+         return null !== (Ex = this.setsByGame.get(xx)) && void 0 !== Ex ? Ex : []
+       }
+       getModeKey(xx) {
+         var Ex, Hx;
+         return null !== (Ex = null === (Hx = this.getAchievementSetsForGame(xx)[0]) || void 0 === Hx ? void 0 : Hx.scope) && void 0 !== Ex ? Ex : xx
+       }
+       getDefinition(xx) {
+         const Ex = (0, Kx.i)(xx),
+           Hx = Ex && this.getAchievementSet(Ex.scope);
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L62-L63` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/288.js#L877) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/288.js#L62-L63)

```diff
-         whamm: If,
-         type: Lf
+         set: Ex
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L65-L80` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/288.js#L879-L880) · [Before (L65-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/288.js#L65-L80)

```diff
-       return If === tf.pageAccountId && null !== Lf && (Lf === bf.e.ANONYMOUS || (0, ef.b)(Lf)) && !(0, Ef.d)(Ef.c.get("gameState"))
-     }
- 
-     function of(ff, tf) {
-       let {
-         unread: If,
-         pageAccountId: bf,
-         backup: ef
-       } = tf;
-       (0, Lf.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: ff,
-         unread: If ? "1" : "0",
-         page: bf,
-         backup: ef.accountId
-       })
-     }
+       return Ex
+     })).sort(((xx, Ex) => Number(Ex.games === rx.w) - Number(xx.games === rx.w) || (xx.scope < Ex.scope ? -1 : xx.scope > Ex.scope ? 1 : 0))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L48` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/289.js#L4-L48)

```diff
-   42028: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       reportShaderPackCouldntRun: () => Df,
-       reportShaderPackFailedInGame: () => zf,
-       reportShaderPackSession: () => uf
-     });
-     var bf = If(723),
-       ef = If(861),
-       Lf = If(1811),
-       nf = If(2200),
-       Ef = If(1827),
-       af = If(40265),
-       df = If(1198),
-       sf = If(5163);
- 
-     function Df(ff) {
- ... (29 more removed lines; see GitHub link above)
+   40270: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L51-L53` → after: `L7-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/289.js#L7-L10) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/289.js#L51-L53)

```diff
-       c: () => sf,
-       d: () => uf,
-       h: () => Df
+       e: () => ox,
+       g: () => cx,
+       i: () => fx,
+       k: () => Gx
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L55-L62` → after: `L12-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L12-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/289.js#L12-L47) · [Before (L55-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/289.js#L55-L62)

```diff
-     var bf = If(452),
-       ef = If(1119),
-       Lf = If(1200),
-       nf = If(36);
-     const Ef = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
+     var Kx = Hx(738),
+       rx = Hx(2199),
+       vx = Hx(7158);
+     class Bx {
+       constructor(xx, Ex) {
+         this.width = xx, this.capacity = Ex, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * Ex)
+       }
+       push(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Hx = this.data,
+           Kx = this.next * this.width;
+         for (let rx = 0; rx < this.width; rx++) Hx[Kx + rx] = xx[Ex + rx];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L64-L65` → after: `L49-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L49-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/289.js#L49-L361) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/289.js#L64-L65)

```diff
-       af = "playSessionGameNameWithVariation",
-       df = "wasMatchmakePlayer";
+       cx = {
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
+       },
+       Tx = {
+         lockGained: 1,
+         lockLost: 2,
+         lockError: 3,
+         visible: 4,
+         hidden: 5,
+         focus: 6,
+         blur: 7,
+         jsClient: 8,
+         wasmClient: 9,
+ ... (297 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L68-L69` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/289.js#L364-L365) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/289.js#L68-L69)

```diff
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m;
-       (0, Lf.g)(ff, Ef)
+       var xx;
+       null === (xx = jx) || void 0 === xx || xx.endTake()
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L73-L101` → after: `L369-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L369-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/289.js#L369-L382) · [Before (L73-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/289.js#L73-L101)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m).setItem(df, !0)
-     }
- 
-     function zf() {
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m;
-       return (0, Lf.e)(ff, Ef)
-     }
- 
-     function uf(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nf.m;
-       const If = (0, Lf.e)(tf, Ef),
-         sf = function(ff) {
-           const tf = ff.getItem(af);
-           return "string" !== typeof tf ? null : tf
-         }(tf),
-         Df = function() {
- ... (13 more removed lines; see GitHub link above)
+       var xx;
+       null === (xx = jx) || void 0 === xx || xx.droppedCopy()
+     }
+     async function Gx(xx) {
+       var Ex;
+       null === (Ex = jx) || void 0 === Ex || Ex.takeRecords();
+       const {
+         clientHintsRead: Kx,
+         debugDeviceLines: rx
+       } = await Hx.e(39).then((() => Hx(37191)));
+       await Kx, cx.k.save({
+         ...xx,
+         device: rx()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   42263: (ff, tf, If) => {
+   40280: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/290.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/290.js#L6-L7)

```diff
-       c: () => Lf,
-       g: () => nf
+       showInterestPopup: () => fx
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L9-L10` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/290.js#L8-L13) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/290.js#L9-L10)

```diff
-     var bf = If(2426);
-     let ef = !1;
+     Hx(6532);
+     var Kx = Hx(76),
+       rx = Hx(1662),
+       vx = Hx(6537),
+       Bx = Hx(6191),
+       ox = Hx(1482);
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L13-L30` → after: `L16-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L16-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/290.js#L16-L32) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/290.js#L13-L30)

```diff
-       ef = !0
-     }
- 
-     function nf() {
-       ef && (ef = !1, (0, bf.c)())
-     }
-   },
-   40284: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => Lf,
-       f: () => nf,
-       i: () => Ef
-     });
-     let bf = !1;
-     const ef = [];
- 
- ... (2 more removed lines; see GitHub link above)
+       const xx = {
+         saved: !1
+       };
+       return rx.NotificationProvider.showCustomPopup({
+         body: Ex => (0, ox.jsx)(cx, {
+           onSave: Hx => {
+             xx.saved = !0, (0, Bx.j)(Hx), Ex()
+           },
+           onSkip: Ex
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           xx.saved || (0, Bx.k)("popup")
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L34-L304` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/290.js#L36-L38) · [Before (L34-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/290.js#L34-L304)

```diff
-       if (bf === ff) return !1;
-       bf = ff;
-       for (const tf of ef) tf();
-       return !0
-     }
- 
-     function Ef(ff) {
-       ef.push(ff)
-     }
-   },
-   42054: (ff, tf, If) => {
-     If.d(tf, {
-       A: () => Rf,
-       B: () => Ff,
-       E: () => mf,
-       G: () => Sf,
- ... (255 more removed lines; see GitHub link above)
+       let {
+         onSave: Ex,
+         onSkip: Hx
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L306-L552` → after: `L40-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/290.js#L40-L45) · [Before (L306-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/290.js#L306-L552)

```diff
-       return tf + If + bf + ef + Lf + nf + Ef + af + df
-     }
- 
-     function Ef() {
-       const ff = (0, ef.i)();
-       return !0 === (null === ff || void 0 === ff ? void 0 : ff.isCoreRunning) ? function(ff) {
-         const tf = Lf(ff);
-         if (null === tf) return [];
-         const {
-           terrainOpaque: If,
-           terrainTransparent: bf,
-           terrainPack: ef,
-           earthSky: Ef,
-           skyMeshes: af,
-           regular: df,
-           thin: sf,
- ... (231 more removed lines; see GitHub link above)
+       return (0, Kx.useEffect)((() => {
+         (0, Bx.i)()
+       }), []), (0, ox.jsx)(vx.e, {
+         onSave: Ex,
+         onSkip: Hx,
+         padDefaultFocus: !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L13` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L4-L16) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L4-L13)

```diff
-   40347: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => sf,
-       e: () => af
-     });
-     var bf = If(1799),
-       ef = If(2439),
-       Lf = If(2412);
-     const nf = 1e4;
-     let Ef = 0;
+   40387: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       PartyStripFigures: () => ux
+     });
+     var Kx = Hx(76),
+       rx = Hx(6599),
+       vx = Hx(37555),
+       Bx = Hx(40395),
+       ox = Hx(40418),
+       fx = Hx(6587),
+       cx = Hx(39773),
+       Tx = Hx(39781),
+       px = Hx(6597);
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L16-L25` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L19-L27) · [Before (L16-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L16-L25)

```diff
-       const tf = ++Ef;
-       return new Promise((If => {
-         const Ef = tf => {
-             af(), clearTimeout(df), !1 === (null === tf || void 0 === tf ? void 0 : tf.ok) && (0, bf.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: ff.type
-             }), If(tf)
-           },
-           af = ef.d.subscribe("lobbyManage", (ff => {
-             const If = function(ff, tf) {
+       return (0, cx.d)(xx)
+     }
+     class Px {
+       constructor(xx, Ex, Hx) {
+         this.container = xx, this.onDone = Hx, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.zp = () => {
+           this.frame++;
+           let xx = !1,
+             Ex = 0;
+           if (this.keys.forEach(((Hx, Kx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L27-L50` → after: `L29-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L29-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L29-L121) · [Before (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L27-L50)

```diff
-               return null !== (If = null === ff || void 0 === ff ? void 0 : ff.results.find((ff => ff.requestId === tf))) && void 0 !== If ? If : null
-             }(ff, tf);
-             null !== If && Ef(If)
-           })),
-           df = setTimeout((() => {
-             Ef(null)
-           }), nf);
-         Lf.gameBridge.send("lobbyManage", {
-           ...ff,
-           requestId: tf
-         })
-       }))
-     }
-     const df = [{
-       translationKey: "lobbyManageEntry:noAnswer"
-     }];
- ... (8 more removed lines; see GitHub link above)
+               if (void 0 !== px.e.current().still(Hx)) return;
+               Ex++;
+               const vx = function(xx, Ex, Hx) {
+                 const Kx = xx.getBoundingClientRect(),
+                   rx = Kx.left + Ex * Kx.width / Hx,
+                   vx = Kx.left + (Ex + 1) * Kx.width / Hx,
+                   Bx = (rx + vx) / 2;
+                 let ox = null;
+                 for (const jx of xx.querySelectorAll("canvas")) {
+                   const xx = jx.getBoundingClientRect();
+                   "hidden" === jx.style.visibility || 0 === xx.width || Bx < xx.left || Bx >= xx.right || (null === ox || Math.abs(xx.left + xx.width / 2 - Bx) < Math.abs(ox.rect.left + ox.rect.width / 2 - Bx)) && (ox = {
+                     canvas: jx,
+                     rect: xx
+                   })
+                 }
+                 if (null === ox) return null;
+ ... (77 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L52-L64` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L123) · [Before (L52-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L52-L64)

```diff
-           const ef = null !== ff && void 0 !== ff ? ff : {
-               requestId: -1,
-               ok: !1,
-               message: df
-             },
-             Lf = (null !== (bf = this.pending.get(tf)) && void 0 !== bf ? bf : 1) - 1;
-           Lf > 0 ? this.pending.set(tf, Lf) : this.pending.delete(tf);
-           const nf = !ef.ok || ef.message.length > 0 ? ef.message : null === If ? null : [If];
-           return null !== nf && this.statuses.set(tf, {
-             ok: ef.ok,
-             text: nf,
-             until: Date.now() + 4e3
-           }), this.onChange(), ef
+           return null !== (Ex = Hx.get(xx.name)) && void 0 !== Ex ? Ex : null
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L66-L209` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L125-L128) · [Before (L66-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L66-L209)

```diff
-       }
-       show(ff, tf) {
-         this.statuses.set(ff, {
-           ...tf,
-           until: Date.now() + 4e3
-         }), this.onChange()
-       }
-       expire(ff) {
-         for (const [tf, If] of this.statuses) If.until <= ff && this.statuses.delete(tf)
-       }
-       nextDeadline() {
-         let ff = null;
-         for (const If of this.statuses.values()) {
-           var tf;
-           ff = Math.min(null !== (tf = ff) && void 0 !== tf ? tf : 1 / 0, If.until)
-         }
- ... (128 more removed lines; see GitHub link above)
+       }), [xx, Hx])
+     }
+     var Gx = Hx(1482);
+     const ux = (0, Kx.memo)((function(xx) {
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L211-L214` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L130-L132) · [Before (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L211-L214)

```diff
-         label: tf,
-         icon: If,
-         placeholder: ef,
-         onSubmit: Df
+         people: Ex,
+         onShown: Hx,
+         onStills: cx
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L217-L219` → after: `L135-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L135-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L135-L191) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L217-L219)

```diff
-         [uf, Xf] = (0, bf.useState)(""),
-         [of, Cf] = (0, bf.useState)("Enter"),
-         [wf, Uf] = (0, bf.useState)(null);
+         px = (0, Kx.useRef)(Hx);
+       px.current = Hx;
+       const hx = (0, Kx.useRef)(!1),
+         Zx = (0, Kx.useRef)(null),
+         jx = Ex.map((xx => Object.entries((0, rx.l)(xx.cosmetics)))),
+         Yx = JSON.stringify(jx),
+         Sx = (0, Kx.useMemo)((() => {
+           const xx = jx.map(((xx, Ex) => ({
+             cosmetics: xx,
+             size: 0 === Ex ? fx.f : fx.h,
+             dD: null,
+             animation: Bx.g,
+             lift: fx.c
+           })));
+           return {
+             figures: xx,
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L221-L267` → after: `L193-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L193-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L193-L201) · [Before (L221-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L221-L267)

```diff
-         if ("Success" !== of && "Error" !== of) return;
-         const ff = setTimeout((() => {
-           "Success" === of && zf.current && (zf.current.value = "", Xf("")), Cf("Enter")
-         }), "Success" === of ? 1e3 : 4e3);
-         return () => {
-           clearTimeout(ff)
-         }
-       }), [of]);
-       const Jf = () => {
-         const ff = uf.trim();
-         "" !== ff && "Enter" === of && (Cf("Loading"), Df(ff).then((ff => {
-           zf.current && ("error" in ff ? null === ff.error ? Cf("Enter") : (Uf(ff.error), Cf("Error")) : Cf("Success"))
-         })))
-       };
-       return (0, sf.jsxs)("div", {
-         className: "PlayerNameField",
- ... (31 more removed lines; see GitHub link above)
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

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L270-L476` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L204) · [Before (L270-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L270-L476)

```diff
-   40583: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Df
-     });
-     var bf = If(77),
-       ef = If(1293),
-       Lf = If.n(ef),
-       nf = If(1379),
-       Ef = If(1686),
-       af = If(1474);
-     const df = {
-         unlisted: "link",
-         public: "globe",
-         whitelist: "user-check",
-         private: "lock"
-       },
- ... (191 more removed lines; see GitHub link above)
+   40395: (xx, Ex, Hx) => {
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L480-L489` → after: `L208-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L208-L211) · [Before (L480-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L480-L489)

```diff
-       f: () => Df
-     });
-     var bf = If(716),
-       ef = If(1379),
-       Lf = If(1987),
-       nf = If(4850),
-       Ef = If(4472),
-       af = If(1768),
-       df = If(40597),
-       sf = If(1474);
+       g: () => fx
+     });
+     var Kx = Hx(40402),
+       rx = Hx(40397);
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L492` → after: `L214-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L214-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L214-L224) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L492)

```diff
-       var If;
+       let [Hx, Kx, rx] = xx;
+       return [0, .5, 1].map((xx => ({
+         timeFraction: xx,
+         rotation: {
+           kr: "catmull-rom-spline",
+           point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
+         }
+       })))
+     }
+ 
+     function Bx(xx, Ex, Hx) {
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L494-L578` → after: `L226-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L226-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L226-L261) · [Before (L494-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L494-L578)

```diff
-         isError: !1,
-         name: ff,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== tf && void 0 !== tf ? tf : {},
-         nameColour: null !== (If = null === tf || void 0 === tf ? void 0 : tf.nameColour) && void 0 !== If ? If : bf.d,
-         location: {
-           status: "offline"
-         }
-       }
-     }
- 
-     function zf(ff) {
-       let {
-         player: tf,
-         isFriend: If = !1,
-         status: bf,
- ... (69 more removed lines; see GitHub link above)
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
+               timeFraction: xx,
+               rotation: {
+ ... (20 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L580-L732` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L263) · [Before (L580-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L580-L732)

```diff
-   40565: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => af,
-       d: () => nf,
-       g: () => df
-     });
-     var bf = If(77),
-       ef = If(2802),
-       Lf = If(1990);
- 
-     function nf(ff) {
-       const tf = {
-         lobbyName: ff,
-         answer: null,
-         response: ef.e.getSocialSettings(ff)
-       };
- ... (137 more removed lines; see GitHub link above)
+   40397: (xx, Ex, Hx) => {
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L735-L763` → after: `L266-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/291.js#L266-L276) · [Before (L735-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/291.js#L735-L763)

```diff
-       h: () => Lf,
-       j: () => ef,
-       n: () => bf,
-       q: () => df,
-       u: () => nf,
-       v: () => af
-     })
-   },
-   40800: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => Lf
-     });
-     var bf = If(77),
-       ef = If(3952);
- 
-     function Lf() {
- ... (13 more removed lines; see GitHub link above)
+       f: () => vx
+     });
+     const Kx = new WeakMap;
+ 
+     function rx(xx, Ex) {
+       return Kx.set(xx, Ex), xx
+     }
+ 
+     function vx(xx) {
+       var Ex;
+       return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   41145: (ff, tf, If) => {
+   53407: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L6)

```diff
-       default: () => Dt
+       PostMatchWinners: () => Px
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L656` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L8-L19) · [Before (L8-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L8-L656)

```diff
-     If(8567);
-     var bf = If(77),
-       ef = If(41153),
-       Lf = If(41432),
-       nf = If(41552),
-       Ef = If(41605),
-       af = If(41610),
-       df = If(41721),
-       sf = If(41730),
-       Df = If(41332),
-       zf = If(41393),
-       uf = If(41739),
-       Xf = If(41748),
-       of = If(41766);
- 
-     function Cf(ff) {
- ... (633 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(37555),
+       ox = Hx(40395),
+       fx = Hx(40418),
+       cx = Hx(2487),
+       Tx = Hx(40704),
+       px = Hx(40707),
+       hx = Hx(1482);
+     const Px = (0, Kx.memo)((function(xx) {
+       var Ex, Hx;
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L658-L662` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L21) · [Before (L658-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L658-L662)

```diff
-         heading: tf,
-         pitch: If,
-         onViewFrom: ef,
-         onTurn: Lf,
-         onFlip: nf
+         view: rx
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L664-L697` → after: `L23-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L23-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L23-L41) · [Before (L664-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L664-L697)

```diff
-       const {
-         t: Ef
-       } = (0, Sf.B)(), af = (0, bf.useRef)(null), df = wt({
-         heading: tf,
-         pitch: If
-       }), sf = Ut(tf), Df = Bt(df, sf), zf = nt + Et + 2, uf = Lt.flatMap((ff => [1, -1].map((tf => {
-         const If = Kt(ff.direction, tf);
-         return {
-           ...ff,
-           sign: tf,
-           direction: If,
-           endX: zf + lt(If, sf) * nt,
-           endY: zf - lt(If, Df) * nt,
-           depth: lt(If, df)
-         }
-       })))).sort(((ff, tf) => tf.depth - ff.depth));
- ... (18 more removed lines; see GitHub link above)
+       const Px = (0, cx.m)("players"),
+         Zx = (0, Kx.useRef)(null),
+         jx = rx.winners.slice(0, (0, Tx.o)(rx)),
+         Yx = rx.winners.length - jx.length,
+         Sx = (0, Kx.useMemo)((() => jx.map((xx => ({
+           cosmetics: (0, Tx.c)(xx, Px.byId),
+           size: 1.15,
+           dD: null,
+           animation: ox.g
+         })))), [rx.Dp]),
+         dx = (0, Kx.useMemo)((() => ({
+           figures: Sx,
+           shown: Sx.map((() => !0))
+         })), [Sx]);
+       return (0, fx.c)(Zx, Bx.g, dx), (0, hx.jsxs)("div", {
+         className: "PostMatchWinners",
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L699-L746` → after: `L43-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L43-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L43-L56) · [Before (L699-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L699-L746)

```diff
-         onPointerMove: ff => {
-           const tf = af.current;
-           if (null === tf || tf.pointerId !== ff.pointerId) return;
-           const If = ff.clientX - tf.x,
-             bf = ff.clientY - tf.y;
-           tf.x = ff.clientX, tf.y = ff.clientY, tf.travel += Math.abs(If) + Math.abs(bf), tf.travel >= st && Lf(If, bf)
-         },
-         onPointerUp: ff => {
-           const tf = af.current;
-           af.current = null, null === tf || tf.pointerId !== ff.pointerId || tf.travel >= st || (null !== tf.side ? ef(tf.side) : tf.isOnMiddle && nf())
-         },
-         onPointerCancel: () => {
-           af.current = null
-         },
-         children: [uf.map(((ff, tf) => {
-           const If = ff.sign > 0;
- ... (32 more removed lines; see GitHub link above)
+         children: [(0, hx.jsx)("div", {
+           className: "PostMatchWinnersStage",
+           children: (0, hx.jsx)("div", {
+             className: "PostMatchWinnersFigures MobPreview",
+             ref: Zx
+           })
+         }), (0, hx.jsx)("div", {
+           className: "PostMatchWinnersNames",
+           children: jx.map((xx => (0, hx.jsxs)("div", {
+             className: vx()("PostMatchWinnersName", {
+               IsLocal: xx.isLocal
+             }),
+             children: [(0, hx.jsx)("span", {
+               className: "PostMatchWinnersNameText SmallTextBold",
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L749-L760` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L61-L64) · [Before (L749-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L749-L760)

```diff
-           }, `${If?"+":"-"}${ff.name}`)
-         })), (0, Nf.jsx)("circle", {
-           className: "StudioHeatmap3DGizmoEnd",
-           "data-middle": !0,
-           cx: zf,
-           cy: zf,
-           r: dt,
-           fill: "#d0d0d0",
-           fillOpacity: .85,
-           children: (0, Nf.jsx)("title", {
-             children: Ef("View from the opposite side")
-           })
+           }, xx.index)))
+         }), Yx > 0 && (0, hx.jsxs)("div", {
+           className: "PostMatchWinnersMore SmallTextBold",
+           children: ["+", Yx]
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L763-L865` → after: `L67-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L67-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L67-L74) · [Before (L763-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L763-L865)

```diff
-     }
- 
-     function ut(ff) {
-       var tf, If, bf;
-       const {
-         chunkGridOrigin: ef,
-         camera: Lf
-       } = ff;
-       if (null === ef) return;
-       const nf = [Lf.position.x, Lf.position.y, Lf.position.z],
-         Ef = [0, 2].map((ff => Math.floor((nf[ff] + ef[ff]) / Af.d.Gs))),
-         af = ff.chunkGridCentre;
-       if (null !== af && af.every(((ff, tf) => ff === Ef[tf]))) return;
-       const Df = null === (tf = null === (If = ff.chunkGrid) || void 0 === If ? void 0 : If.isVisible) || void 0 === tf || tf;
-       null === (bf = ff.chunkGrid) || void 0 === bf || bf.dispose();
-       const [zf, uf] = [0, 2].map(((ff, tf) => {
- ... (87 more removed lines; see GitHub link above)
+     }))
+   },
+   40418: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx
+     });
+     var Kx = Hx(76),
+       rx = Hx(5231);
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L868-L902` → after: `L77-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L77-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L77-L91) · [Before (L868-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L868-L902)

```diff
-       const bf = Ot(ff),
-         ef = Ot(If),
-         Lf = kt(ff.position, Kt(tf, -1)),
-         nf = [0, 1, 2].reduce(((ff, tf) => kt(ff, Kt(ef[tf], lt(Lf, bf[tf])))), [0, 0, 0]);
-       return {
-         position: kt(tf, nf),
-         heading: If.heading,
-         pitch: If.pitch
-       }
-     }
- 
-     function Tt(ff) {
-       return Kt(kt(ff.min, ff.max), .5)
-     }
- 
-     function Ot(ff) {
- ... (19 more removed lines; see GitHub link above)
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

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L905` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L94) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L905)

```diff
-   40541: (ff, tf, If) => {
+   40395: (xx, Ex, Hx) => {
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L907` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L96) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L907)

```diff
-       B: () => sf,
+       b: () => hx,
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L909-L916` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L98) · [Before (L909-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L909-L916)

```diff
-       f: () => ef,
-       g: () => zf,
-       k: () => Df,
-       m: () => Ef,
-       p: () => Xf,
-       s: () => of,
-       u: () => df,
-       y: () => af
+       g: () => fx
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L918-L921` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L100-L101) · [Before (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L918-L921)

```diff
-     const bf = Math.PI / 2 - .001,
-       ef = .0066 * Math.PI / 180,
-       Lf = 2 * Math.PI,
-       nf = 1e-9;
+     var Kx = Hx(40402),
+       rx = Hx(40397);
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L924-L943` → after: `L104-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L104-L111) · [Before (L924-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L924-L943)

```diff
-       tf.heading = ff.heading, tf.pitch = ff.pitch
-     }
- 
-     function af(ff, tf) {
-       const If = tf - ff;
-       return If - Lf * Math.floor((If + Math.PI) / Lf)
-     }
- 
-     function df(ff) {
-       if (!Number.isFinite(ff)) return ff;
-       const tf = ff - Lf * Math.floor(ff / Lf);
-       return tf < Lf ? tf : 0
-     }
- 
-     function sf(ff, tf) {
-       return ff + af(ff, tf)
- ... (4 more removed lines; see GitHub link above)
+       let [Hx, Kx, rx] = xx;
+       return [0, .5, 1].map((xx => ({
+         timeFraction: xx,
+         rotation: {
+           kr: "catmull-rom-spline",
+           point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
+         }
+       })))
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L947-L961` → after: `L115-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L115-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L115-L144) · [Before (L947-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L947-L961)

```diff
-       const bf = Math.cos(tf);
-       return If[0] = bf * Math.sin(ff), If[1] = -Math.sin(tf), If[2] = bf * Math.cos(ff), If
-     }
- 
-     function uf(ff, tf, If, bf) {
-       const ef = Math.sqrt(ff * ff + If * If);
-       return ef < nf && Math.abs(tf) < nf || (ef >= nf && (bf.heading = Math.atan2(ff, If)), bf.pitch = Df(Math.atan2(-tf, ef) + 0)), bf
-     }
- 
-     function Xf(ff, tf) {
-       return uf(ff[0], ff[1], ff[2], tf)
-     }
- 
-     function of(ff, tf, If) {
-       return uf(tf[0] - ff[0], tf[1] - ff[1], tf[2] - ff[2], If)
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
+               timeFraction: xx,
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L964` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L153) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L964)

```diff
-   41792: (ff, tf, If) => {
+   40397: (xx, Ex, Hx) => {
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L966` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L155-L156) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L966)

```diff
-       c: () => nf
+       d: () => rx,
+       f: () => vx
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L968-L969` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L158) · [Before (L968-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L968-L969)

```diff
-     var bf = If(3924),
-       ef = If(3927);
+     const Kx = new WeakMap;
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L971-L972` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L160-L161) · [Before (L971-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L971-L972)

```diff
-     function Lf() {
-       document.pointerLockElement && document.exitPointerLock()
+     function rx(xx, Ex) {
+       return Kx.set(xx, Ex), xx
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L975-L977` → after: `L164-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/292.js#L164-L166) · [Before (L975-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/292.js#L975-L977)

```diff
-     function nf() {
-       let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lf;
-       (0, ef.t)(bf.l.PointerLock, bf.m.Releasing, 0, 0, 0), ff()
+     function vx(xx) {
+       var Ex;
+       return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   42334: (ff, tf, If) => {
+   40409: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/293.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/293.js#L6-L7)

```diff
-       e: () => af,
-       g: () => Ef
+       c: () => ox,
+       f: () => Bx,
+       j: () => rx
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L9-L38` → after: `L10-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L10-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/293.js#L10-L69) · [Before (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/293.js#L9-L38)

```diff
-     var bf = If(4147),
-       ef = If(1379),
-       Lf = If(40035),
-       nf = If(1474);
- 
-     function Ef(ff) {
-       return `AchievementDifficulty-${ff}`
-     }
- 
-     function af(ff) {
-       let {
-         difficulty: tf,
-         labelShown: If = !0
-       } = ff;
-       const {
-         t: af
- ... (14 more removed lines; see GitHub link above)
+     const Kx = 1024,
+       rx = 16,
+       vx = 36e4;
+     class Bx {
+       constructor(xx) {
+         this.boneCount = xx, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * xx), this.position = new Float64Array(3 * xx), this.scale = new Float64Array(3 * xx).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let xx = 0; xx < this.boneCount; xx++)
+           if (0 !== this.touched[xx])
+             for (let Ex = 3 * xx; Ex < 3 * xx + 3; Ex++) {
+               const xx = this.rotation[Ex],
+                 Hx = this.position[Ex],
+                 Bx = this.scale[Ex];
+               xx >= -36e4 && xx <= vx || (this.rotation[Ex] = fx(xx, vx)), Hx >= -1024 && Hx <= Kx || (this.position[Ex] = fx(Hx, Kx)), Bx >= -rx && Bx <= rx || (this.scale[Ex] = fx(Bx, rx, 1))
+             }
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L41-L272` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/293.js#L72) · [Before (L41-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/293.js#L41-L272)

```diff
-   42354: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => Ef
-     });
-     var bf = If(1293),
-       ef = If.n(bf),
-       Lf = If(1379),
-       nf = If(1474);
- 
-     function Ef(ff) {
-       let {
-         value: tf,
-         target: If,
-         compact: bf = !1
-       } = ff;
-       const {
- ... (216 more removed lines; see GitHub link above)
+   40402: (xx, Ex, Hx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L275-L276` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/293.js#L75) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/293.js#L275-L276)

```diff
-       f: () => df,
-       g: () => uf
+       f: () => ox
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L278-L306` → after: `L77-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L77-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/293.js#L77-L181) · [Before (L278-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/293.js#L278-L306)

```diff
-     var bf = If(77),
-       ef = If(42280);
- 
-     function Lf(ff) {
-       let {
-         achRarities: tf
-       } = ff;
-       return new Map(Object.entries(tf).map((ff => {
-         let [tf, {
-           achPercent: If,
-           achTier: bf
-         }] = ff;
-         return [tf, {
-           percent: If,
-           tier: bf
-         }]
- ... (13 more removed lines; see GitHub link above)
+     var Kx = Hx(40411),
+       rx = Hx(468),
+       vx = Hx(2391),
+       Bx = Hx(40409);
+ 
+     function ox(xx) {
+       if ("Vr" in xx) return bx.createAnimationScript(xx);
+       return new Tx(xx).createAnimationScript()
+     }
+ 
+     function fx(xx, Ex, Hx, rx) {
+       const vx = xx.Vr <= 0 ? 1 : Ex + Hx * Math.max(0, rx) / xx.Vr;
+       return xx.Ir === Kx.j.LoopOnLastFrame ? vx % 1 : xx.Ir === Kx.j.NoLoop && vx >= 1 ? null : Math.min(1, vx)
+     }
+     class cx {
+       createAnimationScript(xx) {
+ ... (89 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L308-L355` → after: `L183-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L183-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/293.js#L183-L370) · [Before (L308-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/293.js#L308-L355)

```diff
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = ff, this.now = tf, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
-       }
-       get() {
-         return this.rarities
-       }
-       subscribe(ff) {
-         return this.listeners.add(ff), () => {
-           this.listeners.delete(ff)
-         }
-       }
-       load() {
-         const ff = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && ff - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ff, this.fetchRarities().then((ff => {
-           this.mocked || this.set(Lf(ff))
-         }), (ff => {
- ... (32 more removed lines; see GitHub link above)
+         this.animationSchema = xx
+       }
+       createAnimationScript() {
+         const {
+           animation_length: xx,
+           loop: Ex,
+           bones: Hx
+         } = this.animationSchema;
+         return {
+           Vr: Math.round(1e3 * xx),
+           Ir: this.createLoopMode(null !== Ex && void 0 !== Ex && Ex),
+           lr: this.createNodeSkeletonAnimationScript(null !== Hx && void 0 !== Hx ? Hx : null)
+         }
+       }
+       createLoopMode(xx) {
+         switch (xx) {
+ ... (172 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L357-L681` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/293.js#L372) · [Before (L357-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/293.js#L357-L681)

```diff
-   42346: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => Df,
-       e: () => of,
-       f: () => rf,
-       j: () => Uf,
-       n: () => wf,
-       q: () => Cf,
-       s: () => Tf
-     });
-     var bf = If(77),
-       ef = If(4147),
-       Lf = If(42319),
-       nf = If(40035),
-       Ef = If(42328);
-     const af = 6e4,
- ... (309 more removed lines; see GitHub link above)
+   40411: (xx, Ex, Hx) => {
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L685` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/293.js#L376-L377) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/293.js#L685)

```diff
-       g: () => Ef
+       i: () => Kx,
+       j: () => rx
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L687-L699` → after: `L379-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L379-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/293.js#L379-L391) · [Before (L687-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/293.js#L687-L699)

```diff
-     const bf = "Plugin|Achievements",
-       ef = 8,
-       Lf = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
- 
-     function nf(ff) {
-       return "object" === typeof ff && null !== ff && !Array.isArray(ff)
-     }
- 
-     function Ef(ff) {
-       return nf(ff) && Lf.includes(ff.achKind) ? ff : (console.warn("Ignored a malformed achievements message"), null)
-     }
-   },
-   42374: () => {}
+     let Kx = function(xx) {
+         return xx[xx.Linear = 0] = "Linear", xx[xx.CatmullRomSpline = 1] = "CatmullRomSpline", xx
+       }({}),
+       rx = function(xx) {
+         return xx[xx.NoLoop = 0] = "NoLoop", xx[xx.LoopOnLastFrame = 1] = "LoopOnLastFrame", xx[xx.HoldOnLastFrame = 2] = "HoldOnLastFrame", xx
+       }({}),
+       vx = function(xx) {
+         return xx[xx.Movement = 0] = "Movement", xx[xx.Action = 1] = "Action", xx[xx.Emote = 2] = "Emote", xx[xx.Custom = 3] = "Custom", xx
+       }({}),
+       Bx = function(xx) {
+         return xx[xx.Start = 0] = "Start", xx[xx.Stop = 1] = "Stop", xx
+       }({})
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/294.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/294.js#L4)

```diff
-   40927: (ff, tf, If) => {
+   40424: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/294.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/294.js#L6)

```diff
-       c: () => df
+       settleGuestBackupConflict: () => Px
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L8-L16` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/294.js#L8-L34) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/294.js#L8-L16)

```diff
-     var bf = If(6526);
-     const ef = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
- 
-     function Lf(ff) {
-       return new Promise(((tf, If) => {
-         ff.onsuccess = () => {
-           tf(ff.result)
-         }, ff.onerror = () => {
-           If(ff.error)
+     var Kx = Hx(1382),
+       rx = Hx(2367),
+       vx = Hx(1524),
+       Bx = Hx(2300),
+       ox = Hx(25),
+       fx = Hx(2736),
+       cx = Hx(1404),
+       Tx = Hx(1102),
+       px = Hx(1331),
+       hx = Hx(2747);
+     async function Px() {
+       try {
+         await Bx.c;
+         const Ex = await px.userContextManager.getCurrentUserContext(),
+           Hx = Tx.c.heldConflict();
+         if (null === Hx) return;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L18-L35` → after: `L36-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L36-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/294.js#L36-L57) · [Before (L18-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/294.js#L18-L35)

```diff
-       }))
-     }
- 
-     function nf(ff) {
-       return new Promise(((tf, If) => {
-         ff.oncomplete = () => {
-           tf()
-         }, ff.onerror = () => {
-           If(ff.error)
-         }, ff.onabort = () => {
-           var tf;
-           If(null !== (tf = ff.error) && void 0 !== tf ? tf : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+         await async function(xx, Ex) {
+           if ("reason" in Ex) {
+             var Hx;
+             return "hasProgress" === Ex.reason && (null === (Hx = Tx.c.heldConflict()) || void 0 === Hx ? void 0 : Hx.pageAccountId) !== xx.pageAccountId ? void jx("held", xx) : (await Tx.c.settle(), void jx("hasProgress" === Ex.reason ? "Ap" : Ex.reason, xx))
+           }
+           if (!Zx(await px.userContextManager.getCurrentUserContext(), xx)) return void jx("held", xx);
+           const {
+             backup: Kx
+           } = xx;
+           jx("yielded", xx);
+           const {
+             gameAccountReleased: rx
+           } = Ex, vx = await (0, hx.g)(Kx, {
+             leftKeepsGameAccount: !rx,
+             gameAccountReleased: rx
+           });
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L39-L357` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/294.js#L61-L62) · [Before (L39-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/294.js#L39-L357)

```diff
-       return IDBKeyRange.bound([ff, tf], [ff, tf, []])
-     }
-     class df {
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
-       }
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
-       }
- ... (303 more removed lines; see GitHub link above)
+       let {
+         whamm: Hx,
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L359-L370` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/294.js#L64-L65) · [Before (L359-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/294.js#L359-L370)

```diff
-       })), {
-         form: ef,
-         byteLength: Lf
-       }
-     }
- 
-     function df(ff, tf, If) {
-       return new Lf.e(`Segment ${ff} failed with ${tf}${null===If?"":` (${If})`}`, tf, If)
-     }
- 
-     function sf(ff) {
-       if (ff < 200 || ff > 299) throw df("POST", ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       } = xx;
+       return Hx === Ex.pageAccountId && null !== vx && (vx === Kx.d.ANONYMOUS || (0, rx.d)(vx)) && !(0, ox.g)(ox.d.get("gameState"))
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L374` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L69-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/294.js#L69-L79) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/294.js#L374)

```diff
-       if ((ff < 200 || ff > 299) && (!tf || 412 !== ff)) throw df("PUT", ff, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+       let {
+         unread: Hx,
+         pageAccountId: Kx,
+         backup: rx
+       } = Ex;
+       (0, vx.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: xx,
+         unread: Hx ? "1" : "0",
+         page: Kx,
+         backup: rx.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L4-L7)

```diff
-   40949: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => Td,
-       g: () => Fz
+   42223: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       reportShaderPackCouldntRun: () => px,
+       reportShaderPackFailedInGame: () => hx,
+       reportShaderPackSession: () => Px
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L9-L1331` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L10-L17) · [Before (L9-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L9-L1331)

```diff
-     const bf = "0.9.4",
-       ef = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: bf
-       };
-     var Lf = ef;
-     const nf = "$early_access_features",
-       Ef = "$active_feature_flags",
-       af = "$feature_flag_details",
-       df = "$feature_flag_errors",
-       sf = "$feature_flag_evaluated_at",
-       Df = "$feature_flag_request_id",
-       zf = "$minimal_flag_called_events",
-       uf = "$enabled_feature_flags",
- ... (1307 more removed lines; see GitHub link above)
+     var Kx = Hx(727),
+       rx = Hx(864),
+       vx = Hx(1828),
+       Bx = Hx(2225),
+       ox = Hx(1834),
+       fx = Hx(40441),
+       cx = Hx(1171),
+       Tx = Hx(5269);
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1334` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L20) · [Before (L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1334)

```diff
-       return "string" == typeof ff ? ff : void 0
+       (0, Bx.reportClientError)("matchmake_failed", xx, Kx.q[Kx.q.SHADER_PACK])
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1373-L1393` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L24-L29) · [Before (L1373-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1373-L1393)

```diff
-       return BL = MI((function*(ff) {
-         let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           If = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const tf = (new TextEncoder).encode(ff),
-             If = new globalThis.CompressionStream("gzip"),
-             ef = If.writable.getWriter(),
-             Lf = ef.write(tf).then((() => ef.close())).catch((bf = MI((function*(ff) {
-               try {
-                 yield ef.abort(ff)
-               } catch (ff) {}
-               throw ff
-             })), function(ff) {
-               return bf.apply(this, arguments)
-             })),
-             nf = new Response(If.readable).blob(),
- ... (5 more removed lines; see GitHub link above)
+       px("shaderPack:failedToCompile"), Tx.shaderPackPage.loadActivePreset().then((async xx => {
+         if (null !== xx && void 0 !== xx && xx.presetCopy) {
+           const {
+             turnOffFailedPreset: Ex
+           } = await Hx.e(174).then((() => Hx(9069)));
+           await Ex(xx.presetCopy)
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1395-L1499` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L31-L33) · [Before (L1395-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1395-L1499)

```diff
-         var bf
-       })), BL.apply(this, arguments)
-     }
- 
-     function QL(ff, tf) {
-       if (null == ff) return {};
-       var If, bf, ef = function(ff, tf) {
-         if (null == ff) return {};
-         var If = {};
-         for (var bf in ff)
-           if ({}.hasOwnProperty.call(ff, bf)) {
-             if (tf.includes(bf)) continue;
-             If[bf] = ff[bf]
-           } return If
-       }(ff, tf);
-       if (Object.getOwnPropertySymbols) {
- ... (89 more removed lines; see GitHub link above)
+       })).catch((xx => {
+         console.error("Failed to turn off the shader pack preset", xx)
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1501-L1547` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L35) · [Before (L1501-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1501-L1547)

```diff
- 
-     function dn(ff, tf) {
-       var If;
-       if (ff.length > 8192 && GL.test(ff)) return YL;
-       const {
-         address: bf,
-         suffix: ef
-       } = tf.stripPunctuation ? function(ff) {
-         let tf = ff.length;
-         for (; tf > 0 && ".,;:!?)]}'".includes(ff[tf - 1]);) tf--;
-         return {
-           address: ff.slice(0, tf),
-           suffix: ff.slice(tf)
-         }
-       }(ff) : {
-         address: ff,
- ... (31 more removed lines; see GitHub link above)
+     async function Px(xx, Ex) {
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1549-L1776` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L37-L44) · [Before (L1549-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1549-L1776)

```diff
-       const Xf = null === zf ? Df.value : `${Df.value}?${zf.value}`;
-       Xf !== Lf.hash.slice(1) && (Lf.hash = Xf, df = !0);
-       const of = Ef ? null != zf ? zf : Df : sf;
-       return (df ? sn(Lf.toString()) : bf) + (of.lastFieldSensitive ? "" : ef)
-     }
- 
-     function cn(ff, tf) {
-       return ff.replace(mL, (If => function(ff, tf) {
-         const If = function(ff) {
-           if (!ff.includes("://")) return [];
-           const tf = [...ff.matchAll(ZL)].map((ff => ff.index)),
-             If = [],
-             bf = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
- ... (212 more removed lines; see GitHub link above)
+       const Kx = null === (Hx = await Tx.shaderPackPage.preload()) || void 0 === Hx ? void 0 : Hx.listing,
+         Bx = (0, fx.d)();
+       Kx && null !== Bx && await ox.d.reportShaderPackSession(xx, {
+         packId: Kx.packId,
+         sourceHash: Kx.sourceHash,
+         game: (0, vx.i)(Ex, rx.y, "other"),
+         playSessionId: Bx,
+         visitSessionId: (0, cx.getVisitSessionId)()
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1779-L1786` → after: `L47-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L47-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L47-L58) · [Before (L1779-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1779-L1786)

```diff
-     const rn = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];
- 
-     function Tn(ff, tf) {
-       const If = Ee({}, ff),
-         bf = {};
-       for (const ef of rn)({}).hasOwnProperty.call(If, ef) && (bf[ef] = If[ef], delete If[ef]);
-       return [...Xn(If, tf), ...Xn(bf, tf)]
-     }
+   },
+   40441: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       g: () => Tx,
+       j: () => Px,
+       n: () => px
+     });
+     var Kx = Hx(468),
+       rx = Hx(1105),
+       vx = Hx(1176),
+       Bx = Hx(42);
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1788-L1825` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L60-L62) · [Before (L1788-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1788-L1825)

```diff
-         darwin: "macOS",
-         win32: "Windows",
-         cygwin: "Windows",
-         linux: "Linux",
-         android: "Android",
-         freebsd: "FreeBSD",
-         openbsd: "OpenBSD",
-         netbsd: "NetBSD",
-         sunos: "SunOS",
-         aix: "AIX",
-         haiku: "Haiku",
-         "Mac OS X": "macOS"
-       },
-       kn = {
-         trace: {
-           text: "TRACE",
- ... (22 more removed lines; see GitHub link above)
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1827-L1888` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L64-L65) · [Before (L1827-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1827-L1888)

```diff
-       Kn = kn.info;
- 
-     function Bn(ff) {
-       try {
-         return ne(String(ff))
-       } catch (ff) {
-         return Le
-       }
-     }
- 
-     function Qn(ff, tf, If, bf) {
-       const ef = ff.level || "info",
-         {
-           text: Lf,
-           number: nf
-         } = kn[ef] || Kn,
- ... (46 more removed lines; see GitHub link above)
+       fx = "playSessionGameNameWithVariation",
+       cx = "wasMatchmakePlayer";
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1890-L1904` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L67-L69) · [Before (L1890-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1890-L1904)

```diff
-     function An(ff, tf, If, bf) {
-       return {
-         resourceLogs: [{
-           resource: {
-             attributes: Tn(tf)
-           },
-           scopeLogs: [{
-             scope: {
-               name: If,
-               version: bf
-             },
-             logRecords: ff
-           }]
-         }]
-       }
+     function Tx() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
+       (0, vx.h)(xx, ox)
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1927` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L73) · [Before (L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1927)

```diff
-       return .75 + .5 * Math.random()
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).setItem(cx, !0)
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L1930-L1933` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L76-L78) · [Before (L1930-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L1930-L1933)

```diff
-     function jn(ff, tf, If, bf) {
-       const ef = Math.min(Math.max(0, tf - 1), 6),
-         Lf = ff * Math.pow(2, ef);
-       return Math.round((void 0 === bf ? Lf : Math.min(Lf, Math.max(bf, ff))) * If)
+     function hx() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
+       return (0, vx.e)(xx, ox)
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2077-L2378` → after: `L82-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/295.js#L82-L101) · [Before (L2077-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/295.js#L2077-L2378)

```diff
-       return String(ff) + "000000"
-     }
- 
-     function mn(ff, tf, If, bf) {
-       let ef = "";
-       return bf && (ef = Object.keys(bf).sort().map((ff => `${JSON.stringify(ff)}:${JSON.stringify(bf[ff])}`)).join(",")), `${ff}\0${tf}\0${null!=If?If:""}\0${ef}`
-     }
-     var hn = class {
-       constructor(ff, tf, If) {
-         this._instance = ff, this._config = tf, this._logger = If, this._series = new Map, this._flushTimer = new Sn((() => this.flush().catch((ff => {
-           this._logger.error("Metrics flush failed:", ff)
-         })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new de, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
-       }
-       count(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
-           If = arguments.length > 2 ? arguments[2] : void 0;
- ... (286 more removed lines; see GitHub link above)
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx.m;
+       const Hx = (0, vx.e)(Ex, ox),
+         Tx = function(xx) {
+           const Ex = xx.getItem(fx);
+           return "string" !== typeof Ex ? null : Ex
+         }(Ex),
+         px = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).getItem(cx)
+         }(Ex);
+       let hx;
+       return hx = null !== Hx && null !== Tx && (0, vx.g)(Ex, ox) && function(xx, Ex, Hx) {
+           const rx = (0, Kx.Vb)(xx),
+             vx = (0, Kx.Vb)(Ex),
+             Bx = (0, Kx.Qb)(xx),
+             ox = (0, Kx.Qb)(Ex);
+           return !(rx !== vx || !Hx) || rx === vx && Bx === ox
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L15` → after: `L4-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/296.js#L4-L84) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/296.js#L4-L15)

```diff
-   41057: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       getBlockFaces: () => zf,
-       getIngameIconUrl: () => of,
-       getItemIconUrl: () => Xf,
-       getItemTextureUrl: () => uf,
-       getParticleTextureUrl: () => Cf
-     });
-     var bf = If(11921),
-       ef = If(41059),
-       Lf = If(11842),
-       nf = If(5470);
+   42445: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       e: () => Bx
+     });
+     var Kx = Hx(2442);
+     let rx = !1;
+ 
+     function vx() {
+       rx = !0
+     }
+ 
+     function Bx() {
+       rx && (rx = !1, (0, Kx.b)())
+     }
+   },
+ ... (65 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L18-L23` → after: `L87-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L87-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/296.js#L87-L388) · [Before (L18-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/296.js#L18-L23)

```diff
-     let df = null;
- 
-     function sf(ff) {
-       Ef.has(ff) || (Ef.add(ff), af.add(ff), df ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${af.size} names`, [...af]), af.clear(), df = null
-       }), 1e3))
+ 
+     function Qx() {
+       return px
+     }
+ 
+     function nx() {
+       return Gx
+     }
+ 
+     function wx() {
+       return tx
+     }
+ 
+     function Dx() {
+       return (0, vx.r)() && !tx
+     }
+ ... (286 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L27-L52` → after: `L392-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L392-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/296.js#L392-L414) · [Before (L27-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/296.js#L27-L52)

```diff
-       try {
-         return (0, Lf.getDefaultTexture)(ff, tf).url
-       } catch {
-         return sf(ff), null
-       }
-     }
- 
-     function zf(ff) {
-       var tf, If;
-       const Lf = ef.l[ff];
-       if (!Lf || Lf.itemTexture || !Lf.textureInfo) return null;
-       const {
-         textureInfo: Ef,
-         texturePerSide: af
-       } = Lf, df = ff => {
-         return "string" === typeof(tf = af && Array.isArray(Ef) ? Ef[af[ff]] : Ef) ? Df(tf, nf.j.BLOCK) : tf && "object" === typeof tf && "animTextures" in tf ? Df((0, bf.l)(tf), nf.j.BLOCK) : null;
- ... (10 more removed lines; see GitHub link above)
+       Kx.c.update(xx, Ex), Tx.forEach((Ex => {
+         Ex(xx)
+       }))
+     }
+     const jx = {
+       localEffectUpdated: {
+         watch: xx => Tx.add(xx)
+       }
+     }
+   },
+   42423: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Tx
+     });
+     var Kx = Hx(7158),
+       rx = Hx(7155),
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L54-L178` → after: `L416-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L416-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/296.js#L416-L730) · [Before (L54-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/296.js#L54-L178)

```diff
-       const If = ef.l[ff];
-       return Df(null !== (tf = null === If || void 0 === If ? void 0 : If.itemTexture) && void 0 !== tf ? tf : "string" === typeof(null === If || void 0 === If ? void 0 : If.textureInfo) ? If.textureInfo : ff, nf.j.ITEM)
-     }
- 
-     function Xf(ff) {
-       var tf, If;
-       return ef.l[ff] ? null !== (tf = null === (If = zf(ff)) || void 0 === If ? void 0 : If.top) && void 0 !== tf ? tf : uf(ff) : null
-     }
- 
-     function of(ff) {
-       return Df(ff, nf.j.ICON)
-     }
- 
-     function Cf(ff) {
-       try {
-         return If(5602)(`./${ff}.png`)
- ... (109 more removed lines; see GitHub link above)
+       return null === (Hx = cx.get(xx)) || void 0 === Hx ? void 0 : Hx[Ex]
+     }(0, Bx.g)(Kx.ic.NewOtherEntitySettings, (xx => {
+       xx.payloadKind === rx.tc.Msgpack && fx.some((Ex => function(xx, Ex) {
+         const Hx = Ex[0];
+         for (let Kx = xx.indexOf(Hx); - 1 !== Kx && Kx + Ex.length <= xx.length; Kx = xx.indexOf(Hx, Kx + 1)) {
+           let Hx = 1;
+           for (; Hx < Ex.length && xx[Kx + Hx] === Ex[Hx];) Hx++;
+           if (Hx === Ex.length) return !0
+         }
+         return !1
+       }(xx.payload, Ex))) && function(xx) {
+         if (null === xx || "object" !== typeof xx || null === xx.settings || "object" !== typeof xx.settings) return;
+         const Ex = String(xx.eId),
+           Hx = xx.settings;
+         let Kx = cx.get(Ex);
+         for (const rx in Hx) {
+ ... (299 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L181-L195` → after: `L733-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L733-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/296.js#L733-L745) · [Before (L181-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/296.js#L181-L195)

```diff
-       "skyblock:forged:diamond-moonstone-gold": {
-         name: "Jeweller's Pride",
-         lore: "Too pretty to fight with. Fight with it anyway.",
-         damageMultiplier: 1.24,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge"
-       },
-       "skyblock:forged:gold-gold-gold": {
-         name: "King's Ransom",
-         lore: "Worth more than the treasure it guards.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2.5
+       qx = {
+         localPos() {
+           const xx = (0, cx.i)();
+           if (null === xx) return wx;
+           const Ex = xx.api.apiView;
+           for (let Hx = 0; Hx < 3; Hx++) Dx[Hx] = ox.y.localPos(Ex, 0, Hx);
+           return Dx
+         },
+         targetedBlockPos() {
+           const xx = (0, cx.i)();
+           if (null === xx || ox.y.targetBlockId(xx.api.apiView, 0) === ox.Xc) return null;
+           for (let Ex = 0; Ex < 3; Ex++) Fx[Ex] = ox.y.targetBlock(xx.api.apiView, 0, Ex);
+           return Fx
```

#### 6. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L197-L236` → after: `L747-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L747-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/296.js#L747-L994) · [Before (L197-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/296.js#L197-L236)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
-         }
-       },
-       "skyblock:forged:iron-iron-iron": {
-         name: "Old Faithful",
-         lore: "It has never let anyone down. It never will.",
-         damageMultiplier: 1.15,
- ... (24 more removed lines; see GitHub link above)
+       }
+   },
+   42092: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => cx,
+       g: () => fx,
+       k: () => ox
+     });
+     var Kx = Hx(1460),
+       rx = Hx(42067);
+     const vx = new TextDecoder,
+       Bx = new TextEncoder;
+ 
+     function ox(xx, Ex) {
+       const Hx = xx.queries.entityName(Ex);
+       if (Hx === rx.Ec) return;
+ ... (232 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4-L11` → after: `L4-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/297.js#L4-L603) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/297.js#L4-L11)

```diff
-   41112: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       playDocsSound: () => af
-     });
-     var bf = If(7033),
-       ef = If(40113),
-       Lf = If(1387),
-       nf = If(40118);
+   40522: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Tx,
+       h: () => fx
+     });
+     var Kx = Hx(1811),
+       rx = Hx(2460),
+       vx = Hx(2437);
+     const Bx = 1e4;
+     let ox = 0;
+ 
+     function fx(xx) {
+       const Ex = ++ox;
+       return new Promise((Hx => {
+         const ox = Ex => {
+             fx(), clearTimeout(cx), !1 === (null === Ex || void 0 === Ex ? void 0 : Ex.ok) && (0, Kx.reportAnalyticsClick)({
+ ... (584 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L14-L32` → after: `L606-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L606-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/297.js#L606-L636) · [Before (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/297.js#L14-L32)

```diff
-     function af(ff, tf, If, af, df) {
-       let sf, Df = 0;
-       if (tf) sf = new bf.Howl({
-         src: [`${Lf.clientSideServerUrls.staticUrl}/sounds/music/${ff}.mp3`],
-         html5: !0,
-         volume: If
-       });
-       else {
-         const tf = (0, ef.z)(ff);
-         Df = tf.ms / 1e3, sf = Ef.get(ff), sf || (sf = new bf.Howl({
-           src: [...tf.src],
-           volume: 1
-         }), Ef.set(ff, sf))
-       }
-       const zf = tf ? sf.play() : sf.play(nf.d);
-       sf.volume(If, zf), af > 0 && sf.seek(af, zf);
- ... (3 more removed lines; see GitHub link above)
+     function fx(xx) {
+       ox.set(xx.lobbyName, xx)
+     }
+ 
+     function cx(xx) {
+       const [Ex] = (0, Kx.useState)((() => function(xx) {
+         var Ex;
+         const Hx = null !== (Ex = ox.get(xx)) && void 0 !== Ex ? Ex : null;
+         return null !== Hx && void 0 !== Hx && Hx.answer && "error" in Hx.answer ? null : Hx
+       }(xx))), [Hx, Bx] = (0, Kx.useState)((() => null !== Ex && void 0 !== Ex && Ex.answer && "settings" in Ex.answer ? Ex.answer.settings : null)), [fx, cx] = (0, Kx.useState)(!0), [Tx, px] = (0, Kx.useState)(null !== Hx), hx = (0, Kx.useRef)(Hx);
+       hx.current = Hx;
+       const Px = (0, Kx.useRef)(0),
+         Zx = (0, Kx.useRef)(0),
+         jx = (0, Kx.useRef)(!1),
+         Yx = (0, Kx.useRef)(!0),
+         Sx = (0, Kx.useCallback)((async Ex => {
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L34-L67` → after: `L638-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L638-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/297.js#L638-L669) · [Before (L34-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/297.js#L34-L67)

```diff
-       let Xf = !1;
-       const of = ff => {
-         Xf || (Xf = !0, sf.off("play", Cf, zf), sf.off("end", wf, zf), sf.off("loaderror", Jf), sf.off("playerror", Uf, zf), tf && sf.unload(), df.onEnd(ff))
-       }, Cf = () => {
-         df.onPlay(uf())
-       }, wf = () => {
-         of(!1)
-       }, Uf = (tf, If) => {
-         console.error(`Could not play docs sound ${ff}`, If), of(!0)
-       }, Jf = (If, bf) => {
-         tf || Ef.get(ff) !== sf || (Ef.delete(ff), sf.unload()), Uf(If, bf)
-       };
-       return sf.on("play", Cf, zf), sf.once("end", wf, zf), sf.once("loaderror", Jf), sf.once("playerror", Uf, zf), {
-         pause: () => {
-           sf.pause(zf)
-         },
- ... (18 more removed lines; see GitHub link above)
+       return {
+         settings: Hx,
+         loading: fx,
+         answered: Tx,
+         retry: dx,
+         refresh: Gx,
+         change: async function(Ex, Hx) {
+           let {
+             quiet: Kx = !1,
+             onAnswer: Bx
+           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+           const ox = hx.current;
+           if (null === ox) return !1;
+           ux(Hx(ox)), Zx.current > 0 && (jx.current = !0), Zx.current++;
+           const fx = await rx.c.setSocialSettings(xx, Ex);
+           Zx.current--;
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L5-L25` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L4-L6) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L5-L25)

```diff
-   43219: ff => {
-     ff.exports = function(ff) {
-       return null != ff && null != ff.constructor && "function" === typeof ff.constructor.isBuffer && ff.constructor.isBuffer(ff)
-     }
-   },
-   43203: (ff, tf, If) => {
-     var bf = If(43207),
-       ef = If(43214),
-       Lf = If(43219);
-     If.g.__TYPEDARRAY_POOL || (If.g.__TYPEDARRAY_POOL = {
-       UINT8: ef([32, 0]),
-       UINT16: ef([32, 0]),
-       UINT32: ef([32, 0]),
-       INT8: ef([32, 0]),
-       INT16: ef([32, 0]),
-       INT32: ef([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   41338: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => cE
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L27-L31` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L8-L21) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L27-L31)

```diff
-     var nf = "undefined" !== typeof Uint8ClampedArray,
-       Ef = If.g.__TYPEDARRAY_POOL;
-     Ef.UINT8C || (Ef.UINT8C = ef([32, 0])), Ef.BUFFER || (Ef.BUFFER = ef([32, 0]));
-     var af = Ef.DATA,
-       df = Ef.BUFFER;
+     Hx(8823);
+     var Kx = Hx(76),
+       rx = Hx(41346),
+       vx = Hx(41626),
+       Bx = Hx(41770),
+       ox = Hx(41821),
+       fx = Hx(41837),
+       cx = Hx(41937),
+       Tx = Hx(41945),
+       px = Hx(41527),
+       hx = Hx(41593),
+       Px = Hx(41949),
+       Zx = Hx(41955),
+       jx = Hx(41962);
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L35-L37` → after: `L38-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L38-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L38-L71) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L35-L37)

```diff
-         var tf = ff.length || ff.byteLength,
-           If = bf.log2(tf);
-         af[If].push(ff)
+         Ex = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], Yx = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
+         let xx = [
+             [1, 1, 1],
+             [-1, 1, 1],
+             [-1, 1, -1],
+             [1, 1, -1]
+           ],
+           Hx = [
+             [-1, -1, 1],
+             [1, -1, 1],
+             [1, -1, -1],
+             [-1, -1, -1]
+           ];
+         const Kx = [17, 18, 19, 16],
+           rx = [22, 23, 20, 21];
+         for (; Tx > 0;) xx.unshift(xx.pop()), Kx.unshift(Kx.pop()), Tx--;
+ ... (18 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L42-L81` → after: `L77-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L77-L81) · [Before (L42-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L42-L81)

```diff
-       ff = bf.nextPow2(ff);
-       var tf = bf.log2(ff),
-         If = af[tf];
-       return If.length > 0 ? If.pop() : new ArrayBuffer(ff)
-     }
- 
-     function zf(ff) {
-       return new Uint8Array(Df(ff), 0, ff)
-     }
- 
-     function uf(ff) {
-       return new Uint16Array(Df(2 * ff), 0, ff)
-     }
- 
-     function Xf(ff) {
-       return new Uint32Array(Df(4 * ff), 0, ff)
- ... (24 more removed lines; see GitHub link above)
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Kx = new Px.e(xx, Hx);
+       Ex.sideOrientation = Px.e._GetDefaultSideOrientation(Ex.sideOrientation), Kx._originalBuilderSideOrientation = Ex.sideOrientation;
+       return Yx(Ex).applyToMesh(Kx, Ex.updatable), Kx
```

#### 5. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L85-L128` → after: `L96-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L96-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L96-L121) · [Before (L85-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L85-L128)

```diff
-       return new DataView(Df(ff), 0, ff)
-     }
-     tf.free = function(ff) {
-       if (Lf(ff)) df[bf.log2(ff.length)].push(ff);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(ff) && (ff = ff.buffer), !ff) return;
-         var tf = ff.length || ff.byteLength,
-           If = 0 | bf.log2(tf);
-         af[If].push(ff)
-       }
-     }, tf.freeUint8 = tf.freeUint16 = tf.freeUint32 = tf.freeInt8 = tf.freeInt16 = tf.freeInt32 = tf.freeFloat32 = tf.freeFloat = tf.freeFloat64 = tf.freeDouble = tf.freeUint8Clamped = tf.freeDataView = function(ff) {
-       sf(ff.buffer)
-     }, tf.freeArrayBuffer = sf, tf.freeBuffer = function(ff) {
-       df[bf.log2(ff.length)].push(ff)
-     }, tf.malloc = function(ff, tf) {
-       if (void 0 === tf || "arraybuffer" === tf) return Df(ff);
- ... (28 more removed lines; see GitHub link above)
+       const Ex = [],
+         Hx = [],
+         Kx = xx.lines,
+         rx = xx.colors,
+         vx = [];
+       let Bx = 0;
+       for (let fx = 0; fx < Kx.length; fx++) {
+         const xx = Kx[fx];
+         for (let Kx = 0; Kx < xx.length; Kx++) {
+           const {
+             x: ox,
+             y: cx,
+             z: Tx
+           } = xx[Kx];
+           if (Hx.push(ox, cx, Tx), rx) {
+             const xx = rx[fx],
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L130-L132` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L123-L124) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L130-L132)

```diff
-       return null
-     }, tf.mallocArrayBuffer = Df, tf.mallocUint8 = zf, tf.mallocUint16 = uf, tf.mallocUint32 = Xf, tf.mallocInt8 = of, tf.mallocInt16 = Cf, tf.mallocInt32 = wf, tf.mallocFloat32 = tf.mallocFloat = Uf, tf.mallocFloat64 = tf.mallocDouble = Jf, tf.mallocUint8Clamped = rf, tf.mallocD … [truncated]
-       for (var ff = 0; ff < 32; ++ff) Ef.UINT8[ff].length = 0, Ef.UINT16[ff].length = 0, Ef.UINT32[ff].length = 0, Ef.INT8[ff].length = 0, Ef.INT16[ff].length = 0, Ef.INT32[ff].length = 0, Ef.FLOAT[ff].length = 0, Ef.DOUBLE[ff].length = 0, Ef.UINT8C[ff].length = 0, af[ff].length  … [truncated]
+       const ox = new Zx.e;
+       return ox.indices = Ex, ox.positions = Hx, rx && (ox.colors = vx), ox
```

#### 7. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L134-L135` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L126) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L134-L135)

```diff
-   },
-   43207: (ff, tf) => {
+ 
```

#### 8. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L137-L172` → after: `L128-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L128-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L128-L142) · [Before (L137-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L137-L172)

```diff
-       var tf = 32;
-       return (ff &= -ff) && tf--, 65535 & ff && (tf -= 16), 16711935 & ff && (tf -= 8), 252645135 & ff && (tf -= 4), 858993459 & ff && (tf -= 2), 1431655765 & ff && (tf -= 1), tf
-     }
-     tf.INT_BITS = 32, tf.INT_MAX = 2147483647, tf.INT_MIN = -1 << 31, tf.sign = function(ff) {
-       return (ff > 0) - (ff < 0)
-     }, tf.abs = function(ff) {
-       var tf = ff >> 31;
-       return (ff ^ tf) - tf
-     }, tf.min = function(ff, tf) {
-       return tf ^ (ff ^ tf) & -(ff < tf)
-     }, tf.max = function(ff, tf) {
-       return ff ^ (ff ^ tf) & -(ff < tf)
-     }, tf.isPow2 = function(ff) {
-       return !(ff & ff - 1) && !!ff
-     }, tf.log2 = function(ff) {
-       var tf, If;
- ... (20 more removed lines; see GitHub link above)
+       const Ex = xx.dashSize || 3,
+         Hx = xx.gapSize || 1,
+         Kx = xx.dashNb || 200,
+         rx = xx.points,
+         vx = [],
+         Bx = [],
+         ox = px.m.Zero();
+       let fx, cx, Tx, hx = 0,
+         Px = 0;
+       for (Tx = 0; Tx < rx.length - 1; Tx++) rx[Tx + 1].subtractToRef(rx[Tx], ox), hx += ox.length();
+       const jx = hx / Kx,
+         Yx = Ex * jx / (Ex + Hx);
+       for (Tx = 0; Tx < rx.length - 1; Tx++) {
+         rx[Tx + 1].subtractToRef(rx[Tx], ox), fx = Math.floor(ox.length() / jx), ox.normalize();
+         for (let xx = 0; xx < fx; xx++) cx = jx * xx, vx.push(rx[Tx].x + cx * ox.x, rx[Tx].y + cx * ox.y, rx[Tx].z + cx * ox.z), vx.push(rx[Tx].x + (cx + Yx) * ox.x, rx[Tx].y + (cx + Yx) * ox.y, rx[Tx].z + (cx + Yx) * ox.z), Bx.push(Px, Px + 1), Px += 2
```

#### 9. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L174-L186` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L144-L145) · [Before (L174-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L174-L186)

```diff
-     }(bf), tf.reverse = function(ff) {
-       return bf[255 & ff] << 24 | bf[ff >>> 8 & 255] << 16 | bf[ff >>> 16 & 255] << 8 | bf[ff >>> 24 & 255]
-     }, tf.interleave2 = function(ff, tf) {
-       return (ff = 1431655765 & ((ff = 858993459 & ((ff = 252645135 & ((ff = 16711935 & ((ff &= 65535) | ff << 8)) | ff << 4)) | ff << 2)) | ff << 1)) | (tf = 1431655765 & ((tf = 858993459 & ((tf = 252645135 & ((tf = 16711935 & ((tf &= 65535) | tf << 8)) | tf << 4)) | tf << 2)) | … [truncated]
-     }, tf.deinterleave2 = function(ff, tf) {
-       return (ff = 65535 & ((ff = 16711935 & ((ff = 252645135 & ((ff = 858993459 & ((ff = ff >>> tf & 1431655765) | ff >>> 1)) | ff >>> 2)) | ff >>> 4)) | ff >>> 16)) << 16 >> 16
-     }, tf.interleave3 = function(ff, tf, If) {
-       return ff = 1227133513 & ((ff = 3272356035 & ((ff = 251719695 & ((ff = 4278190335 & ((ff &= 1023) | ff << 16)) | ff << 8)) | ff << 4)) | ff << 2), (ff |= (tf = 1227133513 & ((tf = 3272356035 & ((tf = 251719695 & ((tf = 4278190335 & ((tf &= 1023) | tf << 16)) | tf << 8)) | t … [truncated]
-     }, tf.deinterleave3 = function(ff, tf) {
-       return (ff = 1023 & ((ff = 4278190335 & ((ff = 251719695 & ((ff = 3272356035 & ((ff = ff >>> tf & 1227133513) | ff >>> 2)) | ff >>> 4)) | ff >>> 8)) | ff >>> 16)) << 22 >> 22
-     }, tf.nextCombination = function(ff) {
-       var tf = ff | ff - 1;
-       return tf + 1 | (~tf & -~tf) - 1 >>> If(ff) + 1
+       const Sx = new Zx.e;
+       return Sx.positions = vx, Sx.indices = Bx, Sx
```

#### 10. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L210-L220` → after: `L149-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L149-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L149-L161) · [Before (L210-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L210-L220)

```diff
-       for (var If = 0; If < ff; ++If)
-         if (!(tf[If] <= tf[If + ff])) return !0;
-       return !1
-     }
- 
-     function af(ff, tf, If, bf) {
-       for (var ef = 0, Lf = 0, nf = 0, af = ff.length; nf < af; ++nf) {
-         var df = ff[nf];
-         if (!Ef(tf, df)) {
-           for (var sf = 0; sf < 2 * tf; ++sf) If[ef++] = df[sf];
-           bf[Lf++] = nf
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Kx = Ex.instance,
+         rx = Ex.lines,
+         vx = Ex.colors;
+       if (Kx) {
+         const xx = Kx.getVerticesData(ux.m.PositionKind);
+         let Ex, Hx;
+         vx && (Ex = Kx.getVerticesData(ux.m.ColorKind));
+         let Bx = 0,
+           ox = 0;
+         for (let Kx = 0; Kx < rx.length; Kx++) {
+           const fx = rx[Kx];
+           for (let rx = 0; rx < fx.length; rx++) xx[Bx] = fx[rx].x, xx[Bx + 1] = fx[rx].y, xx[Bx + 2] = fx[rx].z, vx && Ex && (Hx = vx[Kx], Ex[ox] = Hx[rx].r, Ex[ox + 1] = Hx[rx].g, Ex[ox + 2] = Hx[rx].b, Ex[ox + 3] = Hx[rx].a, ox += 4), Bx += 3
```

#### 11. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L223` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L165-L167) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L223)

```diff
-       return Lf
+       const Bx = !!vx,
+         ox = new Gx.d(xx, Hx, null, void 0, void 0, Bx, Ex.useVertexAlpha, Ex.material);
+       return Rx(Ex).applyToMesh(ox, Ex.updatable), ox
```

#### 12. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L226-L245` → after: `L170-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L170-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L170-L180) · [Before (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L226-L245)

```diff
-     function df(ff, tf, If, bf) {
-       var Ef = ff.length,
-         df = tf.length;
-       if (!(Ef <= 0 || df <= 0)) {
-         var sf = ff[0].length >>> 1;
-         if (!(sf <= 0)) {
-           var Df, zf = ef.mallocDouble(2 * sf * Ef),
-             uf = ef.mallocInt32(Ef);
-           if ((Ef = af(ff, sf, zf, uf)) > 0) {
-             if (1 === sf && bf) Lf.init(Ef), Df = Lf.sweepComplete(sf, If, 0, Ef, zf, uf, 0, Ef, zf, uf);
-             else {
-               var Xf = ef.mallocDouble(2 * sf * df),
-                 of = ef.mallocInt32(df);
-               (df = af(tf, sf, Xf, of)) > 0 && (Lf.init(Ef + df), Df = 1 === sf ? Lf.sweepBipartite(sf, If, 0, Ef, zf, uf, 0, df, Xf, of) : nf(sf, If, bf, Ef, zf, uf, df, Xf, of), ef.free(Xf), ef.free(of))
-             }
-             ef.free(zf), ef.free(uf)
- ... (4 more removed lines; see GitHub link above)
+     function bx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Kx = Ex.colors ? [Ex.colors] : null;
+       return Ax(xx, {
+         lines: [Ex.points],
+         updatable: Ex.updatable,
+         instance: Ex.instance,
+         colors: Kx,
+         useVertexAlpha: Ex.useVertexAlpha,
+         material: Ex.material
+       }, Hx)
```

#### 13. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L249` → after: `L184-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L184-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L184-L206) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L249)

```diff
-       bf.push([ff, tf])
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Kx = Ex.points,
+         rx = Ex.instance,
+         vx = Ex.gapSize || 1,
+         Bx = Ex.dashSize || 3;
+       if (rx) {
+         const xx = xx => {
+           const Ex = px.m.Zero(),
+             Hx = xx.length / 6;
+           let vx, Bx, ox, fx, cx = 0,
+             Tx = 0;
+           for (ox = 0; ox < Kx.length - 1; ox++) Kx[ox + 1].subtractToRef(Kx[ox], Ex), cx += Ex.length();
+           const hx = cx / Hx,
+             Px = rx._creationDataStorage.dashSize,
+             Zx = Px * hx / (Px + rx._creationDataStorage.gapSize);
+           for (ox = 0; ox < Kx.length - 1; ox++)
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L251-L263` → after: `L208-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L208-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L208-L273) · [Before (L251-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L251-L263)

```diff
-   },
-   43238: (ff, tf) => {
-     var If = "d",
-       bf = "ax",
-       ef = "fp",
-       Lf = "es",
-       nf = "rs",
-       Ef = "re",
-       af = "rb",
-       df = "bs",
-       sf = "be",
-       Df = "bb",
-       zf = [If, bf, "vv", nf, Ef, af, "ri", df, sf, Df, "bi"];
+     let nx = !1;
+     nx || (nx = !0, Zx.e.CreateLineSystem = Rx, Zx.e.CreateDashedLines = tx, Px.e.CreateLines = function(xx, Ex) {
+       return bx(xx, {
+         points: Ex,
+         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }, Px.e.CreateDashedLines = function(xx, Ex, Hx, Kx, rx) {
+       return Qx(xx, {
+         points: Ex,
+         dashSize: Hx,
+         gapSize: Kx,
+         dashNb: rx,
+         updatable: arguments.length > 6 ? arguments[6] : void 0,
+         instance: arguments.length > 7 ? arguments[7] : void 0
+       }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
+ ... (50 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L266-L359` → after: `L276-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L276-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L276-L351) · [Before (L266-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L266-L359)

```diff
-       var tf = "bruteForce" + (ff ? "Full" : "Partial"),
-         bf = [],
-         nf = zf.slice();
-       ff || nf.splice(3, 0, ef);
-       var Ef = ["function " + tf + "(" + nf.join() + "){"];
- 
-       function af(tf, ef) {
-         var nf = function(ff, tf, bf) {
-           var ef = "bruteForce" + (ff ? "Red" : "Blue") + (tf ? "Flip" : "") + (bf ? "Full" : ""),
-             nf = ["function ", ef, "(", zf.join(), "){", "var ", Lf, "=2*", If, ";"],
-             Ef = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
-             af = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (bf ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
-           return ff ? nf.push(Ef, "Q", ":", af) : nf.push(af, "Q", ":", Ef), bf ? nf.push("if(y1<x0||x1<y0)continue;") : tf ? nf.push("if(y0<=x0||x1<y0)continue;") : nf.push("if(y0<x0||x1<y0)continue;"), nf.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
-             name: ef,
-             code: nf.join("")
-           }
- ... (78 more removed lines; see GitHub link above)
+       let {
+         heatmap: Ex,
+         scale: Hx,
+         fullyOpaqueFrom: px,
+         bounds: hx,
+         fitBounds: Px,
+         schematic: Zx,
+         controls: jx,
+         onStepTime: Yx,
+         onShowAllTime: dx,
+         onTogglePlaying: Gx,
+         getReadout: ux = null
+       } = xx;
+       const {
+         t: ax
+       } = (0, Fx.J)(), {
+ ... (60 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L361-L412` → after: `L353-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L353-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L353-L654) · [Before (L361-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L361-L412)

```diff
-               } else It < (nt = Wf ? Jf(ff, yf, It, hf, gf, pf, et) : Uf(ff, yf, It, hf, gf, pf, et)) && (yf === ff - 2 ? Vf = Wf ? af.sweepBipartite(ff, tf, bt, Lt, Ff, Hf, It, nt, gf, pf) : af.sweepBipartite(ff, tf, It, nt, gf, pf, bt, Lt, Ff, Hf) : (Kf(jf++, yf + 1, It, nt, bt … [truncated]
-             }
-           }
-         }
-       }
-     };
-     var bf = If(43203),
-       ef = If(43207),
-       Lf = If(43238),
-       nf = Lf.partial,
-       Ef = Lf.full,
-       af = If(43221),
-       df = If(43240),
-       sf = If(43242),
-       Df = 128,
-       zf = 1 << 22,
- ... (36 more removed lines; see GitHub link above)
+                 const Kx = (0 - xx[px]) / Ex[px],
+                   Bx = (Hx[px] - xx[px]) / Ex[px];
+                 rx = Math.max(rx, Math.min(Kx, Bx)), vx = Math.min(vx, Math.max(Kx, Bx))
+               }
+               if (rx > vx) return null;
+               const Bx = [0, 1, 2].map((Kx => Math.min(Hx[Kx] - 1, Math.max(0, Math.floor(xx[Kx] + Ex[Kx] * rx))))),
+                 ox = [0, 1, 2].map((xx => Math.sign(Ex[xx]))),
+                 fx = [0, 1, 2].map((Hx => {
+                   if (0 === ox[Hx]) return 1 / 0;
+                   return ((ox[Hx] > 0 ? Bx[Hx] + 1 : Bx[Hx]) - xx[Hx]) / Ex[Hx]
+                 })),
+                 cx = [0, 1, 2].map((xx => 0 === ox[xx] ? 1 / 0 : Math.abs(1 / Ex[xx])));
+               let Tx = null;
+               for (;;) {
+                 const xx = Kx(Bx[0], Bx[1], Bx[2]);
+                 if (xx >= 1) return Bx;
+ ... (286 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L415-L435` → after: `L657-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L657-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L657-L763) · [Before (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L415-L435)

```diff
-     function Bf(ff, tf, If, bf, ef, Lf, nf, Ef, af, df) {
-       var sf = 2 * ff,
-         Df = Ef * sf,
-         zf = af[Df + tf];
-       ff: for (var uf = bf, Xf = bf * sf; uf < ef; ++uf, Xf += sf) {
-         var of = nf[uf];
-         if (of !== df) {
-           var Cf = Lf[Xf + tf],
-             wf = Lf[Xf + tf + ff];
-           if (!(zf < Cf || wf < zf)) {
-             for (var Uf = tf + 1; Uf < ff; ++Uf) {
-               Cf = Lf[Xf + Uf], wf = Lf[Xf + Uf + ff];
-               var Jf = af[Df + Uf],
-                 rf = af[Df + Uf + ff];
-               if (wf < Jf || rf < Cf) continue ff
-             }
- ... (5 more removed lines; see GitHub link above)
+     function TE(xx) {
+       let {
+         heading: Ex,
+         pitch: Hx,
+         onViewFrom: rx,
+         onTurn: vx,
+         onFlip: Bx
+       } = xx;
+       const {
+         t: ox
+       } = (0, Fx.J)(), fx = (0, Kx.useRef)(null), cx = jE({
+         heading: Ex,
+         pitch: Hx
+       }), Tx = YE(Ex), px = AE(cx, Tx), hx = rE + vE + 2, Px = KE.flatMap((xx => [1, -1].map((Ex => {
+         const Hx = RE(xx.direction, Ex);
+         return {
+ ... (91 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L478-L487` → after: `L766-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L766-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L766-L789) · [Before (L478-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L478-L487)

```diff
-     function Lf(ff, tf, If, bf, ef, Lf) {
-       for (var nf = 2 * ff, Ef = nf * (If + 1) + tf, af = If + 1; af < bf; ++af, Ef += nf)
-         for (var df = ef[Ef], sf = af, Df = nf * (af - 1); sf > If && ef[Df + tf] > df; --sf, Df -= nf) {
-           for (var zf = Df, uf = Df + nf, Xf = 0; Xf < nf; ++Xf, ++zf, ++uf) {
-             var of = ef[zf];
-             ef[zf] = ef[uf], ef[uf] = of
-           }
-           var Cf = Lf[sf];
-           Lf[sf] = Lf[sf - 1], Lf[sf - 1] = Cf
-         }
+     function pE(xx) {
+       var Ex, Hx, Kx;
+       const {
+         chunkGridOrigin: rx,
+         camera: vx
+       } = xx;
+       if (null === rx) return;
+       const Bx = [vx.position.x, vx.position.y, vx.position.z],
+         ox = [0, 2].map((xx => Math.floor((Bx[xx] + rx[xx]) / Dx.f.lp))),
+         fx = xx.chunkGridCentre;
+       if (null !== fx && fx.every(((xx, Ex) => xx === ox[Ex]))) return;
+       const px = null === (Ex = null === (Hx = xx.chunkGrid) || void 0 === Hx ? void 0 : Hx.isVisible) || void 0 === Ex || Ex;
+       null === (Kx = xx.chunkGrid) || void 0 === Kx || Kx.dispose();
+       const [hx, Px] = [0, 2].map(((xx, Ex) => {
+         const Hx = [];
+         for (let Kx = ox[Ex] - zx; Kx <= ox[Ex] + zx + 1; Kx++) Hx.push(Kx * Dx.f.lp - rx[xx]);
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L506-L513` → after: `L792-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L792-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L792-L797) · [Before (L506-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L506-L513)

```diff
-     function If(ff, tf, If) {
-       for (var bf = 2 * (ff + 1), ef = ff + 1; ef <= tf; ++ef) {
-         for (var Lf = If[bf++], nf = If[bf++], Ef = ef, af = bf - 2; Ef-- > ff;) {
-           var df = If[af - 2],
-             sf = If[af - 1];
-           if (df < Lf) break;
-           if (df === Lf && sf < nf) break;
-           If[af] = df, If[af + 1] = sf, af -= 2
+     function hE(xx, Ex, Hx, Kx) {
+       xx.RJ("matrix", function(xx, Ex) {
+         const Hx = new Float32Array(16 * Ex);
+         for (let Kx = 0; Kx < Ex; Kx++) {
+           const Ex = 16 * Kx;
+           Hx[Ex] = 1, Hx[Ex + 5] = 1, Hx[Ex + 10] = 1, Hx[Ex + 12] = xx[3 * Kx], Hx[Ex + 13] = xx[3 * Kx + 1], Hx[Ex + 14] = xx[3 * Kx + 2], Hx[Ex + 15] = 1
```

#### 20. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L515-L527` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L799-L800) · [Before (L515-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L515-L527)

```diff
-         If[af] = Lf, If[af + 1] = nf
-       }
-     }
- 
-     function bf(ff, tf, If) {
-       tf *= 2;
-       var bf = If[ff *= 2],
-         ef = If[ff + 1];
-       If[ff] = If[tf], If[ff + 1] = If[tf + 1], If[tf] = bf, If[tf + 1] = ef
-     }
- 
-     function ef(ff, tf, If) {
-       tf *= 2, If[ff *= 2] = If[tf], If[ff + 1] = If[tf + 1]
+         return Hx
+       }(Ex, Kx), 16, !0), xx.RJ("color", Hx, 4, !0), xx.isVisible = Kx > 0
```

#### 21. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L530-L534` → after: `L803-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L803-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L803-L823) · [Before (L530-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L530-L534)

```diff
-     function Lf(ff, tf, If, bf) {
-       tf *= 2, If *= 2;
-       var ef = bf[ff *= 2],
-         Lf = bf[ff + 1];
-       bf[ff] = bf[tf], bf[ff + 1] = bf[tf + 1], bf[tf] = bf[If], bf[tf + 1] = bf[If + 1], bf[If] = ef, bf[If + 1] = Lf
+     function PE(xx) {
+       const {
+         camera: Ex,
+         translucent: Hx
+       } = xx, Kx = [Ex.position.x, Ex.position.y, Ex.position.z], rx = xx.translucentSortedFrom;
+       if (null !== rx && Math.hypot(Kx[0] - rx[0], Kx[1] - rx[1], Kx[2] - rx[2]) < ix) return;
+       xx.translucentSortedFrom = Kx;
+       const vx = new Float64Array(Hx.count),
+         Bx = new Uint32Array(Hx.count);
+       for (let cx = 0; cx < Hx.count; cx++) {
+         const xx = Hx.aP[3 * cx] - Kx[0],
+           Ex = Hx.aP[3 * cx + 1] - Kx[1],
+           rx = Hx.aP[3 * cx + 2] - Kx[2];
+         vx[cx] = xx * xx + Ex * Ex + rx * rx, Bx[cx] = cx
+       }
+       Bx.sort(((xx, Ex) => vx[Ex] - vx[xx]));
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L537-L538` → after: `L826-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L826-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L826-L831) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L537-L538)

```diff
-     function nf(ff, tf, If, bf, ef) {
-       tf *= 2, ef[ff *= 2] = ef[tf], ef[tf] = If, ef[ff + 1] = ef[tf + 1], ef[tf + 1] = bf
+     function ZE(xx, Ex) {
+       const Hx = (Hx, Kx, rx) => new Tx.l(0 === Hx ? xx[0] : Ex[0], 0 === Kx ? xx[1] : Ex[1], 0 === rx ? xx[2] : Ex[2]),
+         Kx = [];
+       for (const rx of [0, 1])
+         for (const xx of [0, 1]) Kx.push([Hx(0, rx, xx), Hx(1, rx, xx)], [Hx(rx, 0, xx), Hx(rx, 1, xx)], [Hx(rx, xx, 0), Hx(rx, xx, 1)]);
+       return Kx
```

#### 23. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L541-L545` → after: `L834-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L834-L835) · [Before (L541-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L541-L545)

```diff
-     function Ef(ff, tf, If) {
-       tf *= 2;
-       var bf = If[ff *= 2],
-         ef = If[tf];
-       return !(bf < ef) && (bf !== ef || If[ff + 1] > If[tf + 1])
+     function jE(xx) {
+       return [Math.sin(xx.heading) * Math.cos(xx.pitch), -Math.sin(xx.pitch), Math.cos(xx.heading) * Math.cos(xx.pitch)]
```

#### 24. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L548-L550` → after: `L838-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L838-L839) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L548-L550)

```diff
-     function af(ff, tf, If, bf) {
-       var ef = bf[ff *= 2];
-       return ef < tf || ef === tf && bf[ff + 1] < If
+     function YE(xx) {
+       return [Math.cos(xx), 0, -Math.sin(xx)]
```

#### 25. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L554-L764` → after: `L843-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L843-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L843-L864) · [Before (L554-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L554-L764)

```diff
-       var zf = (sf - ff + 1) / 6 | 0,
-         uf = ff + zf,
-         Xf = sf - zf,
-         of = ff + sf >> 1,
-         Cf = of - zf,
-         wf = of + zf,
-         Uf = uf,
-         Jf = Cf,
-         rf = of,
-         Tf = wf,
-         Of = Xf,
-         kf = ff + 1,
-         Kf = sf - 1,
-         lf = 0;
-       Ef(Uf, Jf, Df) && (lf = Uf, Uf = Jf, Jf = lf), Ef(Tf, Of, Df) && (lf = Tf, Tf = Of, Of = lf), Ef(Uf, rf, Df) && (lf = Uf, Uf = rf, rf = lf), Ef(Jf, rf, Df) && (lf = Jf, Jf = rf, rf = lf), Ef(Uf, Tf, Df) && (lf = Uf, Uf = Tf, Tf = lf), Ef(rf, Tf, Df) && (lf = rf, rf = Tf, Tf … [truncated]
-       for (var Bf = Df[2 * Jf], Qf = Df[2 * Jf + 1], Yf = Df[2 * Tf], Af = Df[2 * Tf + 1], Sf = 2 * Uf, Vf = 2 * rf, jf = 2 * Of, Rf = 2 * uf, Pf = 2 * of, yf = 2 * Xf, mf = 0; mf < 2; ++mf) {
- ... (195 more removed lines; see GitHub link above)
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: xE,
+         pitch: EE
+       };
+       const rx = [xx.max[0] - xx.min[0], xx.max[1] - xx.min[1], xx.max[2] - xx.min[2]],
+         vx = jE(Kx),
+         Bx = YE(Kx.heading),
+         ox = AE(vx, Bx),
+         fx = Math.tan(Hx / 2),
+         cx = fx * Ex;
+       let Tx = 1;
+       for (const px of [-rx[0] / 2, rx[0] / 2])
+         for (const xx of [-rx[1] / 2, rx[1] / 2])
+           for (const Ex of [-rx[2] / 2, rx[2] / 2]) {
+             const Hx = [px, xx, Ex],
+               Kx = tE(Hx, vx);
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L792-L811` → after: `L869-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L869-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L869-L876) · [Before (L792-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L792-L811)

```diff
-       var ef = 0 | ff[bf];
-       if (ef <= 0) return [];
-       var Lf, nf = new Array(ef);
-       if (bf === ff.length - 1)
-         for (Lf = 0; Lf < ef; ++Lf) nf[Lf] = If;
-       else
-         for (Lf = 0; Lf < ef; ++Lf) nf[Lf] = tf(ff, If, bf + 1);
-       return nf
-     }
-     ff.exports = function(ff, If) {
-       switch ("undefined" === typeof If && (If = 0), typeof ff) {
-         case "number":
-           if (ff > 0) return function(ff, tf) {
-             var If, bf;
-             for (If = new Array(ff), bf = 0; bf < ff; ++bf) If[bf] = tf;
-             return If
- ... (4 more removed lines; see GitHub link above)
+       const Kx = uE(xx),
+         rx = uE(Hx),
+         vx = aE(xx.position, RE(Ex, -1)),
+         Bx = [0, 1, 2].reduce(((xx, Ex) => aE(xx, RE(rx[Ex], tE(vx, Kx[Ex])))), [0, 0, 0]);
+       return {
+         position: aE(Ex, Bx),
+         heading: Hx.heading,
+         pitch: Hx.pitch
```

#### 27. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1032` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L881) · [Before (L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1032)

```diff
-       return !!ff.constructor && "function" === typeof ff.constructor.isBuffer && ff.constructor.isBuffer(ff)
+       return RE(aE(xx.min, xx.max), .5)
```

#### 28. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1034-L1037` → after: `L883-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L883-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L883-L887) · [Before (L1034-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1034-L1037)

```diff
-     ff.exports = function(ff) {
-       return null != ff && (tf(ff) || function(ff) {
-         return "function" === typeof ff.readFloatLE && "function" === typeof ff.slice && tf(ff.slice(0, 0))
-       }(ff) || !!ff._isBuffer)
+ 
+     function uE(xx) {
+       const Ex = jE(xx),
+         Hx = YE(xx.heading);
+       return [Ex, Hx, AE(Ex, Hx)]
```

#### 29. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1082` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L891) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1082)

```diff
-       return ff.set(tf[0], tf[1]), ff
+       return [xx[0] + Ex[0], xx[1] + Ex[1], xx[2] + Ex[2]]
```

#### 30. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1086` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L895) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1086)

```diff
-       return ff.add(tf), ff
+       return [xx[0] * Ex, xx[1] * Ex, xx[2] * Ex]
```

#### 31. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1089-L1093` → after: `L898-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L898-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L898-L899) · [Before (L1089-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1089-L1093)

```diff
-     function xf(ff, tf, If, bf) {
-       var ef = -1,
-         Lf = ff ? ff.length : 0;
-       for (bf && Lf && (If = ff[++ef]); ++ef < Lf;) If = tf(If, ff[ef], ef, ff);
-       return If
+     function tE(xx, Ex) {
+       return xx[0] * Ex[0] + xx[1] * Ex[1] + xx[2] * Ex[2]
```

#### 32. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1096-L1101` → after: `L902-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L902-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L902-L903) · [Before (L1096-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1096-L1101)

```diff
-     function Mf(ff) {
-       var tf = !1;
-       if (null != ff && "function" != typeof ff.toString) try {
-         tf = !!(ff + "")
-       } catch (If) {}
-       return tf
+     function AE(xx, Ex) {
+       return [xx[1] * Ex[2] - xx[2] * Ex[1], xx[2] * Ex[0] - xx[0] * Ex[2], xx[0] * Ex[1] - xx[1] * Ex[0]]
```

#### 33. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1104-L1109` → after: `L924-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L924-L925) · [Before (L1104-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1104-L1109)

```diff
-     function Wf(ff) {
-       var tf = -1,
-         If = Array(ff.size);
-       return ff.forEach((function(ff, bf) {
-         If[++tf] = [bf, ff]
-       })), If
+     function ox(xx, Ex) {
+       Ex.heading = xx.heading, Ex.pitch = xx.pitch
```

#### 34. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1113-L1115` → after: `L929-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L929-L930) · [Before (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1113-L1115)

```diff
-       return function(If) {
-         return ff(tf(If))
-       }
+       const Hx = Ex - xx;
+       return Hx - vx * Math.floor((Hx + Math.PI) / vx)
```

#### 35. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1119-L1123` → after: `L934-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L934-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L934-L936) · [Before (L1119-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1119-L1123)

```diff
-       var tf = -1,
-         If = Array(ff.size);
-       return ff.forEach((function(ff) {
-         If[++tf] = ff
-       })), If
+       if (!Number.isFinite(xx)) return xx;
+       const Ex = xx - vx * Math.floor(xx / vx);
+       return Ex < vx ? Ex : 0
```

#### 36. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1161-L1167` → after: `L939-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L939-L940) · [Before (L1161-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1161-L1167)

```diff
-     function At(ff) {
-       var tf = -1,
-         If = ff ? ff.length : 0;
-       for (this.clear(); ++tf < If;) {
-         var bf = ff[tf];
-         this.set(bf[0], bf[1])
-       }
+     function Tx(xx, Ex) {
+       return xx + fx(xx, Ex)
```

#### 37. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1171-L1176` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L944) · [Before (L1171-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1171-L1176)

```diff
-       var tf = -1,
-         If = ff ? ff.length : 0;
-       for (this.clear(); ++tf < If;) {
-         var bf = ff[tf];
-         this.set(bf[0], bf[1])
-       }
+       return Math.max(-Kx, Math.min(Kx, xx))
```

#### 38. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1179-L1185` → after: `L947-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L947-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L947-L949) · [Before (L1179-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1179-L1185)

```diff
-     function Vt(ff) {
-       var tf = -1,
-         If = ff ? ff.length : 0;
-       for (this.clear(); ++tf < If;) {
-         var bf = ff[tf];
-         this.set(bf[0], bf[1])
-       }
+     function hx(xx, Ex, Hx) {
+       const Kx = Math.cos(Ex);
+       return Hx[0] = Kx * Math.sin(xx), Hx[1] = -Math.sin(Ex), Hx[2] = Kx * Math.cos(xx), Hx
```

#### 39. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1188-L1189` → after: `L952-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L952-L954) · [Before (L1188-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1188-L1189)

```diff
-     function jt(ff) {
-       this.__data__ = new St(ff)
+     function Px(xx, Ex, Hx, Kx) {
+       const rx = Math.sqrt(xx * xx + Hx * Hx);
+       return rx < Bx && Math.abs(Ex) < Bx || (rx >= Bx && (Kx.heading = Math.atan2(xx, Hx)), Kx.pitch = px(Math.atan2(-Ex, rx) + 0)), Kx
```

#### 40. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1193-L1206` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L958) · [Before (L1193-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1193-L1206)

```diff
-       var If = pt(ff) || function(ff) {
-           return function(ff) {
-             return function(ff) {
-               return !!ff && "object" == typeof ff
-             }(ff) && Ft(ff)
-           }(ff) && bt.call(ff, "callee") && (!Dt.call(ff, "callee") || et.call(ff) == Lf)
-         }(ff) ? function(ff, tf) {
-           for (var If = -1, bf = Array(ff); ++If < ff;) bf[If] = tf(If);
-           return bf
-         }(ff.length, String) : [],
-         bf = If.length,
-         ef = !!bf;
-       for (var nf in ff) !tf && !bt.call(ff, nf) || ef && ("length" == nf || Mt(nf, bf)) || If.push(nf);
-       return If
+       return Px(xx[0], xx[1], xx[2], Ex)
```

#### 41. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1210-L1512` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L962) · [Before (L1210-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1210-L1512)

```diff
-       var bf = ff[tf];
-       bt.call(ff, tf) && gt(bf, If) && (void 0 !== If || tf in ff) || (ff[tf] = If)
-     }
- 
-     function yt(ff, tf) {
-       for (var If = ff.length; If--;)
-         if (gt(ff[If][0], tf)) return If;
-       return -1
-     }
- 
-     function mt(ff, tf, If, bf, ef, uf, Uf) {
-       var Vf;
-       if (bf && (Vf = uf ? bf(ff, ef, uf, Uf) : bf(ff)), void 0 !== Vf) return Vf;
-       if (!tI(ff)) return ff;
-       var jf = pt(ff);
-       if (jf) {
- ... (287 more removed lines; see GitHub link above)
+       return Px(Ex[0] - xx[0], Ex[1] - xx[1], Ex[2] - xx[2], Hx)
```

#### 42. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1516-L1665` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L973) · [Before (L1516-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1516-L1665)

```diff
-       var ff, tf = this.stride,
-         If = new Array(tf.length);
-       for (ff = 0; ff < If.length; ++ff) If[ff] = [Math.abs(tf[ff]), ff];
-       If.sort(nf);
-       var bf = new Array(If.length);
-       for (ff = 0; ff < bf.length; ++ff) bf[ff] = If[ff][1];
-       return bf
-     }
- 
-     function af(ff, tf) {
-       var If = ["View", tf, "d", ff].join("");
-       tf < 0 && (If = "View_Nil" + ff);
-       var ef = "generic" === ff;
-       if (-1 === tf) {
-         var Lf = "function " + If + "(a){this.data=a;};var proto=" + If + ".prototype;proto.dtype='" + ff + "';proto.index=function(){return -1};proto.size=0;proto.dimension=-1;proto.shape=proto.stride=proto.order=[];proto.lo=proto.hi=proto.transpose=proto.step=function(){return  … [truncated]
-         return new Function(Lf)()
- ... (134 more removed lines; see GitHub link above)
+       document.pointerLockElement && document.exitPointerLock()
```

#### 43. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L1680-L2301` → after: `L976-L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/298.js#L976-L978) · [Before (L1680-L2301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/298.js#L1680-L2301)

```diff
-     function ef(ff) {
-       for (var tf, If, ef = 0, Lf = ff.length, nf = 0; nf < ff.length;) {
-         for (tf = ff[nf], If = 0; nf < Lf && ff[nf] === tf;) ++nf, ++If;
-         ef += bf.log2(If) / 7 | 0, ef += bf.log2(tf >>> 0) / 7 | 0, ef += 2
-       }
-       return ef
-     }
-     tf.size = ef, tf.encode = function(ff, tf) {
-       tf || (tf = new Uint8Array(ef(ff)));
-       for (var If, bf, Lf = 0, nf = tf.length, Ef = 0; Ef < ff.length;) {
-         for (If = ff[Ef], bf = 0; Ef < ff.length && ff[Ef] === If;) ++Ef, ++bf;
-         for (; Lf < nf && bf >= 128;) tf[Lf++] = 128 + (127 & bf), bf >>>= 7;
-         if (Lf >= nf) throw new Error("RLE buffer overflow");
-         for (tf[Lf++] = bf, If >>>= 0; Lf < nf && If >= 128;) tf[Lf++] = 128 + (127 & If), If >>>= 7;
-         if (Lf >= nf) throw new Error("RLE buffer overflow");
-         tf[Lf++] = If
- ... (606 more removed lines; see GitHub link above)
+     function Bx() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vx;
+       (0, rx.r)(Kx.g.PointerLock, Kx.k.Releasing, 0, 0, 0), xx()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   41479: (ff, tf, If) => {
+   42529: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L7` → after: `L6-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L6-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L6-L118) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L6-L7)

```diff
-       c: () => Ef,
-       e: () => of,
+       d: () => fx,
+       f: () => ox
+     });
+     var Kx = Hx(4202),
+       rx = Hx(1391),
+       vx = Hx(40225),
+       Bx = Hx(1482);
+ 
+     function ox(xx) {
+       return `AchievementDifficulty-${xx}`
+     }
+ 
+     function fx(xx) {
+       let {
+         difficulty: Ex,
+         labelShown: Hx = !0
+ ... (97 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L9` → after: `L120-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L120-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L120-L127) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L9)

```diff
-       l: () => af
+       j: () => Yx,
+       k: () => ox,
+       m: () => hx,
+       p: () => Sx,
+       s: () => dx,
+       u: () => jx,
+       w: () => cx,
+       y: () => Zx
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11-L60` → after: `L129-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L129-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L129-L144) · [Before (L11-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L11-L60)

```diff
-     var bf = If(41281),
-       ef = If(41192),
-       Lf = If(41417),
-       nf = If(41319);
-     class Ef {
-       get XM() {
-         return this._isDisposed
-       }
-       constructor(ff, tf, If) {
-         let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Lf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Ef = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           af = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           df = arguments.length > 7 ? arguments[7] : void 0,
-           sf = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, nf.b)(), ff && ff.pW ? this._engine = ff.pW().mC() : this._engine = ff, this._updatable = If, this._instanced = Ef, this._divisor = df || 1, this._label = sf, tf instanceof bf.d ? (this._data = null, this._buffer = tf) … [truncated]
- ... (34 more removed lines; see GitHub link above)
+     var Kx = Hx(4202),
+       rx = Hx(42471),
+       vx = Hx(42517);
+ 
+     function Bx(xx) {
+       var Ex, Hx;
+       const Kx = xx.filter((xx => null !== xx.unlockedAt)),
+         rx = null !== (Ex = Kx.at(-1)) && void 0 !== Ex ? Ex : xx[0],
+         vx = null !== (Hx = xx.slice(null === rx.unlockedAt ? 0 : xx.indexOf(rx) + 1).find((xx => null === xx.unlockedAt))) && void 0 !== Hx ? Hx : null,
+         Bx = Kx.filter((xx => xx.toClaim));
+       return {
+         key: xx[0].key,
+         tiers: xx,
+         face: rx,
+         next: vx,
+         toClaim: Bx
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L62-L64` → after: `L146-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L146-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L146-L158) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L62-L64)

```diff
-       updateDirectly(ff, tf, If) {
-         let bf = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ff, bf ? tf : tf * Float32Array.BYTES_PER_ELEMENT, If ? If * this.byteStride : void 0), this._data = 0 === tf && void 0 === If ? ff : null)
+     }
+ 
+     function ox(xx) {
+       if (0 === xx.toClaim.length) return null;
+       const Ex = xx.toClaim.filter((xx => xx.claimableHere)),
+         Hx = Ex.length > 0 ? Ex : xx.toClaim;
+       let Kx = 0;
+       for (const rx of Hx) Kx += rx.xp;
+       return {
+         keys: Ex.map((xx => xx.key)),
+         xp: Kx,
+         rewards: (0, rx.h)(Hx.map((xx => xx.reward))),
+         here: Ex.length > 0
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L66-L67` → after: `L160-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L160-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L160-L185) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L66-L67)

```diff
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+     }
+ 
+     function fx(xx) {
+       let Ex = null;
+       for (const Hx of xx.toClaim) Hx.claimableHere && (null === Ex || Hx.unlockedAt > Ex) && (Ex = Hx.unlockedAt);
+       return Ex
+     }
+ 
+     function cx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return px((0, vx.o)(xx, Ex, Hx).filter((xx => !(0, Kx.gb)(xx.definition, Hx))), (0, Kx.X)(Ex))
+     }
+ 
+     function Tx(xx, Ex) {
+       return (0, Kx.bb)(xx, Ex).length > 0
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L69-L70` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L187-L190) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L69-L70)

```diff
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+       const rx = [];
+       for (const vx of xx) {
+         const xx = Kx.get(vx.id);
+         xx ? xx[0] === vx && rx.push(Bx(xx)) : rx.push(Bx([vx]))
```

#### 8. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L73-L78` → after: `L194-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L194-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L194-L234) · [Before (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L73-L78)

```diff
-     class af {
-       get XM() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
+ 
+     function hx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       const Hx = xx.scopes.filter((xx => xx !== Kx.eb)),
+         rx = xx => {
+           if (xx.scope === Kx.eb) return Hx.length;
+           const Ex = Hx.indexOf(xx.scope);
+           return -1 === Ex ? Hx.length + 1 : Ex
+         };
+       return xx.shown.sets.filter((xx => Tx(xx, Ex))).sort(((xx, Ex) => rx(xx) - rx(Ex)))
+     }
+ 
+     function Px(xx, Ex) {
+       return xx.tiers.some((xx => xx.key === Ex))
+     }
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L80-L82` → after: `L236-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L236-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L236-L247) · [Before (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L80-L82)

```diff
-       set instanceDivisor(ff) {
-         const tf = 0 != ff;
-         this._instanceDivisor = ff, tf !== this._instanced && (this._instanced = tf, this._computeHashCode())
+       return null !== (Ex = null === (Hx = Kx) || void 0 === Hx ? void 0 : Hx.key) && void 0 !== Ex ? Ex : null
+     }
+ 
+     function dx(xx, Ex) {
+       var Hx, Kx, rx, Bx, ox;
+       let cx = null;
+       for (const vx of Ex) {
+         const xx = fx(vx);
+         null !== xx && (null === cx || xx > cx.at) && (cx = {
+           key: vx.key,
+           at: xx
+         })
```

#### 10. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L84-L86` → after: `L249-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L249-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L249-L309) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L84-L86)

```diff
-       get _maxVerticesCount() {
-         const ff = this.getData();
-         return ff ? Array.isArray(ff) ? ff.length / (this.byteStride / 4) - this.byteOffset / 4 : (ff.byteLength - this.byteOffset) / this.byteStride : 0
+       if (cx) return cx.key;
+       const Tx = null === (Hx = Ex[0]) || void 0 === Hx ? void 0 : Hx.face.scope,
+         px = void 0 !== Tx && xx.scopes.includes(Tx) ? Sx(Ex) : null;
+       if (null !== px) return px;
+       const hx = null !== (Kx = null !== (rx = null !== (Bx = Ex.find((xx => {
+         let {
+           next: Ex
+         } = xx;
+         return null !== Ex && (0, vx.v)(Ex)
+       }))) && void 0 !== Bx ? Bx : Ex.find((xx => {
+         let {
+           next: Ex
+         } = xx;
+         return null !== Ex && !Ex.hidden
+       }))) && void 0 !== rx ? rx : Ex.find((xx => {
+         let {
+ ... (45 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L88-L95` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L311-L312) · [Before (L88-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L88-L95)

```diff
-       constructor(ff, tf, If, bf, ef, nf, Df, zf, uf, Xf) {
-         let of, Cf = arguments.length > 10 && void 0 !== arguments[10] && arguments[10], wf = arguments.length > 11 && void 0 !== arguments[11] && arguments[11], Uf = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1, Jf = arguments.length > 13 && void 0 !== a … [truncated]
-         if (this._isDisposed = !1, this.engine = ff, "object" === typeof bf && null !== bf ? (of = bf.updatable ?? !1, ef = bf.postponeInternalCreation, nf = bf.stride, Df = bf.instanced, zf = bf.offset, uf = bf.size, Xf = bf.type, Cf = bf.normalized ?? !1, wf = bf.useBytes ?? !1 … [truncated]
-           const ff = this.getData();
-           this.type = ff ? sf(ff) : af.FLOAT
-         } else this.type = Xf;
-         const rf = (0, Lf.o)(this.type);
-         wf ? (this._size = uf || (nf ? nf / rf : df(If)), this.byteStride = nf || this._buffer.byteStride || this._size * rf, this.byteOffset = zf || 0) : (this._size = uf || nf || df(If), this.byteStride = nf ? nf * rf : this._buffer.byteStride || this._size * rf, this.byteOffse … [truncated]
+       get() {
+         return this.rarities
```

#### 12. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L97-L116` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L314-L316) · [Before (L97-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L97-L116)

```diff
-       static _GetTypeHashIndex(ff) {
-         switch (ff) {
-           case af.BYTE:
-             return 0;
-           case af.UNSIGNED_BYTE:
-             return 1;
-           case af.SHORT:
-             return 2;
-           case af.UNSIGNED_SHORT:
-             return 3;
-           case af.INT:
-             return 4;
-           case af.UNSIGNED_INT:
-             return 5;
-           case af.FLOAT:
-             return 6;
- ... (4 more removed lines; see GitHub link above)
+       subscribe(xx) {
+         return this.listeners.add(xx), () => {
+           this.listeners.delete(xx)
```

#### 13. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L119-L163` → after: `L319-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L319-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L319-L327) · [Before (L119-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L119-L163)

```diff
-       _computeHashCode() {
-         this.hashCode = (af._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
-       }
-       _rebuild() {
-         this._buffer?._rebuild()
-       }
-       getKind() {
-         return this._kind
-       }
-       isUpdatable() {
-         return this._buffer.isUpdatable()
-       }
-       getData() {
-         return this._buffer.getData()
-       }
-       getFloatData(ff, tf) {
- ... (29 more removed lines; see GitHub link above)
+       load() {
+         const xx = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && xx - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = xx, this.fetchRarities().then((xx => {
+           this.mocked || this.set(vx(xx))
+         }), (xx => {
+           console.error("Failed to load achievement rarities", xx)
+         })).finally((() => {
+           this.fetching = !1
+         })))
```

#### 14. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L165-L167` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L329-L330) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L165-L167)

```diff
-       updateDirectly(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(ff, tf, void 0, If), this._alignBuffer()
+       setMock(xx) {
+         this.mocked = !0, this.set(vx(xx))
```

#### 15. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L169-L170` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L332-L334) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L169-L170)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       set(xx) {
+         this.rarities = xx;
+         for (const Ex of this.listeners) Ex()
```

#### 16. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L172-L175` → after: `L336-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L336-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L336-L386) · [Before (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L172-L175)

```diff
-       forEach(ff, tf) {
-         (0, Lf.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, ff, this.normalized, ((ff, If) => {
-           for (let bf = 0; bf < this._size; bf++) tf(ff[bf], If + bf)
-         }))
+     }((async () => Bx.d.makeSocialApiRequest("/social/get-achievement-rarity", await ox.userContextManager.getCurrentUserContext())));
+ 
+     function px() {
+       const [xx, Ex] = (0, Kx.useState)((() => Tx.get()));
+       return (0, Kx.useEffect)((() => (Tx.load(), Ex(Tx.get()), Tx.subscribe((() => {
+         Ex(Tx.get())
+       })))), []), xx
+     }
+     const hx = (0, Kx.createContext)(null);
+ 
+     function Px() {
+       const xx = (0, Kx.useContext)(hx),
+         {
+           gameState: Ex
+         } = (0, fx.j)(["gameState"]),
+         {
+ ... (35 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L181-L201` → after: `L391-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L391-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L391-L409) · [Before (L181-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L181-L201)

```diff
-       switch (ff) {
-         case af.UVKind:
-         case af.UV2Kind:
-         case af.UV3Kind:
-         case af.UV4Kind:
-         case af.UV5Kind:
-         case af.UV6Kind:
-           return 2;
-         case af.NormalKind:
-         case af.PositionKind:
-           return 3;
-         case af.ColorKind:
-         case af.ColorInstanceKind:
-         case af.MatricesIndicesKind:
-         case af.MatricesIndicesExtraKind:
-         case af.MatricesWeightsKind:
- ... (5 more removed lines; see GitHub link above)
+       let {
+         retiresAt: Ex
+       } = xx;
+       return void 0 === Ex ? null : Date.parse(Ex)
+     }
+ 
+     function Px(xx) {
+       return xx.hidesCountdown ? null : hx(xx)
+     }
+ 
+     function Zx(xx, Ex) {
+       return (0, rx.gb)(xx, Ex) ? null : Px(xx)
+     }
+ 
+     function jx(xx, Ex) {
+       let Hx = null;
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L206` → after: `L415-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L415-L419) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L206)

```diff
-       return ff instanceof Int8Array ? af.BYTE : ff instanceof Uint8Array ? af.UNSIGNED_BYTE : ff instanceof Int16Array ? af.SHORT : ff instanceof Uint16Array ? af.UNSIGNED_SHORT : ff instanceof Int32Array ? af.INT : ff instanceof Uint32Array ? af.UNSIGNED_INT : af.FLOAT
+       const Ex = Object.values(xx.achievements).map((xx => {
+         var Ex;
+         return null !== (Ex = Px(xx)) && void 0 !== Ex ? Ex : Number.NaN
+       }));
+       return Ex.length > 0 && !Number.isNaN(Ex[0]) && Ex.every((xx => xx === Ex[0])) ? Ex[0] : null
```

#### 19. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L210` → after: `L423-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L423-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L423-L425) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L210)

```diff
-       return (0, Lf.o)(ff)
+       if (void 0 === xx.retiresAt) return null;
+       const Ex = void 0 === xx.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(xx.addedAt);
+       return Math.max(Ex, Date.parse(xx.retiresAt) - Tx)
```

#### 20. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L213-L216` → after: `L428-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L428-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L428-L449) · [Before (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L213-L216)

```diff
-     function zf(ff, tf, If, bf, ef, nf, Ef, af) {
-       (0, Lf.f)(ff, tf, If, bf, ef, nf, Ef, ((ff, tf) => {
-         for (let If = 0; If < bf; If++) af(ff[If], tf + If)
-       }))
+     function dx(xx, Ex, Hx, Kx) {
+       let {
+         definition: vx,
+         unlockedAt: ox
+       } = Hx;
+       const fx = null === ox ? Zx(vx, Kx) : null,
+         cx = null === fx ? null : px(fx, Kx);
+       if (null !== cx) return (0, Bx.m)(xx, Ex, cx);
+       if (!(0, rx.gb)(vx, Kx)) return null;
+       const Tx = Sx(vx);
+       return null === Tx ? xx("achievements:limitedTime") : xx("achievements:limitedTimeOn", {
+         date: (0, Bx.d)(Ex, Tx)
+       })
+     }
+ 
+     function Gx(xx, Ex, Hx) {
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L219-L220` → after: `L452-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L452-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L452-L465) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L219-L220)

```diff
-     function uf(ff, tf, If, bf, ef, nf, Ef, af) {
-       return (0, Lf.k)(ff, tf, If, bf, ef, nf, Ef, af)
+     function ux(xx, Ex) {
+       const Hx = [],
+         Kx = [];
+       for (const rx of xx.shown.sets) {
+         const Bx = Gx(xx, rx, Ex);
+         0 !== Bx.length && ((0, vx.C)(rx, Ex) ? Hx.push(...Bx) : Kx.push({
+           set: rx,
+           badges: Bx
+         }))
+       }
+       return Hx.length > 0 ? [{
+         set: null,
+         badges: Hx
+       }, ...Kx] : Kx
```

#### 22. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L225-L226` → after: `L468-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L468-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L468-L484) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L225-L226)

```diff
-     function of() {
-       Xf || (Xf = !0, af.DeduceStride = df, af.GetDataType = sf, af.GetTypeByteLength = Df, af.ForEach = zf, af.GetFloatData = uf)
+     function ax(xx) {
+       const [Ex, Hx] = (0, Kx.useState)(Date.now);
+       let vx = Number.POSITIVE_INFINITY;
+       for (const Kx of xx)
+         for (const xx of Object.values(Kx.achievements)) {
+           const Hx = (0, rx.gb)(xx, Ex) ? null : hx(xx);
+           vx = Math.min(vx, null !== Hx && void 0 !== Hx ? Hx : Number.POSITIVE_INFINITY)
+         }
+       return (0, Kx.useEffect)((() => {
+         if (vx === Number.POSITIVE_INFINITY) return;
+         const xx = setTimeout((() => {
+           Hx(Date.now())
+         }), Math.min(fx, vx - Ex));
+         return () => {
+           clearTimeout(xx)
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L229` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L487) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L229)

```diff
-   41417: (ff, tf, If) => {
+   42517: (xx, Ex, Hx) => {
```

#### 24. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L231-L232` → after: `L489-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L489-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L489-L491) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L231-L232)

```diff
-       b: () => Df,
-       f: () => af,
+       c: () => Zx,
+       d: () => tx,
+       g: () => Sx,
```

#### 25. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L236` → after: `L495-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L495-L498) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L236)

```diff
-       p: () => sf
+       r: () => jx,
+       v: () => Rx,
+       x: () => ux,
+       z: () => bx
```

#### 26. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L238-L239` → after: `L500-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L500-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L500-L507) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L238-L239)

```diff
-     var bf = If(41192),
-       ef = If(41423);
+     var Kx = Hx(142),
+       rx = Hx(4202),
+       vx = Hx(4199),
+       Bx = Hx(40217),
+       ox = Hx(42480),
+       fx = Hx(40244),
+       cx = Hx(4190);
+     const Tx = new Map;
```

#### 27. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L241-L268` → after: `L509-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L509-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L509-L519) · [Before (L241-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L241-L268)

```diff
-     function Lf(ff, tf, If, bf) {
-       switch (tf) {
-         case 5120: {
-           let tf = ff.getInt8(If);
-           return bf && (tf = Math.max(tf / 127, -1)), tf
-         }
-         case 5121: {
-           let tf = ff.getUint8(If);
-           return bf && (tf /= 255), tf
-         }
-         case 5122: {
-           let tf = ff.getInt16(If, !0);
-           return bf && (tf = Math.max(tf / 32767, -1)), tf
-         }
-         case 5123: {
-           let tf = ff.getUint16(If, !0);
- ... (12 more removed lines; see GitHub link above)
+     function px(xx) {
+       let Ex = Tx.get(xx);
+       if (!Ex) {
+         Ex = new Map;
+         for (const Hx of (0, rx.X)(xx)) Hx.ids.forEach(((xx, Kx) => {
+           Ex.set(xx, {
+             index: Kx + 1,
+             count: Hx.ids.length
+           })
+         }));
+         Tx.set(xx, Ex)
```

#### 28. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L272-L300` → after: `L524-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L524-L527) · [Before (L272-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L272-L300)

```diff
-     function nf(ff, tf, If, bf, Lf) {
-       switch (tf) {
-         case 5120:
-           bf && (Lf = Math.round(127 * Lf)), ff.setInt8(If, Lf);
-           break;
-         case 5121:
-           bf && (Lf = Math.round(255 * Lf)), ff.setUint8(If, Lf);
-           break;
-         case 5122:
-           bf && (Lf = Math.round(32767 * Lf)), ff.setInt16(If, Lf, !0);
-           break;
-         case 5123:
-           bf && (Lf = Math.round(65535 * Lf)), ff.setUint16(If, Lf, !0);
-           break;
-         case 5131:
-           ff.setUint16(If, (0, ef.h)(Lf), !0);
- ... (13 more removed lines; see GitHub link above)
+     function hx(xx, Ex) {
+       var Hx;
+       const Kx = null === (Hx = Ex.progress) || void 0 === Hx ? void 0 : Hx.counter;
+       return xx.scope === rx.eb && void 0 !== Kx && rx.z.includes(Kx)
```

#### 29. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L303-L317` → after: `L530-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L530-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L530-L563) · [Before (L303-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L303-L317)

```diff
-     function Ef(ff) {
-       switch (ff) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${ff}'`)
+     function Px(xx, Ex, Hx) {
+       var ox, fx, cx, Tx;
+       const Px = Ex.achievements[Hx],
+         Zx = (0, vx.f)(Ex.scope, Hx),
+         jx = Object.hasOwn(xx.unlocks, Zx) ? xx.unlocks[Zx] : null,
+         Yx = null !== jx && !Object.hasOwn(xx.claims, Zx),
+         Sx = null !== (ox = null === (fx = Px.progress) || void 0 === fx ? void 0 : fx.target) && void 0 !== ox ? ox : 0,
+         dx = Px.progress && (0, vx.f)(Ex.scope, Px.progress.counter),
+         Gx = dx && Object.hasOwn(xx.counters, dx) ? xx.counters[dx] : 0,
+         ux = void 0 !== xx.otherPlayer,
+         ax = !ux && null === jx && void 0 !== Px.progress && Sx > 1;
+       return {
+         key: Zx,
+         scope: Ex.scope,
+         id: Hx,
+         definition: Px,
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L321-L340` → after: `L567-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L567-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L567-L589) · [Before (L321-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L321-L340)

```diff
-     function af(ff, tf, If, bf, ef, af, df, sf) {
-       const Df = new Array(bf),
-         zf = new Array(bf);
-       if (ff instanceof Array) {
-         let ef = tf / 4;
-         const Lf = If / 4;
-         for (let tf = 0; tf < af; tf += bf) {
-           for (let tf = 0; tf < bf; tf++) Df[tf] = zf[tf] = ff[ef + tf];
-           sf(zf, tf);
-           for (let tf = 0; tf < bf; tf++) Df[tf] !== zf[tf] && (ff[ef + tf] = zf[tf]);
-           ef += Lf
-         }
-       } else {
-         const uf = ArrayBuffer.isView(ff) ? new DataView(ff.buffer, ff.byteOffset, ff.byteLength) : new DataView(ff),
-           Xf = Ef(ef);
-         for (let ff = 0; ff < af; ff += bf) {
- ... (4 more removed lines; see GitHub link above)
+     function Zx(xx, Ex, Hx) {
+       var rx, vx;
+       const cx = (0, Kx.f)();
+       for (const Kx of Ex.achUnlocked) cx[Kx] = 0;
+       return {
+         hasRecord: !0,
+         releasedScopes: Hx,
+         shown: (0, ox.e)(Bx.c, Hx).shown,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: cx,
+         claims: cx,
+         counters: (0, Kx.f)(),
+         xp: null !== (rx = xx.achXp) && void 0 !== rx ? rx : 0,
+         level: (0, fx.i)(null !== (vx = xx.achXp) && void 0 !== vx ? vx : 0),
+         unclaimed: [],
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L345-L361` → after: `L594-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L594-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L594-L602) · [Before (L345-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L345-L361)

```diff
-     function df(ff, tf, If, ef, Lf, nf, df, sf) {
-       const Df = tf * Ef(If),
-         zf = df * tf;
-       if (5126 !== If || Lf !== Df) {
-         const bf = new Float32Array(zf);
-         return af(ff, ef, Lf, tf, If, zf, nf, ((ff, If) => {
-           for (let ef = 0; ef < tf; ef++) bf[If + ef] = ff[ef]
-         })), bf
-       }
-       if (!(ff instanceof Array || ff instanceof Float32Array) || 0 !== ef || ff.length !== zf) {
-         if (ff instanceof Array) {
-           const tf = ef / 4;
-           return ff.slice(tf, tf + zf)
-         }
-         if (ArrayBuffer.isView(ff)) {
-           const tf = ff.byteOffset + ef;
- ... (1 more removed lines; see GitHub link above)
+     function jx(xx, Ex) {
+       var Hx, rx, vx;
+       return null !== (Hx = (0, Kx.b)(null !== (rx = null === (vx = xx.otherPlayer) || void 0 === vx ? void 0 : vx.secrets) && void 0 !== rx ? rx : {}, Ex)) && void 0 !== Hx ? Hx : 0
+     }
+ 
+     function Yx(xx) {
+       const Ex = new Map;
+       for (const {
+           definition: Kx
```

#### 32. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L363` → after: `L604-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L604-L606) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L363)

```diff
-         return new Float32Array(ff, ef, zf)
+         of xx) {
+         var Hx;
+         if (Kx.hint) Ex.set(Kx.hint, (null !== (Hx = Ex.get(Kx.hint)) && void 0 !== Hx ? Hx : 0) + 1)
```

#### 33. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L365` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L608) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L365)

```diff
-       return sf ? ff.slice() : ff
+       return [...Ex]
```

#### 34. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L368-L404` → after: `L611-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L611-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L611-L637) · [Before (L368-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L368-L404)

```diff
-     function sf(ff, tf, If, ef, Lf, nf, df) {
-       const sf = Ef(If),
-         Df = function(ff) {
-           switch (ff) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (21 more removed lines; see GitHub link above)
+     function Sx(xx, Ex) {
+       const Hx = (0, vx.i)(Ex),
+         Kx = Hx && xx.shown.getAchievementSet(Hx.scope);
+       return Kx && Object.hasOwn(Kx.achievements, Hx.name) ? Px(xx, Kx, Hx.name) : null
+     }
+ 
+     function dx(xx, Ex) {
+       return (0, cx.e)(Ex) || Object.hasOwn(xx.unlocks, Ex)
+     }
+ 
+     function Gx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(Ex.achievements).map((Hx => Px(xx, Ex, Hx))).filter((Ex => dx(xx, Ex.key) && (!(0, rx.gb)(Ex.definition, Hx) || null !== Ex.unlockedAt)))
+     }
+ 
+     function ux(xx, Ex) {
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L406-L417` → after: `L639-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L639-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L639-L650) · [Before (L406-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L406-L417)

```diff
-       let uf, Xf = ef;
-       ArrayBuffer.isView(ff) ? (uf = ff.buffer, Xf += ff.byteOffset) : uf = ff;
-       if (Xf + (nf - 1) * Lf + tf * sf > uf.byteLength) throw new Error("Last accessed byte is out of bounds.");
-       const of = tf * sf;
-       if (Lf < of) throw new Error("Byte stride cannot be smaller than the component's byte size.");
-       if (Lf !== of) {
-         const ff = new Df(zf),
-           If = new Uint8Array(uf, Xf),
-           bf = new Uint8Array(ff.buffer),
-           ef = tf * sf;
-         for (let tf = 0, Ef = 0, af = 0; tf < nf; tf++, Ef += Lf, af += ef) bf.set(If.subarray(Ef, Ef + ef), af);
-         return ff
+       return Kx = Math.min(fx.length, Kx + jx(xx, Ex.scope)), {
+         scope: Ex.scope,
+         unlocked: Kx,
+         total: fx.length,
+         toClaim: xx.unclaimed.filter((xx => {
+           const Hx = (0, vx.i)(xx);
+           return (null === Hx || void 0 === Hx ? void 0 : Hx.scope) === Ex.scope && fx.includes(Hx.name)
+         })).length,
+         earnedXp: Bx,
+         totalXp: ox,
+         fraction: 0 === fx.length ? 0 : Kx / fx.length,
+         mastered: fx.length > 0 && Kx === fx.length
```

#### 36. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L422-L440` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L654-L655) · [Before (L422-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L422-L440)

```diff
-     function Df(ff, tf, If, ef, Lf, nf, df, sf) {
-       const Df = tf * Ef(If),
-         zf = df * tf;
-       if (sf.length !== zf) throw new Error("Output length is not valid");
-       if (5126 === If && Lf === Df)
-         if (ff instanceof Array) {
-           const tf = ef / 4;
-           sf.set(ff, tf)
-         } else if (ArrayBuffer.isView(ff)) {
-         const tf = ff.byteOffset + ef;
-         if (0 !== (3 & tf)) return bf.c.Warn("Float array must be aligned to 4-bytes border"), void sf.set(new Float32Array(ff.buffer.slice(tf, tf + zf * Float32Array.BYTES_PER_ELEMENT)));
-         const If = new Float32Array(ff.buffer, tf, zf);
-         sf.set(If)
-       } else {
-         const tf = new Float32Array(ff, ef, zf);
-         sf.set(tf)
- ... (3 more removed lines; see GitHub link above)
+     function ax(xx) {
+       return null === xx.progress ? 0 : xx.progress.value / xx.progress.target
```

#### 37. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L444-L447` → after: `L659-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L659-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L659-L678) · [Before (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L444-L447)

```diff
-       const tf = ff.buffer;
-       if (tf instanceof ArrayBuffer) return ff;
-       const If = new ArrayBuffer(ff.byteLength);
-       return new Uint8Array(If).set(new Uint8Array(tf, ff.byteOffset, ff.byteLength)), If
+       return null === xx.unlockedAt && !xx.hidden && !(0, rx.gb)(xx.definition) && null !== xx.progress && xx.progress.value > 0
+     }
+ 
+     function tx(xx, Ex) {
+       return ax(Ex) - ax(xx) || xx.xp - Ex.xp
+     }
+     const Ax = [
+       [10, "X"],
+       [9, "IX"],
+       [5, "V"],
+       [4, "IV"],
+       [1, "I"]
+     ];
+ 
+     function bx(xx) {
+       let Ex = xx,
+ ... (4 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L450` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L681) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L450)

```diff
-   41281: (ff, tf, If) => {
+   40840: (xx, Ex, Hx) => {
```

#### 39. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L452` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L683-L685) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L452)

```diff
-       d: () => bf
+       d: () => rx,
+       g: () => Kx,
+       h: () => ox
```

#### 40. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L454-L460` → after: `L687-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L687-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L687-L696) · [Before (L454-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L454-L460)

```diff
-     class bf {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = bf._Counter++
-       }
+     const Kx = "Plugin|Achievements",
+       rx = 8,
+       vx = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function Bx(xx) {
+       return "object" === typeof xx && null !== xx && !Array.isArray(xx)
+     }
+ 
+     function ox(xx) {
+       return Bx(xx) && vx.includes(xx.achKind) ? xx : (console.warn("Ignored a malformed achievements message"), null)
```

#### 41. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L464-L30395` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/299.js#L699) · [Before (L464-L30395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/299.js#L464-L30395)

```diff
-   41564: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => of
-     });
-     var bf = If(41363),
-       ef = If(41365),
-       Lf = If(41452),
-       nf = If(41167),
-       Ef = If(41332),
-       af = If(41570),
-       df = If(41192),
-       sf = If(41225),
-       Df = If(41572),
-       zf = If(41536),
-       uf = If(41306),
-       Xf = If(41379);
- ... (29916 more removed lines; see GitHub link above)
+   42570: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L4)

```diff
-   41552: (ff, tf, If) => {
+   41123: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L8-L746` → after: `L8-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L8-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L8-L203) · [Before (L8-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L8-L746)

```diff
-     var bf = If(41363),
-       ef = If(41365),
-       Lf = If(41332),
-       nf = If(41559),
-       Ef = If(41603),
-       af = If(41519),
-       df = If(41438);
-     let sf = (() => {
-       var ff;
-       let tf, If, nf, Ef, sf, Df, zf, uf, Xf, of, Cf, wf = [],
-         Uf = [],
-         Jf = [],
-         rf = [],
-         Tf = [],
-         Of = [],
-         kf = [],
- ... (723 more removed lines; see GitHub link above)
+     var Kx = Hx(6683);
+     const rx = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function vx(xx) {
+       return new Promise(((Ex, Hx) => {
+         xx.onsuccess = () => {
+           Ex(xx.result)
+         }, xx.onerror = () => {
+           Hx(xx.error)
+         }
+       }))
+     }
+ 
+     function Bx(xx) {
+       return new Promise(((Ex, Hx) => {
+         xx.oncomplete = () => {
+ ... (180 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L748-L811` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L205-L208) · [Before (L748-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L748-L811)

```diff
-         }
-         getClassName() {
-           return "FreeCameraTouchInput"
-         }
-         getSimpleName() {
-           return "touch"
-         }
-       }, (() => {
-         const Lf = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         tf = [(0, ef.J)()], If = [(0, ef.J)()], (0, bf.j)(null, null, tf, {
-           kind: "field",
-           name: "touchAngularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: ff => "touchAngularSensibility" in ff,
- ... (48 more removed lines; see GitHub link above)
+         };
+         null === this.db ? this.open().then(Kx, (xx => {
+           this.fail(xx)
+         })) : Kx(this.db)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L813-L814` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L210-L211) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new Uf), this
+       fail(xx) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", xx), this.dropTails())
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L816-L817` → after: `L213-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L213-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L213-L262) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const xx = xx => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", xx)
+         };
+         try {
+           const Ex = this.db.transaction(["domTail"], "readwrite");
+           for (const xx of this.tailRecordings) Ex.objectStore("domTail").delete(ox(xx));
+           Bx(Ex).catch(xx)
+         } catch (Ex) {
+           xx(Ex)
+         }
+       }
+       open() {
+         return this.opening ??= new Promise(((xx, Ex) => {
+           const Hx = indexedDB.open(Kx.l, 5);
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L819-L1033` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L264) · [Before (L819-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L819-L1033)

```diff
-     }(Jf = kf.prototype).addDeviceOrientation ?? (Jf.addDeviceOrientation = (0, Of.f)("FreeCameraInputsManager", "addDeviceOrientation")), (rf = kf.prototype).addVirtualJoystick ?? (rf.addVirtualJoystick = (0, Of.f)("FreeCameraInputsManager", "addVirtualJoystick")), (Tf = kf.prot … [truncated]
-     var Kf = If(41242),
-       lf = If(41357);
-     let Bf = (() => {
-         var ff;
-         let tf, If, Ef, af, sf = nf.c,
-           Df = [],
-           zf = [],
-           uf = [],
-           Xf = [],
-           of = [],
-           Cf = [],
-           wf = [],
-           Uf = [];
-         return ff = class extends sf {
-           get angularSensibility() {
- ... (199 more removed lines; see GitHub link above)
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1035` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L266) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1035)

```diff
-   41777: (ff, tf, If) => {
+   41075: (xx, Ex, Hx) => {
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1037-L1038` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L268-L270) · [Before (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1037-L1038)

```diff
-       e: () => Tf,
-       h: () => Kf
+       c: () => fx,
+       g: () => vx,
+       k: () => ox
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1040-L1133` → after: `L272-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L272-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L272-L321) · [Before (L1040-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1040-L1133)

```diff
-     var bf = If(41393),
-       ef = If(41479),
-       Lf = If(41739),
-       nf = If(41783),
-       Ef = If(41630),
-       af = If(41379),
-       df = If(41434),
-       sf = If(41332),
-       Df = If(41697),
-       zf = If(41692),
-       uf = If(41679),
-       Xf = If(41672),
-       of = If(41711);
-     const Cf = {
-       effect: null,
-       subMesh: null
- ... (78 more removed lines; see GitHub link above)
+     var Kx = Hx(41054);
+     const rx = new TextEncoder;
+ 
+     function vx(xx, Ex) {
+       return new Blob([rx.encode(`${JSON.stringify(xx)}\n`), Ex], {
+         type: "text/plain"
+       })
+     }
+     class Bx {
+       constructor(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = xx, this.relay = Ex, this.nowMs = Hx, this.refused = !1, this.skipUntilMs = 0
+       }
+       async send(xx, Ex, Hx, rx, Bx) {
+         if (this.goesDirect(Ex, Hx)) return null;
+         const ox = vx({
+ ... (34 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1135-L1136` → after: `L323-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L323-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L323-L330) · [Before (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1135-L1136)

```diff
-       setColor4Array(ff, tf) {
-         return this._checkUniform(ff), this._colors4Arrays[ff] = tf.reduce(((ff, tf) => (ff.push(tf.r, tf.g, tf.b, tf.a), ff)), []), this
+     }
+ 
+     function ox(xx) {
+       return void 0 === (null === xx || void 0 === xx ? void 0 : xx.relay) ? null : new Bx(xx.token, xx.relay)
+     }
+     class fx {
+       constructor() {
+         this.relays = new Map
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1138-L1139` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L332-L334) · [Before (L1138-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1138-L1139)

```diff
-       setVector2(ff, tf) {
-         return this._checkUniform(ff), this._vectors2[ff] = tf, this
+       for (xx) {
+         let Ex = this.relays.get(xx.recordingId);
+         return void 0 === Ex && (Ex = ox(xx.partJoiner), this.relays.set(xx.recordingId, Ex)), Ex
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1141-L1142` → after: `L336-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L336-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L336-L361) · [Before (L1141-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1141-L1142)

```diff
-       setVector3(ff, tf) {
-         return this._checkUniform(ff), this._vectors3[ff] = tf, this
+     }
+   },
+   41091: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Zx,
+       g: () => Px,
+       j: () => fx
+     });
+     var Kx = Hx(41054),
+       rx = Hx(1415),
+       vx = Hx(41082);
+     const Bx = 1024;
+ 
+     function ox(xx) {
+       return 6e4 + Math.ceil(xx / 16384 * 1e3)
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1144-L1145` → after: `L363-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L363-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L363-L391) · [Before (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1144-L1145)

```diff
-       setVector4(ff, tf) {
-         return this._checkUniform(ff), this._vectors4[ff] = tf, this
+     }
+ 
+     function cx(xx, Ex, Hx) {
+       return new vx.b(`Segment ${xx} failed with ${Ex}${null===Hx?"":` (${Hx})`}`, Ex, Hx)
+     }
+ 
+     function Tx(xx) {
+       if (xx < 200 || xx > 299) throw cx("POST", xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     }
+ 
+     function px(xx, Ex) {
+       if ((xx < 200 || xx > 299) && (!Ex || 412 !== xx)) throw cx("PUT", xx, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }
+     async function hx(xx) {
+       var Ex, Hx;
+       if (xx.ok) return null;
+ ... (13 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1147-L1148` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L393-L394) · [Before (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1147-L1148)

```diff
-       setQuaternion(ff, tf) {
-         return this._checkUniform(ff), this._quaternions[ff] = tf, this
+       requestPutUrl(xx) {
+         return this.presign(xx)
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1150-L1151` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L396-L397) · [Before (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1150-L1151)

```diff
-       setQuaternionArray(ff, tf) {
-         return this._checkUniform(ff), this._quaternionsArrays[ff] = tf.reduce(((ff, tf) => (tf.toArray(ff, ff.length), ff)), []), this
+       requestPostTargets(xx) {
+         return this.presign(xx)
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1153-L1154` → after: `L399-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L399-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L399-L454) · [Before (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1153-L1154)

```diff
-       setMatrix(ff, tf) {
-         return this._checkUniform(ff), this._matrices[ff] = tf, this
+       async presign(xx) {
+         const Ex = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+           },
+           body: JSON.stringify(xx),
+           signal: this.signal(6e4)
+         });
+         if (!Ex.ok) throw new vx.b(`Segment presign failed with ${Ex.status}`, Ex.status);
+         return await Ex.json()
+       }
+       async put(xx, Ex, Hx, rx) {
+         const vx = await this.sendThroughRelay({
+           method: "PUT",
+           url: xx,
+ ... (40 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1156-L1160` → after: `L456-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L456-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L456-L461) · [Before (L1156-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1156-L1160)

```diff
-       setMatrices(ff, tf) {
-         this._checkUniform(ff);
-         const If = new Float32Array(16 * tf.length);
-         for (let bf = 0; bf < tf.length; bf++) {
-           tf[bf].copyToArray(If, 16 * bf)
+     }
+     class Zx {
+       async requestPutUrl(xx) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1164-L1177` → after: `L464-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L464-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L464-L473) · [Before (L1164-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1164-L1177)

```diff
-       setMatrix3x3(ff, tf) {
-         return this._checkUniform(ff), this._matrices3x3[ff] = tf, this
-       }
-       setMatrix2x2(ff, tf) {
-         return this._checkUniform(ff), this._matrices2x2[ff] = tf, this
-       }
-       setArray2(ff, tf) {
-         return this._checkUniform(ff), this._vectors2Arrays[ff] = tf, this
-       }
-       setArray3(ff, tf) {
-         return this._checkUniform(ff), this._vectors3Arrays[ff] = tf, this
-       }
-       setArray4(ff, tf) {
-         return this._checkUniform(ff), this._vectors4Arrays[ff] = tf, this
+       async requestPostTargets(xx) {
+         return {
+           targets: Array.from({
+             length: xx.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
+         }
```

#### 19. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1179-L1180` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L475-L476) · [Before (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1179-L1180)

```diff
-       setUniformBuffer(ff, tf) {
-         return -1 === this._options.uniformBuffers.indexOf(ff) && this._options.uniformBuffers.push(ff), this._uniformBuffers[ff] = tf, this
+       put() {
+         return Promise.resolve()
```

#### 20. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1182-L1183` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L478-L479) · [Before (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1182-L1183)

```diff
-       setTextureSampler(ff, tf) {
-         return -1 === this._options.samplerObjects.indexOf(ff) && this._options.samplerObjects.push(ff), this._textureSamplers[ff] = tf, this
+       post() {
+         return Promise.resolve()
```

#### 21. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1185-L1186` → after: `L481-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L481-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L481-L513) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1185-L1186)

```diff
-       setStorageBuffer(ff, tf) {
-         return -1 === this._options.storageBuffers.indexOf(ff) && this._options.storageBuffers.push(ff), this._storageBuffers[ff] = tf, this
+     }
+   },
+   41028: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx
+     });
+     var Kx = Hx(39733),
+       rx = Hx.n(Kx);
+ 
+     function vx() {
+       return rx()('(()=>{var xx={5:(xx,Ex,Hx)=>{function Kx(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function rx(xx){return xx instanceof Uint8Array&&(!Kx()||!Buffer.isBuffer(xx))}function vx(xx){return xx i … [truncated]
+     }
+     class Bx {
+       constructor() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = xx, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+ ... (17 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1188-L1191` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L515-L516) · [Before (L1188-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1188-L1191)

```diff
-       setDefine(ff, tf) {
-         const If = ff.trimEnd() + " ",
-           bf = this.options.defines.findIndex((tf => tf === ff || tf.startsWith(If)));
-         return bf >= 0 && this.options.defines.splice(bf, 1), ("boolean" !== typeof tf || tf) && this.options.defines.push(If + tf), this
+       forgetWaiting() {
+         this.waiting.clear(), this.stopWatchdog()
```

#### 23. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1193-L1194` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L518-L519) · [Before (L1193-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1193-L1194)

```diff
-       isReadyForSubMesh(ff, tf, If) {
-         return this.isReady(ff, If, tf)
+       close() {
+         this.fail(new Error("page recording packer closed"))
```

#### 24. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1196-L1248` → after: `L521-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L521-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L521-L526) · [Before (L1196-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1196-L1248)

```diff
-       isReady(ff, tf, If) {
-         const bf = If && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const ff = bf ? If._drawWrapper : this._drawWrapper;
-           if (ff.effect && ff._wasPreviouslyReady && ff._wasPreviouslyUsingInstances === tf) return !0
-         }
-         const Lf = this.pW(),
-           nf = Lf.mC(),
-           Ef = [],
-           af = [];
-         let sf = null,
-           zf = this._shaderPath,
-           wf = this._options.uniforms,
-           Uf = this._options.uniformBuffers,
-           Jf = this._options.samplers;
-         nf.getCaps().multiview && Lf.activeCamera && Lf.activeCamera.outputRenderTarget && Lf.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, Ef.push("#define MULTIVIEW"), -1 !== wf.indexOf("viewProjection") && -1 === wf.indexOf("viewProjectionR") &&  … [truncated]
- ... (37 more removed lines; see GitHub link above)
+       start() {
+         if (null !== this.failure) return null;
+         try {
+           this.worker = new vx
+         } catch (xx) {
+           return this.broke(`didn't start: ${String(xx)}`), null
```

#### 25. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1250-L1348` → after: `L528-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L528-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L528-L561) · [Before (L1250-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1250-L1348)

```diff
-         this.customShaderNameResolve && (wf = wf.slice(), Uf = Uf.slice(), Jf = Jf.slice(), zf = this.customShaderNameResolve(this.name, wf, Uf, Jf, Ef, af));
-         const kf = bf ? If._getDrawWrapper(void 0, !0) : this._drawWrapper,
-           Kf = kf?.effect ?? null,
-           lf = kf?.defines ?? null,
-           Bf = Ef.join("\n");
-         let Qf = Kf;
-         return lf !== Bf && (Qf = nf.createEffect(zf, {
-           attributes: af,
-           uniformsNames: wf,
-           uniformBuffersNames: Uf,
-           samplers: Jf,
-           defines: Bf,
-           fallbacks: sf,
-           onCompiled: this.onCompiled,
-           onError: this.onError,
-           indexParameters: {
- ... (83 more removed lines; see GitHub link above)
+         return this.worker.onmessage = xx => {
+           const {
+             id: Ex,
+             bytes: Hx,
+             inflatedBytes: Kx
+           } = xx.data, rx = this.waiting.get(Ex);
+           this.waiting.delete(Ex), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === rx || void 0 === rx || rx.resolve({
+             bytes: Hx,
+             inflatedBytes: Kx
+           })
+         }, this.worker.onerror = xx => {
+           this.broke(xx.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1350-L1416` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L563-L564) · [Before (L1350-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1350-L1416)

```diff
-         }
-         this._afterBind(tf, Lf, bf)
-       }
-       getActiveTextures() {
-         const ff = super.getActiveTextures();
-         for (const tf in this._textures) ff.push(this._textures[tf]);
-         for (const tf in this._textureArrays) {
-           const If = this._textureArrays[tf];
-           for (let tf = 0; tf < If.length; tf++) ff.push(If[tf])
-         }
-         return ff
-       }
-       hasTexture(ff) {
-         if (super.hasTexture(ff)) return !0;
-         for (const If in this._textures)
-           if (this._textures[If] === ff) return !0;
- ... (51 more removed lines; see GitHub link above)
+           of this.waiting.values()) Hx(xx);
+         this.waiting.clear()
```

#### 27. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1418-L1428` → after: `L566-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L566-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L566-L578) · [Before (L1418-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1418-L1428)

```diff
-       dispose(ff, tf, If) {
-         if (tf) {
-           let ff;
-           for (ff in this._textures) this._textures[ff].dispose();
-           for (ff in this._internalTextures) this._internalTextures[ff].dispose();
-           for (ff in this._textureArrays) {
-             const tf = this._textureArrays[ff];
-             for (let ff = 0; ff < tf.length; ff++) tf[ff].dispose()
-           }
-         }
-         this._textures = {}, this._internalTextures = {}, super.dispose(ff, tf, If)
+     }
+   },
+   41008: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => rx
+     });
+     var Kx = Hx(41010);
+ 
+     function rx(xx) {
+       const Ex = (new TextEncoder).encode(xx);
+       return {
+         bytes: (0, Kx.c)(Ex),
+         inflatedBytes: Ex.byteLength
```

#### 28. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1430-L1463` → after: `L580-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L580-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L580-L610) · [Before (L1430-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1430-L1463)

```diff
-       serialize() {
-         const ff = af.e.Serialize(this);
-         let tf;
-         for (tf in ff.customType = "BABYLON.ShaderMaterial", ff.uniqueId = this.uniqueId, ff.options = this._options, ff.shaderPath = this._shaderPath, ff.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ff.stencil = this.stencil.serialize(), ff.textures = {}, this._texture … [truncated]
-         for (tf in ff.textureArrays = {}, this._textureArrays) {
-           ff.textureArrays[tf] = [];
-           const If = this._textureArrays[tf];
-           for (let bf = 0; bf < If.length; bf++) ff.textureArrays[tf].push(If[bf].serialize())
-         }
-         for (tf in ff.ints = {}, this._ints) ff.ints[tf] = this._ints[tf];
-         for (tf in ff.uints = {}, this._uints) ff.uints[tf] = this._uints[tf];
-         for (tf in ff.floats = {}, this._floats) ff.floats[tf] = this._floats[tf];
-         for (tf in ff.floatsArrays = {}, this._floatsArrays) ff.floatsArrays[tf] = this._floatsArrays[tf];
-         for (tf in ff.colors3 = {}, this._colors3) {
-           const If = this._colors3[tf];
-           ff.colors3[tf] = [If.r, If.g, If.b]
- ... (18 more removed lines; see GitHub link above)
+     }
+   },
+   41036: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => vx
+     });
+     const Kx = 20;
+     let rx = Date.now() - performance.now();
+ 
+     function vx() {
+       const xx = performance.now(),
+         Ex = Date.now();
+       return Math.abs(Ex - (xx + rx)) > Kx && (rx = Ex - xx), xx + rx
+     }
+   },
+   41038: (xx, Ex, Hx) => {
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1477-L1495` → after: `L614-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L614-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L614-L635) · [Before (L1477-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1477-L1495)

```diff
-     wf.SnippetUrl = "https://snippet.babylonjs.com";
-     var Uf, Jf, rf = If(41225);
-     class Tf extends Lf.d {
-       _isShaderMaterial(ff) {
-         return !!ff && "ShaderMaterial" === ff.getClassName()
-       }
-       constructor(ff) {
-         let tf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           Lf = arguments.length > 5 ? arguments[5] : void 0,
-           nf = arguments.length > 6 ? arguments[6] : void 0,
-           Ef = arguments.length > 7 ? arguments[7] : void 0;
-         super(ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, tf, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Lf, this.useVertexAlpha = nf, this.color = new  … [truncated]
-         const af = {
-           attributes: [ef.l.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
- ... (3 more removed lines; see GitHub link above)
+   },
+   41054: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => rx,
+       i: () => Bx,
+       l: () => vx
+     });
+     var Kx = Hx(2065);
+     const rx = 32768;
+ 
+     function vx(xx) {
+       return (new TextEncoder).encode(xx).byteLength
+     }
+     const Bx = new class {
+       constructor() {
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1497-L1503` → after: `L637-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L637-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L637-L646) · [Before (L1497-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1497-L1503)

```diff
-         if (this.useVertexAlpha ? af.defines.push("#define VERTEXALPHA") : af.needAlphaBlending = !1, this.useVertexColor ? (af.defines.push("#define VERTEXCOLOR"), af.attributes.push(ef.l.ColorKind)) : (af.uniforms.push("color"), this._color4 = new bf.f), Ef) this.material = Ef;
-         else {
-           this.pW().mC().isWebGPU && !Tf.ForceGLSL && (this._shaderLanguage = 1), af.shaderLanguage = this._shaderLanguage, af.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([If.e(357).then((() => If(54179))), If.e(360).then((() => If(54186)))]) : await Promise.all([If.e(347).then((() => If(54195))), If.e(350).then((() => If(54198)))])
-           };
-           const ff = new wf("colorShader", this.pW(), "color", af, !1);
-           ff.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ff)
+         let ox;
+         try {
+           ox = await fetch(xx, {
+             ...Ex,
+             keepalive: !0
+           })
+         } catch (cx) {
+           var fx;
+           if (Bx(), null !== (fx = Ex.signal) && void 0 !== fx && fx.aborted || (0, Kx.c)()) throw cx;
+           return console.info("Session replay keepalive request failed; retrying without keepalive.", cx), null === vx || void 0 === vx || vx(!1), await fetch(xx, Ex)
```

#### 31. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1506-L1507` → after: `L650-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L650-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L650-L652) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1506-L1507)

```diff
-       getClassName() {
-         return "LinesMesh"
+       isInFlight(xx) {
+         var Ex;
+         return (null !== (Ex = this.inFlightLabels.get(xx)) && void 0 !== Ex ? Ex : 0) > 0
```

#### 32. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1509-L1510` → after: `L654-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L654-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L654-L658) · [Before (L1509-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1509-L1510)

```diff
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
+       sendBeacon(xx, Ex) {
+         const Hx = vx(Ex);
+         return !(this.inFlightBytes + Hx > 57344) && this.beaconSent(navigator.sendBeacon(xx, new Blob([Ex], {
+           type: "text/plain"
+         })), Hx)
```

#### 33. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1512-L1516` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L660-L661) · [Before (L1512-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1512-L1516)

```diff
-       set material(ff) {
-         const tf = this.material;
-         if (tf === ff) return;
-         const If = tf && this._ownsMaterial;
-         this._ownsMaterial = !1, this._setInternalMaterial(ff), If && tf?.dispose()
+       sendUploadBeacon(xx, Ex, Hx) {
+         return !(this.inFlightBytes + Hx > 40960) && this.beaconSent(navigator.sendBeacon(xx, Ex), Hx)
```

#### 34. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1518-L1519` → after: `L663-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L663-L665) · [Before (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1518-L1519)

```diff
-       _setInternalMaterial(ff) {
-         this._setMaterial(ff), this.material && (this.material.fillMode = Ef.b.LineListDrawMode, this.material.disableLighting = !0)
+       countLabel(xx, Ex) {
+         var Hx;
+         void 0 !== xx && this.inFlightLabels.set(xx, (null !== (Hx = this.inFlightLabels.get(xx)) && void 0 !== Hx ? Hx : 0) + Ex)
```

#### 35. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1521-L1522` → after: `L667-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L667-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L667-L670) · [Before (L1521-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1521-L1522)

```diff
-       get checkCollisions() {
-         return !1
+       beaconSent(xx, Ex) {
+         return xx && (this.inFlightBytes += Ex, setTimeout((() => {
+           this.inFlightBytes -= Ex
+         }), 1e4)), xx
```

#### 36. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1524-L1554` → after: `L672-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L672-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L672-L698) · [Before (L1524-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1524-L1554)

```diff
-       set checkCollisions(ff) {}
-       _bind(ff, tf) {
-         if (!this._geometry) return this;
-         const If = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
-         if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(tf, If) : this._geometry._bind(tf, If, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMate … [truncated]
-           const {
-             r: ff,
-             g: tf,
-             b: If
-           } = this.color;
-           this._color4.set(ff, tf, If, this.alpha), this.material.setColor4("color", this._color4)
-         }
-         return this
-       }
-       _draw(ff, tf, If) {
-         if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
- ... (15 more removed lines; see GitHub link above)
+     }
+   },
+   41061: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx
+     });
+     var Kx = Hx(41054),
+       rx = Hx(1415);
+     const vx = 6e4;
+     async function Bx(xx, Ex) {
+       const Hx = JSON.stringify(Ex);
+       try {
+         const Ex = await Kx.i.fetch(xx, {
+           method: "POST",
+           headers: {
+             "Content-Type": "text/plain"
+ ... (11 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1556-L1561` → after: `L700-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L700-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L700-L771) · [Before (L1556-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1556-L1561)

```diff
-       createInstance(ff) {
-         const tf = new Of(ff, this);
-         if (this.zbf) {
-           tf.zbf = {};
-           for (const ff in this.zbf) tf.zbf[ff] = this.zbf[ff]
-         }
+     }
+   },
+   41067: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => ox,
+       i: () => fx
+     });
+     var Kx = Hx(41054);
+     const rx = 16384,
+       vx = 100,
+       Bx = (0, Kx.l)(',"domSegments":[]');
+ 
+     function ox(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rx;
+       const {
+         domSegments: ox,
+ ... (56 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1563-L1570` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L773) · [Before (L1563-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1563-L1570)

```diff
-       }
-       serialize(ff) {
-         super.serialize(ff), ff.color = this.color.Stf(), ff.alpha = this.alpha
-       }
-       static Parse(ff, tf) {
-         const If = new Tf(ff.name, tf);
-         return If.color = bf.e.FromArray(ff.color), If.alpha = ff.alpha, If
-       }
+       }))
```

#### 39. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1572-L1573` → after: `L775-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L775-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L775-L780) · [Before (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1572-L1573)

```diff
-     Tf.ForceGLSL = !1;
-     class Of extends nf.b {
+   },
+   41082: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Kx
+     });
+     class Kx extends Error {
```

#### 40. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1575-L1578` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L782-L783) · [Before (L1575-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1575-L1578)

```diff
-         super(ff, tf), this.intersectionThreshold = tf.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(xx), this.status = Ex, this.storageCode = Hx
```

#### 41. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1581` → after: `L786-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L786-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L786-L812) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1581)

```diff
-     let kf = !1;
+   },
+   41047: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => rx,
+       f: () => vx,
+       g: () => Bx,
+       i: () => ox,
+       l: () => Kx
+     });
+     const Kx = "/index/replay/timeline",
+       rx = 102400,
+       vx = 100,
+       Bx = 64,
+       ox = 32768
+   },
+   41040: (xx, Ex, Hx) => {
+ ... (11 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L1583-L1585` → after: `L814-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L814-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/300.js#L814-L821) · [Before (L1583-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/300.js#L1583-L1585)

```diff
-     function Kf() {
-       kf || (kf = !0, Lf.d._LinesMeshParser = (ff, tf) => Tf.Parse(ff, tf))
-     }(Uf = Tf.prototype).enableEdgesRendering ?? (Uf.enableEdgesRendering = (0, rf.f)("LinesMesh", "enableEdgesRendering")), (Jf = Of.prototype).enableEdgesRendering ?? (Jf.enableEdgesRendering = (0, rf.f)("InstancedLinesMesh", "enableEdgesRendering"))
+     function Bx(xx) {
+       return {
+         count: Math.ceil(xx.segmentDurationMs / xx.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * xx.bitrate / 8 * (xx.partDurationMs / 1e3)) + 32768
+       }
+     }
+     const ox = 24576,
+       fx = (Math.ceil(ox / 3), 432e5)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L4-L6)

```diff
-   41798: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => vI
+   41142: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Gc,
+       h: () => OP
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L12` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L9-L131) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L8-L12)

```diff
-     var bf = If(77),
-       ef = If(1293),
-       Lf = If.n(ef);
-     const nf = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Ef = 3e3;
+     const Kx = "0.9.4",
+       rx = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: Kx
+       };
+     var vx = rx;
+     const Bx = "$early_access_features",
+       ox = "$active_feature_flags",
+       fx = "$feature_flag_details",
+       cx = "$feature_flag_errors",
+       Tx = "$feature_flag_evaluated_at",
+       px = "$feature_flag_request_id",
+       hx = "$minimal_flag_called_events",
+       Px = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L14-L15` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L133-L134) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L14-L15)

```diff
-     function af(ff) {
-       return ff.down && ff.inPlay && !ff.bound
+     function hH(xx, Ex) {
+       return -1 !== xx.indexOf(Ex)
```

#### 4. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L18-L25` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L143-L161) · [Before (L18-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L18-L25)

```diff
-     function df(ff, tf) {
-       let If = 0,
-         bf = ff.length;
-       for (; If < bf;) {
-         const ef = If + bf >> 1;
-         ff[ef].atMs <= tf ? If = ef + 1 : bf = ef
-       }
-       return If - 1
+     function jH(xx) {
+       var Ex;
+       const Hx = [];
+       return null !== (Ex = JSON.stringify(xx, (function(xx, Ex) {
+         if ("bigint" == typeof Ex) return Ex.toString();
+         if ("function" != typeof Ex && "symbol" != typeof Ex) {
+           if (Ex instanceof Error) return {
+             name: Ex.name,
+             message: Ex.message,
+             stack: Ex.stack
+           };
+           if (Ex && "object" == typeof Ex) {
+             for (; Hx.length > 0 && Hx[Hx.length - 1] !== this;) Hx.pop();
+             if (Hx.includes(Ex)) return "[Circular]";
+             Hx.push(Ex)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L29-L33` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L191) · [Before (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L29-L33)

```diff
-       let {
-         code: tf,
-         unbound: If
-       } = ff;
-       return `${tf}:${If}`
+       return null === xx || "object" != typeof xx
```

#### 6. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L37` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L195) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L37)

```diff
-       return tf[1] - ff[1] || (ff[0] < tf[0] ? -1 : 1)
+       return {}.toString.call(xx) === `[object ${Ex}]`
```

#### 7. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L75-L79` → after: `L199-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L199-L208) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L75-L79)

```diff
-       var tf;
-       const If = zf[ff];
-       if (void 0 !== If) return If;
-       const bf = null !== (tf = /^(?:Key|Digit)(.)$/.exec(ff)) && void 0 !== tf ? tf : /^Numpad(.+)$/.exec(ff);
-       return null !== bf ? ff.startsWith("Numpad") ? `Num ${bf[1]}` : bf[1] : ff
+       switch ({}.toString.call(xx)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return yH(xx, Error)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L87-L91` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L212) · [Before (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L87-L91)

```diff
-       const tf = Math.max(0, Math.floor(ff / 1e3)),
-         If = Math.floor(tf / 3600),
-         bf = Math.floor(tf % 3600 / 60),
-         ef = String(tf % 60).padStart(2, "0");
-       return If > 0 ? `${If}:${String(bf).padStart(2,"0")}:${ef}` : `${bf}:${ef}`
+       return "u" > typeof Event && yH(xx, Event)
```

#### 9. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L95` → after: `L216-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L216-L220) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L95)

```diff
-       return getComputedStyle(ff).getPropertyValue(tf).trim()
+       try {
+         return xx instanceof Ex
+       } catch (xx) {
+         return !1
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L98-L105` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L226-L231) · [Before (L98-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L98-L105)

```diff
-     function rf(ff, tf) {
-       switch (ff.kind) {
-         case "note":
-           return ff.label;
-         case "hidden":
-           return tf.tabHidden;
-         default:
-           return tf[ff.kind]
+     function JH(xx, Ex, Hx, Kx, rx, vx, Bx) {
+       try {
+         var ox = xx[vx](Bx),
+           fx = ox.value
+       } catch (xx) {
+         return void Hx(xx)
```

#### 11. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L110-L128` → after: `L237-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L237-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L237-L241) · [Before (L110-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L110-L128)

```diff
-       let {
-         draw: tf,
-         className: If
-       } = ff;
-       const ef = (0, bf.useRef)(null);
-       return (0, bf.useEffect)((() => {
-         const ff = ef.current,
-           If = ff.getContext("2d");
-         if (null === tf || null === If) return;
-         const {
-           clientWidth: bf,
-           clientHeight: Lf
-         } = ff, nf = window.devicePixelRatio;
-         ff.width = Math.round(bf * nf), ff.height = Math.round(Lf * nf), If.setTransform(nf, 0, 0, nf, 0, 0), tf(If, bf, Lf, ff)
-       }), [tf]), (0, Cf.jsx)("canvas", {
-         ref: ef,
- ... (3 more removed lines; see GitHub link above)
+       return function() {
+         var Ex = this,
+           Hx = arguments;
+         return new Promise((function(Kx, rx) {
+           var vx = xx.apply(Ex, Hx);
```

#### 12. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L130-L232` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L243-L244) · [Before (L130-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L130-L232)

```diff
-     function Of(ff) {
-       let {
-         controller: tf,
-         frames: If,
-         input: ef,
-         markers: Lf,
-         inactiveRanges: nf,
-         videoGaps: df,
-         labels: sf
-       } = ff;
-       const {
-         timeline: zf
-       } = tf, Of = (0, bf.useRef)(null), [kf, Kf] = (0, bf.useState)(0), [lf, Bf] = (0, bf.useState)(null), Qf = (0, bf.useRef)(null), Yf = Math.max(1, zf.durationMs);
-       ! function(ff, tf, If) {
-         (0, bf.useEffect)((() => {
-           let bf = 0,
- ... (87 more removed lines; see GitHub link above)
+           function Bx(xx) {
+             JH(vx, Kx, rx, Bx, ox, "next", xx)
```

#### 13. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L234-L253` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L246-L248) · [Before (L234-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L234-L253)

```diff
-           return tf.map((ff => {
-             let {
-               startMs: tf,
-               endMs: If,
-               counts: bf
-             } = ff;
-             return {
-               startMs: tf,
-               endMs: If,
-               keys: [...bf].sort(Df)
-             }
-           }))
-         }(ef.keys.filter((ff => zf.contains(ff.atMs))))), [ef.keys, zf]),
-         Pf = ff => zf.toPosition(ff) / Yf * 100,
-         yf = ff => Pf(ff) / 100 * kf,
-         mf = ff => {
- ... (4 more removed lines; see GitHub link above)
+ 
+           function ox(xx) {
+             JH(vx, Kx, rx, Bx, ox, "throw", xx)
```

#### 14. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L255-L350` → after: `L250-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L250-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L250-L252) · [Before (L255-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L255-L350)

```diff
-         },
-         hf = null === lf || 0 === kf ? null : {
-           px: lf,
-           positionMs: Math.max(0, Math.min(kf, lf)) / kf * Yf
-         },
-         vf = null === hf || null === Af ? null : function(ff, tf) {
-           const If = Math.max(0, Math.min(ff.fps.length - 1, Math.floor(tf / ff.bucketMs))),
-             bf = ff.fps[If];
-           return null === bf ? null : Math.round(bf)
-         }(Af, hf.positionMs),
-         Nf = null !== hf && df.some((ff => hf.px >= yf(ff.startMs) && hf.px < yf(ff.endMs))),
-         Gf = null === hf ? void 0 : Lf.find((ff => {
-           var tf;
-           return hf.px >= yf(ff.atMs) - wf && hf.px <= yf(null !== (tf = ff.endMs) && void 0 !== tf ? tf : ff.atMs) + wf
-         })),
-         Zf = null === hf ? void 0 : Rf.find((ff => hf.px >= yf(ff.startMs) - wf && hf.px <= yf(ff.endMs) + wf));
- ... (80 more removed lines; see GitHub link above)
+           Bx(void 0)
+         }))
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L352-L362` → after: `L254-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L254-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L254-L272) · [Before (L352-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L352-L362)

```diff
-     var kf = If(6504),
-       Kf = If(1379),
-       lf = If(6313),
-       Bf = If(1776),
-       Qf = If(1768),
-       Yf = If(1686),
-       Af = If(8620),
-       Sf = If(7212),
-       Vf = If(7209);
-     const jf = [.5, 1, 2, 4, 8, 16];
-     var Rf = If(41802);
+     const mH = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       LH = new Map,
+       OH = function(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!xx) return !1;
+         const Hx = function(xx, Ex) {
+             let Hx = "";
+             for (let Kx = 0; Ex.length > Kx; Kx++) {
+               const xx = Ex[Kx];
+               Hx += xx.length + ":" + xx
+             }
+             return xx.length + ":" + xx + "|" + Ex.length + ":" + Hx
+           }(xx, Ex),
+           Kx = LH.get(Hx);
+         if (void 0 !== Kx) return Kx;
+         const rx = xx.toLowerCase(),
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L364-L373` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L274-L275) · [Before (L364-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L364-L373)

```diff
-     function Pf(ff) {
-       const tf = ff.filter((ff => ff.endMs > ff.startMs)).sort(((ff, tf) => ff.startMs - tf.startMs)),
-         If = [];
-       for (const bf of tf) {
-         const ff = If.at(-1);
-         void 0 !== ff && bf.startMs <= ff.endMs ? ff.endMs = Math.max(ff.endMs, bf.endMs) : If.push({
-           ...bf
-         })
-       }
-       return If
+     function WH(xx, Ex, Hx, Kx, rx) {
+       return Ex > Hx && (Kx.warn("min cannot be greater than max."), Ex = Hx), wH(xx) ? xx > Hx ? (Kx.warn(" cannot be  greater than max: " + Hx + ". Using max value instead."), Hx) : Ex > xx ? (Kx.warn(" cannot be less than min: " + Ex + ". Using min value instead."), Ex) : xx : … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L375` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L277) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L375)

```diff
-     class yf {
+     var iH = class {
```

#### 18. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L377-L388` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L279) · [Before (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L377-L388)

```diff
-         this.zD = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.zD = Pf(ff), this.positionStarts = [];
-         let tf = 0;
-         for (const If of this.zD) this.positionStarts.push(tf), tf += If.endMs - If.startMs;
-         this.durationMs = tf
-       }
-       get startMs() {
-         var ff, tf;
-         return null !== (ff = null === (tf = this.zD[0]) || void 0 === tf ? void 0 : tf.startMs) && void 0 !== ff ? ff : 0
-       }
-       get endMs() {
-         var ff, tf;
-         return null !== (ff = null === (tf = this.zD.at(-1)) || void 0 === tf ? void 0 : tf.endMs) && void 0 !== ff ? ff : 0
+         this._buckets = {}, this._onBucketRateLimited = xx._onBucketRateLimited, this._bucketSize = WH(xx.bucketSize, 0, 100, xx._logger), this._refillRate = WH(xx.refillRate, 0, this._bucketSize, xx._logger), this._refillInterval = WH(xx.refillInterval, 0, 864e5, xx._logger)
```

#### 19. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L390-L395` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L281-L283) · [Before (L390-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L390-L395)

```diff
-       toPosition(ff) {
-         for (let tf = 0; tf < this.zD.length; tf++) {
-           const If = this.zD[tf];
-           if (ff < If.endMs) return this.positionStarts[tf] + Math.max(0, ff - If.startMs)
-         }
-         return this.durationMs
+       _applyRefill(xx, Ex) {
+         const Hx = Math.floor((Ex - xx.lastAccess) / this._refillInterval);
+         Hx > 0 && (xx.tokens = Math.min(xx.tokens + Hx * this._refillRate, this._bucketSize), xx.lastAccess = xx.lastAccess + Hx * this._refillInterval)
```

#### 20. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L397-L401` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L285-L293) · [Before (L397-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L397-L401)

```diff
-       toTime(ff) {
-         const tf = Math.max(0, Math.min(this.durationMs, ff));
-         for (let If = this.zD.length - 1; If >= 0; If--)
-           if (tf >= this.positionStarts[If]) return this.zD[If].startMs + (tf - this.positionStarts[If]);
-         return this.startMs
+       consumeRateLimit(xx) {
+         var Ex;
+         const Hx = Date.now(),
+           Kx = String(xx);
+         let rx = this._buckets[Kx];
+         return rx ? this._applyRefill(rx, Hx) : (rx = {
+           tokens: this._bucketSize,
+           lastAccess: Hx
+         }, this._buckets[Kx] = rx), 0 === rx.tokens || (rx.tokens--, 0 === rx.tokens && (null === (Ex = this._onBucketRateLimited) || void 0 === Ex || Ex.call(this, xx)), 0 === rx.tokens)
```

#### 21. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L403-L404` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L295-L296) · [Before (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L403-L404)

```diff
-       contains(ff) {
-         return this.zD.some((tf => ff >= tf.startMs && ff < tf.endMs))
+       stop() {
+         this._buckets = {}
```

#### 22. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L406-L409` → after: `L298-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L298-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L298-L404) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L406-L409)

```diff
-       nextPlayableTime(ff) {
-         for (const tf of this.zD) {
-           if (ff < tf.startMs) return tf.startMs;
-           if (ff < tf.endMs) return ff
+     };
+     const zH = "Mobile",
+       NH = "Android",
+       CH = "Tablet",
+       sH = "Android Tablet",
+       xK = "iPad",
+       EK = "Apple Watch",
+       HK = "Safari",
+       KK = "BlackBerry",
+       rK = "Samsung Internet",
+       vK = "Chrome",
+       BK = "Chrome iOS",
+       oK = "Internet Explorer",
+       fK = "Internet Explorer Mobile",
+       cK = "Opera",
+       TK = "Microsoft Edge",
+ ... (91 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L412-L413` → after: `L407-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L407-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L407-L474) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L412-L413)

```diff
-       }
-     }
+       },
+       iK = [
+         [new RegExp("Xbox; Xbox (.*?)[);]", "i"), xx => [jK, xx && xx[1] || ""]],
+         [new RegExp(PK, "i"), [PK, ""]],
+         [new RegExp(ZK, "i"), [ZK, ""]],
+         [eK, [KK, ""]],
+         [new RegExp(dK, "i"), (xx, Ex) => {
+           if (/Phone/.test(Ex) || /WPDesktop/.test(Ex)) return [GK, ""];
+           if (new RegExp(zH).test(Ex) && !/IEMobile\b/.test(Ex)) return ["Windows Mobile", ""];
+           const Hx = /Windows NT ([0-9.]+)/i.exec(Ex);
+           if (Hx && Hx[1]) {
+             let xx = mK[Hx[1]] || "";
+             return /arm/i.test(Ex) && (xx = "RT"), [dK, xx]
+           }
+           return [dK, ""]
+         }],
+ ... (52 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L416` → after: `L477-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L477-L486) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L416)

```diff
-       return [...ff].sort(((ff, tf) => ff.startMs - tf.startMs))
+       let Ex = "";
+       for (let Hx = 0; xx.length > Hx; Hx++) {
+         const Kx = xx.charCodeAt(Hx);
+         if (55296 > Kx || Kx > 56319) Ex += 56320 > Kx || Kx > 57343 ? xx[Hx] : "\ufffd";
+         else {
+           const Kx = xx.charCodeAt(Hx + 1);
+           56320 > Kx || Kx > 57343 ? Ex += "\ufffd" : (Ex += xx[Hx] + xx[Hx + 1], Hx++)
+         }
+       }
+       return Ex
```

#### 25. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L420-L465` → after: `L490-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L490-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L490-L495) · [Before (L420-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L420-L465)

```diff
-       let If = 1 / 0,
-         bf = -1 / 0;
-       const ef = ff => {
-         If = Math.min(If, ff), bf = Math.max(bf, ff)
-       };
-       for (const Lf of [...ff.videoSegments, ...ff.telemetryChunks]) ef(Lf.startMs), ef(Lf.endMs);
-       for (const Lf of ff.domEvents) ef(tf.toEpoch(Lf.timestamp));
-       return If < bf ? {
-         startMs: If,
-         endMs: bf
-       } : {
-         startMs: 0,
-         endMs: 0
-       }
-     }
-     class vf {
- ... (30 more removed lines; see GitHub link above)
+       if (!Ex) return xx;
+       let Hx = [];
+       try {
+         Hx = Object.keys(Ex)
+       } catch (xx) {
+         Hx = []
```

#### 26. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L467-L478` → after: `L497-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L497-L502) · [Before (L467-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L467-L478)

```diff
-     }
-     const Nf = "bloxd-clock";
-     class Gf {
-       constructor(ff) {
-         this.samples = void 0, this.samples = [];
-         for (const If of ff) {
-           var tf;
-           const ff = If.data;
-           If.type === Rf.b.Custom && (null === ff || void 0 === ff ? void 0 : ff.tag) === Nf && "number" === typeof(null === (tf = ff.payload) || void 0 === tf ? void 0 : tf.epochMs) && this.samples.push({
-             domMs: If.timestamp,
-             offsetMs: ff.payload.epochMs - If.timestamp
-           })
+       for (const Kx of Hx) {
+         let Hx;
+         try {
+           Hx = Ex[Kx]
+         } catch (xx) {
+           Hx = Hr
```

#### 27. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L480-L483` → after: `L504-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L504-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L504-L509) · [Before (L480-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L480-L483)

```diff
-         this.samples.sort(((ff, tf) => ff.domMs - tf.domMs))
-       }
-       toEpoch(ff) {
-         return ff + this.offsetAtDom(ff)
+         Object.defineProperty(xx, Kx, {
+           value: Hx,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 28. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L485-L486` → after: `L511-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L511-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L511-L536) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L485-L486)

```diff
-       toDom(ff) {
-         return ff - this.offsetAtDom(ff)
+       return xx
+     }
+     Date, Date;
+     const vr = 3e5;
+     var Br = class {
+       record(xx) {
+         if ("too-large" === xx.kind) return;
+         if ("retry-later" !== xx.kind) return void this.reset();
+         if (!xx.retryAfterMs) return;
+         const Ex = this.isOpen(),
+           Hx = Date.now(),
+           Kx = Math.min(xx.retryAfterMs, vr);
+         if (!Ex) return this._installedAt = Hx, void(this._until = Hx + Kx);
+         this._until = Math.max(this._until, Math.min(Hx + Kx, this._installedAt + vr))
+       }
+       remainingMs() {
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L488-L496` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L538-L539) · [Before (L488-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L488-L496)

```diff
-       offsetAtDom(ff) {
-         var tf, If;
-         let bf = 0,
-           ef = this.samples.length - 1;
-         for (; bf < ef;) {
-           const tf = Math.ceil((bf + ef) / 2);
-           this.samples[tf].domMs <= ff ? bf = tf : ef = tf - 1
-         }
-         return null !== (tf = null === (If = this.samples[bf]) || void 0 === If ? void 0 : If.offsetMs) && void 0 !== tf ? tf : 0
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 30. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L510-L535` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L549-L559) · [Before (L510-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L510-L535)

```diff
-     function gf(ff, tf, If) {
-       return function(ff, tf) {
-         const If = [];
-         for (const bf of ff) {
-           let ff = bf.startMs;
-           for (const ef of tf) ef.endMs <= ff || ef.startMs >= bf.endMs || (ef.startMs > ff && If.push({
-             startMs: ff,
-             endMs: ef.startMs
-           }), ff = Math.max(ff, ef.endMs));
-           ff < bf.endMs && If.push({
-             startMs: ff,
-             endMs: bf.endMs
-           })
-         }
-         return If
-       }(function(ff) {
- ... (10 more removed lines; see GitHub link above)
+     function cr(xx, Ex) {
+       const Hx = new Error(Ex);
+       try {
+         Object.defineProperty(Hx, "name", {
+           value: xx,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (xx) {}
+       return Hx
```

#### 31. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L539-L540` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L563) · [Before (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L539-L540)

```diff
-       var tf, If, bf;
-       return ff.type === Rf.b.IncrementalSnapshot ? Zf.has(null !== (If = null === (bf = ff.data) || void 0 === bf ? void 0 : bf.source) && void 0 !== If ? If : -1) : ff.type === Rf.b.Custom && (null === (tf = ff.data) || void 0 === tf ? void 0 : tf.tag) === xf
+       return xx ? xx.split("#")[0] : xx
```

#### 32. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L553-L560` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L567-L570) · [Before (L553-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L553-L560)

```diff
-       var tf, If;
-       const bf = ff.data;
-       if (ff.type !== Rf.b.IncrementalSnapshot || (null === bf || void 0 === bf ? void 0 : bf.source) !== Rf.e.MouseInteraction) return null;
-       const ef = Ff[null !== (tf = bf.type) && void 0 !== tf ? tf : -1],
-         Lf = null !== ef && void 0 !== ef ? ef : Hf[null !== (If = bf.type) && void 0 !== If ? If : -1];
-       return void 0 === Lf ? null : {
-         kind: 1 === bf.pointerType ? "touch" : Lf,
-         change: void 0 === ef ? -1 : 1
+       try {
+         return xx()
+       } catch (xx) {
+         return
```

#### 33. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L565-L566` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L603-L607) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L565-L566)

```diff
-       var tf;
-       return ff.type === Rf.b.IncrementalSnapshot && (null === (tf = ff.data) || void 0 === tf ? void 0 : tf.source) === Rf.e.Scroll
+       return jr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
+         return typeof xx
+       } : function(xx) {
+         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
+       }, jr(xx)
```

#### 34. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L570-L601` → after: `L611-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L611-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L611-L628) · [Before (L570-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L570-L601)

```diff
-       const bf = [],
-         ef = {},
-         Lf = (ff, tf) => {
-           const If = ef[ff];
-           void 0 !== If && (bf.push({
-             startMs: If.sinceMs,
-             endMs: Math.min(tf, If.sinceMs + 6e4)
-           }), delete ef[ff])
-         };
-       let nf = 0;
-       const Ef = ff => {
-         for (; nf < If.length && If[nf].startMs <= ff; nf++) Lf("mouse", If[nf].startMs), Lf("touch", If[nf].startMs)
-       };
-       for (const af of ff) {
-         const ff = tf.toEpoch(af.timestamp);
-         Ef(ff);
- ... (16 more removed lines; see GitHub link above)
+       return (Ex = function(xx) {
+         var Ex = function(xx) {
+           if ("object" != jr(xx) || !xx) return xx;
+           var Ex = xx[Symbol.toPrimitive];
+           if (void 0 !== Ex) {
+             var Hx = Ex.call(xx, "string");
+             if ("object" != jr(Hx)) return Hx;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(xx)
+         }(xx);
+         return "symbol" == jr(Ex) ? Ex : Ex + ""
+       }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
+         value: Hx,
+         enumerable: !0,
+         configurable: !0,
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L605-L621` → after: `L632-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L632-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L632-L637) · [Before (L605-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L605-L621)

```diff
-       const If = [];
-       for (const nf of ff)
-         if (nf.type === Rf.b.Custom) {
-           var bf;
-           const ff = null === (bf = nf.data) || void 0 === bf ? void 0 : bf.tag,
-             ef = void 0 === ff ? void 0 : qf[ff];
-           void 0 !== ef && If.push({
-             kind: ef,
-             atMs: tf.toEpoch(nf.timestamp)
-           })
-         } else if (nf.type === Rf.b.Plugin) {
-         var ef, Lf;
-         const ff = nf.data;
-         "rrweb/console@1" !== (null === ff || void 0 === ff ? void 0 : ff.plugin) || "error" !== (null === (ef = ff.payload) || void 0 === ef ? void 0 : ef.level) && "assert" !== (null === (Lf = ff.payload) || void 0 === Lf ? void 0 : Lf.level) || If.push({
-           kind: "error",
-           atMs: tf.toEpoch(nf.timestamp)
- ... (1 more removed lines; see GitHub link above)
+       var Hx = Object.keys(xx);
+       if (Object.getOwnPropertySymbols) {
+         var Kx = Object.getOwnPropertySymbols(xx);
+         Ex && (Kx = Kx.filter((function(Ex) {
+           return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
+         }))), Hx.push.apply(Hx, Kx)
```

#### 36. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L625-L708` → after: `L641-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L641-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L641-L648) · [Before (L625-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L625-L708)

```diff
-     const et = 3e6;
-     class Lt {
-       constructor(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
-           bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : et;
-         this.fetchUrls = ff, this.onUrls = tf, this.wallNowMs = If, this.refreshableAfterMs = bf, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = If()
-       }
-       get refreshing() {
-         return this.inFlight
-       }
-       request() {
-         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
-         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
-         const ff = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
-         ff > 0 ? this.timer = setTimeout((() => {
-           this.timer = null, this.request()
- ... (68 more removed lines; see GitHub link above)
+ 
+     function dr(xx) {
+       for (var Ex = 1; arguments.length > Ex; Ex++) {
+         var Hx = null != arguments[Ex] ? arguments[Ex] : {};
+         Ex % 2 ? Sr(Object(Hx), !0).forEach((function(Ex) {
+           Yr(xx, Ex, Hx[Ex])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Sr(Object(Hx)).forEach((function(Ex) {
+           Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
```

#### 37. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L712-L746` → after: `L653-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L653-L664) · [Before (L712-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L712-L746)

```diff
-     class Et {
-       constructor(ff, tf, If, bf) {
-         let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
-           nf = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : et;
-         this.load = tf, this.onLoaded = If, this.onFailed = bf, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = dt([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ff].sort(((ff, tf) => ff.startMs - tf.startMs)).map((ff => ({
-           chunk: ff,
-           status: "idle",
-           attempts: 0,
-           telemetry: null
-         }))), this.urls = new nt(ef, "telemetry URLs", Lf, nf), this.urls.reset(Dt(ff))
-       }
-       get telemetry() {
-         return this.merged
-       }
-       get hiddenRanges() {
- ... (19 more removed lines; see GitHub link above)
+     let Gr, ur, ar, Rr;
+ 
+     function tr(xx) {
+       var Ex;
+       const Hx = globalThis._posthogChunkIds,
+         Kx = globalThis._debugIds;
+       if (!Hx && !Kx) return;
+       const rx = Hx ? Object.keys(Hx) : [],
+         vx = Kx ? Object.keys(Kx) : [];
+       if (Rr && Ar(Hx, rx, ur) && Ar(Kx, vx, ar)) return Rr;
+       ur = Hx ? dr({}, Hx) : void 0, ar = Kx ? dr({}, Kx) : void 0, Rr = {}, null !== (Ex = Gr) && void 0 !== Ex || (Gr = {});
+       const Bx = (Ex, Hx) => {
```

#### 38. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L748-L750` → after: `L666-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L666-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L666-L681) · [Before (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L748-L750)

```diff
-           if (this.loading >= 3) return;
-           const ff = af.chunk.startMs <= Lf ? this.getUrl(af.chunk) : null;
-           null !== ff && this.startLoad(af, ff, this.load)
+           const Ex = Hx[rx];
+           if (!Ex) continue;
+           const vx = null == Gr ? void 0 : Gr[rx];
+           if (vx) {
+             Rr[vx] = Ex;
+             continue
+           }
+           const Bx = xx(rx);
+           for (let xx = Bx.length - 1; xx >= 0; xx--) {
+             var Kx;
+             const Hx = null === (Kx = Bx[xx]) || void 0 === Kx ? void 0 : Kx.filename;
+             if (Hx) {
+               Rr[Hx] = Ex, Gr[rx] = Hx;
+               break
+             }
+           }
```

#### 39. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L752-L757` → after: `L683-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L683-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L683-L706) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L752-L757)

```diff
-       }
-       replaceUrls(ff) {
-         this.urls.reset(Dt(ff));
-         for (const tf of this.chunks) {
-           const If = ff.find((ff => ff.startMs === tf.chunk.startMs && ff.endMs === tf.chunk.endMs));
-           void 0 !== If && (tf.chunk = If, "failed" === tf.status && (tf.status = "idle"))
+       };
+       return Kx && Bx(vx, Kx), Hx && Bx(rx, Hx), Rr
+     }
+ 
+     function Ar(xx, Ex, Hx) {
+       return xx && Hx ? Ex.length === Object.keys(Hx).length && Ex.every((Ex => xx[Ex] === Hx[Ex])) : xx === Hx
+     }
+     var br = class {
+       constructor(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = xx, this.stackParser = Ex, this.modifiers = Hx
+       }
+       buildFromUnknown(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Hx = Ex && Ex.mechanism || {
+             handled: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L760-L761` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L709-L714) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L760-L761)

```diff
-       destroy() {
-         this.destroyed = !0, this.urls.destroy()
+       modifyFrames(xx) {
+         var Ex = this;
+         return eH((function*() {
+           for (const Hx of xx) Hx.stacktrace && Hx.stacktrace.frames && GH(Hx.stacktrace.frames) && (Hx.stacktrace.frames = yield Ex.applyModifiers(Hx.stacktrace.frames));
+           return xx
+         }))()
```

#### 41. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L763` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L716) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L763)

```diff
-       getUrl(ff) {
+       coerceFallback(xx) {
```

#### 42. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L765-L767` → after: `L718-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L718-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L718-L723) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L765-L767)

```diff
-         if (void 0 === ff.sequence) return null !== (tf = ff.url) && void 0 !== tf ? tf : null;
-         const If = this.urls.get(ff.sequence);
-         return "string" === typeof If ? null : If.url
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (Ex = xx.syntheticException) || void 0 === Ex ? void 0 : Ex.stack,
+           synthetic: !0
+         }
```

#### 43. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L769-L776` → after: `L725-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/301.js#L725-L735) · [Before (L769-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/301.js#L769-L776)

```diff
-       startLoad(ff, tf, If) {
-         ff.status = "loading", ff.attempts++, this.loading++, If(tf).then((tf => {
-           this.destroyed || (ff.status = "loaded", ff.telemetry = tf, this.merge(), this.onLoaded())
-         })).catch((tf => {
-           this.destroyed || (console.error(`Failed to load replay telemetry for ${ff.chunk.startMs}-${ff.chunk.endMs}.`, tf), ff.status = ff.attempts < 2 ? "idle" : "failed", this.onFailed())
-         })).finally((() => {
-           this.loading--
-         }))
+       parseStacktrace(xx, Ex) {
+         var Hx;
+         let Kx, rx;
+         if (null != xx.cause && (Kx = this.parseStacktrace(xx.cause, Ex)), "" != xx.stack && null != xx.stack) try {
+           rx = this.applyChunkIds(this.stackParser(xx.stack, xx.synthetic ? Ex.skipFirstLines : 0), Ex.chunkIdMap)
+         } catch (xx) {}
+         return dr(dr({}, xx), {}, {
+           cause: Kx,
+           stack: rx,
+           errors: null === (Hx = xx.errors) || void 0 === Hx ? void 0 : Hx.map((xx => this.parseStacktrace(xx, Ex)))
+         })
```
