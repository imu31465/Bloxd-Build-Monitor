# Changed — Bundle Modifications Report (Part 041 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `41 / 117` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 040](part-040.md) · [Part 042 →](part-042.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/183.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/183.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad)

#### 1. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L4-L7)

```diff
-   8884: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       BloxdMsnAccountSdk: () => Df,
-       MsnSdkAdaptor: () => of
+   11596: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ox
```

#### 2. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L9-L15` → after: `L8-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L8-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L8-L238) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L9-L15)

```diff
-     var bf = If(1626),
-       ef = If(1351),
-       Lf = If(5814),
-       nf = If(730),
-       Ef = If(2124);
-     const af = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let df = null;
+     var Kx = Hx(25),
+       rx = Hx(1391),
+       vx = Hx(9104),
+       Bx = Hx(1482);
+ 
+     function ox(xx) {
+       let {
+         note: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, rx.J)(), {
+         clientEscMenuOptions: ox
+       } = (0, Kx.j)(["clientEscMenuOptions"]);
+       return (0, Bx.jsx)(vx.d, {
+         label: Hx("touchSettings:actionButtons"),
+ ... (215 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L18-L44` → after: `L241-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L241-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L241-L344) · [Before (L18-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L18-L44)

```diff
-       return df ??= async function() {
-         await (0, ef.c)(af, {}, !1);
-         for (let ff = 0; ff < 50 && !window.$msstart; ff++) await (0, nf.J)(100)
-       }(), df
-     }
-     class Df {
-       constructor() {}
-       static async setup() {
-         if (null !== (0, Ef.d)()) return new Df;
-         try {
-           await Promise.race([sf(), (0, nf.J)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
-         } catch (ff) {
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ff), null
-         }
- ... (11 more removed lines; see GitHub link above)
+       const {
+         t: xx
+       } = (0, Kx.J)();
+       return (0, Rx.jsx)(Tx.ab, {
+         className: "HudFixJoystickButton",
+         analyticsClick: {
+           id: "hud_layout.fix_joystick"
+         },
+         onClick: xx => {
+           const Ex = xx.currentTarget;
+           if (!Mx(Ex)) {
+             const xx = function(xx) {
+               var Ex, Hx;
+               const Kx = [xx.previousElementSibling, xx.nextElementSibling].find((xx => xx instanceof HTMLElement && xx.matches(Jx)));
+               return null !== (Ex = null !== Kx && void 0 !== Kx ? Kx : null === (Hx = xx.closest(".HudLayoutSidePanel, .HudFullScreenToolbar")) || void 0 === Hx ? void 0 : Hx.querySelector(`:is(${Jx}):not(.HudFixJoystickButton)`)) && void 0 !== Ex ? Ex : null
+             }(Ex);
+ ... (88 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L46-L50` → after: `L346-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L346-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L346-L372) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L46-L50)

```diff
-       }
-       async signIn() {
-         var ff;
-         return null !== (ff = (0, Ef.d)()) && void 0 !== ff ? ff : await window.$msstart.signInAsync()
-       }
+       };
+ 
+     function fE(xx) {
+       let {
+         id: Ex,
+         hidden: Hx,
+         parked: Kx,
+         unslotted: rx = !1
+       } = xx;
+       return (0, Rx.jsx)("div", {
+         className: fx()("TopRightIcon", sx.s[Ex], {
+           HudPreviewGhost: Hx.has(Ex),
+           [Cx.d]: void 0 !== Kx,
+           [Cx.g]: rx
+         }),
+         ...oE(Kx),
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L52-L89` → after: `L374-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L374-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L374-L565) · [Before (L52-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L52-L89)

```diff
-     const zf = 20,
-       uf = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function cE(xx) {
+       let {
+         portraitPhone: Ex,
+         icons: Hx,
+         pinnedIcons: Kx,
+         hidden: vx,
+         moved: Bx,
+         trayState: ox
+       } = xx;
+       const cx = Ex ? (0, Cx.L)(Hx) : [],
+         Tx = Hx.filter((xx => "settings" === xx)),
+         px = Hx.filter((xx => "settings" !== xx && !cx.includes(xx))).reverse(),
+         hx = cx.length > 0 && "gone" === ox,
+         Px = [...Tx, ...hx ? ["tray"] : [], ...px].filter((xx => "tray" === xx || vx.has(xx) && !Bx.has(xx))),
+         Zx = xx => {
+ ... (176 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L92-L97` → after: `L568-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L568-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L568-L570) · [Before (L92-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L92-L97)

```diff
-         leaderboard: {
-           1: ["right", "left"],
-           5: ["top", "left"]
-         },
-         square: {
-           1: []
+         P: {
+           icon: "crosshairs",
+           labelKey: "touchKeys:scope"
```

#### 7. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L99-L100` → after: `L572-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L572-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L572-L574) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L99-L100)

```diff
-         skyscraper: {
-           2: []
+         X: {
+           icon: "feather-pointed",
+           labelKey: "touchKeys:fly"
```

#### 8. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L103-L111` → after: `L585-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L585-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L585-L1103) · [Before (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L103-L111)

```diff
-     class of extends bf.b {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
-       }
-       static async setup() {
-         return await sf(), new of
-       }
-       playVideoAd(ff, tf) {
-         this.playVideoOrRewarded("video", ff, ff)
+ 
+     function dE(xx) {
+       let {
+         presence: Ex,
+         portraitPhone: Hx,
+         hidden: rx,
+         actionButtons: vx,
+         joystickFixed: Bx,
+         keysAbove: ox,
+         auraBar: Tx,
+         trayState: px,
+         moved: Px
+       } = xx;
+       const {
+         t: Zx
+       } = (0, Kx.J)(), {
+ ... (503 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L113-L114` → after: `L1105-L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1105-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L1105-L1155) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L113-L114)

```diff
-       playRewarded(ff, tf) {
-         this.playVideoOrRewarded("rewarded", ff, tf)
+     }
+ 
+     function qE(xx, Ex, Hx) {
+       let {
+         keysAbove: Kx
+       } = Hx;
+       const rx = [...xx.documentElement.classList].filter((xx => !nE.has(xx) && !DE.has(xx))),
+         vx = [...Ex.documentElement.classList].filter((xx => DE.has(xx))),
+         Bx = [bE, QE.hotbar, QE.hasShop, QE.hasBag, ...Object.values(AE.d)];
+       Kx && Bx.push(QE.keysAbove), Ex.documentElement.className = [...rx, ...Bx, ...vx].join(" ")
+     }
+     const gE = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"],
+       VE = ["--ui-size"];
+ 
+     function IE(xx, Ex, Hx, Kx, rx) {
+       const vx = (0, Qx.E)(Hx, Kx, "joystick"),
+ ... (35 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L116-L119` → after: `L1157-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1157-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L1157-L1235) · [Before (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L116-L119)

```diff
-       canShowBloxdAd(ff) {
-         for (const tf in Xf)
-           if (ff.adId in Xf[tf]) return !1;
-         return !0
+     }
+ 
+     function kE(xx, Ex) {
+       const [Hx, Kx] = UE(xx, "hotbar", (Ex => {
+         const Hx = Hx => {
+           var Kx, rx;
+           return Ex((0, sx.E)(Hx, (0, sx.X)())), null !== (Kx = null === (rx = xx.querySelector(".HotBarGameItemsContainer")) || void 0 === rx ? void 0 : rx.getBoundingClientRect().width) && void 0 !== Kx ? Kx : 0
+         };
+         return [Hx(1), Hx(Qx.h)]
+       }));
+       return Hx <= 0 ? Qx.h : Math.min(Qx.h, Math.max(1, Math.floor(Kx / Hx / Ex + 1e-6) * Ex))
+     }
+     const ME = 3,
+       JE = .5,
+       eE = xx => xx.right - xx.left;
+     const mE = (xx, Ex) => Math.abs((0, zx.b)(xx).x - (0, zx.b)(Ex).x) + Math.abs((0, zx.b)(xx).y - (0, zx.b)(Ex).y) + Math.abs(eE(xx) - eE(Ex));
+ ... (63 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L121-L136` → after: `L1237-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1237-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L1237-L1414) · [Before (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L121-L136)

```diff
-       async renderBanner(ff) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Lf.b)(ff)}: msn placement is already showing so not requesting`);
-         const tf = Xf[ff.adType][ff.adId];
-         if ((0, nf.D)(tf)) return void console.warn(`AD ${(0,Lf.b)(ff)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const If = [];
-         for (const bf of tf)
-           for (const ff of uf[bf])
-             if (ff.width <= window.innerWidth - 40 && ff.height <= window.innerHeight - 40) {
-               const tf = {
-                 placement: bf,
-                 width: ff.width,
-                 height: ff.height
-               };
-               if (!If.some((ff => wf(tf, ff)))) {
-                 If.push(tf);
-                 break
+       return px !== ux && rx(ux), ux
+     }
+ 
+     function OE(xx, Ex, Hx, Kx) {
+       let [rx, vx, Bx] = xx;
+       const ox = {};
+       eE(Hx) > 0 && Math.abs(eE(Ex) - eE(Hx)) > JE && (ox.scale = Math.max(Qx.l, Math.min(Qx.h, Bx * eE(Ex) / eE(Hx))));
+       const fx = (0, zx.b)(Ex).x - (0, zx.b)(Hx).x,
+         cx = (0, zx.b)(Ex).y - (0, zx.b)(Hx).y;
+       return (Math.abs(fx) > JE || Math.abs(cx) > JE) && (ox.dx = rx + fx / Kx.width, ox.dy = vx + cx / Kx.height), void 0 === ox.scale && void 0 === ox.dx ? null : ox
+     }
+     let WE = 0;
+ 
+     function iE() {
+       return WE > 0
+     }
+ ... (162 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L138-L147` → after: `L1416-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1416-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L1416-L1459) · [Before (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L138-L147)

```diff
-             } if (If.length > 0) {
-           console.log(`AD ${(0,Lf.b)(ff)}: Attempting to show msn units: `, If);
-           const tf = If.map((ff => `${ff.placement}:${ff.width}x${ff.height}`));
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, Lf.b)(ff),
-             renderPromise: window.$msstart.showDisplayAdsAsync(tf).then((() => {
-               console.log(`AD ${(0,Lf.b)(ff)}: Successfully request msn banner ad`)
-             })).catch((tf => {
-               console.log(`AD ${(0,Lf.b)(ff)}: Error while requesting msn banner ad`, tf)
-             }))
+             }
+             const Sx = Hx.home;
+             let dx = !1;
+             const ux = xx => {
+                 dx = !1;
+                 let Kx = (0, zx.i)(xx.box, rx / cx, ox / cx, jx);
+                 const vx = Tx.width / 2;
+                 if (Bx && Math.abs((0, zx.b)(Hx.origin).x + Kx.x - vx) <= 8 / cx) {
+                   const Ex = vx - (0, zx.b)(Hx.origin).x,
+                     rx = (0, zx.i)(xx.box, Ex, Kx.y, jx);
+                   dx = Math.abs(rx.x - Ex) < .01, dx && (Kx = rx)
+                 }
+                 const fx = (0, zx.t)(Hx.from, Kx.x - xx.skew.x, Kx.y - xx.skew.y, Tx.width, Tx.height);
+                 Hx.to = CE(fx), Hx.anchor = xx, Ex(Hx.id, Hx.to)
+               },
+               Rx = (0, zx.i)(Sx.anchor.box, rx / cx, ox / cx, jx),
+ ... (28 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L149` → after: `L1461-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1461-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L1461-L1493) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L149)

```diff
-         } else console.warn(`AD ${(0,Lf.b)(ff)}: couldn't find an msn unit that fit screen size`)
+         }
+       }
+     }
+     var xH = Hx(11640),
+       EH = Hx(11659),
+       HH = Hx(11662);
+     const KH = "<!DOCTYPE html><html><head></head><body></body></html>";
+ 
+     function rH(xx, Ex) {
+       return Object.keys(xx).filter((xx => xx !== Ex)).map((Ex => xx[Ex]))
+     }
+ 
+     function vH(xx) {
+       return xx.map((xx => {
+         let {
+           id: Ex,
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L151-L152` → after: `L1495-L1510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1495-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L1495-L1510) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L151-L152)

```diff
-       async clearBanner(ff) {
-         null !== this.currentlyShowingBannerPlacement && (0, Lf.b)(ff) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Lf.b)(ff)}: Attempting to clear msn banner ads for banner`, ff), await this.clearAllBannerAds())
+       const Kx = xx => (0, zx.H)(Ex.filter((Ex => {
+           let {
+             id: Hx
+           } = Ex;
+           return xx(Hx)
+         })).map((xx => {
+           let {
+             box: Ex
+           } = xx;
+           return Ex
+         }))),
+         rx = {};
+       for (const ox of new Set(Ex.map((xx => xx.id)))) rx[ox] = Kx((xx => xx === ox));
+       for (const [ox, fx] of gx.q) {
+         const xx = Kx((xx => fx.has(xx)));
+         xx && (rx[ox] = xx)
```

#### 15. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L154` → after: `L1512-L1584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1512-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L1512-L1584) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L154)

```diff
-       async clearAllBannerAds() {
+       const vx = xx.querySelector(".TouchInventoryKeys"),
+         Bx = vx ? (0, zx.f)(vx.getBoundingClientRect()) : null;
+       return {
+         boxes: rx,
+         pieces: Ex,
+         pairHome: Bx
+       }
+     }
+ 
+     function oH(xx, Ex, Hx) {
+       const Kx = Ex.right - Ex.left,
+         rx = Ex.bottom - Ex.top;
+       return UE(xx, "cluster", (Ex => {
+         const vx = Hx => {
+             Ex(Hx);
+             const Kx = [...xx.querySelectorAll(`[${gx.f}]:not(.HudPreviewGhost)`)].filter((xx => gx.d.has(xx.getAttribute(gx.f)))).map((xx => (0, zx.f)(xx.getBoundingClientRect()))),
+ ... (57 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L156-L161` → after: `L1586-L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1586-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L1586-L1594) · [Before (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L156-L161)

```diff
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (ff) {
-           console.log("AD: Error while clearing all msn banner ads", ff)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+           Hx.open(), Hx.write(KH), Hx.close()
+         } catch {
+           const Hx = () => {
+             const Kx = xx.contentDocument;
+             "about:srcdoc" === (null === Kx || void 0 === Kx ? void 0 : Kx.URL) && "complete" === Kx.readyState && (xx.removeEventListener("load", Hx), Ex(Kx))
+           };
+           return xx.addEventListener("load", Hx), xx.srcdoc = KH, () => {
+             xx.removeEventListener("load", Hx)
+           }
```

#### 17. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L164-L166` → after: `L1643-L1907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1643-L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L1643-L1907) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L164-L166)

```diff
-       playVideoOrRewarded(ff, tf, If) {
-         const bf = tf => {
-           console.error(`AD: Error while playing MSN ${ff} ad: `, tf), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), If()
+     }
+     const pH = ["Above", "Below", "Left", "Right"];
+ 
+     function hH(xx, Ex, Hx, Kx, rx) {
+       const vx = Hx[xx],
+         Bx = (vx.left + vx.right) / 2,
+         ox = (vx.top + vx.bottom) / 2,
+         fx = (7.5 * Ex.length + 14) / Kx,
+         cx = 18 / Kx,
+         Tx = {
+           Above: {
+             left: Bx - fx / 2,
+             top: vx.top - cx,
+             right: Bx + fx / 2,
+             bottom: vx.top
+           },
+ ... (249 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L168-L176` → after: `L1909-L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L1909-L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L1909-L1943) · [Before (L168-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L168-L176)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${ff} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const If = async () => {
-             try {
-               const If = await window.$msstart.loadAdsAsync("rewarded" === ff),
-                 bf = await window.$msstart.showAdsAsync(If.instanceId);
-               this.clearAllBannerAds(), await bf.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ff} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), tf()
-             } catch (If) {
-               bf(If)
+         return Kx(), Ex(), () => {
+           clearTimeout(Hx)
+         }
+       }), [kx, GE, Ux, ux, Jx, bE, lx]);
+       const QE = xx => ({
+         left: xx.left * Vx,
+         top: xx.top * Vx,
+         width: (xx.right - xx.left) * Vx,
+         height: (xx.bottom - xx.top) * Vx
+       });
+       return (0, Rx.jsx)("div", {
+         ref: Ax,
+         className: fx()("HudPreviewBox", {
+           Fill: Sx
+         }),
+         style: {
+ ... (19 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L179-L183` → after: `L2039-L2132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2039-L2132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L2039-L2132) · [Before (L179-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L179-L183)

```diff
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), If()
-         } else bf(`AD: Can't play MSN ${ff} ad because sdk is not loaded`)
-       }
+           return window.addEventListener("popstate", Hx), () => {
+             var Ex;
+             window.removeEventListener("popstate", Hx), !xx && null !== (Ex = window.history.state) && void 0 !== Ex && Ex[YH] && window.history.back()
+           }
+         }), [])
+       }(px), (0, rx.useEffect)((() => {
+         function xx(xx) {
+           "Escape" === xx.key && (xx.stopPropagation(), px())
+         }
+         return window.addEventListener("keydown", xx, !0), () => {
+           window.removeEventListener("keydown", xx, !0)
+         }
+       }), [px]);
+       const {
+         selected: jx
+       } = hx, Yx = (0, rx.useRef)(null), Sx = (0, rx.useRef)(null), [dx, Gx] = (0, rx.useState)(!1);
+ ... (78 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L187-L202` → after: `L2162-L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L2162-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L2162-L3161) · [Before (L187-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L187-L202)

```diff
-       let tf, If;
-       switch (ff.placement) {
-         case "top":
-           tf = (window.innerWidth - ff.width) / 2, If = zf;
-           break;
-         case "right":
-           tf = window.innerWidth - ff.width - zf, If = window.innerHeight / 2 - ff.height / 2 - 10;
-           break;
-         case "left":
-           tf = zf, If = window.innerHeight / 2 - ff.height / 2 - 10
-       }
-       return {
-         x1: tf,
-         y1: If,
-         x2: tf + ff.width,
-         y2: If + ff.height
+       let {
+         colour: Ex,
+         previewApi: Hx
+       } = xx;
+       const {
+         t: vx
+       } = (0, Kx.J)(), [Bx, ox] = (0, rx.useState)(null), fx = (0, rx.useRef)(null), cx = (0, rx.useRef)(), Tx = (0, rx.useRef)(!1), px = (0, rx.useCallback)((() => {
+         clearTimeout(cx.current), null !== fx.current && ((0, Qx.eb)(fx.current), fx.current = null)
+       }), []);
+       return (0, rx.useEffect)((() => px), [px]), (0, Rx.jsx)(dH.b, {
+         label: vx("hudLayout:keyColour"),
+         value: null !== Bx && void 0 !== Bx ? Bx : Ex,
+         swatches: GH.map((xx => ({
+           colour: xx.colour,
+           label: vx(`hudLayout:keyColour_${xx.name}`)
+         }))),
+ ... (984 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/183.js` (Changed code · before: `L206-L209` → after: `L3314-L3366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72adR3314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ee45e65b24136e2a06e068d13c80fb4d1dc36dd1bee98914b33e21055d3a72ad) · [After (L3314-L3366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/183.js#L3314-L3366) · [Before (L206-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/183.js#L206-L209)

```diff
-     function wf(ff, tf) {
-       const If = Cf(ff),
-         bf = Cf(tf);
-       return !(If.x2 <= bf.x1 || bf.x2 <= If.x1 || If.y2 <= bf.y1 || bf.y2 <= If.y1)
+     function Bx(xx) {
+       let {
+         label: Ex,
+         value: Hx,
+         swatches: Kx,
+         customLabel: Bx,
+         onChange: ox
+       } = xx;
+       const fx = !Kx.some((xx => xx.colour === Hx));
+       return (0, vx.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, vx.jsx)("div", {
+           className: "SliderText",
+           children: Ex
+         }), (0, vx.jsxs)("div", {
+           className: "SettingsSwatches",
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 1. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/184.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/184.js#L4-L6)

```diff
-   8888: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       GameDistributionSdkAdaptor: () => Lf
+   9140: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       encodeBinaryMessageWithMetricsCookies: () => rx
```

#### 2. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L8-L65` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/184.js#L8-L11) · [Before (L8-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/184.js#L8-L65)

```diff
-     var bf = If(1626),
-       ef = If(1351);
-     class Lf extends bf.b {
-       constructor(ff) {
-         super(), this.setOnEndCb = ff, this.name = "gamedistribution"
-       }
-       static async setup() {
-         let ff;
-         let tf;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: If => {
-             const bf = () => {
-               tf && (window.adCompleteSoResume(), tf = !1), ff && (ff(), ff = null)
-             };
-             switch (If.name) {
- ... (42 more removed lines; see GitHub link above)
+     var Kx = Hx(3216);
+ 
+     function rx(xx) {
+       return Kx.h.toBuffer(xx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   8895: (ff, tf, If) => {
+   9154: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => Lf
+       BloxdDiscordSDK: () => Yx,
+       DiscordLoginCancelledError: () => jx,
+       discordPopupTimeoutMs: () => Zx
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L8-L10` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L10-L22) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L8-L10)

```diff
-     var bf = If(1626),
-       ef = If(1351);
-     class Lf extends bf.b {
+     var Kx = Hx(727),
+       rx = Hx(450),
+       vx = Hx(1331),
+       Bx = Hx(1342),
+       ox = Hx.n(Bx),
+       fx = Hx(1404),
+       cx = Hx(42),
+       Tx = Hx(735),
+       px = Hx(2321),
+       hx = Hx(1662),
+       Px = Hx(1407);
+     const Zx = 6e5;
+     class jx extends Error {
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L12-L16` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L24) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L12-L16)

```diff
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+         super(...arguments), this.name = vx.discordLoginCancelledErrorName
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L18-L21` → after: `L26-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L26-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L26-L37) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L18-L21)

```diff
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const ff = document.getElementsByClassName("ads-popup");
-         for (const tf of ff) tf instanceof HTMLElement && (tf.style.position = "fixed")
+     }
+     class Yx {
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const xx = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (Ex => {
+           var Hx;
+           if (Ex.origin !== xx || "oauth_authentication_discord" !== (null === (Hx = Ex.data) || void 0 === Hx ? void 0 : Hx.type)) return;
+           if ("string" !== typeof Ex.data.code || !Ex.data.code) return void this.failPopup(new jx("Discord authentication was cancelled on Discord"));
+           const Kx = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === Kx || void 0 === Kx || Kx(Ex.data.code)
+         }))
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L23-L24` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L39-L40) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L23-L24)

```diff
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L26-L27` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L42-L45) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L26-L27)

```diff
-       static async setup() {
-         return await (0, ef.c)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, ef.c)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Lf
+       failPopup(xx) {
+         var Ex;
+         const Hx = this.popupWindowPromiseReject;
+         null === (Ex = this.popupWindow) || void 0 === Ex || Ex.close(), this.resetPopupState(), null === Hx || void 0 === Hx || Hx(xx)
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L29-L36` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L47-L49) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L29-L36)

```diff
-       playVideoAd(ff, tf) {
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), ff()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+       openDiscordOAuthWindow() {
+         const xx = Px.b.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${xx}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L38` → after: `L51-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L51-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L51-L112) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L38)

```diff
-       onGameplayStart() {
+       async showDiscordAuthPrompt() {
+         return new Promise(((xx, Ex) => {
+           hx.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+             confirmText: "Continue",
+             confirmTooltip: "Open Discord login window",
+             cancelText: "Cancel",
+             cancelTooltip: "Cancel Discord login"
+           }).getResult().then((Hx => {
+             !0 === Hx ? xx() : Ex(new jx("Discord login was cancelled"))
+           })).catch(Ex)
+         }))
+       }
+       signInWithPopup() {
+         if (null !== this.popupWindowPromise) return this.popupWindowPromise;
+         const xx = new Promise(((xx, Ex) => {
+ ... (46 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L40-L42` → after: `L114-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L114-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L114-L135) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L40-L42)

```diff
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
+           const Kx = await ox()((async () => {
+             try {
+               return await (0, vx.postJsonWithMetricsCookiesAndJsonResponse)(`${fx.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: Ex
+               }, {
+                 retries: 0
+               }, xx.getMetricsCookies())
+             } catch (Hx) {
+               if (Sx(Hx)) throw new(ox().AbortError)(Hx);
+               (0, px.g)(Hx)
+             }
+           }), {
+             retries: 3
+           });
+           Hx = Kx.accessToken, cx.d.setItem(this.bloxdDiscordRefreshTokenKey, Kx.refreshToken)
+         } catch (Kx) {
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L45-L51` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L138-L139) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L45-L51)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       signOut() {
+         this.failPopup(new jx("Signed out of Discord during login")), cx.d.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 12. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L53` → after: `L141-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L141-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/185.js#L141-L144) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/185.js#L53)

```diff
-       onGameExited() {}
+     }
+ 
+     function Sx(xx) {
+       return xx instanceof Kx.c && 435 === xx.httpCode && !(0, px.c)(xx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/186.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/186.js#L4-L6)

```diff
-   8897: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       AdMobSdkAdaptor: () => Kf
+   9160: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx,
+       f: () => ox
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L8-L16` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/186.js#L9-L11) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/186.js#L8-L16)

```diff
-     var bf = If(1626),
-       ef = If(22),
-       Lf = If(6448),
-       nf = If(2078),
-       Ef = If(2115),
-       af = If(861),
-       df = If(1805),
-       sf = If(1820),
-       Df = If(1811);
+     var Kx = Hx(113);
+     const rx = "AW-16469618203",
+       vx = !(0, Kx.isMobileApp)();
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L18-L39` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/186.js#L13-L14) · [Before (L18-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/186.js#L18-L39)

```diff
-     function zf(ff, tf, If) {
-       try {
-         (0, sf.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: ff,
-           durationMs: (0, Df.c)(tf, af.V),
-           ...void 0 !== If && {
-             elementValue: If
-           },
-           ...(0, df.d)()
-         })
-       } catch (bf) {
-         console.error("App ad milestones failed:", bf)
-       }
-     }
-     const uf = new Set(["busy", "unsupported", "notInApp"]);
- ... (6 more removed lines; see GitHub link above)
+     function Bx() {
+       vx && window.gtag("config", rx)
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L42-L50` → after: `L17-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L17-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/186.js#L17-L65) · [Before (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/186.js#L42-L50)

```diff
-     function wf(ff, tf, If, bf, ef) {
-       const Lf = performance.now();
-       queueMicrotask((() => {
-         ! function(ff, tf, If, bf, ef, Lf) {
-           zf("app_ad_requested", If, ff), of || (of = !0, (0, nf.observeAppRequestProgress)(Cf));
-           const af = {
-             requestName: tf,
-             requestedAtMs: If,
-             opened: !1
+     function ox() {
+       vx && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${rx}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
+     }
+   },
+   9157: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       BloxdFirebaseSdk: () => Px
+     });
+     var Kx = Hx(1382),
+       rx = Hx(5417),
+       vx = Hx(9160),
+       Bx = Hx(127),
+       ox = Hx(113),
+       fx = Hx(2125),
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L52-L66` → after: `L67-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L67-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/186.js#L67-L92) · [Before (L52-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/186.js#L52-L66)

```diff
-           Xf.push(af);
-           let df = !1;
-           const sf = () => {
-             !df && document.hidden && (df = !0, zf("app_ad_hidden_proxy", performance.now() - If))
-           };
-           document.addEventListener("visibilitychange", sf);
-           let Df = "error";
-           bf.then((ff => {
-             Df = Lf(ff), Uf(af, sf)
-           }), (ff => {
-             Df = function(ff) {
-               return ff instanceof Ef.d ? "timeout" === ff.code ? "timeout" : uf.has(ff.code) ? "refused" : "error" : "error"
-             }(ff), Uf(af, sf)
-           })), ef.finally((() => {
-             zf("app_ad_closed", performance.now() - If, Df)
+         Ex.setUserProperties(Yx, Sx);
+         const dx = Zx.initializeAuth(jx, {
+           persistence: [Zx.indexedDBLocalPersistence, Zx.browserLocalPersistence, Zx.browserSessionPersistence],
+           popupRedirectResolver: (0, ox.isMobileApp)() ? void 0 : Zx.browserPopupRedirectResolver
+         });
+         Zx.useDeviceLanguage(dx);
+         const Gx = new Zx.GoogleAuthProvider;
+         Gx.setCustomParameters({
+           prompt: "select_account"
+         });
+         const ux = new Zx.OAuthProvider(Kx.m[Kx.d.APPLE]),
+           ax = new Zx.OAuthProvider(Kx.m[Kx.d.MICROSOFT]);
+         ax.setCustomParameters({
+           prompt: "select_account",
+           tenant: "consumers"
+         });
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L68-L133` → after: `L94-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L94-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/186.js#L94-L126) · [Before (L68-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/186.js#L68-L133)

```diff
-         }(ff, tf, Lf, If, bf, ef)
-       }))
-     }
- 
-     function Uf(ff, tf) {
-       document.removeEventListener("visibilitychange", tf), Xf.splice(Xf.indexOf(ff), 1)
-     }
-     var Jf = If(799),
-       rf = If(5814),
-       Tf = If(452),
-       Of = If(2129);
-     const kf = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
- ... (50 more removed lines; see GitHub link above)
+         }));
+         class tx extends Px {
+           setUserProperties(xx) {
+             Ex.setUserProperties(Yx, xx)
+           }
+           onIdTokenChanged(xx) {
+             Zx.onIdTokenChanged(dx, xx)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(xx) {
+             var Ex;
+             const Hx = await Zx.signInWithPopup(dx, Rx[xx]);
+             return null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.user) && void 0 !== Ex ? Ex : null
+           }
+ ... (17 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L135-L194` → after: `L128-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L128-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/186.js#L128-L180) · [Before (L135-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/186.js#L135-L194)

```diff
-         wf("rewarded", "ads.showRewarded", bf, this.muteGameDuring(bf).then((If => {
-           let {
-             rewarded: bf
-           } = If;
-           bf ? ff() : tf()
-         }), (ff => {
-           console.warn(`AD ${If}: AdMob rewarded failed:`, ff), tf()
-         })), (ff => {
-           let {
-             rewarded: tf
-           } = ff;
-           return tf ? "rewarded" : "not_rewarded"
-         }))
-       }
-       playVideoAd(ff, tf) {
-         const If = this.adUnitIds.interstitial,
- ... (44 more removed lines; see GitHub link above)
+           return (await Zx.signInWithCredential(dx, Kx)).user
+         }
+         class bx extends Px {
+           setUserProperties(xx) {
+             Ex.setUserProperties(Yx, xx)
+           }
+           onIdTokenChanged(xx) {
+             Zx.onIdTokenChanged(dx, xx)
+           }
+           canSignIn(xx) {
+             return null !== (0, cx.d)(xx)
+           }
+           async signInWithPopup(xx) {
+             const Ex = (0, cx.d)(xx);
+             if (null === Ex) return console.warn(`The app can't sign in with ${xx}; check canSignIn first`), null;
+             try {
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/187.js#L4)

```diff
-   8912: (ff, tf, If) => {
+   9167: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/187.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/187.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => Lf
+       BloxdDiscordActivitySdk: () => tx
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L8-L12` → after: `L8-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L8-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/187.js#L8-L179) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/187.js#L8-L12)

```diff
-     var bf = If(1626),
-       ef = If(1351);
-     class Lf extends bf.b {
-       constructor() {
-         super(), this.name = "adsense"
+     var Kx = Hx(9170),
+       rx = Hx(450),
+       vx = Hx(735),
+       Bx = Hx(2185),
+       ox = Hx(1646),
+       fx = Hx(25),
+       cx = Hx(1407),
+       Tx = Hx(139),
+       px = Hx(1391),
+       hx = Hx(1435),
+       Px = Hx(2855);
+     const Zx = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (156 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L15-L21` → after: `L182-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L182-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/187.js#L182-L243) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/187.js#L15-L21)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ff) {
-           window.adsbygoogle.push(ff)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+         console.log("Setting up Discord SDK with client id", cx.b.discordClientID);
+         const xx = new Kx.d(cx.b.discordClientID, {
+           disableConsoleLogOverride: !0
+         });
+         let Ex = !1;
+         setTimeout((() => {
+           Ex || (console.warn("Discord SDK took too long to initialize"), (0, Bx.reloadBloxd)())
+         }), 15e3), await xx.ready(), Ex = !0;
+         const Hx = new tx(xx);
+         return Hx.isMobilePlatform() ? (Hx.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
+           Hx.applyDiscordSafeAreaNotch()
+         }))) : await Hx.encourageHardwareAcceleration(), Hx
+       }
+       async encourageHardwareAcceleration() {
+         try {
+           const {
+ ... (46 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L23-L47` → after: `L245-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L245-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/187.js#L245-L386) · [Before (L23-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/187.js#L23-L47)

```diff
-         }), await (0, ef.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new Lf
-       }
-       playVideoAd(ff, tf) {
-         console.log("playPreroll requested");
-         let If = !1;
-         const bf = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), If = !0, ff()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === tf ? "start" : "next",
-           name: tf,
-           beforeAd: () => {
- ... (9 more removed lines; see GitHub link above)
+         })).catch((Ex => {
+           console.error(`Failed to update Discord activity rich presence with description="${xx}":`, Ex)
+         }))
+       }
+       async invite(xx, Ex) {
+         try {
+           return await (0, Gx.d)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
+         } catch (Kx) {
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", Kx)
+         }
+         const {
+           success: Hx
+         } = await (0, Gx.d)("shareLink", this.discordSdk.commands.shareLink({
+           message: Ex,
+           custom_id: null !== xx && void 0 !== xx ? xx : void 0
+         }));
+ ... (126 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/188.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/188.js#L4)

```diff
-   8916: (ff, tf, If) => {
+   9170: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => gv,
+       h: () => CH,
+       k: () => jB,
+       m: () => iH
+     });
+     var Kx = {};
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L6` → after: `L13-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L13-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/188.js#L13-L3024) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/188.js#L6)

```diff
-       AditudeSdkAdaptor: () => nf
+       b: () => lK,
+       f: () => kK,
+       c: () => UK,
+       j: () => QK,
+       n: () => bK,
+       p: () => cr,
+       t: () => FK,
+       q: () => XK,
+       x: () => hr,
+       z: () => Kr,
+       C: () => pr,
+       D: () => nK,
+       H: () => wK,
+       J: () => vr,
+       K: () => fr,
+       O: () => Tr,
+ ... (2996 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L11-L12` → after: `L3027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/188.js#L3027) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/188.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       object: SE.lazycreate
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L14-L36` → after: `L3029-L4007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R3029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L3029-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/188.js#L3029-L4007) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/188.js#L14-L36)

```diff
-     class nf extends bf.b {
-       constructor() {
-         super(), this.name = "aditude"
-       }
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, ef.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new nf
-       }
-       playVideoAd(ff, tf) {
-         this.playVideoOrRewarded("video", ff, ff)
-       }
-       playRewarded(ff, tf) {
-         this.playVideoOrRewarded("rewarded", ff, tf)
-       }
-       renderBanner(ff) {
- ... (7 more removed lines; see GitHub link above)
+     var WE;
+     ! function(xx) {
+       xx.ZodString = "ZodString", xx.ZodNumber = "ZodNumber", xx.ZodNaN = "ZodNaN", xx.ZodBigInt = "ZodBigInt", xx.ZodBoolean = "ZodBoolean", xx.ZodDate = "ZodDate", xx.ZodSymbol = "ZodSymbol", xx.ZodUndefined = "ZodUndefined", xx.ZodNull = "ZodNull", xx.ZodAny = "ZodAny", xx.Zod … [truncated]
+     }(WE || (WE = {}));
+     const iE = HE.create,
+       zE = rE.create,
+       NE = kE.create,
+       CE = vE.create,
+       sE = BE.create,
+       xH = oE.create,
+       EH = fE.create,
+       HH = cE.create,
+       KH = TE.create,
+       rH = pE.create,
+       vH = hE.create,
+       BH = PE.create,
+ ... (963 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L38-L39` → after: `L4009-L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4009-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/188.js#L4009-L4013) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/188.js#L38-L39)

```diff
-       getBaseDivId(ff, tf, If) {
-         return `pb-slot-bloxdio-${tf}-${If}${ff>1?`-${ff}`:""}`
+       static fromBit(xx) {
+         const Ex = Array(4),
+           Hx = Math.floor(xx / 16);
+         for (let Kx = 0; Kx < 4; Kx++) Ex[3 - Kx] = Kx === Hx ? 1 << xx - 16 * Hx : 0;
+         return new UH(Ex)
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L41` → after: `L4015-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4015-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/188.js#L4015-L4194) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/188.js#L41)

```diff
-       playVideoOrRewarded(ff, tf, If) {
+       constructor(xx, Ex) {
+         this.parts = xx, this.str = Ex
+       }
+       and(xx) {
+         let {
+           parts: Ex
+         } = xx;
+         return new UH(this.parts.map(((xx, Hx) => xx & Ex[Hx])))
+       }
+       or(xx) {
+         let {
+           parts: Ex
+         } = xx;
+         return new UH(this.parts.map(((xx, Hx) => xx | Ex[Hx])))
+       }
+       xor(xx) {
+ ... (164 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L43-L52` → after: `L4196-L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4196-L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/188.js#L4196-L5354) · [Before (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/188.js#L43-L52)

```diff
-         let ef = !1;
-         const nf = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", ef = !0
-           },
-           Ef = (ff, tf) => {
-             console.error(`AD: Error while playing Aditude video ad: ${ff}:`, tf), nf(), If()
-           };
-         if (console.log(`AD: Requesting Aditude ${ff} ad`), void 0 === (null === (bf = window.tude) || void 0 === bf ? void 0 : bf.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ff} ad playing`), void Ef("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
+         const [Kx] = null !== (Hx = Object.entries(xx).find((xx => {
+           let [, Hx] = xx;
+           return Hx === Ex
+         }))) && void 0 !== Hx ? Hx : [];
+         return null != Ex && void 0 === Kx ? xx.UNHANDLED : Ex
+       }), iE().or(zE()))
+     }
+ 
+     function EK(xx) {
+       const Ex = LE().transform((Ex => {
+         const Hx = xx.safeParse(Ex);
+         return Hx.success ? Hx.data : xx._def.defaultValue()
+       }));
+       return Ex.overlayType = xx, Ex
+     }
+     const HK = qH.object({
+ ... (1143 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L54-L74` → after: `L5356-L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R5356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L5356-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/188.js#L5356-L5361) · [Before (L54-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/188.js#L54-L74)

```diff
-             window.tude.requestInstreamPlayer({
-               code: Lf[ff],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((If => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), If.on("playerClose", ((If, bf) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ff} ad`), nf(), tf()
-               })).on("adPrefetchError", ((ff, tf) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), Ef("Prefetch error", tf)
-               })).on("adError", ((ff, tf) => {
-                 console.log("AD: Inside Aditude player.on adError"), Ef("Generic error", tf)
-               }));
-               const bf = ff => {
-                 setTimeout((() => {
-                   ef || If.setVideoVolume(.5)
-                 }), ff)
- ... (5 more removed lines; see GitHub link above)
+             const Kx = await Ex({
+               cmd: Hx,
+               args: xx,
+               transfer: vx(xx)
+             });
+             return Bx.parse(Kx).data
```

#### 9. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L76` → after: `L5363-L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L5363-L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/188.js#L5363-L5372) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/188.js#L76)

```diff
-             Ef("Failed to request instream player", If)
+             if (Kx.code === zH.INVALID_PAYLOAD) {
+               const Kx = rx(xx),
+                 ox = await Ex({
+                   cmd: Hx,
+                   args: Kx,
+                   transfer: vx(Kx)
+                 });
+               return Bx.parse(ox).data
+             }
+             throw Kx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L5-L3005` → after: `L4-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/189.js#L4-L89) · [Before (L5-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/189.js#L5-L3005)

```diff
-   8946: (ff, tf, If) => {
-     var bf = If(8953);
-     tf.b = {
-       prefix: bf.prefix,
-       iconName: bf.iconName,
-       icon: [bf.width, bf.height, bf.aliases, bf.unicode, bf.svgPathData]
-     }, tf.f = tf.b, bf.prefix, bf.iconName, bf.width, bf.height, bf.aliases, bf.unicode, bf.svgPathData, bf.aliases
-   },
-   8961: (ff, tf) => {
-     var If = "alarm-clock",
-       bf = [9200],
-       ef = "f34e",
-       Lf = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     tf.e = {
-       prefix: "fas",
-       iconName: If,
- ... (2985 more removed lines; see GitHub link above)
+   9173: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       BloxdMsnAccountSdk: () => px,
+       MsnSdkAdaptor: () => jx
+     });
+     var Kx = Hx(1639),
+       rx = Hx(1369),
+       vx = Hx(5969),
+       Bx = Hx(735),
+       ox = Hx(2167);
+     const fx = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let cx = null;
+ 
+     function Tx() {
+       return cx ??= async function() {
+         await (0, rx.d)(fx, {}, !1);
+ ... (70 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L3007-L3008` → after: `L91-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L91-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/189.js#L91-L210) · [Before (L3007-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/189.js#L3007-L3008)

```diff
-       ef = bf,
-       Lf = bf
+       Zx = {
+         leaderboard: {
+           1: ["right", "left"],
+           5: ["top", "left"]
+         },
+         square: {
+           1: []
+         },
+         skyscraper: {
+           2: []
+         }
+       };
+     class jx extends Kx.d {
+       constructor() {
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+       }
+ ... (104 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/190.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/190.js#L4-L28)

```diff
-   10631: (ff, tf) => {
-     var If = "youtube",
-       bf = [61802],
-       ef = "f167",
-       Lf = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     tf.b = {
-       prefix: "fab",
-       iconName: If,
-       icon: [576, 512, bf, ef, Lf]
-     }, tf.d = tf.b
-   },
-   39651: (ff, tf) => {
-     var If = "anchor",
-       bf = [9875],
-       ef = "f13d",
-       Lf = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   9175: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       GameDistributionSdkAdaptor: () => vx
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L30-L281` → after: `L8-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/190.js#L8-L66) · [Before (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/190.js#L30-L281)

```diff
-     var If = "bolt",
-       bf = [9889, "zap"],
-       ef = "f0e7",
-       Lf = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     tf.definition = {
-       prefix: "fas",
-       iconName: If,
-       icon: [448, 512, bf, ef, Lf]
-     }, tf.faBolt = tf.definition, tf.prefix = "fas", tf.iconName = If, tf.width = 448, tf.height = 512, tf.ligatures = bf, tf.unicode = ef, tf.svgPathData = Lf, tf.aliases = bf
-   },
-   9205: (ff, tf) => {
-     var If = "circle",
-       bf = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       ef = "f111",
-       Lf = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     tf.e = {
- ... (236 more removed lines; see GitHub link above)
+     var Kx = Hx(1639),
+       rx = Hx(1369);
+     class vx extends Kx.d {
+       constructor(xx) {
+         super(), this.setOnEndCb = xx, this.name = "gamedistribution"
+       }
+       static async setup() {
+         let xx;
+         let Ex;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Hx => {
+             const Kx = () => {
+               Ex && (window.adCompleteSoResume(), Ex = !1), xx && (xx(), xx = null)
+             };
+             switch (Hx.name) {
+ ... (43 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/191.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/191.js#L4-L8)

```diff
-   11290: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => hf,
-       f: () => Pf,
-       j: () => yf
+   9178: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       CoolMathGamesSdkAdaptor: () => vx
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L10-L174` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/191.js#L8-L16) · [Before (L10-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/191.js#L10-L174)

```diff
-     var bf = If(77),
-       ef = If(6282),
-       Lf = If(1299),
-       nf = If(1761),
-       Ef = If(28),
-       af = If(5734),
-       df = If(3025),
-       sf = If(755),
-       Df = If(2412),
-       zf = If(2455),
-       uf = If(1379),
-       Xf = If(22),
-       of = If(1975),
-       Cf = If(1293),
-       wf = If.n(Cf),
-       Uf = If(4520),
- ... (149 more removed lines; see GitHub link above)
+     var Kx = Hx(1639),
+       rx = Hx(1369);
+     class vx extends Kx.d {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L176-L238` → after: `L18-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/191.js#L18-L32) · [Before (L176-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/191.js#L176-L238)

```diff
-     }
-     If(11338);
-     let Rf = null;
- 
-     function Pf() {
-       return null !== Rf
-     }
- 
-     function yf() {
-       return "pad" === Rf
-     }
- 
-     function mf() {
-       return "inGame" === Xf.c.get("gameState") && !(0, of.l)()
-     }
-     const hf = (0, bf.memo)((function() {
- ... (47 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const xx = document.getElementsByClassName("ads-popup");
+         for (const Ex of xx) Ex instanceof HTMLElement && (Ex.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
+       }
+       static async setup() {
+         return await (0, rx.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, rx.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new vx
+       }
+       playVideoAd(xx, Ex) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L240-L415` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/191.js#L34-L36) · [Before (L240-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/191.js#L240-L415)

```diff
-         }), []);
-       (0, nf.e)("requestToggleEmoteWheel", (() => {
-         null === If ? mf() && gf("click") : pf()
-       })), (0, nf.e)("requestEmoteWheelHoldOpen", (() => {
-         null === If && mf() && gf((0, kf.b)() ? "hold" : "click")
-       })), (0, nf.e)("requestEmoteWheelPadOpen", (ff => {
-         null !== If || !mf() || (0, lf.b)() || (0, Bf.r)() || gf("pad", ff)
-       })), (0, nf.e)("requestEmoteRepeatLast", (() => {
-         if (null !== If || !mf() || (0, lf.b)() || (0, Bf.r)()) return;
-         const ff = Sf.current;
-         null !== ff && Nf.includes(ff) ? Ff(ff) : gf("pad", !0)
-       }));
-       const Hf = () => {
-         const ff = Tf.current,
-           tf = null !== ff ? Nf[ff] : null;
-         null !== tf && "pad" === If && Date.now() < Af.current || (pf(), null !== tf && Ff(tf))
- ... (160 more removed lines; see GitHub link above)
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), xx()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L417-L593` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/191.js#L38-L42) · [Before (L417-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/191.js#L417-L593)

```diff
-     }
- 
-     function of(ff, tf) {
-       let If, bf = !1,
-         ef = () => {};
-       const Lf = () => {
-         if (bf) return;
-         const nf = ff.pollMsUntilIdle();
-         nf > 0 ? If = setTimeout(Lf, nf) : ef = (0, df.e)((If => {
-           bf || (If.timeRemaining() < zf || ff.pollMsUntilIdle() > 0 ? Lf() : tf())
-         }))
-       };
-       return Lf(), () => {
-         bf = !0, clearTimeout(If), ef()
-       }
-     }
- ... (161 more removed lines; see GitHub link above)
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L596-L854` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/191.js#L45-L50) · [Before (L596-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/191.js#L596-L854)

```diff
-   },
-   11227: (ff, tf, If) => {
-     If.d(tf, {
-       b: () => sf,
-       d: () => uf,
-       g: () => Df,
-       h: () => Xf
-     });
-     var bf = If(77),
-       ef = If(28),
-       Lf = If(1761),
-       nf = If(11234),
-       Ef = If(11238);
-     let af = null;
-     const df = () => af,
-       sf = ff => {
- ... (243 more removed lines; see GitHub link above)
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L857-L947` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/191.js#L53) · [Before (L857-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/191.js#L857-L947)

```diff
-   },
-   11211: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Lf,
-       e: () => ef
-     });
-     let bf = null;
-     const ef = function(ff) {
-         const tf = {
-           cycle: ff,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return bf = tf, () => {
-           bf === tf && (bf = null)
-         }
-       },
- ... (75 more removed lines; see GitHub link above)
+       onGameExited() {}
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L949-L1059` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/191.js#L55) · [Before (L949-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/191.js#L949-L1059)

```diff
- 
-     function sf() {
-       if (af = 0, Ef) return;
-       Ef = !0;
-       const ff = df();
-       bf.f.subscribe("cameraZoomSet", (tf => {
-         0 === af && tf > 0 ? ff(`zoom left first person (to ${tf.toFixed(1)})`) : af > 0 && 0 === tf && ff("zoom back to first person"), af = tf
-       }));
-       const tf = df(),
-         If = {
-           requestEmoteWheelHoldOpen: "held key",
-           requestToggleEmoteWheel: "toggle",
-           requestEmoteWheelPadOpen: "pad",
-           requestEmoteRepeatLast: "pad tap, or the last emote"
-         };
-       for (const [ef, Lf] of Object.entries(If)) bf.f.subscribe(ef, (() => {
- ... (95 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4-L232` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L4-L16) · [Before (L4-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L4-L232)

```diff
-   11452: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => df,
-       g: () => af,
-       k: () => uf,
-       l: () => sf
-     });
-     var bf = If(11421),
-       ef = If(4089);
-     const Lf = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
- ... (213 more removed lines; see GitHub link above)
+   9185: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       AdMobSdkAdaptor: () => Ax
+     });
+     var Kx = Hx(1639),
+       rx = Hx(25),
+       vx = Hx(6606),
+       Bx = Hx(2125),
+       ox = Hx(2157),
+       fx = Hx(864),
+       cx = Hx(1820),
+       Tx = Hx(1830),
+       px = Hx(1828);
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L235-L243` → after: `L19-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L19-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L19-L30) · [Before (L235-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L235-L243)

```diff
-       const bf = (ff.top + ff.bottom) / 2;
-       let ef = ff.bottom;
-       for (let nf = 0; nf <= tf.length; nf++) {
-         const If = ef - (ff.bottom - ff.top),
-           Lf = tf.filter((tf => tf.left < ff.right && tf.right > ff.left && tf.top < ef + Cf && tf.bottom > If));
-         if (0 === Lf.length) break;
-         const nf = Lf.reduce(((ff, tf) => tf.top < ff.top ? tf : ff));
-         if (nf.top < bf && nf.bottom < ff.bottom) return 0;
-         ef = nf.top - Cf
+       try {
+         (0, Tx.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: xx,
+           durationMs: (0, px.e)(Ex, fx.S),
+           ...void 0 !== Hx && {
+             elementValue: Hx
+           },
+           ...(0, cx.b)()
+         })
+       } catch (Kx) {
+         console.error("App ad milestones failed:", Kx)
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L250-L270` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L38-L39) · [Before (L250-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L250-L270)

```diff
-       const tf = ff.querySelector(".BottomMiddleElements"),
-         If = tf ? Array.from(tf.querySelectorAll(of)) : [];
-       if (0 === If.length || ff.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const ef = Array.from(ff.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(bf.f).filter((ff => null !== ff));
-       for (const bf of If) {
-         const ff = bf.getBoundingClientRect(),
-           tf = parseFloat(bf.style.getPropertyValue("--over-keys-lift")) || 0,
-           If = ff.width > 0 ? wf({
-             left: ff.left,
-             top: ff.top + tf,
-             right: ff.right,
-             bottom: ff.bottom + tf
-           }, ef, 0) : 0;
-         If !== tf && (0 === If ? bf.style.removeProperty("--over-keys-lift") : bf.style.setProperty("--over-keys-lift", `${If}px`))
-       }
-     }
- ... (5 more removed lines; see GitHub link above)
+       const Ex = Zx.find((Ex => Ex.requestName === xx));
+       void 0 === Ex || Ex.opened || (Ex.opened = !0, hx("app_ad_opened", performance.now() - Ex.requestedAtMs))
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L275-L627` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L43-L50) · [Before (L275-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L275-L627)

```diff
-       const Lf = ff => ff.map((ff => ff.getBoundingClientRect())),
-         nf = af({
-           ...If,
-           obstacles: Lf(If.obstacles.filter((ff => !ff.matches(rf))))
-         }),
-         Ef = tf.ownerDocument.defaultView,
-         df = `${null===Ef||void 0===Ef?void 0:Ef.innerWidth}x${null===Ef||void 0===Ef?void 0:Ef.innerHeight}:${bf}:${Math.round(If.rowTop)}`,
-         sf = ff.get(tf),
-         Df = (null === sf || void 0 === sf ? void 0 : sf.at) === df ? (zf = sf.rise, uf = nf, null === zf ? uf : null === uf ? zf : Math.max(zf, uf)) : nf;
-       var zf, uf;
-       const Xf = af({
-         ...If,
-         besideBottom: null === Df ? If.besideBottom : If.rowTop - Df,
-         obstacles: Lf(If.obstacles)
-       });
-       return ef && ff.set(tf, {
- ... (337 more removed lines; see GitHub link above)
+       const vx = performance.now();
+       queueMicrotask((() => {
+         ! function(xx, Ex, Hx, Kx, rx, vx) {
+           hx("app_ad_requested", Hx, xx), jx || (jx = !0, (0, Bx.observeAppRequestProgress)(Yx));
+           const fx = {
+             requestName: Ex,
+             requestedAtMs: Hx,
+             opened: !1
```

#### 5. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L629-L747` → after: `L52-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L52-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L52-L69) · [Before (L629-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L629-L747)

```diff
-         let zf = null,
-           uf = !1;
-         const Xf = ff => {
-             uf ||= ff, zf ??= requestAnimationFrame((() => {
-               zf = null, uf && (uf = !1, Df()), Bf(document)
-             }))
-           },
-           of = new MutationObserver((() => {
-             Xf(!0)
-           }));
-         of.observe(bf, {
-           childList: !0
-         });
-         for (const ff of (0, sf.E)(bf)) of.observe(ff, {
-           childList: !0,
-           subtree: !0
- ... (103 more removed lines; see GitHub link above)
+           Zx.push(fx);
+           let cx = !1;
+           const Tx = () => {
+             !cx && document.hidden && (cx = !0, hx("app_ad_hidden_proxy", performance.now() - Hx))
+           };
+           document.addEventListener("visibilitychange", Tx);
+           let px = "error";
+           Kx.then((xx => {
+             px = vx(xx), dx(fx, Tx)
+           }), (xx => {
+             px = function(xx) {
+               return xx instanceof ox.b ? "timeout" === xx.code ? "timeout" : Px.has(xx.code) ? "refused" : "error" : "error"
+             }(xx), dx(fx, Tx)
+           })), rx.finally((() => {
+             hx("app_ad_closed", performance.now() - Hx, px)
+           }))
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L753-L771` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L73) · [Before (L753-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L753-L771)

```diff
-       var If;
-       const bf = `${tf.x},${tf.y}`;
-       if ((null !== (If = Df.get(ff)) && void 0 !== If ? If : "0,0") !== bf) {
-         Df.set(ff, bf);
-         for (const [If, ef] of [
-             [zf[0], 0 === tf.x ? "" : `${tf.x}px`],
-             [zf[1], 0 === tf.y ? "" : `${tf.y}px`],
-             [zf[2], "0,0" === bf ? "" : "1"]
-           ]) "" === ef ? ff.style.removeProperty(If) : ff.style.setProperty(If, ef)
-       }
-     }
-     const Xf = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");
- 
-     function of(ff) {
-       const {
-         classList: tf,
- ... (3 more removed lines; see GitHub link above)
+       document.removeEventListener("visibilitychange", Ex), Zx.splice(Zx.indexOf(xx), 1)
```

#### 7. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L773-L855` → after: `L75-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L75-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L75-L87) · [Before (L773-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L773-L855)

```diff
- 
-     function Cf(ff) {
-       var tf;
-       const If = ff.documentElement.classList,
-         bf = ff.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         Df = null === bf || void 0 === bf ? void 0 : bf.closest(".BottomMiddleElements"),
-         zf = null !== Df && void 0 !== Df ? Df : ff.querySelector(".BottomMiddleElements"),
-         of = ff.defaultView,
-         Cf = (0, Lf.l)(ff.documentElement, "shop"),
-         wf = (0, ef.v)(If) && !Cf;
-       if (!bf || !Df || !of || !If.contains("TouchHotbar") || Cf || !wf && (!If.contains("TouchHotbarKeysAbove") || !0 !== (null === (tf = of.matchMedia) || void 0 === tf ? void 0 : tf.call(of, nf.e).matches)) || "hidden" === getComputedStyle(bf).visibility) return void(zf && uf( … [truncated]
-         x: 0,
-         y: 0
-       }));
-       if (bf.closest(".InventoryOpen") || ff.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const Uf = function(ff, tf) {
- ... (67 more removed lines; see GitHub link above)
+     var Gx = Hx(799),
+       ux = Hx(5969),
+       ax = Hx(468),
+       Rx = Hx(2173);
+     const tx = {
+       mobileAndroid: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
+           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
+           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
+           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
+           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
+           square_1: "ca-app-pub-5991928098122027/6381115670"
```

#### 8. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L857-L921` → after: `L89-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L89-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L89-L102) · [Before (L857-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L857-L921)

```diff
-         Tf = ff.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
-         Of = Tf && "hidden" !== getComputedStyle(Tf).visibility ? (0, Lf.c)(Tf) : null,
-         kf = Of && Of.width > 0 && Of.height > 0 ? [{
-           left: Of.left,
-           top: Math.min(Of.top, Of.bottom - af),
-           right: Math.max(Of.right, Of.left + af),
-           bottom: Of.bottom
-         }] : [],
-         Kf = wf ? (0, ef.A)(Df) : [],
-         lf = kf.concat(Array.from(ff.querySelectorAll(Xf)).concat(Kf).flatMap((ff => {
-           const tf = ff.getBoundingClientRect();
-           return tf.width > 0 && tf.height > 0 ? [{
-             left: tf.left,
-             top: tf.top,
-             right: tf.right,
-             bottom: tf.bottom
- ... (49 more removed lines; see GitHub link above)
+         rewarded: "ca-app-pub-5991928098122027/5726886857",
+         interstitial: "ca-app-pub-5991928098122027/1979213537"
+       },
+       mobileIos: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
+           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
+           leaderboard_5: "ca-app-pub-5991928098122027/7518781992",
+           skyscraper_1: "ca-app-pub-5991928098122027/8344778507",
+           skyscraper_2: "ca-app-pub-5991928098122027/3781201590",
+           square_1: "ca-app-pub-5991928098122027/2468119924"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5014392212",
+         interstitial: "ca-app-pub-5991928098122027/4405533493"
```

#### 9. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L923-L941` → after: `L104-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L104-L107) · [Before (L923-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L923-L941)

```diff
-     }
-     const uf = `.TouchInventoryKey, .TouchSprintKey, ${nf.e}`;
- 
-     function Xf(ff, tf) {
-       const If = tf.map((tf => {
-         const If = ff.ownerDocument.createElement("div");
-         return If.className = `TouchSlotProbe TouchSlot${tf}`, {
-           slot: tf,
-           probe: If
-         }
-       }));
-       ff.append(...If.map((ff => {
-         let {
-           probe: tf
-         } = ff;
-         return tf
- ... (3 more removed lines; see GitHub link above)
+     };
+     class Ax extends Kx.d {
+       constructor(xx) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.bannerFirstResponseSeen = new Set, this.fullScreenAdsInFlight = 0, this.adUnitIds = tx[xx], Bx.appBridge.on("ads.bannerStatus", (xx => … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L943-L944` → after: `L109-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L109-L111) · [Before (L943-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L943-L944)

```diff
-             slot: tf,
-             probe: If
+             placementId: Ex,
+             shown: Hx,
+             error: Kx
```

#### 11. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L946-L1221` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L113-L114) · [Before (L946-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L946-L1221)

```diff
-           return {
-             slot: tf,
-             face: sf(If)
-           }
-         }));
-         if (bf.every((ff => {
-             let {
-               face: tf
-             } = ff;
-             return null === tf
-           }))) return null;
-         const ef = [...ff.querySelectorAll(":scope > .TouchKeyHit")].filter((ff => ff.classList.contains("BoostKey") || !tf.some((tf => ff.classList.contains(`TouchSlot${tf}`))))).map(zf),
-           nf = [...ff.ownerDocument.querySelectorAll(uf)].map(Df);
-         return function(ff, tf) {
-           const If = [...tf],
-             bf = [],
- ... (260 more removed lines; see GitHub link above)
+           const rx = !this.bannerFirstResponseSeen.has(Ex);
+           this.bannerFirstResponseSeen.add(Ex), rx ? ((0, Rx.h)(Hx), Hx ? console.log(`AD ${Ex}: AdMob banner loaded`) : console.warn(`AD ${Ex}: AdMob banner failed to load: ${Kx}`)) : Hx || console.warn(`AD ${Ex}: AdMob banner refresh failed: ${Kx}`)
```

#### 12. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1327-L1340` → after: `L117-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L117-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L117-L128) · [Before (L1327-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L1327-L1340)

```diff
-     }
- 
-     function df(ff, tf) {
-       const {
-         faces: If
-       } = ff;
-       return null === If || ef.some((ff => Lf[ff] === tf && void 0 !== If[ff]))
-     }
- 
-     function sf(ff, tf) {
-       const If = {};
-       for (const bf of [...nf(tf), "G"]) {
-         const tf = ff.names[bf];
-         tf && (If[Lf[bf]] = tf)
+       static async setup() {
+         const xx = "mobileIos" === Gx.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${xx}`), new Ax(xx)
+       }
+       muteGameDuring(xx) {
+         return this.fullScreenAdsInFlight++, rx.d.set({
+           soundOnFromAd: !1
+         }), xx.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (rx.d.set({
+             soundOnFromAd: !0
+           }), vx.d.recoverAudio())
+         }))
```

#### 13. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1342-L1387` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L130-L135) · [Before (L1342-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L1342-L1387)

```diff
-       return If
-     }
- 
-     function Df(ff, tf) {
-       const {
-         faces: If
-       } = ff;
-       if (null === If) return [];
-       const bf = new Set(Object.keys(If).map((ff => Lf[ff])));
-       return nf(tf).filter((ff => !bf.has(Lf[ff])))
-     }
- 
-     function zf(ff, tf) {
-       ff.replaceChildren(...[...tf.childNodes].map((ff => ff.cloneNode(!0))))
-     }
-   },
- ... (30 more removed lines; see GitHub link above)
+       playRewarded(xx, Ex) {
+         const Hx = this.adUnitIds.rewarded,
+           Kx = Bx.appBridge.request("ads.showRewarded", {
+             placementId: Hx
+           });
+         Sx("rewarded", "ads.showRewarded", Kx, this.muteGameDuring(Kx).then((Hx => {
```

#### 14. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1389` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L137) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L1389)

```diff
-             id: If
+             rewarded: Kx
```

#### 15. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1391-L1583` → after: `L139-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L139-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L139-L147) · [Before (L1391-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L1391-L1583)

```diff
-           return uf ? uf.has(If) && !Df(If) : If === ff
-         })),
-         of = new Set;
-       for (const ef of tf) ef.id === ff || null !== uf && void 0 !== uf && uf.has(ef.id) || of.has(ef.id) || Df(ef.id) || af.has(ef.id) || Xf.some((ff => {
-         let {
-           id: tf,
-           box: Lf
-         } = ff;
-         return !df(tf, ef.id, If) && (zf(tf) || zf(ef.id)) && (0, bf.k)(Lf, ef.box, Ef)
-       })) && of.add(ef.id);
-       return [...of]
-     }
-   },
-   11169: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => ef,
- ... (177 more removed lines; see GitHub link above)
+           Kx ? xx() : Ex()
+         }), (xx => {
+           console.warn(`AD ${Hx}: AdMob rewarded failed:`, xx), Ex()
+         })), (xx => {
+           let {
+             rewarded: Ex
+           } = xx;
+           return Ex ? "rewarded" : "not_rewarded"
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1585-L1592` → after: `L149-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L149-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L149-L163) · [Before (L1585-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L1585-L1592)

```diff
-     };
- 
-     function Ef() {
-       return (0, Lf.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const af = new class {
-       constructor(ff) {
-         this.deps = ff, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       playVideoAd(xx, Ex) {
+         const Hx = this.adUnitIds.interstitial,
+           Kx = Bx.appBridge.request("ads.showInterstitial", {
+             placementId: Hx
+           });
+         Sx(Ex, "ads.showInterstitial", Kx, this.muteGameDuring(Kx).then((() => {
+           xx()
+         }), (Ex => {
+           console.warn(`AD ${Hx}: AdMob interstitial failed:`, Ex), xx()
+         })), (xx => {
+           let {
+             shown: Ex
+           } = xx;
+           return Ex ? "shown" : "not_shown"
+         }))
```

#### 17. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1594-L1601` → after: `L165-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L165-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L165-L191) · [Before (L1594-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L1594-L1601)

```diff
-       play(ff, tf) {
-         var If;
-         if (!this.deps.enabled()) return;
-         const bf = nf[ff],
-           ef = null !== tf && void 0 !== tf ? tf : bf.pattern;
-         if (null === ef) return void console.warn("No vibration pattern for", ff);
-         const Lf = this.deps.now();
-         Lf - this.lastAnyAt < 40 && bf.priority < this.playingPriority || Lf - (null !== (If = this.lastAt.get(ff)) && void 0 !== If ? If : -1 / 0) < bf.minGapMs || Lf < this.playingUntil && bf.priority < this.playingPriority || (this.lastAt.set(ff, Lf), this.lastAnyAt = Lf, this … [truncated]
+       renderBanner(xx) {
+         const Ex = (0, ux.c)(xx),
+           Hx = this.adUnitIds.banners[Ex];
+         if (void 0 === Hx) return;
+         const Kx = document.getElementById(xx.divId);
+         if (!Kx) return void console.warn(`AD ${Ex}: AdMob renderBanner called but div ${xx.divId} is not in DOM`);
+         const rx = Kx.getBoundingClientRect(),
+           vx = window.innerWidth,
+           ox = window.innerHeight;
+         if (0 === vx || 0 === ox) return void console.warn(`AD ${Ex}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
+         const fx = {
+           x1: ax.e.clamp(rx.left / vx * 100, 0, 100),
+           y1: ax.e.clamp(rx.top / ox * 100, 0, 100),
+           x2: ax.e.clamp(rx.right / vx * 100, 0, 100),
+           y2: ax.e.clamp(rx.bottom / ox * 100, 0, 100)
+         };
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L1603-L1648` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/192.js#L193-L194) · [Before (L1603-L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/192.js#L1603-L1648)

```diff
-     }({
-       vibrate: ff => {
-         navigator.vibrate([...ff])
-       },
-       now: () => performance.now(),
-       enabled: () => Ef() && bf.c.get("isTouchScreen") && bf.c.get("clientEscMenuOptions").vibration && !(0, ef.g)()
-     })
-   },
-   11391: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => ef,
-       g: () => nf,
-       i: () => Ef,
-       k: () => af
-     });
-     var bf = If(28);
- ... (30 more removed lines; see GitHub link above)
+       canShowBloxdAd(xx) {
+         return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/193.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/193.js#L4-L12)

```diff
-   40495: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Cf,
-       i: () => Uf,
-       j: () => uf,
-       k: () => rf,
-       o: () => zf,
-       q: () => Jf,
-       s: () => wf
+   9196: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       AdsenseForGamesSdkAdaptor: () => vx
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L14-L90` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/193.js#L8-L48) · [Before (L14-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/193.js#L14-L90)

```diff
-     var bf = If(37375),
-       ef = If(3982),
-       Lf = If(3984),
-       nf = If(11211),
-       Ef = If(1761),
-       af = If(40070),
-       df = If(77),
-       sf = If(88),
-       Df = If(1474);
- 
-     function zf() {
-       var ff;
-       return (0, Ef.f)(ef.h, (0, ef.D)()), (0, Df.jsx)(Df.Fragment, {
-         children: null === (ff = (0, ef.D)()) || void 0 === ff ? void 0 : ff.content
-       })
-     }
- ... (61 more removed lines; see GitHub link above)
+     var Kx = Hx(1639),
+       rx = Hx(1369);
+     class vx extends Kx.d {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(xx) {
+           window.adsbygoogle.push(xx)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, rx.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/194.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/194.js#L4-L12)

```diff
-   40495: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Cf,
-       i: () => Uf,
-       j: () => uf,
-       k: () => rf,
-       o: () => zf,
-       q: () => Jf,
-       s: () => wf
+   9201: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       AditudeSdkAdaptor: () => Bx
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L14-L38` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/194.js#L8-L41) · [Before (L14-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/194.js#L14-L38)

```diff
-     var bf = If(37375),
-       ef = If(3982),
-       Lf = If(3984),
-       nf = If(11211),
-       Ef = If(1761),
-       af = If(40070),
-       df = If(77),
-       sf = If(88),
-       Df = If(1474);
- 
-     function zf() {
-       var ff;
-       return (0, Ef.f)(ef.h, (0, ef.D)()), (0, Df.jsx)(Df.Fragment, {
-         children: null === (ff = (0, ef.D)()) || void 0 === ff ? void 0 : ff.content
-       })
-     }
- ... (9 more removed lines; see GitHub link above)
+     var Kx = Hx(1639),
+       rx = Hx(1369);
+     const vx = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class Bx extends Kx.d {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, rx.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Bx
+       }
+       playVideoAd(xx, Ex) {
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L40-L152` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/194.js#L43-L48) · [Before (L40-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/194.js#L40-L152)

```diff
-         If || (null === af || void 0 === af || null === (ff = af.onClose) || void 0 === ff || ff.call(af), (0, Lf.o)())
-       }), [If, af]), (0, df.useEffect)((() => If ? (0, nf.e)(Lf.w, Lf.h) : void 0), [If]), (0, Df.jsx)(bf.c, {
-         showing: If,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === af || void 0 === af ? void 0 : af.content
-       })
-     }
-     const Xf = new Map;
- 
-     function of(ff) {
-       let tf = Xf.get(ff);
-       return tf || (tf = new af.d, Xf.set(ff, tf)), tf
-     }
- 
-     function Cf(ff) {
-       let {
- ... (97 more removed lines; see GitHub link above)
+         let rx = !1;
+         const Bx = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", rx = !0
+           },
+           ox = (xx, Ex) => {
+             console.error(`AD: Error while playing Aditude video ad: ${xx}:`, Ex), Bx(), Hx()
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L154-L283` → after: `L50-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L50-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/194.js#L50-L78) · [Before (L154-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/194.js#L154-L283)

```diff
-         bf();
-         const ef = new ResizeObserver(bf);
-         return ef.observe(ff), tf && ef.observe(tf), If && ef.observe(If), () => {
-           ef.disconnect()
-         }
-       }), [ff, tf]), If
-     }
-     const uf = `.InGameUi .${df}`,
-       Xf = [uf, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       of = `.InGameUi .${sf}`,
-       Cf = `${of} .${Ef.d}`,
-       wf = "cornerPushed",
-       Uf = 1e3;
- 
-     function Jf(ff, tf, If) {
-       for (const bf of If) tf.includes(bf) || ff.observe(bf);
- ... (114 more removed lines; see GitHub link above)
+         if (console.log(`AD: Requesting Aditude ${xx} ad`), void 0 === (null === (Kx = window.tude) || void 0 === Kx ? void 0 : Kx.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${xx} ad playing`), void ox("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: vx[xx],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((Hx => {
+               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Hx.on("playerClose", ((Hx, Kx) => {
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${xx} ad`), Bx(), Ex()
+               })).on("adPrefetchError", ((xx, Ex) => {
+                 console.log("AD: Inside Aditude player.on adPrefetchError"), ox("Prefetch error", Ex)
+               })).on("adError", ((xx, Ex) => {
+                 console.log("AD: Inside Aditude player.on adError"), ox("Generic error", Ex)
+               }));
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L95` → after: `L5-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L5-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/195.js#L5-L2997) · [Before (L4-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/195.js#L4-L95)

```diff
-   40495: (ff, tf, If) => {
-     If.d(tf, {
-       e: () => Cf,
-       i: () => Uf,
-       j: () => uf,
-       k: () => rf,
-       o: () => zf,
-       q: () => Jf,
-       s: () => wf
-     });
-     var bf = If(37375),
-       ef = If(3982),
-       Lf = If(3984),
-       nf = If(11211),
-       Ef = If(1761),
-       af = If(40070),
- ... (76 more removed lines; see GitHub link above)
+   9232: (xx, Ex, Hx) => {
+     var Kx = Hx(9240);
+     Ex.d = {
+       prefix: Kx.prefix,
+       iconName: Kx.iconName,
+       icon: [Kx.width, Kx.height, Kx.aliases, Kx.unicode, Kx.svgPathData]
+     }, Ex.e = Ex.d, Kx.prefix, Kx.iconName, Kx.width, Kx.height, Kx.aliases, Kx.unicode, Kx.svgPathData, Kx.aliases
+   },
+   9245: (xx, Ex) => {
+     var Hx = "alarm-clock",
+       Kx = [9200],
+       rx = "f34e",
+       vx = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     Ex.e = {
+       prefix: "fas",
+       iconName: Hx,
+ ... (2977 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L99-L127` → after: `L3002-L3005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3002-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/195.js#L3002-L3005) · [Before (L99-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/195.js#L99-L127)

```diff
-     var bf = If(6279),
-       ef = If(6282);
- 
-     function Lf(ff) {
-       let {
-         children: tf,
-         showing: If,
-         globallyUniqueKey: Lf,
-         alwaysMountChildren: nf = !1,
-         doGameplayStartStopOnShow: Ef = !0,
-         keepsMovement: af = !1
-       } = ff;
-       return (0, ef.d)(!0, If, Lf, af), (0, bf.b)(Ef, If), If || nf ? tf : null
-     }
-   },
-   11211: (ff, tf, If) => {
- ... (13 more removed lines; see GitHub link above)
+     var Kx = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L129-L286` → after: `L3007-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L3007-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/195.js#L3007-L3008) · [Before (L129-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/195.js#L129-L286)

```diff
-       Lf = () => {
-         var ff;
-         return null !== (ff = bf) && void 0 !== ff && ff.canCycle() ? bf.cycle : null
-       }
-   },
-   66658: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       Smp2OnboardingUi: () => of
-     });
-     var bf = If(77),
-       ef = If(1293),
-       Lf = If.n(ef),
-       nf = If(64332),
-       Ef = If(28),
-       af = If(40495),
-       df = If(3716),
- ... (142 more removed lines; see GitHub link above)
+       rx = Kx,
+       vx = Kx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/196.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/196.js#L4-L6)

```diff
-   11265: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => nf
+   10801: (xx, Ex) => {
+     var Hx = "youtube",
+       Kx = [61802],
+       rx = "f167",
+       vx = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     Ex.b = {
+       prefix: "fab",
+       iconName: Hx,
+       icon: [576, 512, Kx, rx, vx]
+     }, Ex.c = Ex.b
+   },
+   39843: (xx, Ex) => {
+     var Hx = "anchor",
+       Kx = [9875],
+       rx = "f13d",
+       vx = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L29` → after: `L30-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L30-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/196.js#L30-L141) · [Before (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/196.js#L8-L29)

```diff
-     var bf = If(11267),
-       ef = If(730),
-       Lf = If(799);
- 
-     function nf(ff) {
-       var tf, If;
-       if ((0, ef.D)(ff)) return !0;
-       const nf = null !== (tf = null === (If = Lf.siteUsedData[Lf.siteUsed]) || void 0 === If ? void 0 : If.adConfig.showRewardedAds) && void 0 !== tf && tf;
-       for (const ef in ff) {
-         const tf = ff[ef];
-         if (null !== tf && void 0 !== tf && tf.items)
-           for (const ff in tf.items)
-             if ((0, bf.g)(tf.items[ff], nf)) return !1
-       }
-       return !0
-     }
- ... (6 more removed lines; see GitHub link above)
+     var Hx = "bolt",
+       Kx = [9889, "zap"],
+       rx = "f0e7",
+       vx = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     Ex.definition = {
+       prefix: "fas",
+       iconName: Hx,
+       icon: [448, 512, Kx, rx, vx]
+     }, Ex.faBolt = Ex.definition, Ex.prefix = "fas", Ex.iconName = Hx, Ex.width = 448, Ex.height = 512, Ex.ligatures = Kx, Ex.unicode = rx, Ex.svgPathData = vx, Ex.aliases = Kx
+   },
+   9481: (xx, Ex) => {
+     var Hx = "circle",
+       Kx = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       rx = "f111",
+       vx = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     Ex.c = {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L31-L63` → after: `L143-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L143-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/196.js#L143-L281) · [Before (L31-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/196.js#L31-L63)

```diff
-     var bf = If(3982),
-       ef = If(11265)
-   },
-   11267: (ff, tf, If) => {
-     function bf(ff, tf) {
-       return !ff.hidden && (tf || !ff.isRewardedAd)
-     }
- 
-     function ef(ff) {
-       return "object" === typeof ff ? ff.option : ff
-     }
- 
-     function Lf(ff, tf) {
-       var If;
-       if ("dropdown" === (null === (If = ff.userInput) || void 0 === If ? void 0 : If.type) && "object" === typeof ff.userInput.dropdownOptions[0]) {
-         for (const If of ff.userInput.dropdownOptions)
- ... (17 more removed lines; see GitHub link above)
+     var Hx = "plus",
+       Kx = [10133, 61543, "add"],
+       rx = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     Ex.definition = {
+       prefix: "fas",
+       iconName: Hx,
+       icon: [448, 512, Kx, "2b", rx]
+     }, Ex.faPlus = Ex.definition, Ex.prefix = "fas", Ex.iconName = Hx, Ex.width = 448, Ex.height = 512, Ex.ligatures = Kx, Ex.unicode = "2b", Ex.svgPathData = rx, Ex.aliases = Kx
+   },
+   10388: (xx, Ex) => {
+     var Hx = "snowflake",
+       Kx = [10052, 10054],
+       rx = "f2dc",
+       vx = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     Ex.d = {
+       prefix: "fas",
+ ... (123 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L4)

```diff
-   43475: (ff, tf, If) => {
+   11474: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Sx,
+       f: () => jx,
+       i: () => Yx,
+       k: () => Zx,
+       l: () => Px,
+       m: () => hx
+     });
+     Hx(76);
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(759),
+       Bx = Hx(3066),
+       ox = Hx(1391),
+       fx = Hx(4617),
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L6` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L24) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L6)

```diff
-       return void 0 === ff ? void 0 : [ff[0], ff[1], ff[2]]
+       return (0, cx.x)(xx, vx.k, cx.f, cx.h, cx.i)
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L10-L343` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L28-L29) · [Before (L10-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L10-L343)

```diff
-       const tf = ff.particles;
-       return {
-         opts: {
-           texture: tf.texture,
-           capacity: tf.capacity,
-           minLifeTime: tf.minLifeTime,
-           maxLifeTime: tf.maxLifeTime,
-           minSize: tf.minSize,
-           maxSize: tf.maxSize,
-           minEmitPower: tf.minEmitPower,
-           maxEmitPower: tf.maxEmitPower,
-           emitRate: tf.emitRate,
-           gravity: bf(tf.gravity),
-           dir1: bf(tf.dir1),
-           dir2: bf(tf.dir2),
-           colorGradients: tf.colorGradients,
- ... (318 more removed lines; see GitHub link above)
+       const Ex = [];
+       for (let Kx = 0; Kx < vx.k; Kx++) {
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L345-L400` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L31) · [Before (L345-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L345-L400)

```diff
-         const {
-           feet: If,
-           heading: bf,
-           tuning: ef
-         } = ff, Lf = Math.min(Math.max(ff.dt, 0), .1), {
-           pose: nf,
-           uo: Ef,
-           target: af
-         } = this;
-         if (this.started && Lf > 0) {
-           const ff = Math.hypot(If[0] - this.lastFeet[0], If[1] - this.lastFeet[1], If[2] - this.lastFeet[2]);
-           this.speed += (ff / Lf - this.speed) * Math.min(Lf / .15, 1)
-         }
-         this.lastFeet[0] = If[0], this.lastFeet[1] = If[1], this.lastFeet[2] = If[2];
-         const sf = this.speed > .3;
-         this.stillS = sf ? 0 : this.stillS + Lf;
- ... (40 more removed lines; see GitHub link above)
+         Ex.push(null !== (Hx = xx[Kx]) && void 0 !== Hx ? Hx : null)
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L404-L405` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L36-L37) · [Before (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L404-L405)

```diff
-     function df(ff, tf) {
-       return ff.bobAmplitude * Math.sin(2 * Math.PI * ff.bobHz * tf)
+     function Px(xx) {
+       return xx.findIndex((xx => null !== xx))
```

#### 6. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L408-L416` → after: `L40-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L40-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L40-L52) · [Before (L408-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L408-L416)

```diff
-     function sf(ff, tf) {
-       let If = Lf.h;
-       for (const Lf of Ef) {
-         const Ef = ff[Lf];
-         if (void 0 === Ef) continue;
-         const af = (0, bf.c)(nf[Lf], Ef);
-         void 0 !== af && af > If && !Df((0, bf.c)(ef.e[Lf], Ef), tf) && (If = af)
-       }
-       return (If - Lf.h) / 64
+     function Zx(xx) {
+       let {
+         closed: Ex,
+         closedDrawing: Hx,
+         closedHighlight: Kx,
+         pad: vx = !1
+       } = xx;
+       return rx()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: vx,
+         EmoteWheelOverlayClosed: Ex,
+         EmoteWheelOverlayClosedDrawing: Ex && Hx,
+         EmoteWheelOverlayClosedHighlight: Ex && Kx
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L419-L424` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L55-L58) · [Before (L419-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L419-L424)

```diff
-     function Df(ff, tf) {
-       var If;
-       const bf = null !== (If = null === ff || void 0 === ff ? void 0 : ff.attachments) && void 0 !== If ? If : [];
-       return bf.length > 0 && bf.every((ff => {
-         var If, bf;
-         return null !== (If = null === (bf = ff.hideOnArmourPartsEquip) || void 0 === bf ? void 0 : bf.some(tf)) && void 0 !== If && If
+     function jx(xx) {
+       return xx.flatMap((xx => {
+         const Ex = null !== xx ? (0, fx.f)("emote", xx) : null;
+         return null !== Ex ? [Ex] : []
```

#### 8. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L428-L430` → after: `L62-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L62-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L62-L130) · [Before (L428-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L428-L430)

```diff
-     function zf(ff, tf, If, bf, ef) {
-       const [Lf, nf, Ef] = If;
-       ff[0] = tf[0] + Lf * ef + Ef * bf, ff[1] = tf[1] + nf, ff[2] = tf[2] - Lf * bf + Ef * ef
+     function Yx(xx, Ex, Hx) {
+       const Kx = null !== Ex ? xx[Ex] : null;
+       return null !== Kx ? (0, Bx.i)(Kx).displayName : Hx("emotes:pickEmote")
+     }
+ 
+     function Sx(xx) {
+       let {
+         slots: Ex,
+         highlightedSlotIdx: Hx,
+         centreLabel: Kx,
+         onSelect: hx
+       } = xx;
+       const {
+         t: Px
+       } = (0, ox.J)();
+       return (0, Tx.jsxs)("div", {
+ ... (53 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L433` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L133) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L433)

```diff
-   42257: (ff, tf, If) => {
+   11469: (xx, Ex, Hx) => {
```

#### 10. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L435-L436` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L135-L137) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L435-L436)

```diff
-       b: () => ef,
-       c: () => nf
+       c: () => Dx,
+       d: () => Qx,
+       f: () => nx
```

#### 11. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L438-L440` → after: `L139-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L139-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L139-L161) · [Before (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L438-L440)

```diff
-     var bf = If(6993);
-     const ef = "particle-",
-       Lf = new Set(bf.b);
+     var Kx = Hx(76),
+       rx = Hx(6404),
+       vx = Hx(1326),
+       Bx = Hx(1766),
+       ox = Hx(30),
+       fx = Hx(5884),
+       cx = Hx(3066),
+       Tx = Hx(759),
+       px = Hx(2437),
+       hx = Hx(2487),
+       Px = Hx(1391),
+       Zx = Hx(25),
+       jx = Hx(1987),
+       Yx = Hx(11474),
+       Sx = Hx(11486),
+       dx = Hx(11483),
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L442-L443` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L163-L164) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L442-L443)

```diff
-     function nf(ff) {
-       return Lf.has(ff)
+     function Qx() {
+       return null !== bx
```

#### 13. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L446` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L327) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L446)

```diff
-   11342: (ff, tf, If) => {
+   11421: (xx, Ex, Hx) => {
```

#### 14. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L449-L450` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L330) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L449-L450)

```diff
-       f: () => af,
-       j: () => Ef
+       f: () => vx
```

#### 15. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L452-L462` → after: `L332-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L332-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L332-L335) · [Before (L452-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L452-L462)

```diff
-     If(28);
-     var bf = If(2408),
-       ef = If(1720),
-       Lf = If(1708);
-     const nf = ff => {
-         var tf, If;
-         return (0, Lf.i)() && null !== (tf = null === (If = (0, ef.d)()) || void 0 === If ? void 0 : If.getGlyphForNoaAction(ff)) && void 0 !== tf ? tf : null
-       },
-       Ef = "controllerGlyph:",
-       af = ff => ff.startsWith(Ef);
-     Lf.c, bf.i, bf.e
+     var Kx = Hx(2413);
+     const rx = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       vx = xx => "string" === typeof xx.icon && "" !== xx.icon && "string" === typeof xx.keycode && rx.test(xx.keycode),
+       Bx = xx => "Space" === xx ? "_" : Kx.j[xx]
```

#### 16. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L464-L466` → after: `L337-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L337-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L337-L339) · [Before (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L464-L466)

```diff
-   43457: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       openCharacterPreview: () => jt
+   11486: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => rx
```

#### 17. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L468-L489` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L341) · [Before (L468-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L468-L489)

```diff
-     var bf = If(42509),
-       ef = If(3082),
-       Lf = If(716),
-       nf = If(40228),
-       Ef = If(3025),
-       af = If(40236),
-       df = If(41153),
-       sf = If(41432),
-       Df = If(42449),
-       zf = If(41730),
-       uf = If(41605),
-       Xf = If(41721),
-       of = If(41610),
-       Cf = If(43402),
-       wf = If(42467),
-       Uf = If(43367),
- ... (6 more removed lines; see GitHub link above)
+     var Kx = Hx(25);
```

#### 18. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L492-L523` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L344) · [Before (L492-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L492-L523)

```diff
-       return Promise.all([If.e(300), If.e(362), If.e(0)]).then((() => If(63992)))
-     }
-     var Of = If(42592),
-       kf = If(43465),
-       Kf = If(43475),
-       lf = If(42914);
-     var Bf = If(5463),
-       Qf = If(42791);
-     const Yf = [0, 1, 0];
-     class Af {
-       constructor(ff) {
-         this.node = ff, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
-         for (const tf of ff.getChildTransformNodes()) this.nodesByName.set(tf.name, tf), this.rests.set(tf.name, (0, Qf.g)(tf))
-       }
-       play(ff, tf) {
-         const If = this.clip(ff);
- ... (16 more removed lines; see GitHub link above)
+       return !Kx.d.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 19. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L526-L591` → after: `L369-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L369-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L369-L382) · [Before (L526-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L526-L591)

```diff
-     function Sf(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return new zf.n(ff[0] * tf, ff[1] * tf, ff[2] * tf)
-     }
-     class Vf {
-       constructor(ff, tf) {
-         this.ED = ff, this.scale = tf, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
-       }
-       async setPet(ff) {
-         var tf;
-         this.petName = ff, null === (tf = this.shownPet) || void 0 === tf || tf.node.XT(!1), this.shownPet = null;
-         const If = (0, Of.f)(ff);
-         if (!If) return;
-         let bf;
-         try {
-           bf = await this.petNode(If.model)
- ... (50 more removed lines; see GitHub link above)
+     function Zx(xx, Ex) {
+       let {
+         lowPriority: Hx = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Kx = xx.map((xx => {
+         const Ex = new Image;
+         return Hx && (Ex.fetchPriority = "low"), Ex.src = xx, Ex.decode().catch((() => {}))
+       }));
+       return new Promise((xx => {
+         const Hx = setTimeout((() => {
+           xx("timed out")
+         }), Ex);
+         Promise.all(Kx).then((() => {
+           clearTimeout(Hx), xx("decoded")
```

#### 20. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L593-L641` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L384) · [Before (L593-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L593-L641)

```diff
-       }
-       writePose(ff) {
-         var tf;
-         if (!this.shownPet) return;
-         const If = (0, Of.f)(this.petName),
-           {
-             scale: bf
-           } = this;
-         if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, If);
-         const [ef, Lf, nf] = If.followOffset, {
-           node: Ef
-         } = this.shownPet;
-         Ef.position.set(ef * bf, (Lf + (0, kf.g)(If, ff) - 1) * bf, nf * bf), Ef.rotation.y = If.yawOffset, Ef.ps.YM(If.scale * bf), null !== (tf = If.clips) && void 0 !== tf && tf.fly && this.shownPet.play(If.clips.fly, ff)
-       }
-       isolatePet() {
-         this.petIsolated = !0
- ... (33 more removed lines; see GitHub link above)
+       }))
```

#### 21. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L648-L659` → after: `L388-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L388-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L388-L395) · [Before (L648-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L648-L659)

```diff
-       const tf = [],
-         If = [],
-         bf = [],
-         ef = [],
-         Lf = void 0 !== ff.width ? ff.width : void 0 !== ff.size ? ff.size : 1,
-         nf = void 0 !== ff.height ? ff.height : void 0 !== ff.size ? ff.size : 1,
-         Ef = 0 === ff.sideOrientation ? 0 : ff.sideOrientation || Rf.e.DEFAULTSIDE,
-         af = Lf / 2,
-         df = nf / 2;
-       If.push(-af, -df, 0), bf.push(0, 0, -1), ef.push(0, Pf.e ? 1 : 0), If.push(af, -df, 0), bf.push(0, 0, -1), ef.push(1, Pf.e ? 1 : 0), If.push(af, df, 0), bf.push(0, 0, -1), ef.push(1, Pf.e ? 0 : 1), If.push(-af, df, 0), bf.push(0, 0, -1), ef.push(0, Pf.e ? 0 : 1), tf.push(0) … [truncated]
-       const sf = new Rf.e;
-       return sf.indices = tf, sf.positions = If, sf.normals = bf, sf.uvs = ef, sf
+       let Ex = 0,
+         Hx = 0;
+       const Kx = () => {
+         Ex++, Ex > hx ? xx() : Hx = requestAnimationFrame(Kx)
+       };
+       return Hx = requestAnimationFrame(Kx), () => {
+         cancelAnimationFrame(Hx)
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L663-L769` → after: `L399-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L399-L406) · [Before (L663-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L663-L769)

```diff
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const bf = new jf.d(ff, If);
-       tf.sideOrientation = jf.d._GetDefaultSideOrientation(tf.sideOrientation), bf._originalBuilderSideOrientation = tf.sideOrientation;
-       return yf(tf).applyToMesh(bf, tf.updatable), tf.sourcePlane && (bf.translate(tf.sourcePlane.normal, -tf.sourcePlane.d), bf.setDirection(tf.sourcePlane.normal.scale(-1))), bf
-     }
-     let hf = !1;
-     hf || (hf = !0, Rf.e.CreatePlane = yf, jf.d.CreatePlane = (ff, tf, If, bf, ef) => mf(ff, {
-       size: tf,
-       width: tf,
-       height: tf,
-       sideOrientation: ef,
-       updatable: bf
-     }, If));
-     var vf = If(43440),
-       Nf = If(43428),
- ... (91 more removed lines; see GitHub link above)
+       let Ex = () => {};
+       const Hx = () => {
+         Ex = (0, cx.e)((Ex => {
+           Ex.timeRemaining() < Px ? Hx() : xx()
+         }))
+       };
+       return Hx(), () => {
+         Ex()
```

#### 23. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L772-L790` → after: `L409-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L409-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L409-L421) · [Before (L772-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L772-L790)

```diff
-     var Hf = If(43348);
-     const ft = (tt = 4, It = Hf.m, tt / (8 * It));
-     var tt, It;
-     class bt {
-       constructor(ff, tf) {
-         this.animator = ff, this.attachments = tf, this.walk = null, this.cycle = 0, this.shown = !1
-       }
-       set(ff) {
-         ff !== this.walk && (this.release(), this.walk = ff, this.cycle = 0)
-       }
-       write(ff) {
-         const {
-           walk: tf,
-           animator: If
-         } = this;
-         null !== tf && (If.isAnimationPlaying(af.g.Emote) ? this.release() : (this.cycle = (this.cycle + ff * ft) % 1, tf.bodyPose(If).apply(If, tf.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(tf, this.cycle, 1), this.shown = !0))
- ... (3 more removed lines; see GitHub link above)
+ 
+     function Sx(xx, Ex) {
+       let Hx = () => {},
+         Kx = null;
+       const rx = () => {
+         Hx = xx((() => {
+           const xx = (0, Tx.e)();
+           null !== xx ? (Kx = xx, Ex(xx)) : Hx = (0, Tx.o)(rx)
+         }))
+       };
+       return rx(), () => {
+         var xx;
+         Hx(), null === (xx = Kx) || void 0 === xx || xx()
```

#### 24. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L812-L821` → after: `L426-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L426-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L426-L437) · [Before (L812-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L812-L821)

```diff
-       if (!zt) return;
-       const nf = (0, ef.i)();
-       if (nf.rV(!1), bf.c.Player.meshApi.updatePlayerCosmetic(nf.Iy, ot, ff, tf, !0), rt.wear(ff, tf), "cape" === ff)
-         if (tf === Lf.h) ut.XT(!1);
-         else {
-           ut.XT(!0);
-           ut.material.diffuseTexture = new Cf.c(If(43489)(`./cape_${tf}.png`), ut.pW(), {
-             invertY: !1,
-             samplingMode: Cf.c.NEAREST_NEAREST_MIPLINEAR
-           })
+       return Sx((Ex => function(xx, Ex) {
+         let Hx, Kx = !1,
+           rx = () => {};
+         const vx = () => {
+           if (Kx) return;
+           const Bx = xx.pollMsUntilIdle();
+           Bx > 0 ? Hx = setTimeout(vx, Bx) : rx = (0, cx.e)((Hx => {
+             Kx || (Hx.timeRemaining() < Px || xx.pollMsUntilIdle() > 0 ? vx() : Ex())
+           }))
+         };
+         return vx(), () => {
+           Kx = !0, clearTimeout(Hx), rx()
```

#### 25. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L823` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L439) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L823)

```diff
-       "walk" !== ff ? "pet" === ff ? Bt.pet = Ut.setPet(tf) : "aura" === ff ? Bt.aura = Ut.setAura(tf) : Bt[ff] = wt.update(ff, tf) : Ot.set((0, et.b)(tf))
+       }(xx, Ex)), Ex)
```

#### 26. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L827-L850` → after: `L443-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L443-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L443-L472) · [Before (L827-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L827-L850)

```diff
-       const [If, bf] = (0, Et.f)(ff, tf, window.devicePixelRatio);
-       ct.setSize(Math.max(If, Math.floor(ff)), Math.max(bf, Math.floor(tf)))
-     }
-     let At = 0;
-     class St {
-       constructor(ff, tf) {
-         var If;
-         this.framing = tf, this.ready = Tt, this.dev = {
-           canvas: () => Kt,
-           captureFrame: ff => (0, dt.e)((() => this.closed ? null : Kt), (ff => {
-             const tf = Dt.onAfterRenderObservable.addOnce(ff);
-             return () => {
-               Dt.onAfterRenderObservable.remove(tf)
-             }
-           }), ff),
-           isolateHead(ff) {
- ... (8 more removed lines; see GitHub link above)
+       let {
+         drawsOnShow: Hx = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const cx = (0, rx.j)(),
+         [Tx, px] = (0, Kx.useState)((() => cx.shown || !Hx && Bx.d.get("isAppSkipped")));
+       return (0, Kx.useEffect)((() => {
+         if (Tx) return;
+         let Kx, rx = !1,
+           hx = () => {},
+           Px = performance.now(),
+           Zx = () => {},
+           Yx = !Hx,
+           Sx = null,
+           Gx = null,
+           ux = () => {};
+         const ax = () => {
+ ... (14 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L852` → after: `L474-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L474-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L474-L480) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L852)

```diff
-             Xt.setPosition(ot, 0, -12, 0), Jt.set(null), Qt("pet", "pet_none"), Qt("aura", "aura_none"), Qt("walk", "walk_none")
+           }));
+         return Yx && Bx.d.get("isAppSkipped") && Rx("cut short by a full-screen prompt"), rx || Ex({
+           over: () => rx,
+           afterFrames: xx => {
+             hx = jx((() => {
+               rx || xx()
+             }))
```

#### 28. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L854-L855` → after: `L482-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L482-L488) · [Before (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L854-L855)

```diff
-           fitOutfit: ff => {
-             rt.setFits(ff && "player" === this.framing)
+           whenShown: xx => {
+             const Ex = () => {
+               rx || (Yx = !0, Px = performance.now(), xx())
+             };
+             Zx = cx.whenShown((() => {
+               Bx.d.get("isAppSkipped") ? Sx = Ex : Ex()
+             }))
```

#### 29. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L857-L897` → after: `L490-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L490-L492) · [Before (L857-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L857-L897)

```diff
-           isolatePet() {
-             const ff = Xt.getNodeNames(ot).length;
-             for (let tf = 0; tf < ff; tf++) Xt.setNodeEnabled(ot, tf, !1);
-             ut.XT(!1), Qt("aura", "aura_none"), Jt.set(null), Ut.isolatePet()
-           }
-         }, this.closed = !1, this.resetCamera(), null === (If = Jt) || void 0 === If || If.set(null);
-         const bf = ff.getBoundingClientRect();
-         Yt(bf.width, bf.height), At++, ct.stopRenderLoop(), ct.runRenderLoop((() => {
-           var ff, tf, If, bf, ef;
-           const Lf = ct.getDeltaTime();
-           null === (ff = Ot) || void 0 === ff || ff.write(Lf), null === (tf = Ct) || void 0 === tf || tf.render(Lf);
-           const nf = performance.now() / 1e3;
-           null === (If = wt) || void 0 === If || If.writePoses(nf), null === (bf = Ut) || void 0 === bf || bf.writePose(nf), null === (ef = Jt) || void 0 === ef || ef.update(st, rt.rise), Dt.render()
-         }))
-       }
-       isReady() {
- ... (25 more removed lines; see GitHub link above)
+           whenIdle: xx => {
+             ux = dx(Gx ??= (0, fx.b)(), (Ex => {
+               rx ? Ex() : xx(Ex)
```

#### 30. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L899` → after: `L494-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L494-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L494-L502) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L899)

```diff
-           })), await lt())
+           },
+           after: (xx, Ex) => {
+             Kx = setTimeout((() => {
+               rx || Ex()
+             }), xx)
+           },
+           finish: Rx
+         }), () => {
+           rx = !0, clearTimeout(Kx), hx(), ax(), tx(), Zx(), vx.l.unsubscribe(Ax)
```

#### 31. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L901-L914` → after: `L504-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L504-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L504-L526) · [Before (L901-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L901-L914)

```diff
-         Bt[ff] && (await Bt[ff], await lt()), await Dt.whenReadyAsync(), await new Promise((ff => {
-           Dt.onAfterRenderObservable.addOnce((() => {
-             ff()
-           }))
-         }))
-       }
-       setOrbit(ff) {
-         Vt(ff)
-       }
-       resetCamera() {
-         st.inertialAlphaOffset = 0, st.inertialBetaOffset = 0, st.inertialRadiusOffset = 0, rt.setFits("player" === this.framing), Vt(nt.e[this.framing])
-       }
-       resize(ff, tf) {
-         Yt(ff, tf)
+       }), []), !Tx
+     }
+   },
+   11540: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => cx,
+       e: () => Tx,
+       i: () => hx,
+       l: () => fx,
+       m: () => ox,
+       o: () => px
+     });
+     const Kx = new Set;
+     let rx = 0,
+       vx = null;
+     const Bx = new Set;
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L916-L918` → after: `L528-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L528-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L528-L545) · [Before (L916-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L916-L918)

```diff
-       close() {
-         var ff;
-         this.closed || (this.closed = !0, At--, 0 === At && (ct.stopRenderLoop(), null === (ff = Jt) || void 0 === ff || ff.set(null)))
+     }
+ 
+     function fx(xx) {
+       return Kx.has(xx)
+     }
+ 
+     function cx(xx) {
+       return `chat effect ${xx}`
+     }
+ 
+     function Tx() {
+       if (null !== vx) return null;
+       const xx = Symbol("prewarm look");
+       return vx = xx, () => {
+         if (vx === xx) {
+           vx = null;
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L923-L931` → after: `L550-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L550-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L550-L619) · [Before (L923-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L923-L931)

```diff
-       let {
-         yaw: tf,
-         pitch: If,
-         radius: bf,
-         target: ef
-       } = ff;
-       rt.orbit((() => {
-         st.alpha = tf, st.beta = If, bf && (st.radius = bf), ef && st.target.set(ef[0], ef[1], ef[2])
-       }))
+       const Ex = () => {
+         xx()
+       };
+       return Bx.add(Ex), () => {
+         Bx.delete(Ex)
+       }
+     }
+ 
+     function hx() {
+       Kx.clear(), rx++
+     }
+   },
+   11483: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       C: () => Tx,
+       F: () => hx,
+ ... (54 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L935-L959` → after: `L623-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L623-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L623-L690) · [Before (L935-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L935-L959)

```diff
-       return ff.appendChild(Kt), ct || function() {
-         ct = new df.d(Kt, !0, {
-           preserveDrawingBuffer: !0
-         });
-         const ff = (0, ef.i)();
-         ct.Kx = ff.Hs.engine.Kx, Dt = new sf.d(ct), Dt.clearColor = new Xf.g(0, 0, 0, 0), Dt.ambientColor = new Xf.e(1, 1, 1), st = new Df.b("Lz", 0, 0, 1, zf.n.Zero(), Dt), st.attachControl(Kt, !0), st.panningSensibility = 0, rt = new Ff(st, kt, nt.e.player.pitch), Tt = (0, bf.m … [truncated]
-           zt = tf.meshApi, ut = tf.capeMesh, Xt = ff.Hs.Cx, ot = (0, bf.g)("Player", kt, !0, !0), Xt.setPosition(ot, 0, -kt, 0);
-           const If = Xt.getNamedNode(ot, "BodyMesh");
-           Xt.attachTransformNode(ut, ot, If), Xt.set(ot, "aOpacity", 1), Xt.Fq(ot, "aOpacity", 1), wt = new Uf.b(Dt, Xt, ot), Ut = new Vf(Dt, kt), Jt = new Wf(Dt, kt), Ct = new wf.b, Ct.FD = ff, Ct.thinInstMgr = Xt, Ct.Ix = ot, Ct.vx = Xt.Ey(ot, 0), Ct.modelLifeformType = "Player … [truncated]
-           const ef = ut.FW().boundingBox;
-           ut.position.y = ((24 - ef.maximum.y + ef.minimum.y) / 2 - 1 / 32) / kt, ut.position.z = -1 / kt, ut.rotationQuaternion = null;
-           const Lf = Math.PI / 18,
-             nf = ef.maximum.y / kt;
-           ut.rotation.x = Lf;
-           const Ef = Math.cos(Lf),
-             af = Math.sin(Lf);
- ... (9 more removed lines; see GitHub link above)
+       const [Hx, Tx] = (0, Kx.useState)(!1), [Zx, jx] = (0, Kx.useState)(!1), [Yx, Sx] = (0, Kx.useState)(null), [dx, Gx] = (0, Kx.useState)(0), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)(xx);
+       ax.current = xx;
+       const Rx = (0, Kx.useRef)(Ex);
+       Rx.current = Ex;
+       const tx = (0, Kx.useCallback)((() => {
+         const xx = ux.current;
+         null !== xx && (xx(), Gx((xx => xx + 1))), Tx(!0)
+       }), []);
+       return (0, Kx.useEffect)((() => {
+         const xx = Px();
+         if ("off" === xx) return void(0, cx.d)();
+         const Ex = "nearZero" === xx,
+           Hx = (0, vx.b)(),
+           Kx = performance.now();
+         let Zx, Yx = !1,
+           dx = () => {},
+ ... (52 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L962` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L693) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L962)

```diff
-   37291: (ff, tf, If) => {
+   11565: (xx, Ex, Hx) => {
```

#### 36. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L964` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L695) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L964)

```diff
-       e: () => Lf
+       d: () => Bx
```

#### 37. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L966` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L697-L699) · [Before (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L966)

```diff
-     var bf = If(1494);
+     var Kx = Hx(76),
+       rx = Hx(11451),
+       vx = Hx(4028);
```

#### 38. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L969-L970` → after: `L702-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L702-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L702-L706) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L969-L970)

```diff
-       var ff, tf;
-       return null !== (ff = null === (tf = screen.orientation) || void 0 === tf ? void 0 : tf.type) && void 0 !== ff ? ff : innerWidth > innerHeight ? "landscape" : "portrait"
+       const xx = (0, vx.l)("shopInfo"),
+         [, Ex] = (0, Kx.useState)((() => (0, rx.e)(xx)));
+       return (0, vx.i)("shopInfo", (xx => {
+         Ex((0, rx.e)(xx))
+       })), !(0, rx.e)(xx)
```

#### 39. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L972-L975` → after: `L708-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L708-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L708-L732) · [Before (L972-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L972-L975)

```diff
-     const Lf = new class {
-       constructor() {
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
+   },
+   11415: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       d: () => Bx,
+       g: () => ox,
+       h: () => rx
+     });
+     var Kx = Hx(11421);
+     const rx = xx => {
+         const Ex = [];
+         xx.holdingGun && Ex.push({
+           kind: "reload"
+         }), xx.touchscreenActionButton && Ex.push({
+           kind: "touchButton",
+           label: xx.touchscreenActionButton
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L978-L979` → after: `L782-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L782-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L782-L831) · [Before (L978-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L978-L979)

```diff
-       isHeld() {
-         return this.holding && ef() !== this.heldOrientation && (this.holding = !1), this.holding
+   },
+   11428: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => vx,
+       e: () => Kx,
+       f: () => rx,
+       h: () => ox,
+       i: () => fx,
+       k: () => cx,
+       l: () => Bx
+     });
+     const Kx = "controllerActionHintChanged",
+       rx = "controllerActionWheelHintChanged",
+       vx = "controllerOpenChat",
+       Bx = "controllerSneakToggledChanged",
+       ox = "controllerAttackLatchedChanged",
+ ... (34 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L981-L984` → after: `L833-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L833-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L833-L867) · [Before (L981-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L981-L984)

```diff
-       hold() {
-         this.heldOrientation = ef(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, bf.mw)(new Error("Game view size held for 60 s"))
-         }), 6e4)
+   },
+   11342: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       g: () => ox,
+       j: () => fx,
+       k: () => Bx,
+       o: () => vx,
+       r: () => Tx,
+       u: () => px
+     });
+     let Kx = null;
+     const rx = new Set,
+       vx = xx => (Kx = xx, () => {
+         if (Kx === xx) {
+           Kx = null;
+ ... (19 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L986-L993` → after: `L869-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L869-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L869-L892) · [Before (L986-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L986-L993)

```diff
-       release() {
-         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
-           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
-           else {
-             this.holding = !1;
-             for (const ff of this.resizers) ff()
-           }
-         }), 1e3)
+   },
+   11352: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       d: () => Bx
+     });
+     var Kx = Hx(76);
+     const rx = new WeakMap,
+       vx = xx => {
+         var Ex, Hx;
+         return null !== (Ex = null === (Hx = rx.get(xx)) || void 0 === Hx ? void 0 : Hx.current) && void 0 !== Ex ? Ex : null
+       },
+       Bx = (xx, Ex) => {
+         const Hx = (0, Kx.useRef)(Ex);
+         Hx.current = Ex;
+         const vx = (0, Kx.useRef)(null);
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L995-L1000` → after: `L894-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L894-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L894-L1010) · [Before (L995-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L995-L1000)

```diff
-       heldSizer(ff) {
-         let tf = !1;
-         return () => {
-           if (tf && this.isHeld()) return null;
-           const If = ff();
-           return tf ||= null !== If, If
+   },
+   11554: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx,
+       g: () => fx,
+       i: () => ox
+     });
+     Hx(30);
+     var Kx = Hx(2433),
+       rx = Hx(1729),
+       vx = Hx(1722);
+     const Bx = xx => {
+         var Ex, Hx;
+         return (0, vx.k)() && null !== (Ex = null === (Hx = (0, rx.g)()) || void 0 === Hx ? void 0 : Hx.getGlyphForNoaAction(xx)) && void 0 !== Ex ? Ex : null
+       },
+       ox = "controllerGlyph:",
+ ... (101 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1003-L1005` → after: `L1013-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1013-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1013-L1026) · [Before (L1003-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1003-L1005)

```diff
-       onRelease(ff) {
-         return this.resizers.add(ff), () => {
-           this.resizers.delete(ff)
+   },
+   11376: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => vx,
+       f: () => rx
+     });
+     let Kx = null;
+     const rx = function(xx) {
+         const Ex = {
+           cycle: xx,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Kx = Ex, () => {
+           Kx === Ex && (Kx = null)
```

#### 45. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1010-L1019` → after: `L1034-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1034-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1034-L1055) · [Before (L1010-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1010-L1019)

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
+   11499: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => rx,
+       d: () => Bx,
+       f: () => vx,
+       h: () => Kx,
+       j: () => ox,
+       m: () => cx,
+       o: () => Tx
+     });
+     const Kx = "controllerActionWheelOpen",
+       rx = "controllerActionWheelAim",
+       vx = "controllerActionWheelCommit",
+       Bx = "controllerActionWheelClose",
+       ox = "controllerActionWheelPick";
+     let fx = !1;
+ ... (6 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1023` → after: `L1059-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1059-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1059-L1064) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1023)

```diff
-     })
+     });
+     let Kx = 0;
+     const rx = () => {
+         Kx++
+       },
+       vx = () => Kx
```

#### 47. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1025-L1043` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1066) · [Before (L1025-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1025-L1043)

```diff
-   43483: (ff, tf, If) => {
-     function bf(ff, tf, If) {
-       return new Promise((bf => {
-         const ef = setTimeout((() => {
-             Lf(), bf(null)
-           }), If),
-           Lf = tf((() => {
-             clearTimeout(ef);
-             const tf = ff();
-             bf(null === tf ? null : function(ff) {
-               if (0 === ff.width || 0 === ff.height) return null;
-               const tf = document.createElement("canvas");
-               tf.width = ff.width, tf.height = ff.height;
-               const If = tf.getContext("2d");
-               return If ? (If.drawImage(ff, 0, 0), tf) : null
-             }(tf))
- ... (3 more removed lines; see GitHub link above)
+   11370: (xx, Ex, Hx) => {
```

#### 48. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1045-L1046` → after: `L1068-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1068-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1068-L1083) · [Before (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1045-L1046)

```diff
-       e: () => bf
-     })
+       b: () => fx,
+       d: () => rx,
+       g: () => Bx,
+       i: () => vx,
+       k: () => Kx,
+       n: () => cx
+     });
+     const Kx = "controllerQuickChatWheelOpen",
+       rx = "controllerQuickChatWheelAim",
+       vx = "controllerQuickChatWheelCommit",
+       Bx = "controllerQuickChatWheelClose";
+     let ox = !1;
+     const fx = () => ox,
+       cx = xx => {
+         ox = xx
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1048` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1085) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1048)

```diff
-   39589: (ff, tf, If) => {
+   11524: (xx, Ex, Hx) => {
```

#### 50. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1050-L1051` → after: `L1087-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1087-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1087-L1092) · [Before (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1050-L1051)

```diff
-       c: () => bf,
-       f: () => Lf
+       d: () => jx,
+       h: () => hx,
+       l: () => Px,
+       o: () => Zx,
+       s: () => px,
+       u: () => Tx
```

#### 51. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1053-L1054` → after: `L1094-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1094-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1094-L1099) · [Before (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1053-L1054)

```diff
-     const bf = 4e5,
-       ef = 2;
+     var Kx = Hx(30),
+       rx = Hx(11533),
+       vx = Hx(2888);
+     const Bx = 40;
+     let ox = !1,
+       fx = 0;
```

#### 52. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1064` → after: `L1102-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1102-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1102-L1105) · [Before (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1064)

```diff
-       return If(39714)
+       let xx = 0;
+       return Ex => {
+         xx >= Bx || (xx++, (0, vx.m)("frame", `${Ex} at ${(0,rx.c)(performance.now())} ms${xx===Bx?" (last of these lines)":""}`))
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1068` → after: `L1109-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1109-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1109-L1136) · [Before (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1068)

```diff
-       return If(39723)
+       if (fx = 0, ox) return;
+       ox = !0;
+       const xx = cx();
+       Kx.l.subscribe("cameraZoomSet", (Ex => {
+         0 === fx && Ex > 0 ? xx(`zoom left first person (to ${Ex.toFixed(1)})`) : fx > 0 && 0 === Ex && xx("zoom back to first person"), fx = Ex
+       }));
+       const Ex = cx(),
+         Hx = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+       for (const [rx, vx] of Object.entries(Hx)) Kx.l.subscribe(rx, (() => {
+         Ex(`emote wheel asked for (${vx})`)
+       }))
+ ... (12 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1072` → after: `L1140-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1140-L1144) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1072)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(ff)
+       (0, vx.q)("frame") && (0, vx.m)("frame", `join wait prewarm off (${xx}), at ${(0,rx.c)(performance.now())} ms`)
+     }
+ 
+     function jx() {
+       (0, vx.q)("frame") && (0, vx.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,rx.c)(performance.now())} ms`)
```

#### 55. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1080-L1094` → after: `L1147-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1147-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1147-L1159) · [Before (L1080-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1080-L1094)

```diff
-   43489: (ff, tf, If) => {
-     var bf = {
-       "./cape_cow_cream.png": 30669,
-       "./cape_cow_normal.png": 30678,
-       "./cape_creator_level1.png": 30683,
-       "./cape_creator_level2.png": 30687,
-       "./cape_creator_level3.png": 30692,
-       "./cape_gift.png": 30700,
-       "./cape_none.png": 30708,
-       "./cape_pig.png": 30716,
-       "./cape_sheep.png": 30720,
-       "./cape_super.png": 30729,
-       "./cape_super_inverted.png": 30734,
-       "./cape_youtuber.png": 30742
-     };
+   11511: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => hx
+     });
+     var Kx = Hx(1513),
+       rx = Hx(2192),
+       vx = Hx(10838),
+       Bx = Hx(1740),
+       ox = Hx(10844);
+     const fx = 2e3,
+       cx = 300,
+       Tx = .25,
+       px = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];
```

#### 56. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1096-L1098` → after: `L1161-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1161-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1161-L1201) · [Before (L1096-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1096-L1098)

```diff
-     function ef(ff) {
-       var tf = Lf(ff);
-       return If(tf)
+     function hx() {
+       let xx = performance.now();
+       const Ex = new Set,
+         Hx = new Set,
+         hx = Kx => {
+           xx = performance.now(), Kx instanceof KeyboardEvent ? "keyup" === Kx.type ? ("Meta" === Kx.key && Ex.clear(), Ex.delete(Kx.code)) : Kx.metaKey || Ex.add(Kx.code) : "pointerdown" === Kx.type ? Hx.add(Kx.pointerId) : "pointerup" !== Kx.type && "pointercancel" !== Kx.type  … [truncated]
+         },
+         Px = () => {
+           Ex.clear(), Hx.clear()
+         };
+       for (const Kx of px) window.addEventListener(Kx, hx, {
+         capture: !0,
+         passive: !0
+       });
+       return window.addEventListener("blur", Px), {
+         pollMsUntilIdle: () => {
+ ... (25 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1102-L1104` → after: `L1213-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1213-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1213-L1220) · [Before (L1102-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1102-L1104)

```diff
-       if (!If.o(bf, ff)) {
-         var tf = new Error("Cannot find module '" + ff + "'");
-         throw tf.code = "MODULE_NOT_FOUND", tf
+       var Ex, Hx;
+       if ((0, rx.F)(xx)) return !0;
+       const Bx = null !== (Ex = null === (Hx = vx.siteUsedData[vx.siteUsed]) || void 0 === Hx ? void 0 : Hx.adConfig.showRewardedAds) && void 0 !== Ex && Ex;
+       for (const rx in xx) {
+         const Ex = xx[rx];
+         if (null !== Ex && void 0 !== Ex && Ex.items)
+           for (const xx in Ex.items)
+             if ((0, Kx.m)(Ex.items[xx], Bx)) return !1
```

#### 58. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1106` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1222) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1106)

```diff
-       return bf[ff]
+       return !0
```

#### 59. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1115-L1117` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/197.js#L1225) · [Before (L1115-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/197.js#L1115-L1117)

```diff
-   39723: (ff, tf, If) => {
-     ff.exports = If.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
-   }
+   11545: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4)

```diff
-   11391: (ff, tf, If) => {
+   11652: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L6)

```diff
-       d: () => ef,
+       b: () => cx,
+       f: () => fx,
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L8-L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L8-L9)

```diff
-       i: () => Ef,
-       k: () => af
+       j: () => Tx
```

#### 4. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L11-L13` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L11-L26) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L11-L13)

```diff
-     var bf = If(28);
-     const ef = "touchSprintChanged";
-     let Lf = !0;
+     var Kx = Hx(11622),
+       rx = Hx(4149);
+     const vx = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+       }, {
+         id: "bag",
+         key: ".TouchInventoryKey.BagKey",
+         x: "--touch-bag-onscreen-x",
+         y: "--touch-bag-onscreen-y",
+         on: null
+       }],
+       Bx = ".HotBarContainer.Touch .TouchInventoryKeys";
```

#### 5. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L15` → after: `L28-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L28-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L28-L217) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L15)

```diff
-     function nf() {
+     function ox(xx) {
+       return vx.find((Ex => xx.matches(Ex.key)))
+     }
+ 
+     function fx(xx) {
+       var Ex, Hx;
+       return null !== (Ex = null === (Hx = ox(xx)) || void 0 === Hx ? void 0 : Hx.id) && void 0 !== Ex ? Ex : null
+     }
+ 
+     function cx(xx) {
+       const Ex = xx.getBoundingClientRect(),
+         Hx = function(xx) {
+           var Ex;
+           const Hx = ox(xx),
+             Kx = null === (Ex = xx.parentElement) || void 0 === Ex ? void 0 : Ex.style;
+           return Hx && Kx ? {
+ ... (174 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L20` → after: `L222-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L222-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L222-L267) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L20)

```diff
-       ff !== Lf && (Lf = ff, bf.f.Os(ef, ff))
+       return function(xx) {
+         const Ex = [],
+           Hx = (xx, Kx) => {
+             const rx = xx.getBoundingClientRect();
+             if (rx.width > 0 && rx.height > 0) Ex.push(xx);
+             else if (Kx < 2)
+               for (const Ex of Array.from(xx.children)) Hx(Ex, Kx + 1)
+           };
+         for (const Kx of xx) Hx(Kx, 0);
+         return Ex
+       }(Px(xx).flatMap((xx => xx.classList.contains("AuraBarWrapper") ? [] : xx.classList.contains("BottomScreenStatBarList") ? Array.from(xx.children) : [xx]))).filter((xx => !xx.matches(Yx)))
+     }
+     const Yx = "[data-over-keys]",
+       Sx = 8;
+ 
+     function dx(xx, Ex, Hx) {
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L24` → after: `L271-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L271-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L271-L305) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L24)

```diff
-       return null !== ff && null !== tf && ff > tf
+       var Hx;
+       const Kx = null === (Hx = xx.querySelector(":scope > .AuraBarWrapper")) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect();
+       return (Kx && Kx.height > 0 ? Kx.top : Ex) - vx
+     }
+     const ax = ".BottomScreenMessage, [data-passing-over-row]";
+ 
+     function Rx(xx, Ex, Hx, Kx, rx) {
+       const vx = xx => xx.map((xx => xx.getBoundingClientRect())),
+         Bx = cx({
+           ...Hx,
+           obstacles: vx(Hx.obstacles.filter((xx => !xx.matches(ax))))
+         }),
+         ox = Ex.ownerDocument.defaultView,
+         fx = `${null===ox||void 0===ox?void 0:ox.innerWidth}x${null===ox||void 0===ox?void 0:ox.innerHeight}:${Kx}:${Math.round(Hx.rowTop)}`,
+         Tx = xx.get(Ex),
+         px = (null === Tx || void 0 === Tx ? void 0 : Tx.at) === fx ? (hx = Tx.rise, Px = Bx, null === hx ? Px : null === Px ? hx : Math.max(hx, Px)) : Bx;
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L27` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L308) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L27)

```diff
-   42988: (ff, tf, If) => {
+   11640: (xx, Ex, Hx) => {
```

#### 9. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L29` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L310) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L29)

```diff
-       b: () => Df,
+       d: () => Tx,
```

#### 10. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L32-L285` → after: `L313-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L313-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L313-L701) · [Before (L32-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L32-L285)

```diff
-     var bf = If(11860),
-       ef = If(11847),
-       Lf = If(452);
-     const nf = {
-       "Maple Door": {
-         positions: [{
-           block: "Maple Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Maple Door Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
- ... (238 more removed lines; see GitHub link above)
+     var Kx = Hx(11645),
+       rx = Hx(4149),
+       vx = Hx(11652);
+     const Bx = new WeakMap,
+       ox = new WeakMap,
+       fx = new WeakMap,
+       cx = 1.9,
+       Tx = "(orientation: portrait) and (max-width: 600px)";
+ 
+     function px(xx) {
+       hx(xx) && hx(xx)
+     }
+ 
+     function hx(xx) {
+       var Ex, Hx, px;
+       const hx = xx.documentElement,
+ ... (373 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L287-L288` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L703) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L287-L288)

```diff
-           y: 0,
-           z: 0
+           y: cx.top - xx.bottom
```

#### 12. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L290-L3574` → after: `L705-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L705-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L705-L722) · [Before (L290-L3574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L290-L3574)

```diff
-           block: "_Plum Door Top|meta|rot2|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Plum Door|meta|rot3|closed": {
-         positions: [{
-           block: "Plum Door|meta|rot3|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Plum Door Top|meta|rot3|closed",
-           x: 0,
-           y: 1,
- ... (3269 more removed lines; see GitHub link above)
+           x: 0,
+           y: cx.bottom - xx.top
+         }, {
+           x: cx.left - xx.right,
+           y: 0
+         }, {
+           x: cx.right - xx.left,
+           y: 0
+         }].sort(((xx, Ex) => Math.abs(xx.x) + Math.abs(xx.y) - (Math.abs(Ex.x) + Math.abs(Ex.y)))),
+         px = Ex => ({
+           left: xx.left + Ex.x,
+           top: xx.top + Ex.y,
+           right: xx.right + Ex.x,
+           bottom: xx.bottom + Ex.y
+         }),
+         hx = xx => {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3576-L3588` → after: `L724-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L724-L727) · [Before (L3576-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3576-L3588)

```diff
-         [`${ff} Banner|meta|rot4|top`]: {
-           positions: [{
-             block: `${ff} Banner|meta|rot4|top`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${ff} Banner Flag|meta|rot4|top`,
-             x: 0,
-             y: -1,
-             z: 0
-           }]
-         }
+         Px = null !== (Bx = null !== (ox = Tx.find((xx => hx(xx) && (xx => !vx.some((Ex => (0, Kx.h)(px(xx), Ex, 0))))(xx)))) && void 0 !== ox ? ox : Tx.find(hx)) && void 0 !== Bx ? Bx : Tx[0];
+       return {
+         x: Math.round(Px.x),
+         y: Math.round(Px.y)
```

#### 14. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3592-L3686` → after: `L731-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L731-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L731-L753) · [Before (L3592-L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3592-L3686)

```diff
-     function af(ff) {
-       const tf = (0, Lf.ac)(ff);
-       return {
-         [tf]: {
-           positions: [{
-             block: tf,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${tf} Top Left`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_${tf} Top Right`,
- ... (79 more removed lines; see GitHub link above)
+     function Tx(xx, Ex, Hx, vx) {
+       let Bx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rx.c;
+       if (!Ex || !(0, Kx.h)(xx, {
+           left: Ex.left - Bx,
+           top: Ex.top - Bx,
+           right: Ex.right + Bx,
+           bottom: Ex.bottom + Bx
+         }, 0)) return {
+         x: 0,
+         y: 0
+       };
+       const ox = (0, rx.M)(Math.floor(Ex.top - Bx - xx.bottom), vx, (Ex => ({
+         left: xx.left,
+         top: xx.top + Ex,
+         right: xx.right,
+         bottom: xx.bottom + Ex
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3690-L3765` → after: `L759-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L759-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L759-L768) · [Before (L3690-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3690-L3765)

```diff
-     function df(ff) {
-       const tf = `_${ff} Back`,
-         If = `_${ff} Dish`;
-       return {
-         [ff]: {
-           positions: [{
-             block: ff,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: tf,
-             x: 0,
-             y: 0,
-             z: -1
-           }, {
- ... (60 more removed lines; see GitHub link above)
+     function Px(xx, Ex) {
+       var Hx;
+       const Kx = `${Ex.x},${Ex.y}`;
+       if ((null !== (Hx = px.get(xx)) && void 0 !== Hx ? Hx : "0,0") !== Kx) {
+         px.set(xx, Kx);
+         for (const [Hx, rx] of [
+             [hx[0], 0 === Ex.x ? "" : `${Ex.x}px`],
+             [hx[1], 0 === Ex.y ? "" : `${Ex.y}px`],
+             [hx[2], "0,0" === Kx ? "" : "1"]
+           ]) "" === rx ? xx.style.removeProperty(Hx) : xx.style.setProperty(Hx, rx)
```

#### 16. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3770-L3795` → after: `L774-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L774-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L774-L778) · [Before (L3770-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3770-L3795)

```diff
-       const tf = `Small ${ff} Pod`;
-       return {
-         [tf]: {
-           positions: [{
-             block: tf,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_Small ${ff} Pod Mid`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_Small ${ff} Pod Top`,
-             x: 0,
- ... (10 more removed lines; see GitHub link above)
+       const {
+         classList: Ex,
+         style: Hx
+       } = xx, Kx = Ex.contains("Resting") || Ex.contains("AutorunHome");
+       return [Ex.contains("Resting"), Kx, Hx.display, Hx.width, Kx ? Hx.transform : "" !== Hx.transform].join("|")
```

#### 17. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3797-L3803` → after: `L780-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L780-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L780-L838) · [Before (L3797-L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3797-L3803)

```diff
-     const Df = {};
-     for (const zf in nf)
-       for (const {
-           block: ff,
-           x: tf,
-           y: If,
-           z: bf
+ 
+     function Yx(xx) {
+       var Ex;
+       const Hx = xx.documentElement.classList,
+         Kx = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
+         px = null === Kx || void 0 === Kx ? void 0 : Kx.closest(".BottomMiddleElements"),
+         hx = null !== px && void 0 !== px ? px : xx.querySelector(".BottomMiddleElements"),
+         jx = xx.defaultView,
+         Yx = (0, vx.j)(xx.documentElement, "shop"),
+         Sx = (0, rx.v)(Hx) && !Yx;
+       if (!Kx || !px || !jx || !Hx.contains("TouchHotbar") || Yx || !Sx && (!Hx.contains("TouchHotbarKeysAbove") || !0 !== (null === (Ex = jx.matchMedia) || void 0 === Ex ? void 0 : Ex.call(jx, Bx.d).matches)) || "hidden" === getComputedStyle(Kx).visibility) return void(hx && Px( … [truncated]
+         x: 0,
+         y: 0
+       }));
+       if (Kx.closest(".InventoryOpen") || xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
+       const dx = function(xx, Ex) {
+ ... (43 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3805-L3813` → after: `L840-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L840-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L840-L888) · [Before (L3805-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3805-L3813)

```diff
-         of nf[zf].positions) {
-         const Lf = {
-           mainMultiblock: zf,
-           compX: tf,
-           compY: If,
-           compZ: bf
-         };
-         Df[ff] = Lf, Df[ef.i[ff].id] = Lf
-       }
+         const px = parseFloat(Hx.style.width);
+         if (!(px > 0)) return null;
+         const hx = fx.left + .15 * Ex.innerWidth,
+           Px = fx.top + .5 * Ex.innerHeight;
+         return {
+           left: hx,
+           top: Px,
+           right: hx + px,
+           bottom: Px + px
+         }
+       }(xx, jx);
+       if ("hold" === dx) return;
+       Px(px, {
+         x: 0,
+         y: 0
+       });
+ ... (33 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3815` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L890) · [Before (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3815)

```diff
-   43147: (ff, tf, If) => {
+   11649: (xx, Ex, Hx) => {
```

#### 20. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3818` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L893-L894) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3818)

```diff
-       e: () => Ef
+       f: () => px,
+       i: () => jx
```

#### 21. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3820-L3829` → after: `L896-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L896-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L896-L902) · [Before (L3820-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3820-L3829)

```diff
-     var bf = If(11847),
-       ef = If(11888),
-       Lf = If(11897);
-     const nf = ef.k.map((ff => {
-       let {
-         dx: tf,
-         dz: If
-       } = ff;
-       return [tf, 0, If]
-     }));
+     var Kx = Hx(76),
+       rx = Hx(30),
+       vx = Hx(11622),
+       Bx = Hx(4149),
+       ox = Hx(11634),
+       fx = Hx(11631),
+       cx = Hx(5866);
```

#### 22. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3832-L3833` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L905-L906) · [Before (L3832-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3832-L3833)

```diff
-       const tf = bf.i[ff];
-       return !!tf && ff !== bf.b && !tf.model && !tf.sD && !1 !== tf.solid && !tf.Lo
+       const Ex = xx.getBoundingClientRect();
+       return Ex.width > 0 && Ex.height > 0 ? (0, vx.f)(Ex) : null
```

#### 23. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3835-L3844` → after: `L908-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L908-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L908-L928) · [Before (L3835-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3835-L3844)

```diff
-     class af {
-       constructor(ff) {
-         this.model = ff, this.reshapeOffsets = [...nf, [0, -1, 0]]
-       }
-       handles(ff) {
-         const tf = bf.i[ff];
-         return (null === tf || void 0 === tf ? void 0 : tf.model) === this.model && void 0 !== tf.attachedTop
-       }
-       affects(ff) {
-         return this.handles(ff) || Ef(ff) || (0, Lf.v)(bf.i[ff])
+ 
+     function px(xx) {
+       if (xx.classList.contains("TouchInventoryKey") && xx.classList.contains("Hidden")) return null;
+       const Ex = xx.ownerDocument.documentElement.classList,
+         Hx = xx.classList.contains("ShopKey") ? "HudHide-shop" : xx.classList.contains("BagKey") ? "HudHide-bag" : null;
+       return null !== Hx && (Ex.contains(Hx) || Ex.contains("HudHide-inventory")) ? null : Tx(xx)
+     }
+ 
+     function hx(xx) {
+       const Ex = Tx(xx),
+         Hx = xx.firstElementChild;
+       if (null === Ex) return null;
+       const {
+         x: Kx,
+         y: rx
+       } = (0, vx.b)(Ex), Bx = Hx.offsetWidth / 2, ox = Hx.offsetHeight / 2;
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3846-L3848` → after: `L930-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L930-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L930-L948) · [Before (L3846-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3846-L3848)

```diff
-       shape(ff, tf, If, nf, af) {
-         let df = this.handles(ff(tf, If + 1, nf)) ? ef.g : 0;
-         return ef.k.forEach(((af, sf) => {
+     }
+     const Px = `.TouchInventoryKey, .TouchSprintKey, ${Bx.d}`;
+ 
+     function Zx(xx, Ex) {
+       const Hx = Ex.map((Ex => {
+         const Hx = xx.ownerDocument.createElement("div");
+         return Hx.className = `TouchSlotProbe TouchSlot${Ex}`, {
+           slot: Ex,
+           probe: Hx
+         }
+       }));
+       xx.append(...Hx.map((xx => {
+         let {
+           probe: Ex
+         } = xx;
+         return Ex
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3850-L3851` → after: `L950-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L950-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L950-L951) · [Before (L3850-L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3850-L3851)

```diff
-             dx: Df,
-             dz: zf
+             slot: Ex,
+             probe: Hx
```

#### 26. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3853-L3858` → after: `L953-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L953-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L953-L988) · [Before (L3853-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3853-L3858)

```diff
-           const uf = ff(tf + Df, If, nf + zf);
-           (this.handles(uf) || Ef(uf) || function(ff, tf) {
-             const If = bf.i[ff];
-             return (0, Lf.v)(If) && (0, Lf.n)(If.meta.rot) === (0 !== ef.k[tf].dx)
-           }(uf, sf)) && (df |= 1 << sf)
-         })), (0, bf.l)((0, ef.h)(bf.i[af].meta.rootName, df))
+           return {
+             slot: Ex,
+             face: Tx(Hx)
+           }
+         }));
+         if (Kx.every((xx => {
+             let {
+               face: Ex
+             } = xx;
+             return null === Ex
+           }))) return null;
+         const rx = [...xx.querySelectorAll(":scope > .TouchKeyHit")].filter((xx => xx.classList.contains("BoostKey") || !Ex.some((Ex => xx.classList.contains(`TouchSlot${Ex}`))))).map(hx),
+           Bx = [...xx.ownerDocument.querySelectorAll(Px)].map(px);
+         return function(xx, Ex) {
+           const Hx = [...Ex],
+             Kx = [],
+ ... (20 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3861-L3862` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L991) · [Before (L3861-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3861-L3862)

```diff
-   },
-   43114: (ff, tf, If) => {
+ 
```

#### 28. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3864-L3889` → after: `L993-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L993-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L993-L1012) · [Before (L3864-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3864-L3889)

```diff
-       var If;
-       tf || (tf = {});
-       const bf = null !== (If = tf.customAttributes) && void 0 !== If ? If : {};
-       var ef, Lf, nf;
-       "Gun" === (null === ff || void 0 === ff ? void 0 : ff.type) && (bf.shotsLeft = null !== (ef = null !== (Lf = bf.shotsLeft) && void 0 !== Lf ? Lf : null === (nf = bf.gunStats) || void 0 === nf ? void 0 : nf.clipSize) && void 0 !== ef ? ef : ff.clipSize);
-       if (bf.enchantmentTier && (bf.enchantmentTier = bf.enchantmentTier.toString()), bf.enchantments)
-         for (const Df in bf.enchantments) {
-           const ff = bf.enchantments[Df];
-           if ("number" !== typeof ff) {
-             const tf = parseInt(ff);
-             isNaN(tf) || tf < 0 ? bf.enchantments[Df] = void 0 : bf.enchantments[Df] = tf > 1e9 ? 1e9 : tf
-           }
-         }
-       if (bf.enchantmentData)
-         for (const Df in bf.enchantmentData) {
-           const ff = bf.enchantmentData[Df];
- ... (10 more removed lines; see GitHub link above)
+       const [Hx, vx] = (0, Kx.useState)((() => (0, ox.j)(xx)));
+       return (0, Kx.useLayoutEffect)((() => {
+         var Hx;
+         const Kx = Ex.current;
+         if (!Kx) return;
+         const fx = (0, ox.j)(xx),
+           Tx = () => {
+             const xx = Zx(Kx, fx);
+             vx((Ex => {
+               const Hx = null !== xx && void 0 !== xx ? xx : Ex.length === fx.length ? Ex : fx;
+               return Hx.join() === Ex.join() ? Ex : Hx
+             }))
+           };
+         Tx(), window.addEventListener("resize", Tx);
+         const px = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Tx);
+         null === px || void 0 === px || px.observe(null !== (Hx = Kx.closest(".BottomRightElements")) && void 0 !== Hx ? Hx : Kx);
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3891` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1014) · [Before (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3891)

```diff
-       return tf.customAttributes = bf, tf
+       }), [xx, Ex]), Hx.length === (0, ox.j)(xx).length ? Hx : (0, ox.j)(xx)
```

#### 30. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3897` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1017) · [Before (L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3897)

```diff
-   43142: (ff, tf, If) => {
+   11622: (xx, Ex, Hx) => {
```

#### 31. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3900-L3901` → after: `L1024-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1024-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1024-L1038) · [Before (L3900-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3900-L3901)

```diff
-       d: () => af,
-       h: () => kf
+       f: () => Kx,
+       g: () => jx,
+       h: () => Px,
+       i: () => Tx,
+       m: () => Bx,
+       p: () => Yx,
+       t: () => px,
+       v: () => fx,
+       z: () => hx
+     });
+     const Kx = xx => ({
+       left: xx.left,
+       top: xx.top,
+       right: xx.right,
+       bottom: xx.bottom
```

#### 32. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3910` → after: `L1042-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1042-L1045) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3910)

```diff
-       return nf <= ff && ff <= Ef
+       return {
+         x: (xx.left + xx.right) / 2,
+         y: (xx.top + xx.bottom) / 2
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3919-L3920` → after: `L1049-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1049-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1049-L1054) · [Before (L3919-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3919-L3920)

```diff
-       var tf, If;
-       return "string" === typeof(null === ff || void 0 === ff || null === (tf = ff.persisted) || void 0 === tf || null === (If = tf.shared) || void 0 === If ? void 0 : If.text)
+       return 0 === xx.length ? null : xx.reduce(((xx, Ex) => ({
+         left: Math.min(xx.left, Ex.left),
+         top: Math.min(xx.top, Ex.top),
+         right: Math.max(xx.right, Ex.right),
+         bottom: Math.max(xx.bottom, Ex.bottom)
+       })))
```

#### 34. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3924-L3959` → after: `L1058-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1058-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1058-L1059) · [Before (L3924-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3924-L3959)

```diff
-       let [If, , bf] = tf;
-       const [Lf, , nf] = ef.s[ff][uf];
-       return If * Lf + bf * nf
-     }
- 
-     function Uf(ff, tf, If) {
-       return If[1] - tf[1] || wf(ff, tf) - wf(ff, If)
-     }
- 
-     function Jf(ff, tf, If, Lf, Ef) {
-       var af;
-       let sf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ff(tf[0], tf[1], tf[2]);
-       if (!(df[sf - nf] & 1 << If)) return null;
-       const [Df, zf, uf] = ef.s[Ef][If], Xf = [tf[0] + Df, tf[1] + zf, tf[2] + uf], of = ff(Xf[0], Xf[1], Xf[2]), Cf = null === (af = bf.i[of]) || void 0 === af ? void 0 : af.meta;
-       return (null === Cf || void 0 === Cf ? void 0 : Cf.rootId) === Lf && Cf.rot === Ef && df[of - nf] & 1 << (1 ^ If) ? Xf : null
-     }
- ... (20 more removed lines; see GitHub link above)
+       const Hx = Math.max(0, (Ex - (xx.right - xx.left)) / 2),
+         Kx = Math.max(0, (Ex - (xx.bottom - xx.top)) / 2);
```

#### 35. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3961-L3965` → after: `L1061-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1061-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1061-L1064) · [Before (L3961-L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3961-L3965)

```diff
-         anchor: Cf,
-         rootId: Ef,
-         rot: df,
-         width: wf,
-         height: Tf
+         left: xx.left - Hx,
+         top: xx.top - Kx,
+         right: xx.right + Hx,
+         bottom: xx.bottom + Kx
```

#### 36. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3970-L3983` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1069) · [Before (L3970-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3970-L3983)

```diff
-       for (const If of function(ff) {
-           let {
-             anchor: tf,
-             rot: If,
-             width: bf,
-             height: Lf
-           } = ff;
-           const [nf, , Ef] = ef.s[If][uf], af = [];
-           for (let ef = 0; ef < Lf; ef++)
-             for (let ff = 0; ff < bf; ff++) af.push([tf[0] + nf * ff, tf[1] - ef, tf[2] + Ef * ff]);
-           return af
-         }(ff))
-         if (Cf(tf(If[0], If[1], If[2]))) return If;
-       return null
+       return Ex.x >= xx.left && Ex.x <= xx.right && Ex.y >= xx.top && Ex.y <= xx.bottom
```

#### 37. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L3986-L4005` → after: `L1072-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1072-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1072-L1077) · [Before (L3986-L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L3986-L4005)

```diff
-     function Of(ff, tf, If, ef, Lf) {
-       const nf = ff(If, ef, Lf);
-       if (!af(nf)) return null;
-       const {
-         rootId: Ef,
-         rot: df
-       } = bf.i[nf].meta, sf = [
-         [If, ef, Lf]
-       ], zf = new Set([sf[0].join()]);
-       let uf = sf[0],
-         Xf = null;
-       for (let bf = 0; bf < sf.length; bf++) {
-         const If = sf[bf];
-         if (Uf(df, If, uf) < 0 && (uf = If), Cf(tf(If[0], If[1], If[2]))) {
-           const tf = rf(ff, If[0], If[1], If[2]);
-           (!Xf || Uf(df, tf.anchor, Xf.anchor) < 0) && (Xf = tf)
- ... (4 more removed lines; see GitHub link above)
+     function fx(xx, Ex, Hx) {
+       let Kx = null,
+         vx = 1 / 0;
+       for (const {
+           id: rx,
+           box: Bx
```

#### 38. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4008-L4012` → after: `L1083-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1083-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1083-L1093) · [Before (L4008-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4008-L4012)

```diff
-       return Xf ??= rf(ff, uf[0], uf[1], uf[2]), {
-         cells: sf,
-         topLeft: uf,
-         rect: Xf,
-         textCell: Tf(Xf, tf)
+       if (null !== Kx) return Kx;
+       let fx = 1 / 0;
+       for (const {
+           id: cx,
+           box: Tx
+         }
+         of Ex) {
+         if (!ox(Bx(Tx, Hx), xx)) continue;
+         const Ex = rx(Tx),
+           vx = Math.hypot(xx.x - Ex.x, xx.y - Ex.y);
+         vx < fx && (fx = vx, Kx = cx)
```

#### 39. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4016-L4030` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1098) · [Before (L4016-L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4016-L4030)

```diff
-     function kf(ff, tf, If, nf, Ef) {
-       if (null !== If && af(If)) {
-         const {
-           rootName: ff,
-           rot: tf
-         } = bf.i[If].meta;
-         if (ef.s[tf].some((ff => {
-             let [tf, If, bf] = ff;
-             return tf === nf[0] && If === nf[1] && bf === nf[2]
-           }))) return {
-           root: ff,
-           rot: tf
-         }
-       }
-       const [df, sf] = ef.k[Ef], Df = ff(tf[0] - df, tf[1], tf[2] - sf);
+     function cx(xx, Ex, Hx) {
```

#### 40. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4032-L4033` → after: `L1100-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1100-L1103) · [Before (L4032-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4032-L4033)

```diff
-         root: (0, Lf.e)(Df) ? ef.y : ef.u,
-         rot: Ef
+         left: Hx.left,
+         top: Hx.top,
+         right: xx - Hx.right,
+         bottom: Ex - Hx.bottom
```

#### 41. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4206` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1107-L1108) · [Before (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4206)

```diff
-     function uf(ff, tf) {
+     function Tx(xx, Ex, Hx, Kx) {
+       const rx = (xx, Ex, Hx) => Math.max(Math.min(Ex, 0), Math.min(Math.max(Hx, 0), xx));
```

#### 42. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4208-L4219` → after: `L1110-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1110-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1110-L1111) · [Before (L4208-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4208-L4219)

```diff
-         ...zf,
-         speedMultiplier: tf,
-         fluidSpeedMultiplier: .02,
-         effect: {
-           name: "Driving",
-           icon: ff
-         },
-         horizontalBounciness: 0,
-         steering: {
-           ...Df,
-           turnRate: 1.65
-         }
+         x: rx(Ex, Kx.left - xx.left, Kx.right - xx.right),
+         y: rx(Hx, Kx.top - xx.top, Kx.bottom - xx.bottom)
```

#### 43. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4285` → after: `L1115-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1115-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1115-L1118) · [Before (L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4285)

```diff
-     function of(ff) {
+     function px(xx, Ex, Hx, Kx, rx) {
+       const vx = xx.dx * Kx + Ex,
+         Bx = xx.dy * rx + Hx,
+         ox = xx => Math.max(-1, Math.min(1, xx));
```

#### 44. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4287-L4294` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1120-L1121) · [Before (L4287-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4287-L4294)

```diff
-         model: "cameraDirection",
-         maxSpeed: ff,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
-         friction: 0,
-         impulseDecayTicks: 100,
-         biasMagnitude: 1.5,
-         excessVelocityBleedPerTick: .5
+         dx: ox(vx / Kx),
+         dy: ox(Bx / rx)
```

#### 45. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4364` → after: `L1125-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1125-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1125-L1134) · [Before (L4364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4364)

```diff
-     function rf(ff) {
+     function hx(xx, Ex, Hx, Kx) {
+       return Ex <= 0 || Hx <= 0 ? 1 : Math.max(.05, Math.min(1, xx / Ex, Kx / Hx))
+     }
+ 
+     function Px(xx, Ex, Hx) {
+       return Math.min(xx.right, Ex.right) - Math.max(xx.left, Ex.left) > Hx && Math.min(xx.bottom, Ex.bottom) - Math.max(xx.top, Ex.top) > Hx
+     }
+ 
+     function Zx(xx, Ex) {
+       const Hx = (xx, Ex, Hx, Kx) => Ex - xx > Kx - Hx ? Hx - xx > Ex - Kx ? Kx - Ex : Hx - xx : xx < Hx ? Hx - xx : Ex > Kx ? Kx - Ex : 0;
```

#### 46. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4366-L4370` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1136-L1137) · [Before (L4366-L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4366-L4370)

```diff
-         effect: {
-           name: "Floating",
-           icon: `${ff} Balloon`,
-           duration: 16e3
-         }
+         x: Hx(xx.left, xx.right, Ex.left, Ex.right),
+         y: Hx(xx.top, xx.bottom, Ex.top, Ex.bottom)
```

#### 47. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4374-L4416` → after: `L1182-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1182-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1182-L1221) · [Before (L4374-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4374-L4416)

```diff
-       [bf.q.ROTATION_1]: {
-         fixedHeading: 0
-       },
-       [bf.q.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
-       },
-       [bf.q.ROTATION_3]: {
-         fixedHeading: Math.PI
-       },
-       [bf.q.ROTATION_4]: {
-         fixedHeading: -Math.PI / 2
-       }
-     };
-     var Of = function(ff) {
-       return ff[ff.Unset = 0] = "Unset", ff[ff.Off = 1] = "Off", ff[ff.On = 2] = "On", ff
-     }(Of || {});
- ... (27 more removed lines; see GitHub link above)
+         sprint: "joystick",
+         quickChat: "chat",
+         jump: "cluster",
+         crouch: "cluster",
+         attack: "cluster",
+         use: "cluster",
+         extra: "cluster",
+         game: "cluster",
+         zoom: "cluster",
+         drop: "cluster",
+         inventory: "hotbar",
+         shop: "inventory",
+         bag: "inventory",
+         ...Object.fromEntries(rx.J.map((xx => [xx, "menu"])))
+       },
+       Bx = xx => rx.B.filter((Ex => vx[Ex] === xx)),
+ ... (24 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4431-L4437` → after: `L1224-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1224-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1224-L1316) · [Before (L4431-L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4431-L4437)

```diff
-         const af = {};
-         for (const Lf in this.tierSettings) {
-           const ff = Number(Lf);
-           af[ff] = {
-             speedMultiplier: nf.tiers[ff],
-             canAutoStep: Ef.tiers[ff]
-           }
+         return xx.flatMap((xx => {
+           const Bx = Ex[xx];
+           if ("inventory" !== xx || !Bx || Bx.right - Bx.left <= Hx.right - Hx.left && Bx.bottom - Bx.top <= Hx.bottom - Hx.top) return [xx];
+           const [ox, fx] = [vx("shop"), vx("bag")];
+           return ox && fx && !(0, Kx.h)(ox, fx, 0) ? ["shop", "bag"].filter(rx) : [xx]
+         }))
+       },
+       Zx = new Map([
+         ["cluster", ox],
+         ["inventory", fx]
+       ]),
+       jx = ["cluster"],
+       Yx = [...jx, ...rx.B.filter((xx => !jx.includes(xx) && !vx[xx]))],
+       Sx = xx => [xx, ...Bx(xx).flatMap(Sx)],
+       dx = Yx.flatMap(Sx).map((xx => ({
+         id: xx,
+ ... (77 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4450-L4451` → after: `L1319-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1319-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1319-L1332) · [Before (L4450-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4450-L4451)

```diff
-       getMaxSetting(ff) {
-         return this.maxSettings[ff]
+       const Tx = Ex => {
+           const Hx = xx.querySelector(`.InGameUi ${Ex}`);
+           return null !== Hx && !Hx.classList.contains("Hidden")
+         },
+         px = [...xx.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((xx => xx.cloneNode(!0)));
+       return {
+         faces: Object.keys(vx).length > 0 ? vx : null,
+         names: Bx,
+         shop: Tx(".TouchInventoryKey.ShopKey"),
+         bag: Tx(".TouchInventoryKey.BagKey"),
+         sprint: Tx(".TouchSprintHit"),
+         items: px.length > 0 ? px : null,
+         rowIcons: Ex,
+         pinnedIcons: Hx
```

#### 50. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4453-L4465` → after: `L1334-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1334-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1334-L1347) · [Before (L4453-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4453-L4465)

```diff
-       buildTierLookups(ff, tf) {
-         const If = ff(this.baseSettings),
-           bf = tf(If),
-           ef = {};
-         for (const Lf in this.tierSettings) {
-           const nf = Number(Lf),
-             Ef = ff(this.tierSettings[nf]);
-           ef[nf] = Ef === If ? bf : tf(Ef)
-         }
-         return {
-           base: bf,
-           tiers: ef
-         }
+     }
+ 
+     function cx(xx, Ex) {
+       const {
+         faces: Hx
+       } = xx;
+       return null === Hx || rx.some((xx => vx[xx] === Ex && void 0 !== Hx[xx]))
+     }
+ 
+     function Tx(xx, Ex) {
+       const Hx = {};
+       for (const Kx of [...Bx(Ex), "G"]) {
+         const Ex = xx.names[Kx];
+         Ex && (Hx[vx[Kx]] = Ex)
```

#### 51. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4469-L4473` → after: `L1352-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1352-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1352-L1358) · [Before (L4469-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4469-L4473)

```diff
-     function Kf(ff) {
-       return (0, nf.Cc)(ff) ? null : (0, nf.Z)(ef.m, (tf => {
-         var If;
-         return null !== (If = ff[(0, ef.f)(tf)]) && void 0 !== If ? If : 1
-       }), Float64Array)
+     function px(xx, Ex) {
+       const {
+         faces: Hx
+       } = xx;
+       if (null === Hx) return [];
+       const Kx = new Set(Object.keys(Hx).map((xx => vx[xx])));
+       return Bx(Ex).filter((xx => !Kx.has(vx[xx])))
```

#### 52. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4476-L4480` → after: `L1361-L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1361-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1361-L1362) · [Before (L4476-L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4476-L4480)

```diff
-     function lf(ff) {
-       return (0, nf.Cc)(ff) ? null : (0, nf.Z)(ef.m, (tf => {
-         const If = ff[(0, ef.f)(tf)];
-         return void 0 === If ? Of.Unset : If ? Of.On : Of.Off
-       }), Uint8Array)
+     function hx(xx, Ex) {
+       xx.replaceChildren(...[...Ex.childNodes].map((xx => xx.cloneNode(!0))))
```

#### 53. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4482-L4559` → after: `L1364-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1364-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1364-L1383) · [Before (L4482-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4482-L4559)

```diff
-     const Bf = {
-       [bf.p.DEFAULT]: new kf(Lf.e, {}),
-       [bf.p.BOAT]: new kf(Ef, af),
-       [bf.p.GLIDER]: new kf(Cf, wf),
-       [bf.p.BALLOON]: new kf(Uf, Jf),
-       [bf.p.SLEEPING]: new kf({
-         canRun: !1,
-         jumpMultiplier: 0,
-         speedMultiplier: 0,
-         pose: "sleeping",
-         effect: {
-           name: "Sleeping",
-           icon: "Red Bed"
-         },
-         movementForceMultiplier: 0,
-         disableBaseMovement: !0
- ... (62 more removed lines; see GitHub link above)
+   },
+   11631: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => ox,
+       g: () => Tx
+     });
+     var Kx = Hx(11622),
+       rx = Hx(11614),
+       vx = Hx(4088),
+       Bx = Hx(4133);
+     const ox = 2,
+       fx = new Set(["effects"]),
+       cx = (xx, Ex, Hx) => {
+         const Kx = (0, rx.u)(Ex).includes(xx) ? xx : (0, rx.u)(xx).includes(Ex) ? Ex : null;
+         if (null === Kx || "joystick" === Kx || "chat" === Kx) return !1;
+         const ox = Kx === xx ? Ex : xx;
+ ... (4 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4562-L4567` → after: `L1386-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1386-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1386-L1391) · [Before (L4562-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4562-L4567)

```diff
-     function jf(ff, tf, If) {
-       return {
-         meshItemName: `INTERNAL_MESH_${ff}`,
-         physicsState: {
-           type: bf.p.CAR,
-           tier: tf
+     function Tx(xx, Ex, Hx, Tx) {
+       const px = xx => (0, rx.P)(xx).some((xx => (0, vx.v)(Hx.hudElements, xx) || (0, Bx.C)(xx, Hx, Tx)));
+       if (px(xx) || fx.has(xx)) return [];
+       const hx = xx => {
+           var Ex, Kx;
+           return "shop" === xx && 1 !== (null !== (Ex = null === (Kx = Hx.hudElements.bag) || void 0 === Kx ? void 0 : Kx[2]) && void 0 !== Ex ? Ex : 1) || (0, rx.P)(xx).some((xx => void 0 !== Hx.hudElements[xx]))
```

#### 55. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4569-L4583` → after: `L1393-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1393-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1393-L1408) · [Before (L4569-L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4569-L4583)

```diff
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .25, -.2]
-         }],
-         settings: {
-           effect: {
-             name: "Driving",
-             icon: ff
-           },
-           ...If
-         }
-       }
+         Px = rx.q.get(xx),
+         Zx = Ex.filter((Ex => {
+           let {
+             id: Hx
+           } = Ex;
+           return Px ? Px.has(Hx) && !px(Hx) : Hx === xx
+         })),
+         jx = new Set;
+       for (const rx of Ex) rx.id === xx || null !== Px && void 0 !== Px && Px.has(rx.id) || jx.has(rx.id) || px(rx.id) || fx.has(rx.id) || Zx.some((xx => {
+         let {
+           id: Ex,
+           box: vx
+         } = xx;
+         return !cx(Ex, rx.id, Hx) && (hx(Ex) || hx(rx.id)) && (0, Kx.h)(vx, rx.box, ox)
+       })) && jx.add(rx.id);
+       return [...jx]
```

#### 56. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4585-L4712` → after: `L1410-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1410-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1410-L1459) · [Before (L4585-L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4585-L4712)

```diff
-     const Rf = {
-       Boat: {
-         meshItemName: "INTERNAL_MESH_Boat",
-         physicsState: {
-           type: bf.p.BOAT,
-           tier: bf.e.WOOD
-         },
-         validBlockIds: [Qf, Yf],
-         meshSize: 1.2,
-         placeSound: "splash1"
-       },
-       "Obsidian Boat": {
-         meshItemName: "INTERNAL_MESH_Obsidian Boat",
-         physicsState: {
-           type: bf.p.BOAT,
-           tier: bf.e.OBSIDIAN
- ... (112 more removed lines; see GitHub link above)
+   },
+   11324: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => rx,
+       h: () => Kx
+     });
+     const Kx = "controllerOpenKeyboard",
+       rx = "controllerKeyboardVisible"
+   },
+   11464: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Sx,
+       e: () => ax,
+       i: () => ux,
+       m: () => Gx,
+       q: () => Rx,
+ ... (34 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4714-L4720` → after: `L1461-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1461-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1461-L1493) · [Before (L4714-L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4714-L4720)

```diff
-       },
-       "Iron Mining Drill": {
-         ...Vf,
-         meshItemName: "INTERNAL_MESH_Iron Mining Drill",
-         physicsState: {
-           type: bf.p.CAR,
-           tier: bf.i.IRON_MINING_DRILL
+         return Ex
+       };
+     let jx = Zx(fx.j.getItem(Tx));
+     const Yx = () => {
+       jx = Zx(fx.j.getItem(Tx))
+     };
+     "undefined" !== typeof window && window.addEventListener("storage", (xx => {
+       xx.key !== fx.j.userKeyToStorageKey(Tx) && null !== xx.key || (Yx(), ox.l.ap(px, jx))
+     }));
+     const Sx = () => jx,
+       dx = xx => {
+         jx = xx;
+         const Ex = (xx => cx.d.flatMap((Ex => {
+           const Hx = xx[Ex];
+           return void 0 === Hx ? [] : [
+             [hx[Ex], Hx]
+ ... (17 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4723-L4729` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1496-L1497) · [Before (L4723-L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4723-L4729)

```diff
-       "Diamond Mining Drill": {
-         ...Vf,
-         meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
-         physicsState: {
-           type: bf.p.CAR,
-           tier: bf.i.DIAMOND_MINING_DRILL
-         }
+       ax = () => {
+         Object.keys(jx).length > 0 && dx({})
```

#### 59. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4731-L4736` → after: `L1499-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1499-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1499-L1519) · [Before (L4731-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4731-L4736)

```diff
-       "Moonstone Mining Drill": {
-         ...Vf,
-         meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
-         physicsState: {
-           type: bf.p.CAR,
-           tier: bf.i.MOONSTONE_MINING_DRILL
+       Rx = () => (0, vx.j)(px, jx),
+       tx = () => {
+         const {
+           t: xx
+         } = (0, Bx.J)(), Ex = Rx();
+         return (0, rx.useMemo)((() => cx.d.map((Hx => {
+           var Kx;
+           return null !== (Kx = Ex[Hx]) && void 0 !== Kx ? Kx : xx(Hx)
+         }))), [xx, Ex])
+       }
+   },
+   11460: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       d: () => Kx,
+       g: () => rx
+ ... (5 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4738-L4786` → after: `L1521-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1521-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1521-L1525) · [Before (L4738-L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4738-L4786)

```diff
-       },
-       "Armored Car": {
-         meshItemName: "INTERNAL_MESH_Armored Car",
-         physicsState: {
-           type: bf.p.CAR,
-           tier: bf.i.ARMORED_CAR
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .25, -.2]
-         }, {
-           role: "passenger",
-           localOffset: [0, .25, -1.2]
- ... (33 more removed lines; see GitHub link above)
+         claim(xx) {
+           return !(xx - this.lastSendMs < 2e3) && (this.lastSendMs = xx, !0)
+         }
+         nextClaimMs() {
+           return this.lastSendMs + 2e3
```

#### 61. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4789` → after: `L1528-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1528-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1528-L1591) · [Before (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4789)

```diff
-       Motorcycle: jf("Motorcycle", bf.i.KART)
+       vx = (xx, Ex, Hx) => {
+         if (!xx.startsWith("/")) return [];
+         const Kx = [];
+         for (let rx = Ex.length - 1; rx >= 0 && Kx.length < Hx; rx--) {
+           const Hx = Ex[rx].trim();
+           Hx.startsWith(xx) && Hx !== xx && !Kx.includes(Hx) && Kx.push(Hx)
+         }
+         return Kx
+       }
+   },
+   11604: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ox,
+       g: () => fx
+     });
+     var Kx = Hx(25),
+ ... (48 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4794-L4800` → after: `L1594-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1594-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1594-L1595) · [Before (L4794-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4794-L4800)

```diff
-     function hf(ff, tf) {
-       const If = ff.validBlockIds;
-       if (Array.isArray(If)) return If.includes(tf);
-       if (tf === Af) return !1;
-       if ("solidBlocks" === If) return !0 !== ef.i[tf].sD;
-       if ("solidBlocksOrFluid" === If) return !0;
-       throw new Error(`Unsupported validBlockIds for ${tf}: ${JSON.stringify(If)}`)
+     function ox() {
+       return (0, vx.isMobile)() && "function" === typeof navigator.vibrate
```

#### 63. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4802-L4807` → after: `L1597-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1597-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1597-L1612) · [Before (L4802-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4802-L4807)

```diff
-     const vf = {
-         meshAttachment: {
-           size: .12,
-           offset: [0, 1.8, -.24],
-           rotation: [0, 0, 0]
-         }
+     const fx = new class {
+       constructor(xx) {
+         this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       }
+       play(xx, Ex) {
+         var Hx;
+         if (!this.deps.enabled()) return;
+         const Kx = Bx[xx],
+           rx = null !== Ex && void 0 !== Ex ? Ex : Kx.pattern;
+         if (null === rx) return void console.warn("No vibration pattern for", xx);
+         const vx = this.deps.now();
+         vx - this.lastAnyAt < 40 && Kx.priority < this.playingPriority || vx - (null !== (Hx = this.lastAt.get(xx)) && void 0 !== Hx ? Hx : -1 / 0) < Kx.minGapMs || vx < this.playingUntil && Kx.priority < this.playingPriority || (this.lastAt.set(xx, vx), this.lastAnyAt = vx, this … [truncated]
+       }
+     }({
+       vibrate: xx => {
+         navigator.vibrate([...xx])
```

#### 64. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4809-L4922` → after: `L1614-L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1614-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1614-L1627) · [Before (L4809-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4809-L4922)

```diff
-       Nf = {
-         "Yellow Balloon": {
-           ...vf,
-           physicsState: {
-             type: bf.p.BALLOON,
-             tier: bf.b.YELLOW
-           }
-         },
-         "White Balloon": {
-           ...vf,
-           physicsState: {
-             type: bf.p.BALLOON,
-             tier: bf.b.WHITE
-           }
-         },
-         "Red Balloon": {
- ... (98 more removed lines; see GitHub link above)
+       now: () => performance.now(),
+       enabled: () => ox() && Kx.d.get("isTouchScreen") && Kx.d.get("clientEscMenuOptions").vibration && !(0, rx.e)()
+     })
+   },
+   11598: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => rx,
+       d: () => Bx,
+       e: () => ox,
+       f: () => fx
+     });
+     var Kx = Hx(30);
+     const rx = "touchSprintChanged";
+     let vx = !0;
```

#### 65. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4924-L4926` → after: `L1629-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1629-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1629-L1630) · [Before (L4924-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4924-L4926)

```diff
-     function Gf(ff) {
-       var tf;
-       return null === ff || void 0 === ff ? null : null !== (tf = Nf[ff]) && void 0 !== tf ? tf : null
+     function Bx() {
+       return vx
```

#### 66. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4969-L4971` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1634) · [Before (L4969-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4969-L4971)

```diff
-       return ff === bf.p.DEFAULT || function(ff) {
-         return Mf.has(ff) || Wf.has(ff)
-       }(ff)
+       xx !== vx && (vx = xx, Kx.l.ap(rx, xx))
```

#### 67. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4974-L4975` → after: `L1637-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1637-L1638) · [Before (L4974-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4974-L4975)

```diff
-     function gf(ff) {
-       return !qf(ff) && ff !== bf.p.SLEEPING
+     function fx(xx, Ex) {
+       return null !== xx && null !== Ex && xx > Ex
```

#### 68. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4978-L4987` → after: `L1641-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1641-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1641-L1644) · [Before (L4978-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4978-L4987)

```diff
-   43151: (ff, tf, If) => {
-     If.d(tf, {
-       d: () => Lf,
-       h: () => nf,
-       j: () => ef,
-       m: () => Ef
-     });
-     var bf = If(455);
-     const ef = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...If(728).p.map((ff => `${ff} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       Lf = ["Obby RPG"];
+   11457: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       return !xx.hidden && (Ex || !xx.isRewardedAd)
+     }
```

#### 69. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4990-L4996` → after: `L1647-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1647-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1647-L1655) · [Before (L4990-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4990-L4996)

```diff
-       const tf = ff.indexOf("|");
-       return -1 === tf ? {
-         item: ff,
-         clientPredictedThrower: null
-       } : {
-         item: ff.slice(0, tf),
-         clientPredictedThrower: ff.slice(tf + 1)
+       return "object" === typeof xx ? xx.option : xx
+     }
+ 
+     function vx(xx, Ex) {
+       var Hx;
+       if ("dropdown" === (null === (Hx = xx.userInput) || void 0 === Hx ? void 0 : Hx.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
+         for (const Hx of xx.userInput.dropdownOptions)
+           if (rx(Hx) === Ex) return "object" === typeof Hx ? Hx.cost : xx.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", Ex)
```

#### 70. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4999` → after: `L1665-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L1665-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/198.js#L1665-L1670) · [Before (L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/198.js#L4999)

```diff
-     const Ef = [...ef, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regener … [truncated]
+     Hx.d(Ex, {
+       c: () => vx,
+       f: () => rx,
+       j: () => Bx,
+       m: () => Kx
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/199.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/199.js#L2)

```diff
- export const ids = [199, 260];
+ export const ids = [199];
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4` → after: `L4-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/199.js#L4-L266) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/199.js#L4)

```diff
-   40005: (ff, tf, If) => {
+   40687: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Yx,
+       g: () => dx,
+       h: () => Px,
+       i: () => ux,
+       l: () => hx,
+       n: () => Gx,
+       p: () => Sx
+     });
+     var Kx = Hx(37471),
+       rx = Hx(4058),
+       vx = Hx(4066),
+       Bx = Hx(11376),
+       ox = Hx(1766),
+       fx = Hx(40256),
+ ... (247 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L8-L182` → after: `L270-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L270-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/199.js#L270-L338) · [Before (L8-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/199.js#L8-L182)

```diff
-       g: () => of
-     });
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
- ... (159 more removed lines; see GitHub link above)
+       i: () => vx
+     });
+     var Kx = Hx(76);
+ 
+     function rx(xx) {
+       return ox(xx, fx)
+     }
+ 
+     function vx(xx) {
+       return ox(xx, cx)
+     }
+ 
+     function Bx(xx) {
+       return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
+     }
+ 
+ ... (53 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L184-L240` → after: `L340-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L340-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/199.js#L340-L499) · [Before (L184-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/199.js#L184-L240)

```diff
-       return (0, uf.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, uf.jsxs)("div", {
-           className: "PlayerAchievementsCabinetHeader",
-           children: [(0, uf.jsx)("span", {
-             className: "PlayerAchievementsCabinetTitle",
-             children: Ef("achievements:playerAchievements", {
-               name: tf
-             })
-           }), of && (0, uf.jsx)(nf.c, {
-             level: of.level
-           })]
-         }), "loading" === If.status && (0, uf.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === If.status || zf && !of) && (0, uf.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
- ... (41 more removed lines; see GitHub link above)
+     class vx {
+       constructor(xx, Ex, Hx) {
+         this.style = xx, this.capacity = Ex, this.half = Hx, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+       }
+       emit(xx, Ex, Hx) {
+         var Kx;
+         let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+         if (Hx === this.lastFrame) return !1;
+         if (this.lastFrame = Hx, this.hidden) return !0;
+         this.particles && !this.particles.isLive() && this.dispose();
+         const vx = null !== (Kx = this.particles) && void 0 !== Kx ? Kx : this.make(xx, Ex, Hx);
+         return vx && (vx.moveTo(Ex, this.half), vx.emit(rx)), !0
+       }
+       make(xx, Ex, Hx) {
+         if (Hx - this.failedFrame < this.retryFrames && Hx >= this.failedFrame) return null;
+         const vx = xx.createParticles(function(xx, Ex) {
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L242-L462` → after: `L501-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L501-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/199.js#L501-L514) · [Before (L242-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/199.js#L242-L462)

```diff
-           children: [1 === af ? bf("achievements:profileClaimOne") : bf("achievements:profileClaimMany", {
-             count: af.toLocaleString(nf)
-           }), ...null === sf ? [] : [sf]].join(" \xb7 ")
-         }), Ef.failed && (0, uf.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: bf("achievements:claimFailed")
-         }), null !== Df && (0, uf.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: Df
-         })]
-       })
-     }
- 
-     function kf(ff) {
-       let {
-         player: tf,
- ... (205 more removed lines; see GitHub link above)
+           minLifeTime: Bx[0] / rx.b,
+           maxLifeTime: Bx[1] / rx.b,
+           minEmitPower: 1.1 * rx.b * .8,
+           maxEmitPower: 1.1 * rx.b * 1.2,
+           minSize: .05,
+           maxSize: .13,
+           gravity: [0, 0, 0],
+           dir1: [-.3, -1, -.3],
+           dir2: [ox, -1, ox],
+           colorGradients: vx([245, 250, 255], .9, .12, .85),
+           blendMode: Kx.f.Standard
+         },
+         prefill: !0,
+         roofThickness: 4
```

#### 6. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L464-L534` → after: `L516-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L516-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/199.js#L516-L586) · [Before (L464-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/199.js#L464-L534)

```diff
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
-       },
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
-       },
-       death: {
- ... (55 more removed lines; see GitHub link above)
+       cx = [.9, 1.2],
+       Tx = [.04, .1],
+       px = {
+         box: {
+           half: 16,
+           low: -2,
+           high: 14
+         },
+         desktop: {
+           capacity: 1200,
+           perS: 900
+         },
+         touch: {
+           capacity: 480,
+           perS: 360
+         },
+ ... (55 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L4-L6)

```diff
-   11481: (ff, tf, If) => {
-     If.r(tf), If.d(tf, {
-       default: () => yt
+   40687: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Yx,
+       g: () => dx,
+       h: () => Px,
+       i: () => ux,
+       l: () => hx,
+       n: () => Gx,
+       p: () => Sx
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L8-L49` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L14-L22) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L8-L49)

```diff
-     var bf = If(1853),
-       ef = If(22),
-       Lf = If(6483),
-       nf = If(77),
-       Ef = If(1761);
-     var af = If(2412),
-       df = If(1845),
-       sf = If(1641),
-       Df = If(1379),
-       zf = If(11486),
-       uf = If(11489),
-       Xf = If(11495),
-       of = If(2802),
-       Cf = If(723),
-       wf = If(1303),
-       Uf = If(1371),
- ... (26 more removed lines; see GitHub link above)
+     var Kx = Hx(37471),
+       rx = Hx(4058),
+       vx = Hx(4066),
+       Bx = Hx(11376),
+       ox = Hx(1766),
+       fx = Hx(40256),
+       cx = Hx(76),
+       Tx = Hx(89),
+       px = Hx(1482);
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L52-L54` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L25-L28) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L52-L54)

```diff
-       (0, nf.useEffect)((() => {
-         Mf.e.skipPlayWait()
-       }), [])
+       var xx;
+       return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
+         children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L59-L60` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L34) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L59-L60)

```diff
-         onApply: tf,
-         onSkip: If
+         show: Hx
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L62-L85` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L36-L44) · [Before (L62-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L62-L85)

```diff
-       const {
-         t: bf
-       } = (0, Df.B)();
-       return qf(), (0, Wf.jsx)(Zf.j, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, Wf.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [bf("customTexturePack:downloadPrompt"), (0, Wf.jsx)("div", {
-             className: "CustomTexturePackDownloaderWarningText",
-             children: bf("customTexturePack:authorWarning")
-           }), (0, Wf.jsx)("div", {
-             className: "CustomTexturePackDownloaderSecondaryText",
-             children: bf("customTexturePack:existingPackSaved")
-           })]
-         }),
- ... (8 more removed lines; see GitHub link above)
+       (0, ox.j)(rx.i, (0, rx.C)());
+       const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
+       return (0, cx.useEffect)((() => {
+         var xx;
+         Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
+       }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
+         showing: Hx,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === fx || void 0 === fx ? void 0 : fx.content
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L91-L92` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L56) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L91-L92)

```diff
-         onRetry: tf,
-         onSkip: If
+         placement: Ex = "bottom"
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L94-L104` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L58-L63) · [Before (L94-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L94-L104)

```diff
-       return qf(), (0, Wf.jsx)(Zf.j, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: tf
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: If
+       const Hx = (0, cx.useRef)(null);
+       return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
+         ref: Hx,
+         id: `clientGameHud-${Ex}`,
+         style: {
+           display: "contents"
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L144` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L69) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L144)

```diff
-       ff.setGamePackConfirm(Hf), tt = ff
+       return (0, fx.i)(jx(xx))
```

#### 9. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L173-L181` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L72-L78) · [Before (L173-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L173-L181)

```diff
-     function lt() {
-       !(0, Kt.j)("portrait_fov_v1") && (0, Ot.i)() && ((0, Kt.q)("portrait_fov_v1"), (0, kt.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Tt.flushClientAnalyticsEvents)())
-     }
-     var Bt = If(1128);
- 
-     function Qt(ff, tf, If) {
-       let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Pf.i)();
-       const ef = (0, Pf.e)((0, Rf.b)(ff, tf), bf);
-       return void 0 === If ? ef : (0, Rf.o)(ef, If)
+     function dx(xx) {
+       let {
+         children: Ex,
+         placement: Hx = "bottom"
+       } = xx;
+       const Kx = Sx(Hx);
+       return Kx ? (0, Tx.createPortal)(Ex, Kx) : null
```

#### 10. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L185` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L83-L92) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L185)

```diff
-       af.gameBridge.send("setLookSensitivity", (0, rt.e)())
+       const xx = (0, fx.i)(Gx);
+       return (0, px.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === xx ? void 0 : {
+           "--top-hud-floor": `${xx}px`
+         },
+         children: (0, px.jsx)(Yx, {
+           placement: "topCentre"
+         })
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L187` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L94-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L94-L100) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L187)

```diff
-     const At = 45e3;
+   },
+   37471: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => vx
+     });
+     var Kx = Hx(6418),
+       rx = Hx(6404);
```

#### 12. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L190-L195` → after: `L103-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L103-L111) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L190-L195)

```diff
-       return of.e.setupDiscordLobby(ff, "classic").then((() => ({
-         next: "matchmake",
-         discordContext: ff
-       }))).catch((ff => (console.error("Failed to setup discord lobby", ff), {
-         next: "back"
-       })))
+       let {
+         children: Ex,
+         showing: Hx,
+         globallyUniqueKey: vx,
+         alwaysMountChildren: Bx = !1,
+         doGameplayStartStopOnShow: ox = !0,
+         keepsMovement: fx = !1
+       } = xx;
+       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
```

#### 13. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L199-L204` → after: `L141-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L141-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L141-L152) · [Before (L199-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L199-L204)

```diff
-       switch (ff.next) {
-         case "joinWithContext":
-           return St(ff.discordContext);
-         case "discordLogin":
-           return {
-             next: "discordLogin"
+       const [Ex] = (0, rx.d)(), [Hx, vx] = (0, Kx.useState)(!1);
+       return (0, Kx.useLayoutEffect)((() => {
+         if (!xx) return;
+         const Ex = document.querySelector(`.${cx}`),
+           Hx = document.querySelector(`.${Tx}`),
+           Kx = () => {
+             const Kx = xx.getBoundingClientRect(),
+               rx = Ex ? Ex.getBoundingClientRect().right : 0,
+               Bx = Hx ? Hx.getBoundingClientRect().left : window.innerWidth,
+               ox = Kx.left < rx + fx,
+               cx = Kx.right > Bx - fx;
+             vx(ox || cx)
```

#### 14. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L206-L284` → after: `L154-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L154-L157) · [Before (L206-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L206-L284)

```diff
-         case "joinByName":
-           return {
-             next: "matchmake"
-           }
-       }
-     }
- 
-     function jt(ff) {
-       if (null === ff || void 0 === ff || !ff.isError()) return !1;
-       const tf = ff.asError();
-       return tf.code === Cf.o.REQUEST_TO_MATCHMAKING && !(0, wt.b)(tf.debugResult.error)
-     }
- 
-     function Rt(ff) {
-       return !0 === (null === ff || void 0 === ff ? void 0 : ff.isError()) && !0 === ff.asError().debugResult.serverWaitEnded
-     }
- ... (63 more removed lines; see GitHub link above)
+         Kx();
+         const rx = new ResizeObserver(Kx);
+         return rx.observe(xx), Ex && rx.observe(Ex), Hx && rx.observe(Hx), () => {
+           rx.disconnect()
```

#### 15. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L286-L295` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L159) · [Before (L286-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L286-L295)

```diff
-       }), (async ff => {
-         var If;
-         if (nf) return;
-         const bf = (0, lf.G)();
-         null !== bf && (await bf, ff.aborted) || (null !== (If = yf.e[tf]) && void 0 !== If && If.playAdBeforeMatchmaking ? (Mf.e.skipPlayWait(), await new Promise((ff => {
-           (0, lf.bb)((() => {
-             ff(!0)
-           }), "video_start")
-         }))) : (0, lf.bb)((() => {}), "video_start"))
-       }))
+       }), [xx, Ex]), Hx
```

#### 16. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L298-L586` → after: `L168-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L168-L171) · [Before (L298-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L298-L586)

```diff
-     function yt() {
-       const {
-         t: ff
-       } = (0, Df.B)(), tf = (0, df.useNavigatePreserveSearch)(), If = (0, bf.p)(), of = (0, bf.x)(), Uf = (0, nf.useRef)({
-         t: ff,
-         navigate: tf
-       });
-       Uf.current = {
-         t: ff,
-         navigate: tf
-       };
-       const Rf = (0, nf.useRef)("");
-       Rf.current = If.pathname + If.search;
-       const {
-         gameState: mf,
-         clientEscMenuOptions: vf
- ... (273 more removed lines; see GitHub link above)
+     function Gx(xx, Ex, Hx) {
+       for (const Kx of Hx) Ex.includes(Kx) || xx.observe(Kx);
+       for (const Kx of Ex) Hx.includes(Kx) || xx.unobserve(Kx);
+       return Hx
```

#### 17. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L609-L639` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L175) · [Before (L609-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L609-L639)

```diff
-       const If = !0 === tf.debugResult.gameRefused,
-         Lf = If || tf.code === bf.o.REQUEST_TO_MATCHMAKING ? (0, uf.h)(tf.message) : null;
-       if (null !== Lf) return Tf(ff, ff((0, uf.p)(Lf)), ff(uf.l[Lf])), !0;
-       if (If) return async function(ff) {
-         const {
-           gameNameWithVariation: tf,
-           lobbyName: If,
-           shownLobbyName: bf
-         } = af.gameBridge.latest("connectedGame"), ef = "classic" === tf && (0, Ef.t)(If) ? bf : await (0, df.h)(ff, tf, If);
-         return "" !== ef ? ff("general:cantJoinGame", {
-           game: ef
-         }) : ff("general:cantJoinThisGame")
-       }(ff).then((If => {
-         Tf(ff, If, tf.message)
-       })), !0;
-       const {
- ... (15 more removed lines; see GitHub link above)
+       return Rx(xx).some((xx => tx(xx, Ex)))
```

#### 18. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L643-L645` → after: `L179-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L179-L182) · [Before (L643-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L643-L645)

```diff
-       !0 !== (null === tf || void 0 === tf ? void 0 : tf.takenDown) ? Tf(ff, ff("general:cantJoinThisGame"), ef.c.customGameTakenDown.text) : Jf(ff, "lock", ff("studio:gameTakenDownTitle", {
-         game: tf.name
-       }), ff("studio:viewInStudio"), tf.schematicId)
+       return Rx(xx).some((xx => {
+         var Hx;
+         return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
+       }))
```

#### 19. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L648-L664` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L185-L186) · [Before (L648-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L648-L664)

```diff
-     function Uf() {
-       return (0, Lf.s)(af.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function Jf(ff, tf, If, bf, ef) {
-       !0 === await Df.NotificationProvider.showPromptPopup({
-         icon: tf,
-         title: If,
-         confirmText: bf,
-         cancelText: ff("general:cancel")
-       }).getResult() && (0, Xf.navigatePreserveSearch)((0, of.t)((0, nf.e)(ef), "manage"))
-     }
-     async function rf(ff) {
-       try {
-         return await sf.d.getGame(await zf.userContextManager.getCurrentUserContext(), ff, !0)
-       } catch (tf) {
-         return (0, sf.f)(tf) || console.error(`Failed to get game ${ff}`, tf), null
- ... (1 more removed lines; see GitHub link above)
+     function Rx(xx) {
+       return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
```

#### 20. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L667-L674` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L189-L192) · [Before (L667-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L667-L674)

```diff
-     function Tf(ff, tf, If) {
-       Df.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: tf,
-         subtitle: If,
-         confirmText: ff("general:ok"),
-         cancelText: ""
-       })
+     function tx(xx, Ex) {
+       const Hx = xx.getBoundingClientRect(),
+         Kx = new DOMMatrixReadOnly(getComputedStyle(xx).transform).m41;
+       return Hx.width > 0 && Ex.left < Hx.right - Kx + fx && Ex.right > Hx.left - Kx - fx
```

#### 21. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L685` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L195-L197) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L685)

```diff
-       reason: "matchNotKept"
+       top: null,
+       bottom: null,
+       belowToasts: null
```

#### 22. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L696-L701` → after: `L200-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L200-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L200-L220) · [Before (L696-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L696-L701)

```diff
-     function zf() {
-       const ff = df.currentUrl.getSearchParam(df.MATCH_REPLAY_PARAM);
-       return null === ff ? null : (df.currentUrl.removeSearchParam(df.MATCH_REPLAY_PARAM), function(ff) {
-         return "string" === typeof ff && nf.test(ff)
-       }(ff) ? ff : null)
-     }
+     function bx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [ox, cx] = (0, Kx.useState)(Ax), Tx = (0, Kx.useRef)(null);
+       return (0, Kx.useLayoutEffect)((() => {
+         if (!xx) return;
+         const Kx = new ResizeObserver((() => {
+           Rx()
+         }));
+         Kx.observe(xx), Ex && Ex !== xx && Kx.observe(Ex);
+         let ox = [],
+           hx = null;
+ 
+         function Sx(xx, Ex, Hx) {
+           cx((Kx => Kx.top === xx && Kx.bottom === Ex && Kx.belowToasts === Hx ? Kx : {
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L703-L705` → after: `L222-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L222-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L222-L226) · [Before (L703-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L703-L705)

```diff
-     function uf() {
-       return df.currentUrl.getSearchParam(df.MATCH_REPLAY_PARAM)
-     }
+         function ax(xx) {
+           var Hx, Kx;
+           const rx = null !== (Hx = null === Ex || void 0 === Ex || null === (Kx = Ex.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 0;
+           return Math.ceil(xx + fx / 2) - Math.round(rx)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L707-L720` → after: `L228-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L228-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L228-L251) · [Before (L707-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L707-L720)

```diff
-     function Xf(ff) {
-       let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uf();
-       if (null === tf) return ff;
-       const If = new URL(ff, window.location.origin);
-       return If.searchParams.set(df.MATCH_REPLAY_PARAM, tf), If.pathname + If.search + If.hash
-     }
-     async function of(ff) {
-       (0, Df.j)(Df.c.matchDownloading);
-       try {
-         return {
-           bytes: await af.d.getMatchReplay(await sf.userContextManager.getCurrentUserContext(), ff),
-           source: {
-             fileName: ff.slice(ff.lastIndexOf("/") + 1)
-           }
+         function Rx() {
+           var Ex;
+           const vx = xx.getBoundingClientRect(),
+             Bx = Math.ceil(vx.bottom),
+             cx = function() {
+               var xx, Ex;
+               const Hx = Zx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
+               hx = rx ? document.querySelector(Yx) : null;
+               const vx = null === (xx = hx) || void 0 === xx ? void 0 : xx.closest(jx),
+                 Bx = null === (Ex = hx) || void 0 === Ex ? void 0 : Ex.closest(`.${px}`);
+               return ox = Gx(Kx, ox, hx && vx && Bx ? [...Hx, hx, vx, Bx] : Hx), Hx
+             }(),
+             Tx = function(xx) {
+               if (!hx) return null;
+               const Ex = hx.getBoundingClientRect();
+               return Ex.height <= 0 ? null : ux(hx, xx) ? ax(Ex.bottom) : null
+ ... (8 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L722-L730` → after: `L253-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L253-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L253-L263) · [Before (L722-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L722-L730)

```diff
-       } catch (If) {
-         const ff = If instanceof Ef.d && 435 === If.httpCode && ("object" === typeof(tf = If.responseBody) && null !== tf && tf.reason === bf.reason) ? Df.c.matchNotKept : Df.c.matchDownloadFailed;
-         throw new Error(ff.text, {
-           cause: If
-         })
-       } finally {
-         (0, Df.g)(Df.c.matchDownloading)
-       }
-       var tf
+         Tx.current = Rx;
+         const tx = setInterval(Rx, dx);
+         Rx(), window.addEventListener("resize", Rx);
+         const Ax = (0, Bx.p)(vx.h, Rx);
+         return () => {
+           Tx.current = null, Kx.disconnect(), clearInterval(tx), window.removeEventListener("resize", Rx), Ax()
+         }
+       }), [xx, Ex, Hx, rx]), (0, Kx.useLayoutEffect)((() => {
+         var xx;
+         null === (xx = Tx.current) || void 0 === xx || xx.call(Tx)
+       }), [ox.top, ox.belowToasts]), ox
```

#### 26. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L733` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L266) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L733)

```diff
-   11505: (ff, tf, If) => {
+   11376: (xx, Ex, Hx) => {
```

#### 27. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L735-L738` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L268-L269) · [Before (L735-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L735-L738)

```diff
-       c: () => nf,
-       g: () => df,
-       j: () => sf,
-       m: () => af
+       b: () => vx,
+       f: () => rx
```

#### 28. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L740-L849` → after: `L271-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L271-L278) · [Before (L740-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L740-L849)

```diff
-     var bf = If(28);
-     const ef = 1500,
-       Lf = 1e3,
-       nf = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (94 more removed lines; see GitHub link above)
+     let Kx = null;
+     const rx = function(xx) {
+         const Ex = {
+           cycle: xx,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Kx = Ex, () => {
+           Kx === Ex && (Kx = null)
```

#### 29. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L852-L900` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L281-L284) · [Before (L852-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L852-L900)

```diff
-       Ef = new Set(Object.values(nf).filter((ff => "Error" === ff.type)).map((ff => ff.text)));
- 
-     function af(ff) {
-       return ff instanceof Error && Ef.has(ff.message) ? ff.message : void 0
-     }
- 
-     function df(ff) {
-       bf.f.Os("hideBottomMessage", ff.text)
-     }
- 
-     function sf(ff) {
-       var tf;
-       const If = null !== (tf = ff.timeoutMs) && void 0 !== tf ? tf : "Error" === ff.type ? ef : Lf;
-       bf.f.Os("showBottomMessage", {
-         message: ff.text,
-         timeoutLength: If,
- ... (33 more removed lines; see GitHub link above)
+       vx = () => {
+         var xx;
+         return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L902` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L286) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L902)

```diff
-   11489: (ff, tf, If) => {
+   64141: (xx, Ex, Hx) => {
```

#### 31. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L907-L908` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L290) · [Before (L907-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L907-L908)

```diff
-       g: () => sf,
-       h: () => Df,
+       i: () => ox,
```

#### 32. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L910` → after: `L292-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L292-L294) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L910)

```diff
-       p: () => zf
+       m: () => px,
+       n: () => hx,
+       o: () => Tx
```

#### 33. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L912-L913` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L296-L298) · [Before (L912-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L912-L913)

```diff
-     var bf = If(876),
-       ef = If(6368);
+     const Kx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       rx = [0, 1, 2, 0, 2, 3],
+       vx = [4, 5];
```

#### 34. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L915-L916` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L300-L301) · [Before (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L915-L916)

```diff
-     function Lf(ff) {
-       return nf(ff) === bf.c.gameOrPluginOnPlayerAuthRejected.code
+     function Bx(xx, Ex, Hx, Kx, rx) {
+       for (let Bx = 0; Bx < 6; Bx++) vx.includes(Bx) === rx && Px(xx, Ex, Hx, Kx, Bx)
```

#### 35. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L919-L920` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L304-L305) · [Before (L919-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L919-L920)

```diff
-     function nf(ff) {
-       return "object" === typeof ff && null !== ff ? ff.code : void 0
+     function ox(xx, Ex, Hx, Kx) {
+       for (let rx = 0; rx < 6; rx++) Px(xx, Ex, Hx, Kx, rx)
```

#### 36. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L924-L925` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L308-L318) · [Before (L924-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L924-L925)

```diff
-     function af(ff) {
-       return "refused" === (null === ff || void 0 === ff ? void 0 : ff.at) && Ef.has(ff.code)
+     function fx(xx, Ex, Hx, Kx, rx) {
+       for (let vx = 0; vx < 3; vx++) {
+         const [Bx, fx] = [(vx + 1) % 3, (vx + 2) % 3];
+         for (const cx of [-1, 1])
+           for (const Tx of [-1, 1]) {
+             const px = [Hx[0], Hx[1], Hx[2]];
+             px[Bx] += cx * Kx[Bx] / 2, px[fx] += Tx * Kx[fx] / 2;
+             const hx = [rx, rx, rx];
+             hx[vx] = Kx[vx] + rx, ox(xx, Ex, px, hx)
+           }
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L929-L930` → after: `L321-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L321-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L321-L337) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L929-L930)

```diff
-     function sf() {
-       return df++, 1 === df ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function cx(xx, Ex, Hx, vx, Bx) {
+       for (let ox = 0; ox < 6; ox++)
+         for (const fx of [0, 1]) {
+           const [cx, Tx, px] = [fx + 2, fx + 1, (fx + 3) % 4], hx = xx.length / 3;
+           for (const [Ex, rx] of [
+               [fx, Tx],
+               [cx, Tx],
+               [cx, px],
+               [fx, px]
+             ])
+             for (let fx = 0; fx < 3; fx++) {
+               const cx = Kx[3 * (4 * ox + Ex) + fx],
+                 Tx = Kx[3 * (4 * ox + rx) + fx];
+               xx.push((cx + (Tx - cx) * Bx) * vx / 2 + Hx[fx])
+             }
+           for (const xx of rx) Ex.push(hx + xx)
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L933-L935` → after: `L340-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L340-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L340-L354) · [Before (L933-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L933-L935)

```diff
-     function Df(ff) {
-       var tf;
-       return null !== (tf = Object.keys(ef.b).find((tf => ef.b[tf] === ff))) && void 0 !== tf ? tf : null
+     function Tx(xx, Ex, Hx) {
+       const Kx = [Ex[0] - xx[0], Ex[1] - xx[1], Ex[2] - xx[2]],
+         rx = [(xx[0] + Ex[0]) / 2, (xx[1] + Ex[1]) / 2, (xx[2] + Ex[2]) / 2],
+         vx = [];
+       for (let Bx = 0; Bx < 3; Bx++) {
+         const ox = (Bx + 1) % 3,
+           fx = (Bx + 2) % 3;
+         for (const cx of [xx[ox], Ex[ox]])
+           for (const Tx of [xx[fx], Ex[fx]]) {
+             const xx = [0, 0, 0],
+               Ex = [Hx, Hx, Hx];
+             xx[Bx] = rx[Bx], Ex[Bx] = Kx[Bx] + Hx, xx[ox] = cx, xx[fx] = Tx, vx.push([xx, Ex])
+           }
+       }
+       return vx
```

#### 39. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L938-L945` → after: `L357-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L357-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L357-L382) · [Before (L938-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L938-L945)

```diff
-     function zf(ff) {
-       return "notWhitelisted" === ff ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const uf = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     function px(xx, Ex, Hx) {
+       const Kx = Ex[0][0],
+         rx = [],
+         vx = [];
+       for (const [Bx, fx] of Ex) ox(rx, vx, [Bx[0] - Kx[0], Bx[1] - Kx[1], Bx[2] - Kx[2]], fx);
+       return xx.createGameMesh({
+         positions: rx,
+         indices: vx
+       }, Hx, Kx)
+     }
+ 
+     function hx(xx, Ex, Hx, Kx) {
+       const rx = [],
+         vx = [];
+       for (const [Bx, fx, cx, Tx, px, hx] of Ex) ox(rx, vx, [Tx + .5, px + .5, hx + .5], [Bx, fx, cx]);
+       return xx.createGameMesh({
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L948` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L385) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L948)

```diff
-   11550: (ff, tf, If) => {
+   64291: (xx, Ex, Hx) => {
```

#### 41. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L950` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L387) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L950)

```diff
-       e: () => nf
+       c: () => ox
```

#### 42. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L952-L954` → after: `L389-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L389-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L389-L396) · [Before (L952-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L952-L954)

```diff
-     var bf = If(22),
-       ef = If(1144),
-       Lf = If(99);
+     var Kx = Hx(64284);
+     const rx = 5,
+       vx = [0, 0, 0],
+       Bx = {
+         x: 0,
+         y: 0,
+         distSq: 0
+       };
```

#### 43. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L956-L958` → after: `L398-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L398-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L398-L404) · [Before (L956-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L956-L958)

```diff
-     function nf() {
-       const ff = bf.c.get("clientEscMenuOptions");
-       return bf.c.get("isTouchScreen") || (0, Lf.isMobile)() ? (0, ef.m)(ff) : ff.mouseSensitivity
+     function ox(xx, Ex, Hx, ox, fx, cx) {
+       let [Tx, px, hx] = ox;
+       const Px = (Tx + .5 - Hx[0]) ** 2 + (px - Hx[1]) ** 2 + (hx + .5 - Hx[2]) ** 2;
+       let Zx = null;
+       Px <= cx ** 2 && (vx[0] = Tx + .5, vx[1] = px + fx, vx[2] = hx + .5, Zx = Ex.projectWorldPosToViewport(vx));
+       const jx = null !== Zx && Zx.x > -rx && Zx.x < 100 + rx && Zx.y > -rx && Zx.y < 100 + rx;
+       return (0, Kx.d)(xx, !jx), jx ? (Bx.x = Zx.x, Bx.y = Zx.y, Bx.distSq = Px, Bx) : null
```

#### 44. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L961` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L407) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L961)

```diff
-   11486: (ff, tf, If) => {
+   40256: (xx, Ex, Hx) => {
```

#### 45. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L964` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L410) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L964)

```diff
-       f: () => af
+       i: () => vx
```

#### 46. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L966-L974` → after: `L412-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L412-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L412-L434) · [Before (L966-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L966-L974)

```diff
-     var bf = If(452);
- 
-     function ef(ff) {
-       if (!ff.startsWith("{")) return ff;
-       let tf;
-       try {
-         tf = JSON.parse(ff)
-       } catch {
-         return ff
+     var Kx = Hx(76);
+     class rx {
+       constructor() {
+         this.value = null, this.listeners = new Set
+       }
+       set(xx) {
+         if (xx !== this.value) {
+           this.value = xx;
+           for (const xx of this.listeners) xx()
+         }
+       }
+       claim(xx) {
+         return this.set(xx), () => {
+           this.value === xx && this.set(null)
+         }
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L988` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L439-L442) · [Before (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L988)

```diff
-       return (0, Lf.w)(nf.f.get().getCurrentLanguageCode(), ff.translationKey, ff.params)
+       const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
+       return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
+         Hx(xx.get())
+       })))), [xx]), Ex
```

#### 48. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L993` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L463) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L993)

```diff
-       return "string" === typeof tf ? tf : Ef(tf)
+       Hx.hidden !== Ex && (Hx.hidden = Ex, xx.hidden = Ex)
```

#### 49. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L996` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L466) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L996)

```diff
-     function df(ff) {
+     function Bx(xx, Ex, Hx) {
```

#### 50. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L998-L1003` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/200.js#L468) · [Before (L998-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/200.js#L998-L1003)

```diff
-       return "string" === typeof tf ? tf : Ef({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: Ef(tf)
-         }
-       })
+       Kx.x === Ex && Kx.y === Hx || (Kx.x = Ex, Kx.y = Hx, xx.style.translate = `${Ex}vw ${Hx}vh`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/201.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/201.js#L4)

```diff
-   37515: (ff, tf, If) => {
+   40687: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L9-L107` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/201.js#L8-L22) · [Before (L9-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/201.js#L9-L107)

```diff
-       i: () => yf
-     });
-     var bf = If(77),
-       ef = If(440),
-       Lf = If(3952),
-       nf = If(1768),
-       Ef = If(1686),
-       af = If(1379),
-       df = If(22),
-       sf = If(37517),
-       Df = If(37519),
-       zf = If(37553);
-     const uf = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function Xf(ff, tf) {
-       const If = 0 === ff.kills ? null : tf(1 === ff.kills && ff.finalKill ? "postMatch:potgFinalKill" : uf[Math.min(ff.kills, uf.length - 1)]);
- ... (83 more removed lines; see GitHub link above)
+       h: () => Px,
+       i: () => ux,
+       l: () => hx,
+       n: () => Gx,
+       p: () => Sx
+     });
+     var Kx = Hx(37471),
+       rx = Hx(4058),
+       vx = Hx(4066),
+       Bx = Hx(11376),
+       ox = Hx(1766),
+       fx = Hx(40256),
+       cx = Hx(76),
+       Tx = Hx(89),
+       px = Hx(1482);
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L110-L128` → after: `L25-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L25-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/201.js#L25-L80) · [Before (L110-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/201.js#L110-L128)

```diff
-       const ff = yf(),
-         tf = function() {
-           const [ff, tf] = (0, bf.useState)(Yf);
-           return (0, bf.useEffect)((() => {
-             const ff = () => {
-               tf(Yf)
-             };
-             return Af.add(ff), ff(), () => {
-               Af.delete(ff)
-             }
-           }), []), ff
-         }(),
-         If = (0, of.h)(),
-         ef = (0, sf.b)(),
-         {
-           isUiHidden: Lf
- ... (3 more removed lines; see GitHub link above)
+       var xx;
+       return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
+         children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
+       })
+     }
+ 
+     function Px(xx) {
+       var Ex;
+       let {
+         show: Hx
+       } = xx;
+       (0, ox.j)(rx.i, (0, rx.C)());
+       const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
+       return (0, cx.useEffect)((() => {
+         var xx;
+         Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L131-L144` → after: `L83-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/201.js#L83-L88) · [Before (L131-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/201.js#L131-L144)

```diff
-       const {
-         isTouchScreen: ff,
-         openEverythingMenuName: tf
-       } = (0, df.m)(["isTouchScreen", "openEverythingMenuName"]);
-       return !ff && null !== tf && tf !== ef.r.SHOP
-     }
-     const Rf = (0, bf.memo)((function() {
-       const ff = Vf(),
-         tf = jf(),
-         If = null !== ff && !tf,
-         ef = (0, bf.useRef)(null);
-       return Bf(ef, If), If ? (0, Qf.jsx)("div", {
-         ref: ef,
-         className: "MatchReplayCardStandalone",
+       const xx = (0, fx.i)(Gx);
+       return (0, px.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === xx ? void 0 : {
+           "--top-hud-floor": `${xx}px`
+         },
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L146-L150` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/201.js#L90) · [Before (L146-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/201.js#L146-L150)

```diff
-           offer: ff,
-           escHint: !0,
-           close: () => {
-             Sf(ff.key)
-           }
+           placement: "topCentre"
```

#### 6. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L152-L607` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/201.js#L92-L95) · [Before (L152-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/201.js#L152-L607)

```diff
-       }) : null
-     }));
- 
-     function Pf() {
-       const ff = Vf(),
-         tf = jf(),
-         {
-           crosshairGameView: If
-         } = (0, df.m)(["crosshairGameView"]);
-       return null === ff || !tf || If ? null : (0, Qf.jsx)("div", {
-         className: "MatchReplayMenuRow",
-         children: (0, Qf.jsx)(mf, {
-           offer: ff,
-           close: () => {
-             Sf(ff.key)
-           }
- ... (440 more removed lines; see GitHub link above)
+       })
+     }
+   },
+   37471: (xx, Ex, Hx) => {
```

#### 7. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L611-L695` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/201.js#L99-L100) · [Before (L611-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/201.js#L611-L695)

```diff
-     var bf = If(2455),
-       ef = If(5946);
- 
-     function Lf() {
-       const ff = (0, ef.o)(),
-         tf = (0, bf.g)("replay", (ff => null !== ff));
-       return ff || tf
-     }
-   },
-   37519: (ff, tf, If) => {
-     If.d(tf, {
-       c: () => Xf,
-       e: () => of,
-       g: () => Cf
-     });
-     var bf = If(2412),
- ... (69 more removed lines; see GitHub link above)
+     var Kx = Hx(6418),
+       rx = Hx(6404);
```

#### 8. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L706-L712` → after: `L111-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L111-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/201.js#L111-L258) · [Before (L706-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/201.js#L706-L712)

```diff
-       return (0, ef.d)(!0, If, Lf, af), (0, bf.b)(Ef, If), If || nf ? tf : null
-     }
-   },
-   37571: (ff, tf, If) => {
-     If.d(tf, {
-       D: () => zf,
-       G: () => lf,
+       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
+     }
+   },
+   11376: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => vx,
+       f: () => rx
+     });
+     let Kx = null;
+     const rx = function(xx) {
+         const Ex = {
+           cycle: xx,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Kx = Ex, () => {
+           Kx === Ex && (Kx = null)
+ ... (132 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L714-L972` → after: `L260-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L260-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/201.js#L260-L292) · [Before (L714-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/201.js#L714-L972)

```diff
-       g: () => wf,
-       k: () => of,
-       l: () => Cf,
-       m: () => af,
-       n: () => df,
-       q: () => sf,
-       r: () => Df,
-       s: () => Jf,
-       v: () => rf,
-       z: () => Tf
-     });
-     var bf = If(77),
-       ef = If(4531),
-       Lf = If(4089),
-       nf = If(28),
-       Ef = If(5975);
- ... (243 more removed lines; see GitHub link above)
+       i: () => vx
+     });
+     var Kx = Hx(76);
+     class rx {
+       constructor() {
+         this.value = null, this.listeners = new Set
+       }
+       set(xx) {
+         if (xx !== this.value) {
+           this.value = xx;
+           for (const xx of this.listeners) xx()
+         }
+       }
+       claim(xx) {
+         return this.set(xx), () => {
+           this.value === xx && this.set(null)
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (b4ruis.e87503e6 → bvbs3a.145410a6)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   11514: (ff, tf, If) => {
+   11451: (xx, Ex, Hx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L6-L7)

```diff
-       d: () => Lf,
-       f: () => Ef
+       e: () => Bx
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L9-L46` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L8-L10) · [Before (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L9-L46)

```diff
-     var bf = If(861),
-       ef = If(2036);
-     class Lf {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(ff) || this.marks.set(ff, tf)
-       }
-       markAnswer(ff, tf) {
-         this.mark("ahead" === ff ? "phase_ahead_answered" : "phase_own_answered", tf.at);
-         const If = "ahead" === ff ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === tf.askedAt || this.asks.has(If) || this.asks.set(If, {
-           sentAtMs: tf.askedAt,
-           readAtMs: tf.at
- ... (22 more removed lines; see GitHub link above)
+     var Kx = Hx(11457),
+       rx = Hx(735),
+       vx = Hx(799);
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L49` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L13-L22) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L49)

```diff
-       nf.mark(ff)
+       var Ex, Hx;
+       if ((0, rx.F)(xx)) return !0;
+       const Bx = null !== (Ex = null === (Hx = vx.siteUsedData[vx.siteUsed]) || void 0 === Hx ? void 0 : Hx.adConfig.showRewardedAds) && void 0 !== Ex && Ex;
+       for (const rx in xx) {
+         const Ex = xx[rx];
+         if (null !== Ex && void 0 !== Ex && Ex.items)
+           for (const xx in Ex.items)
+             if ((0, Kx.m)(Ex.items[xx], Bx)) return !1
+       }
+       return !0
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L52` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L25) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L52)

```diff
-   11508: (ff, tf, If) => {
+   63994: (xx, Ex, Hx) => {
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L54-L57` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L27-L29) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L54-L57)

```diff
-       importClientLoad: () => Df,
-       loadWasmPlay: () => Xf,
-       loadWasmPlayAhead: () => of,
-       loadWasmPreviews: () => Cf
+       getClientGameLeaderboardKey: () => Kx.w,
+       getClientGameMapKey: () => Kx.x,
+       shopIsEmpty: () => rx.e
```

#### 7. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L59-L69` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L31-L36) · [Before (L59-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L59-L69)

```diff
-     var bf = If(5463),
-       ef = If(2970),
-       Lf = If(2746),
-       nf = If(6448),
-       Ef = If(4680),
-       af = If(6487),
-       df = If(11514);
-     let sf = null;
- 
-     function Df() {
-       return Promise.all([If.e(104), If.e(119), If.e(272), If.e(155), If.e(174), If.e(173), If.e(81)]).then((() => If(41979)))
+     var Kx = Hx(4058),
+       rx = Hx(11451)
+   },
+   11457: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       return !xx.hidden && (Ex || !xx.isRewardedAd)
```

#### 8. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L72-L73` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L39-L40) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L72-L73)

```diff
-     function zf() {
-       return Promise.all([If.e(100), If.e(104), If.e(119), If.e(272), If.e(155), If.e(174), If.e(251), If.e(173), If.e(103), If.e(275), If.e(282), If.e(123), If.e(310), If.e(88)]).then((() => If(42024)))
+     function rx(xx) {
+       return "object" === typeof xx ? xx.option : xx
```

#### 9. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L76-L77` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L43-L50) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L76-L77)

```diff
-     function uf() {
-       Promise.all([If.e(97), If.e(101), If.e(98), If.e(100), If.e(102), If.e(99), If.e(119), If.e(308), If.e(309), If.e(118), If.e(290), If.e(278), If.e(123), If.e(61)]).then((() => If(42211))).catch((() => {}))
+     function vx(xx, Ex) {
+       var Hx;
+       if ("dropdown" === (null === (Hx = xx.userInput) || void 0 === Hx ? void 0 : Hx.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
+         for (const Hx of xx.userInput.dropdownOptions)
+           if (rx(Hx) === Ex) return "object" === typeof Hx ? Hx.cost : xx.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", Ex)
+       }
+       return xx.cost
```

#### 10. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L80-L90` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L53-L56) · [Before (L80-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L80-L90)

```diff
-     function Xf() {
-       return nf.d.cancelDownloadForJoin(), (0, Ef.c)(), (0, ef.c)(), (0, af.f)(), (0, Lf.i)(), uf(), Df().then((ff => {
-         let {
-           startJoinLoad: tf
-         } = ff;
-         tf()
-       }), (() => {})), sf ??= zf().then((ff => ((0, df.f)("phase_chunk"), ff.startWasmPlay(), (0, df.f)("phase_start"), ff.followPageUiPack((ff => {
-         bf.d.showGamePack(ff)
-       })), ff)), (ff => {
-         throw sf = null, ff
-       })), sf
+     function Bx(xx, Ex, Hx) {
+       var Kx;
+       const rx = null !== (Kx = Hx.excludedPlayers) && void 0 !== Kx ? Kx : [Ex];
+       return xx.filter((xx => !rx.includes(xx)))
```

#### 11. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L92-L103` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/202.js#L58-L63) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/202.js#L92-L103)

```diff
- 
-     function of() {
-       return uf(), If.e(149).then((() => If(42268))).catch((() => {})), zf().then((() => {
-         (0, df.f)("phase_chunk")
-       }))
-     }
- 
-     function Cf() {
-       return zf().then((ff => {
-         ff.startWasmPreviews(), ff.prefetchWasmPreviews()
-       }))
-     }
+     Hx.d(Ex, {
+       c: () => vx,
+       f: () => rx,
+       j: () => Bx,
+       m: () => Kx
+     })
```
