# Changed — Bundle Modifications Report (Part 007 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `7 / 73` (**382** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (150 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 140. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2864-L2868` → after: `L2450-L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2450-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2450-L2493) · [Before (L2864-L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2864-L2868)

```diff
-     function vx(xx, Hx) {
-       if (xx) {
-         if ("string" === typeof xx) return xH(xx, Hx);
-         var Ox = Object.prototype.toString.call(xx).slice(8, -1);
-         return "Object" === Ox && xx.constructor && (Ox = xx.constructor.name), "Map" === Ox || "Set" === Ox ? Array.from(xx) : "Arguments" === Ox || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(Ox) ? xH(xx, Hx) : void 0
+         function Fe(ee) {
+           let Ee = ee.x,
+             Ne = ee.y,
+             Qe = ee.width,
+             Fe = ee.height;
+           Me = Math.min(Me, Ee - Qe / 2), Pe = Math.max(Pe, Ee + Qe / 2), Be = Math.min(Be, Ne - Fe / 2), fe = Math.max(fe, Ne + Fe / 2)
+         }
+         ee.nodes().forEach((Me => Fe(ee.node(Me)))), ee.edges().forEach((Me => {
+           let Pe = ee.edge(Me);
+           Object.hasOwn(Pe, "x") && Fe(Pe)
+         })), Me -= Ne, Be -= Qe, ee.nodes().forEach((Pe => {
+           let fe = ee.node(Pe);
+           fe.x -= Me, fe.y -= Be
+         })), ee.edges().forEach((Pe => {
+           let fe = ee.edge(Pe);
+           fe.points.forEach((ee => {
+ ... (28 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2873-L2875` → after: `L2498-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2498-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2498-L2506) · [Before (L2873-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2873-L2875)

```diff
-       (null == Hx || Hx > xx.length) && (Hx = xx.length);
-       for (var Ox = 0, rx = new Array(Hx); Ox < Hx; Ox++) rx[Ox] = xx[Ox];
-       return rx
+       ee.nodes().forEach((Pe => {
+         let Be = ee.node(Pe),
+           fe = Me.node(Pe);
+         Be && (Be.x = fe.x, Be.y = fe.y, Be.order = fe.order, Be.rank = fe.rank, Me.children(Pe).length && (Be.width = fe.width, Be.height = fe.height))
+       })), ee.edges().forEach((Pe => {
+         let Be = ee.edge(Pe),
+           fe = Me.edge(Pe);
+         Be.points = fe.points, Object.hasOwn(fe, "x") && (Be.x = fe.x, Be.y = fe.y)
+       })), ee.graph().width = Me.graph().width, ee.graph().height = Me.graph().height
```

#### 142. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2877-L2892` → after: `L2508-L2520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2508-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2508-L2520) · [Before (L2877-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2877-L2892)

```diff
-     var HH = 1e-4,
-       OH = function(xx, Hx) {
-         return [0, 3 * xx, 3 * Hx - 6 * xx, 3 * xx - 3 * Hx + 1]
-       },
-       rH = function(xx, Hx) {
-         return xx.map((function(xx, Ox) {
-           return xx * Math.pow(Hx, Ox)
-         })).reduce((function(xx, Hx) {
-           return xx + Hx
-         }))
-       },
-       KH = function(xx, Hx) {
-         return function(Ox) {
-           var rx = OH(xx, Hx);
-           return rH(rx, Ox)
-         }
+     var uP = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
+       ZP = {
+         ranksep: 50,
+         edgesep: 20,
+         nodesep: 50,
+         rankdir: "TB",
+         rankalign: "center"
+       },
+       SP = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
+       rP = ["width", "height", "rank"],
+       IP = {
+         width: 0,
+         height: 0
```

#### 143. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2894-L2945` → after: `L2522-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2522-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2522-L2529) · [Before (L2894-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2894-L2945)

```diff
-       hH = function() {
-         for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-         var rx = Hx[0],
-           Kx = Hx[1],
-           hx = Hx[2],
-           cx = Hx[3];
-         if (1 === Hx.length) switch (Hx[0]) {
-           case "linear":
-             rx = 0, Kx = 0, hx = 1, cx = 1;
-             break;
-           case "ease":
-             rx = .25, Kx = .1, hx = .25, cx = 1;
-             break;
-           case "ease-in":
-             rx = .42, Kx = 0, hx = 1, cx = 1;
-             break;
- ... (36 more removed lines; see GitHub link above)
+       DP = ["minlen", "weight", "width", "height", "labeloffset"],
+       bP = {
+         minlen: 1,
+         weight: 1,
+         width: 0,
+         height: 0,
+         labeloffset: 10,
+         labelpos: "r"
```

#### 144. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2947-L2977` → after: `L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2531) · [Before (L2947-L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2947-L2977)

```diff
-       cH = function() {
-         for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-         var rx = Hx[0];
-         if ("string" === typeof rx) switch (rx) {
-           case "ease":
-           case "ease-in-out":
-           case "ease-out":
-           case "ease-in":
-           case "linear":
-             return hH(rx);
-           case "spring":
-             return function() {
-               var xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-                 Hx = xx.stiff,
-                 Ox = void 0 === Hx ? 100 : Hx,
-                 rx = xx.damping,
- ... (15 more removed lines; see GitHub link above)
+       vP = ["labelpos"];
```

#### 145. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2980-L2994` → after: `L2534-L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2534-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2534-L2549) · [Before (L2980-L2994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2980-L2994)

```diff
-       return JH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, JH(xx)
-     }
- 
-     function tH(xx) {
-       return function(xx) {
-         if (Array.isArray(xx)) return IH(xx)
-       }(xx) || function(xx) {
-         if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
-       }(xx) || XH(xx) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       let Me = new We({
+           multigraph: !0,
+           compound: !0
+         }),
+         Pe = aP(ee.graph());
+       return Me.setGraph(Object.assign({}, ZP, AP(Pe, uP), MM(Pe, SP))), ee.nodes().forEach((Pe => {
+         let Be = AP(aP(ee.node(Pe)), rP);
+         Object.keys(IP).forEach((ee => {
+           void 0 === Be[ee] && (Be[ee] = IP[ee])
+         })), Me.setNode(Pe, Be);
+         let fe = ee.parent(Pe);
+         void 0 !== fe && Me.setParent(Pe, fe)
+       })), ee.edges().forEach((Pe => {
+         let Be = aP(ee.edge(Pe));
+         Me.setEdge(Pe, Object.assign({}, bP, AP(Be, DP), MM(Be, vP)))
+       })), Me
```

#### 146. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2998-L3005` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2553) · [Before (L2998-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2998-L3005)

```diff
-       var Ox = Object.keys(xx);
-       if (Object.getOwnPropertySymbols) {
-         var rx = Object.getOwnPropertySymbols(xx);
-         Hx && (rx = rx.filter((function(Hx) {
-           return Object.getOwnPropertyDescriptor(xx, Hx).enumerable
-         }))), Ox.push.apply(Ox, rx)
-       }
-       return Ox
+       return PM(MM(ee, Me), Number)
```

#### 147. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L3009-L19629` → after: `L2557-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2557-L2561) · [Before (L3009-L19629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L3009-L19629)

```diff
-       for (var Hx = 1; Hx < arguments.length; Hx++) {
-         var Ox = null != arguments[Hx] ? arguments[Hx] : {};
-         Hx % 2 ? SH(Object(Ox), !0).forEach((function(Hx) {
-           oH(xx, Hx, Ox[Hx])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : SH(Object(Ox)).forEach((function(Hx) {
-           Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
-         }))
-       }
-       return xx
-     }
- 
-     function oH(xx, Hx, Ox) {
-       return (Hx = function(xx) {
-         var Hx = function(xx, Hx) {
-           if ("object" !== JH(xx) || null === xx) return xx;
-           var Ox = xx[Symbol.toPrimitive];
- ... (16605 more removed lines; see GitHub link above)
+       let Me = {};
+       return ee && Object.entries(ee).forEach((ee => {
+         let [Pe, Be] = ee;
+         "string" == typeof Pe && (Pe = Pe.toLowerCase()), Me[Pe] = Be
+       })), Me
```

#### 148. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L19633-L19674` → after: `L2565-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2565-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2565-L2580) · [Before (L19633-L19674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L19633-L19674)

```diff
-       return Px = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, Px(xx)
-     }
-     var zx = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
- ... (26 more removed lines; see GitHub link above)
+       let Me = He(ee),
+         Pe = new We({
+           compound: !0,
+           multigraph: !0
+         }).setGraph({});
+       return ee.nodes().forEach((Me => {
+         Pe.setNode(Me, {
+           label: Me
+         }), Pe.setParent(Me, "layer" + ee.node(Me).rank)
+       })), ee.edges().forEach((ee => Pe.setEdge(ee.v, ee.w, {}, ee.name))), Me.forEach(((ee, Me) => {
+         let Be = "layer" + Me;
+         Pe.setNode(Be, {
+           rank: "same"
+         }), ee.reduce(((ee, Me) => (Pe.setEdge(ee, Me, {
+           style: "invis"
+         }), Me)))
```

#### 149. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L19677-L19756` → after: `L2583-L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2583-L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2583-L2585) · [Before (L19677-L19756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L19677-L19756)

```diff
- 
-     function Gx(xx, Hx) {
-       var Ox = dx(xx, Hx);
-       return Ox && Ox[0]
-     }
-     var bx = function(xx) {
-         if (!xx || !xx.props) return !1;
-         var Hx = xx.props,
-           Ox = Hx.width,
-           rx = Hx.height;
-         return !(!(0, jx.v)(Ox) || Ox <= 0 || !(0, jx.v)(rx) || rx <= 0)
-       },
-       Mx = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       Qx = function(xx) {
-         return xx && xx.type && tx()(xx.type) && Mx.indexOf(xx.type) >= 0
-       },
- ... (64 more removed lines; see GitHub link above)
+     var wP = {
+         time: je,
+         notime: se
```

#### 150. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L19910-L20319` → after: `L2588-L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2588-L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2588-L2594) · [Before (L19910-L20319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L19910-L20319)

```diff
-         svg: ["viewBox", "children"],
-         polygon: tx,
-         polyline: tx
-       },
-       Dx = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       ox = function(xx, Hx) {
-         if (!xx || "function" === typeof xx || "boolean" === typeof xx) return null;
-         var Ox = xx;
-         if ((0, rx.isValidElement)(xx) && (Ox = xx.props), !hx()(Ox)) return null;
-         var Kx = {};
-         return Object.keys(Ox).forEach((function(xx) {
-           Dx.includes(xx) && (Kx[xx] = Hx || function(Hx) {
-             return Ox[xx](Ox, Hx)
-           })
-         })), Kx
-       },
- ... (394 more removed lines; see GitHub link above)
+         graphlib: Ee,
+         version: EM,
+         layout: iP,
+         debug: oP,
+         util: {
+           time: je,
+           notime: se
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L5-L251` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4) · [Before (L5-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L5-L251)

```diff
-   7737: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       Graph: () => Rx,
-       debug: () => bO,
-       default: () => QO,
-       graphlib: () => hx,
-       layout: () => XO,
-       util: () => MO,
-       version: () => hH
-     });
-     var rx = Object.defineProperty,
-       Kx = (xx, Hx, Ox) => ((xx, Hx, Ox) => Hx in xx ? rx(xx, Hx, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Ox
- ... (231 more removed lines; see GitHub link above)
+   39177: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L253-L288` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L6) · [Before (L253-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L253-L288)

```diff
-       let Kx = "" + Hx,
-         hx = "" + Ox;
-       if (!xx && Kx > hx) {
-         let xx = Kx;
-         Kx = hx, hx = xx
-       }
-       return Kx + "\x01" + hx + "\x01" + (void 0 === rx ? "\0" : rx)
-     }
- 
-     function ix(xx, Hx) {
-       return ox(xx, Hx.v, Hx.w, Hx.name)
-     }
- 
-     function Xx(xx) {
-       let Hx = {
-           options: {
- ... (20 more removed lines; see GitHub link above)
+       return !(Pe && !ee.aimable) && (!Me || ee.gun && "head" !== Be)
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L292-L299` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L10) · [Before (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L292-L299)

```diff
-       return xx.edges().map((Hx => {
-         let Ox = xx.edge(Hx),
-           rx = {
-             v: Hx.v,
-             w: Hx.w
-           };
-         return void 0 !== Hx.name && (rx.name = Hx.name), void 0 !== Ox && (rx.value = Ox), rx
-       }))
+       return Math.max(.1 * ee, 1)
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L302-L312` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L13-L14) · [Before (L302-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L302-L312)

```diff
-     function Nx(xx) {
-       let Hx = new tx(xx.options);
-       return void 0 !== xx.value && Hx.setGraph(xx.value), xx.nodes.forEach((xx => {
-         Hx.setNode(xx.v, xx.value), xx.parent && Hx.setParent(xx.v, xx.parent)
-       })), xx.edges.forEach((xx => {
-         Hx.setEdge({
-           v: xx.v,
-           w: xx.w,
-           name: xx.name
-         }, xx.value)
-       })), Hx
+     function Ee(ee, Me) {
+       return !ee && Me
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L314-L316` → after: `L16-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L16-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L16-L25) · [Before (L314-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L314-L316)

```diff
-     Jx({}, {
-       read: () => Nx,
-       write: () => Xx
+     Pe.d(Me, {
+       e: () => Ee,
+       f: () => fe,
+       i: () => Be
+     })
+   },
+   39180: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Qe,
+       g: () => Ne
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L318-L458` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L27-L31) · [Before (L318-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L318-L458)

```diff
-     var Ax = {};
-     Jx(Ax, {
-       CycleException: () => bx,
-       bellmanFord: () => Tx,
-       components: () => ax,
-       dijkstra: () => Wx,
-       dijkstraAll: () => Yx,
-       findCycles: () => ux,
-       floydWarshall: () => Gx,
-       isAcyclic: () => Qx,
-       postorder: () => lx,
-       preorder: () => ex,
-       prim: () => px,
-       shortestPaths: () => Ex,
-       tarjan: () => Fx,
-       topsort: () => Mx
- ... (125 more removed lines; see GitHub link above)
+     let Be = null;
+     const fe = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L460-L618` → after: `L33-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L33-L38) · [Before (L460-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L460-L618)

```diff
-       zx = () => 1;
- 
-     function Wx(xx, Hx, Ox, rx) {
-       return function(xx, Hx, Ox, rx) {
-         let Kx, hx, cx = {},
-           Jx = new Px,
-           tx = function(xx) {
-             let Hx = xx.v !== Kx ? xx.v : xx.w,
-               rx = cx[Hx];
-             if (!rx) return;
-             let tx = Ox(xx),
-               Sx = hx.distance + tx;
-             if (tx < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + xx + " Weight: " + tx);
-             Sx < rx.distance && (rx.distance = Sx, rx.predecessor = Kx, Jx.decrease(Hx, Sx))
-           };
-         for (xx.nodes().forEach((function(xx) {
- ... (143 more removed lines; see GitHub link above)
+       Ee = {
+         crosshairAccuracy: ee => {
+           const Me = fe.crosshairAccuracy.at(-1);
+           Me ? Me.hook(ee) : Be = ee
+         },
+         turnDamageIndicators: ee => {
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L620` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L40) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L620)

```diff
-           return null != (Ox = xx.isDirected() ? xx.successors(Hx) : xx.neighbors(Hx)) ? Ox : []
+           null === (Me = fe.turnDamageIndicators.at(-1)) || void 0 === Me || Me.hook(ee)
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L622-L699` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L42-L44) · [Before (L622-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L622-L699)

```diff
-         cx = {};
-       return Hx.forEach((function(Hx) {
-         if (!xx.hasNode(Hx)) throw new Error("Graph does not have node: " + Hx);
-         Kx = sx(xx, Hx, "post" === Ox, cx, hx, rx, Kx)
-       })), Kx
-     }
- 
-     function sx(xx, Hx, Ox, rx, Kx, hx, cx) {
-       return Hx in rx || (rx[Hx] = !0, Ox || (cx = hx(cx, Hx)), Kx(Hx).forEach((function(Hx) {
-         cx = sx(xx, Hx, Ox, rx, Kx, hx, cx)
-       })), Ox && (cx = hx(cx, Hx))), cx
-     }
- 
-     function nx(xx, Hx, Ox) {
-       return mx(xx, Hx, Ox, (function(xx, Hx) {
-         return xx.push(Hx), xx
- ... (62 more removed lines; see GitHub link above)
+         turnSoundCues: ee => {
+           var Me;
+           null === (Me = fe.turnSoundCues.at(-1)) || void 0 === Me || Me.hook(ee)
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L759-L769` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L49-L55) · [Before (L759-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L759-L769)

```diff
-       if (Hx.length > Bx) {
-         let Ox = function(xx) {
-           let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx,
-             Ox = [];
-           for (let rx = 0; rx < xx.length; rx += Hx) {
-             let Kx = xx.slice(rx, rx + Hx);
-             Ox.push(Kx)
-           }
-           return Ox
-         }(Hx);
-         return xx(...Ox.map((Hx => xx(...Hx))))
+       const Pe = {
+           hook: Me
+         },
+         Ne = fe[ee];
+       if (Ne.push(Pe), "crosshairAccuracy" === ee && null !== Be) {
+         const ee = Be;
+         Be = null, Ee.crosshairAccuracy(ee)
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L771-L787` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L57-L58) · [Before (L771-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L771-L787)

```diff
-       return xx(...Hx)
-     }
- 
-     function gx(xx) {
-       let Hx = xx.nodes().map((Hx => {
-         let Ox = xx.node(Hx).rank;
-         return void 0 === Ox ? Number.MIN_VALUE : Ox
-       }));
-       return Zx(Math.max, Hx)
-     }
- 
-     function Cx(xx, Hx) {
-       let Ox = Date.now();
-       try {
-         return Hx()
-       } finally {
- ... (1 more removed lines; see GitHub link above)
+       return () => {
+         const ee = Ne.indexOf(Pe); - 1 !== ee && Ne.splice(ee, 1)
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L791-L812` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L62) · [Before (L791-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L791-L812)

```diff
-     function kx(xx, Hx) {
-       return Hx()
-     }
-     var yx = 0;
- 
-     function vx(xx) {
-       return xx + "" + ++yx
-     }
- 
-     function xH(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == Hx && (Hx = xx, xx = 0);
-       let rx = xx => xx < Hx;
-       Ox < 0 && (rx = xx => Hx < xx);
-       let Kx = [];
-       for (let hx = xx; rx(hx); hx += Ox) Kx.push(hx);
- ... (6 more removed lines; see GitHub link above)
+     function Qe() {
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L817-L847` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L74) · [Before (L817-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L817-L847)

```diff
-       let Ox;
-       return Ox = "string" == typeof Hx ? xx => xx[Hx] : Hx, Object.entries(xx).reduce(((xx, Hx) => {
-         let [rx, Kx] = Hx;
-         return xx[rx] = Ox(Kx, rx), xx
-       }), {})
-     }
-     var rH = "\0";
- 
-     function KH(xx, Hx, Ox) {
-       var rx, Kx, hx, cx, Jx, tx;
-       if (!(xx && Hx && Ox && "edge" === Hx.dummy && "edge" === Ox.dummy && Hx.edgeObj && Ox.edgeObj && xx[Hx.edgeObj.v] && xx[Ox.edgeObj.v] && xx[Hx.edgeObj.w] && xx[Ox.edgeObj.w])) return 0;
-       let Sx = !0;
-       Hx.edgeObj.w === Ox.edgeObj.w && (Sx = !1);
-       let Dx = Sx ? null != (Kx = null == (rx = xx[Hx.edgeObj.v]) ? void 0 : rx.rank) ? Kx : NaN : null != (cx = null == (hx = xx[Hx.edgeObj.w]) ? void 0 : hx.rank) ? cx : NaN,
-         ox = Object.entries(xx).find((xx => {
-           var Ox, rx;
- ... (15 more removed lines; see GitHub link above)
+       return ee && !Me
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L850-L851` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L77-L78) · [Before (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L850-L851)

```diff
-     function JH(xx, Hx) {
-       if ("_next" !== xx && "_prev" !== xx) return Hx
+     function Ee() {
+       return fe(Be.d.get("isTouchScreen"), Be.d.get("clientEscMenuOptions").touchActionButtons)
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L853-L874` → after: `L80-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L80-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L80-L101) · [Before (L853-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L853-L874)

```diff
-     var tH = class {
-         constructor() {
-           Kx(this, "_sentinel");
-           let xx = {};
-           xx._next = xx._prev = xx, this._sentinel = xx
-         }
-         dequeue() {
-           let xx = this._sentinel,
-             Hx = xx._prev;
-           if (Hx !== xx) return cH(Hx), Hx
-         }
-         enqueue(xx) {
-           let Hx = this._sentinel;
-           xx._prev && xx._next && cH(xx), xx._next = Hx._next, Hx._next._prev = xx, Hx._next = xx, xx._prev = Hx
-         }
-         toString() {
- ... (6 more removed lines; see GitHub link above)
+   },
+   40292: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ke,
+       e: () => Ne
+     });
+     var Be = Pe(10724),
+       fe = Pe(10699),
+       Ee = Pe(349);
+     const Ne = {
+       "Maple Door": {
+         positions: [{
+           block: "Maple Door",
+           x: 0,
+           y: 0,
+           z: 0
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L876-L1119` → after: `L103-L3299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L103-L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L103-L3299) · [Before (L876-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L876-L1119)

```diff
-       SH = () => 1;
- 
-     function DH(xx, Hx) {
-       if (xx.nodeCount() <= 1) return [];
-       let Ox = function(xx, Hx) {
-         let Ox = new Rx,
-           rx = 0,
-           Kx = 0;
-         xx.nodes().forEach((xx => {
-           Ox.setNode(xx, {
-             v: xx,
-             in: 0,
-             out: 0
-           })
-         })), xx.edges().forEach((xx => {
-           let hx = Ox.edge(xx.v, xx.w) || 0,
- ... (228 more removed lines; see GitHub link above)
+       "Maple Door|meta|rot1|open": {
+         positions: [{
+           block: "Maple Door|meta|rot1|open",
+           x: 0,
+           y: 0,
+           z: 0
+         }, {
+           block: "_Maple Door Top|meta|rot1|open",
+           x: 0,
+           y: 1,
+           z: 0
+         }]
+       },
+       "Maple Door|meta|rot2|closed": {
+         positions: [{
+           block: "Maple Door|meta|rot2|closed",
+ ... (3181 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1122-L1208` → after: `L3302-L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3302-L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3302-L3337) · [Before (L1122-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1122-L1208)

```diff
-       })), cx
-     }
- 
-     function dH(xx, Hx) {
-       arguments.length < 2 && (Hx = xx.nodes()[0]), GH(xx, {}, 1, Hx)
-     }
- 
-     function GH(xx, Hx, Ox, rx, Kx) {
-       let hx = Ox,
-         cx = xx.node(rx);
-       Hx[rx] = !0;
-       let Jx = xx.neighbors(rx);
-       return Jx && Jx.forEach((Kx => {
-         Object.hasOwn(Hx, Kx) || (Ox = GH(xx, Hx, Ox, Kx, rx))
-       })), cx.low = hx, cx.lim = Ox++, Kx ? cx.parent = Kx : delete cx.parent, Ox
-     }
- ... (71 more removed lines; see GitHub link above)
+       }(),
+       ... function() {
+         const ee = {
+             1: ee => ({
+               x: 0,
+               z: ee
+             }),
+             2: ee => ({
+               x: ee,
+               z: 0
+             }),
+             3: ee => ({
+               x: 0,
+               z: -ee
+             }),
+             4: ee => ({
+ ... (20 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1210-L1232` → after: `L3339-L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3339-L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3339-L3365) · [Before (L1210-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1210-L1232)

```diff
-           return xx.children(rH).forEach(rx), Hx
-         }(xx),
-         Ox = xx.graph();
-       if (!Array.isArray(Ox.dummyChains)) return;
-       Ox.dummyChains.forEach((Ox => {
-         let rx = xx.node(Ox),
-           Kx = rx.edgeObj,
-           hx = function(xx, Hx, Ox, rx) {
-             let Kx, hx = [],
-               cx = [],
-               Jx = Math.min(Hx[Ox].low, Hx[rx].low),
-               tx = Math.max(Hx[Ox].lim, Hx[rx].lim);
-             Kx = Ox;
-             do {
-               Kx = xx.parent(Kx), hx.push(Kx)
-             } while (Kx && (Hx[Kx].low > Jx || tx > Hx[Kx].lim));
- ... (7 more removed lines; see GitHub link above)
+         }
+         return Me
+       }(),
+       ... function() {
+         const ee = {};
+         for (let Me = 1; Me <= Be.l; Me++) {
+           const Pe = (0, Be.dc)(Me),
+             fe = Be.p[Me - 1],
+             Ee = [{
+               block: Pe,
+               x: 0,
+               y: 0,
+               z: 0
+             }];
+           for (const ee of Be.f)
+             for (let Me = 1; Me <= fe; Me++) {
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1234-L1248` → after: `L3367-L3368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3367-L3368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3367-L3368) · [Before (L1234-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1234-L1248)

```diff
-           }(xx, Hx, Kx.v, Kx.w),
-           cx = hx.path,
-           Jx = hx.lca,
-           tx = 0,
-           Sx = cx[tx],
-           Dx = !0;
-         for (; Ox !== Kx.w;) {
-           if (rx = xx.node(Ox), Dx) {
-             for (;
-               (Sx = cx[tx]) !== Jx && xx.node(Sx).maxRank < rx.rank;) tx++;
-             Sx === Jx && (Dx = !1)
-           }
-           if (!Dx) {
-             for (; tx < cx.length - 1 && xx.node(cx[tx + 1]).minRank <= rx.rank;) tx++;
-             Sx = cx[tx]
+           ee[Pe] = {
+             positions: Ee
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1252` → after: `L3371-L3482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3371-L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3371-L3482) · [Before (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1252)

```diff
-       }))
+         return ee
+       }(),
+       "Solar Panel": {
+         positions: [{
+           block: "Solar Panel",
+           x: 0,
+           y: 0,
+           z: 0
+         }, {
+           block: "_Solar Panel SE",
+           x: 1,
+           y: 0,
+           z: 0
+         }, {
+           block: "_Solar Panel NW",
+           x: 0,
+ ... (96 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1256-L1316` → after: `L3486-L3641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3486-L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3486-L3641) · [Before (L1256-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1256-L1316)

```diff
-       let Hx = Ux(xx, "root", {}, "_root"),
-         Ox = function(xx) {
-           let Hx = {};
- 
-           function Ox(rx, Kx) {
-             let hx = xx.children(rx);
-             hx && hx.length && hx.forEach((xx => Ox(xx, Kx + 1))), Hx[rx] = Kx
-           }
-           return xx.children(rH).forEach((xx => Ox(xx, 1))), Hx
-         }(xx),
-         rx = Object.values(Ox),
-         Kx = Zx(Math.max, rx) - 1,
-         hx = 2 * Kx + 1;
-       xx.graph().nestingRoot = Hx, xx.edges().forEach((Hx => xx.edge(Hx).minlen *= hx));
-       let cx = function(xx) {
-         return xx.edges().reduce(((Hx, Ox) => Hx + xx.edge(Ox).weight), 0)
- ... (45 more removed lines; see GitHub link above)
+       return {
+         [`${ee} Banner`]: {
+           positions: [{
+             block: `${ee} Banner`,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${ee} Banner Flag|meta|rot1|bot`,
+             x: 0,
+             y: 1,
+             z: 0
+           }]
+         },
+         [`${ee} Banner|meta|rot2|bot`]: {
+           positions: [{
+ ... (140 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1318-L1359` → after: `L3643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3643) · [Before (L1318-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1318-L1359)

```diff
-       }))
-     };
- 
-     function UH(xx, Hx, Ox, rx, Kx, hx) {
-       let cx = {
-           width: 0,
-           height: 0,
-           rank: hx,
-           borderType: Hx
-         },
-         Jx = Kx[Hx][hx - 1],
-         tx = Ux(xx, "border", cx, Ox);
-       Kx[Hx][hx] = tx, xx.setParent(tx, rx), Jx && xx.setEdge(Jx, tx, {
-         weight: 1
-       })
-     }
- ... (26 more removed lines; see GitHub link above)
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1363` → after: `L3647-L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3647-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3647-L3741) · [Before (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1363)

```diff
-       xx.y = -xx.y
+       const Me = (0, Ee.Yb)(ee);
+       return {
+         [Me]: {
+           positions: [{
+             block: Me,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_${Me} Top Left`,
+             x: 0,
+             y: 1,
+             z: 0
+           }, {
+             block: `_${Me} Top Right`,
+             x: -1,
+ ... (79 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1367-L1368` → after: `L3745-L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3745-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3745-L3820) · [Before (L1367-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1367-L1368)

```diff
-       let Hx = xx.x;
-       xx.x = xx.y, xx.y = Hx
+       const Me = `_${ee} Back`,
+         Pe = `_${ee} Dish`;
+       return {
+         [ee]: {
+           positions: [{
+             block: ee,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: Me,
+             x: 0,
+             y: 0,
+             z: -1
+           }, {
+             block: Pe,
+ ... (60 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1372-L1420` → after: `L3824-L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3824-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3824-L3844) · [Before (L1372-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1372-L1420)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         Ox = {},
-         rx = xx.nodes().filter((Hx => !xx.children(Hx).length)),
-         Kx = rx.map((Hx => xx.node(Hx).rank)),
-         hx = xH(Zx(Math.max, Kx) + 1).map((() => []));
-       return rx.sort(((Hx, Ox) => xx.node(Hx).rank - xx.node(Ox).rank)).forEach((function rx(Kx) {
-         if (Ox[Kx]) return;
-         Ox[Kx] = !0;
-         let cx = xx.node(Kx);
-         hx[cx.rank].push(Kx);
-         let Jx = xx.successors(Kx);
-         Jx && [...Jx].sort(((Ox, rx) => function(Ox, rx) {
-           let Kx = xx.node(Ox),
-             hx = xx.node(rx);
-           return KH(Hx, Kx, hx)
-         }(Ox, rx))).forEach(rx)
- ... (33 more removed lines; see GitHub link above)
+       const Me = `Small ${ee} Pod`;
+       return {
+         [Me]: {
+           positions: [{
+             block: Me,
+             x: 0,
+             y: 0,
+             z: 0
+           }, {
+             block: `_Small ${ee} Pod Mid`,
+             x: 0,
+             y: 1,
+             z: 0
+           }, {
+             block: `_Small ${ee} Pod Top`,
+             x: 0,
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1422-L1462` → after: `L3846-L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3846-L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3846-L3849) · [Before (L1422-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1422-L1462)

```diff
- 
-     function kH(xx, Hx) {
-       let Ox = {};
-       return xx.forEach(((xx, Hx) => {
-           let rx = {
-             indegree: 0,
-             in: [],
-             out: [],
-             vs: [xx.v],
-             i: Hx
-           };
-           void 0 !== xx.barycenter && (rx.barycenter = xx.barycenter, rx.weight = xx.weight), Ox[xx.v] = rx
-         })), Hx.edges().forEach((xx => {
-           let Hx = Ox[xx.v],
-             rx = Ox[xx.w];
-           void 0 !== Hx && void 0 !== rx && (rx.indegree++, Hx.out.push(rx))
- ... (25 more removed lines; see GitHub link above)
+     for (const ke in Ne) {
+       for (const ee of Ne[ke].positions)
+         if (ee.id = fe.h[ee.block].id, ke === ee.block && (0 !== ee.x || 0 !== ee.y || 0 !== ee.z)) throw new Error(`Multiblock "${ke}" has main block "${ee.block}" at non-origin position (${ee.x}, ${ee.y}, ${ee.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+       Ne[fe.h[ke].id] = Ne[ke]
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1464-L1496` → after: `L3851-L3857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3851-L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3851-L3857) · [Before (L1464-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1464-L1496)

```diff
- 
-     function yH(xx, Hx, Ox, rx, Kx) {
-       let hx = {},
-         cx = null,
-         Jx = null,
-         tx = Kx;
-       "boolean" == typeof Hx ? (tx = Hx, hx = {}) : Hx && (hx = Hx, cx = null != Ox ? Ox : null, Jx = null != rx ? rx : null);
-       let Sx = function(xx, Hx) {
-           let Ox = {
-             lhs: [],
-             rhs: []
-           };
-           return xx.forEach((xx => {
-             Hx(xx) ? Ox.lhs.push(xx) : Ox.rhs.push(xx)
-           })), Ox
-         }(xx, (xx => Object.hasOwn(xx, "barycenter"))),
- ... (17 more removed lines; see GitHub link above)
+     const Ke = {};
+     for (const ke in Ne)
+       for (const {
+           block: ee,
+           x: Me,
+           y: Pe,
+           z: Be
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1498-L1501` → after: `L3859-L3866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3859-L3866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3859-L3866) · [Before (L1498-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1498-L1501)

```diff
-       }(Jx, cx, !!tx));
-       for (let [Ax, fx] of Object.entries(hx)) {
-         let xx = Dx.findIndex((xx => xx.vs[0] === Ax));
-         Dx.splice(xx + 1, 0, fx)
+         of Ne[ke].positions) {
+         const Ee = {
+           mainMultiblock: ke,
+           compX: Me,
+           compY: Pe,
+           compZ: Be
+         };
+         Ke[ee] = Ee, Ke[fe.h[ee].id] = Ee
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1503-L1510` → after: `L3868-L3883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3868-L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3868-L3883) · [Before (L1503-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1503-L1510)

```diff
-       jx = vH(ix, ox, jx), Dx.forEach((xx => {
-         jx += xx.vs.length, ix.push(xx.vs), Xx += xx.barycenter * xx.weight, Ix += xx.weight, jx = vH(ix, ox, jx)
-       }));
-       let Nx = {
-         vs: ix.flat(1)
-       };
-       return Ix && (Nx.barycenter = Xx / Ix, Nx.weight = Ix), Nx
-     }
+   },
+   40749: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Fe,
+       h: () => Qe
+     });
+     var Be = Pe(10699),
+       fe = Pe(10761),
+       Ee = Pe(10770);
+     const Ne = fe.p.map((ee => {
+       let {
+         dx: Me,
+         dz: Pe
+       } = ee;
+       return [Me, 0, Pe]
+     }));
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1512-L1515` → after: `L3885-L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3885-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3885-L3887) · [Before (L1512-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1512-L1515)

```diff
-     function vH(xx, Hx, Ox) {
-       let rx;
-       for (; Hx.length && (rx = Hx[Hx.length - 1]).i <= Ox;) Hx.pop(), xx.push(rx.vs), Ox++;
-       return Ox
+     function Qe(ee) {
+       const Me = Be.h[ee];
+       return !!Me && ee !== Be.e && !Me.model && !Me.Si && !1 !== Me.solid && !Me.RO
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1517-L1556` → after: `L3889-L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3889-L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3889-L3902) · [Before (L1517-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1517-L1556)

```diff
- 
-     function xO(xx, Hx, Ox, rx, Kx) {
-       var hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx;
-       let Nx = null,
-         Ax = Kx;
-       "boolean" == typeof rx ? (Ax = rx, Nx = null) : void 0 !== rx && (Nx = rx);
-       let fx = xx.children(Hx),
-         Tx = xx.node(Hx),
-         ax = Tx ? Tx.borderLeft : void 0,
-         Px = Tx ? Tx.borderRight : void 0,
-         zx = {};
-       ax && (fx = fx.filter((xx => xx !== ax && xx !== Px)));
-       let Wx = function(xx) {
-         return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Hx => {
-           let Ox = xx.inEdges(Hx);
-           if (!Ox || !Ox.length) return {
- ... (24 more removed lines; see GitHub link above)
+     class Fe {
+       constructor(ee) {
+         this.model = ee, this.reshapeOffsets = [...Ne, [0, -1, 0]]
+       }
+       handles(ee) {
+         const Me = Be.h[ee];
+         return (null === Me || void 0 === Me ? void 0 : Me.model) === this.model && void 0 !== Me.attachedTop
+       }
+       affects(ee) {
+         return this.handles(ee) || Qe(ee) || (0, Ee.z)(Be.h[ee])
+       }
+       shape(ee, Me, Pe, Ne, Fe) {
+         let ge = this.handles(ee(Me, Pe + 1, Ne)) ? fe.j : 0;
+         return fe.p.forEach(((Fe, Ue) => {
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1558-L1596` → after: `L3904-L3912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3904-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3904-L3912) · [Before (L1558-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1558-L1596)

```diff
-             result: rx
-           } = xO(xx, Hx.v, Ox, Nx, Ax);
-           zx[Hx.v] = rx, Object.hasOwn(rx, "barycenter") && function(xx, Hx) {
-             void 0 !== xx.barycenter ? (xx.barycenter = (xx.barycenter * xx.weight + Hx.barycenter * Hx.weight) / (xx.weight + Hx.weight), xx.weight += Hx.weight) : (xx.barycenter = Hx.barycenter, xx.weight = Hx.weight)
-           }(Hx, rx)
-         }
-       }));
-       let Yx = kH(Wx, Ox);
-       ! function(xx, Hx) {
-         xx.forEach((xx => {
-           xx.vs = xx.vs.flatMap((xx => Hx[xx] ? Hx[xx].vs : xx))
-         }))
-       }(Yx, zx);
-       let Fx = {},
-         ux = !1;
-       for (let Gx = 0; Gx < Yx.length; Gx++)
- ... (23 more removed lines; see GitHub link above)
+             dx: Ke,
+             dz: ke
+           } = Fe;
+           const ie = ee(Me + Ke, Pe, Ne + ke);
+           (this.handles(ie) || Qe(ie) || function(ee, Me) {
+             const Pe = Be.h[ee];
+             return (0, Ee.z)(Pe) && (0, Ee.t)(Pe.meta.rot) === (0 !== fe.p[Me].dx)
+           }(ie, Ue)) && (ge |= 1 << Ue)
+         })), (0, Be.j)((0, fe.k)(Be.h[Fe].meta.rootName, ge))
```

#### 33. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1610-L1639` → after: `L3915-L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3915-L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3915-L3943) · [Before (L1610-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1610-L1639)

```diff
- 
-     function HO(xx, Hx, Ox, rx) {
-       rx || (rx = xx.nodes());
-       let Kx = function(xx) {
-           let Hx;
-           for (; xx.hasNode(Hx = vx("_root")););
-           return Hx
-         }(xx),
-         hx = new Rx({
-           compound: !0
-         }).setGraph({
-           root: Kx
-         }).setDefaultNodeLabel((Hx => xx.node(Hx)));
-       return rx.forEach((rx => {
-         let cx = xx.node(rx),
-           Jx = xx.parent(rx);
- ... (14 more removed lines; see GitHub link above)
+   },
+   40505: (ee, Me, Pe) => {
+     function Be(ee, Me) {
+       var Pe;
+       Me || (Me = {});
+       const Be = null !== (Pe = Me.customAttributes) && void 0 !== Pe ? Pe : {};
+       var fe, Ee, Ne;
+       "Gun" === (null === ee || void 0 === ee ? void 0 : ee.type) && (Be.shotsLeft = null !== (fe = null !== (Ee = Be.shotsLeft) && void 0 !== Ee ? Ee : null === (Ne = Be.gunStats) || void 0 === Ne ? void 0 : Ne.clipSize) && void 0 !== fe ? fe : ee.clipSize);
+       if (Be.enchantmentTier && (Be.enchantmentTier = Be.enchantmentTier.toString()), Be.enchantments)
+         for (const Ke in Be.enchantments) {
+           const ee = Be.enchantments[Ke];
+           if ("number" !== typeof ee) {
+             const Me = parseInt(ee);
+             isNaN(Me) || Me < 0 ? Be.enchantments[Ke] = void 0 : Be.enchantments[Ke] = Me > 1e9 ? 1e9 : Me
+           }
+         }
+ ... (13 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1641` → after: `L3945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3945) · [Before (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1641)

```diff
-       })), hx
+       return Me.customAttributes = Be, Me
```

#### 35. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1645-L1660` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3966) · [Before (L1645-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1645-L1660)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof Hx.customOrder) return void Hx.customOrder(xx, OO);
-       let rx = gx(xx),
-         Kx = rO(xx, xH(1, rx + 1), "inEdges"),
-         hx = rO(xx, xH(rx - 1, -1, -1), "outEdges"),
-         cx = ZH(xx, Ox);
-       if (hO(xx, cx), Hx.disableOptimalOrderHeuristic) return;
-       let Jx, tx = Number.POSITIVE_INFINITY,
-         Sx = Hx.constraints || [];
-       for (let Dx = 0, ox = 0; ox < 4; ++Dx, ++ox) {
-         KO(Dx % 2 ? Kx : hx, Dx % 4 >= 2, Sx, Ox), cx = Vx(xx);
-         let Hx = gH(xx, cx);
-         Hx < tx ? (ox = 0, Jx = Object.assign({}, cx), tx = Hx) : Hx === tx && (Jx = structuredClone(cx))
-       }
-       hO(xx, Jx)
+       return Ne <= ee && ee <= Qe
```

#### 36. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1663-L1675` → after: `L3974-L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3974-L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3974-L3976) · [Before (L1663-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1663-L1675)

```diff
-     function rO(xx, Hx, Ox) {
-       let rx = new Map,
-         Kx = (xx, Hx) => {
-           rx.has(xx) || rx.set(xx, []), rx.get(xx).push(Hx)
-         };
-       for (let hx of xx.nodes()) {
-         let Hx = xx.node(hx);
-         if ("number" == typeof Hx.rank && Kx(Hx.rank, hx), "number" == typeof Hx.minRank && "number" == typeof Hx.maxRank)
-           for (let xx = Hx.minRank; xx <= Hx.maxRank; xx++) xx !== Hx.rank && Kx(xx, hx)
-       }
-       return Hx.map((function(Hx) {
-         return HO(xx, Hx, Ox, rx.get(Hx) || [])
-       }))
+     function Oe(ee) {
+       var Me, Pe;
+       return "string" === typeof(null === ee || void 0 === ee || null === (Me = ee.persisted) || void 0 === Me || null === (Pe = Me.shared) || void 0 === Pe ? void 0 : Pe.text)
```

#### 37. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1678-L1699` → after: `L3979-L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3979-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3979-L3980) · [Before (L1678-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1678-L1699)

```diff
-     function KO(xx, Hx, Ox, rx) {
-       let Kx = !0,
-         hx = new Rx;
-       xx.forEach((function(xx) {
-         Ox.forEach((xx => hx.setEdge(xx.left, xx.right)));
-         let cx = xx.graph().root,
-           {
-             result: Jx,
-             usedBias: tx
-           } = xO(xx, cx, hx, rx, Kx);
-         Hx && tx && (Kx = !Kx), Jx.vs.forEach(((Hx, Ox) => xx.node(Hx).order = Ox)),
-           function(xx, Hx, Ox) {
-             let rx, Kx = {};
-             Ox.forEach((Ox => {
-               let hx, cx, Jx = xx.parent(Ox);
-               for (; Jx;) {
- ... (6 more removed lines; see GitHub link above)
+     function Re(ee) {
+       return Oe(ee) && "" !== ee.persisted.shared.text.trim()
```

#### 38. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1703` → after: `L3984-L3986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3984-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3984-L3986) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1703)

```diff
-       Object.values(Hx).forEach((Hx => Hx.forEach(((Hx, Ox) => xx.node(Hx).order = Ox))))
+       let [Pe, , Be] = Me;
+       const [Ee, , Ne] = fe.w[ee][ie];
+       return Pe * Ee + Be * Ne
```

#### 39. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1707-L1712` → after: `L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3990) · [Before (L1707-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1707-L1712)

```diff
-       if (Hx > Ox) {
-         let xx = Hx;
-         Hx = Ox, Ox = xx
-       }
-       let rx = xx[Hx];
-       rx || (xx[Hx] = rx = {}), rx[Ox] = !0
+       return Pe[1] - Me[1] || ue(ee, Me) - ue(ee, Pe)
```

#### 40. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1715-L1721` → after: `L3993-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L3993-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L3993-L3998) · [Before (L1715-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1715-L1721)

```diff
-     function JO(xx, Hx, Ox) {
-       if (Hx > Ox) {
-         let xx = Hx;
-         Hx = Ox, Ox = xx
-       }
-       let rx = xx[Hx];
-       return void 0 !== rx && Object.hasOwn(rx, Ox)
+     function Se(ee, Me, Pe, Ee, Qe) {
+       var Fe;
+       let Ue = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee(Me[0], Me[1], Me[2]);
+       if (!(ge[Ue - Ne] & 1 << Pe)) return null;
+       const [Ke, ke, ie] = fe.w[Qe][Pe], de = [Me[0] + Ke, Me[1] + ke, Me[2] + ie], me = ee(de[0], de[1], de[2]), Oe = null === (Fe = Be.h[me]) || void 0 === Fe ? void 0 : Fe.meta;
+       return (null === Oe || void 0 === Oe ? void 0 : Oe.rootId) === Ee && Oe.rot === Qe && ge[me - Ne] & 1 << (1 ^ Pe) ? de : null
```

#### 41. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1725-L1781` → after: `L4002-L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4002-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4002-L4013) · [Before (L1725-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1725-L1781)

```diff
-       let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         hx = {},
-         cx = function(xx, Hx, Ox, rx) {
-           let Kx = new Rx,
-             hx = xx.graph(),
-             cx = function(xx, Hx, Ox) {
-               return (rx, Kx, hx) => {
-                 let cx, Jx = rx.node(Kx),
-                   tx = rx.node(hx),
-                   Sx = 0;
-                 if (Sx += Jx.width / 2, Object.hasOwn(Jx, "labelpos")) switch (Jx.labelpos.toLowerCase()) {
-                   case "l":
-                     cx = -Jx.width / 2;
-                     break;
-                   case "r":
-                     cx = Jx.width / 2
- ... (41 more removed lines; see GitHub link above)
+       const Ne = ee(Me, Pe, Ee);
+       if (!Fe(Ne)) return null;
+       const {
+         rootId: Qe,
+         rot: ge
+       } = Be.h[Ne].meta, Ke = (Me, Pe) => {
+         let Be = Me,
+           fe = 1;
+         for (let Ee = Se(ee, Be, Pe, Qe, ge); Ee && fe < Ue; Ee = Se(ee, Be, Pe, Qe, ge)) Be = Ee, fe++;
+         return {
+           end: Be,
+           cells: fe
```

#### 42. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1814-L1967` → after: `L4030-L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4030-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4030-L4043) · [Before (L1814-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1814-L1967)

```diff
-       let Ox, rx = Vx(xx),
-         Kx = Object.assign(function(xx, Hx) {
-           let Ox = {};
-           return Hx.length && Hx.reduce((function(Hx, rx) {
-             let Kx = 0,
-               hx = 0,
-               cx = Hx.length,
-               Jx = rx[rx.length - 1];
-             return rx.forEach(((Hx, tx) => {
-               let Sx = function(xx, Hx) {
-                   if (xx.node(Hx).dummy) {
-                     let Ox = xx.predecessors(Hx);
-                     if (Ox) return Ox.find((Hx => xx.node(Hx).dummy))
-                   }
-                 }(xx, Hx),
-                 Dx = Sx ? xx.node(Sx).order : cx;
- ... (138 more removed lines; see GitHub link above)
+       for (const Pe of function(ee) {
+           let {
+             anchor: Me,
+             rot: Pe,
+             width: Be,
+             height: Ee
+           } = ee;
+           const [Ne, , Qe] = fe.w[Pe][ie], Fe = [];
+           for (let fe = 0; fe < Ee; fe++)
+             for (let ee = 0; ee < Be; ee++) Fe.push([Me[0] + Ne * ee, Me[1] - fe, Me[2] + Qe * ee]);
+           return Fe
+         }(ee))
+         if (Oe(Me(Pe[0], Pe[1], Pe[2]))) return Pe;
+       return null
```

#### 43. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1970-L1977` → after: `L4046-L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4046-L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4046-L4073) · [Before (L1970-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1970-L1977)

```diff
-     function DO(xx, Hx, Ox) {
-       var rx;
-       if (!Ox) return !1;
-       let Kx = null == (rx = Hx.node(xx)) ? void 0 : rx.edgeObj;
-       if (!Kx || Hx.node(xx).edgeLabel.reversed) return !1;
-       let hx = Ox.indexOf(null == Kx ? void 0 : Kx.v),
-         cx = Ox.indexOf(null == Kx ? void 0 : Kx.w);
-       return -1 !== hx && -1 !== cx && hx === (cx + 1) % Ox.length || hx === (cx - 1) % Ox.length
+     function De(ee, Me, Pe, fe, Ee) {
+       const Ne = ee(Pe, fe, Ee);
+       if (!Fe(Ne)) return null;
+       const {
+         rootId: Qe,
+         rot: ge
+       } = Be.h[Ne].meta, Ue = [
+         [Pe, fe, Ee]
+       ], ke = new Set([Ue[0].join()]);
+       let ie = Ue[0],
+         de = null;
+       for (let Be = 0; Be < Ue.length; Be++) {
+         const Pe = Ue[Be];
+         if (Ze(ge, Pe, ie) < 0 && (ie = Pe), Oe(Me(Pe[0], Pe[1], Pe[2]))) {
+           const Me = re(ee, Pe[0], Pe[1], Pe[2]);
+           (!de || Ze(ge, Me.anchor, de.anchor) < 0) && (de = Me)
+ ... (12 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L1980-L2001` → after: `L4076-L4094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4076-L4094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4076-L4094) · [Before (L1980-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L1980-L2001)

```diff
-     function oO(xx, Hx) {
-       (function(xx) {
-         let Hx = Vx(xx),
-           Ox = xx.graph(),
-           rx = Ox.ranksep,
-           Kx = Ox.rankalign,
-           hx = 0;
-         Hx.forEach((Hx => {
-           let Ox = Hx.reduce(((Hx, Ox) => {
-             var rx;
-             let Kx = null != (rx = xx.node(Ox).height) ? rx : 0;
-             return Hx > Kx ? Hx : Kx
-           }), 0);
-           Hx.forEach((Hx => {
-             let rx = xx.node(Hx);
-             rx.y = "top" === Kx ? hx + rx.height / 2 : "bottom" === Kx ? hx + Ox - rx.height / 2 : hx + Ox / 2
- ... (6 more removed lines; see GitHub link above)
+     function be(ee, Me, Pe, Ne, Qe) {
+       if (null !== Pe && Fe(Pe)) {
+         const {
+           rootName: ee,
+           rot: Me
+         } = Be.h[Pe].meta;
+         if (fe.w[Me].some((ee => {
+             let [Me, Pe, Be] = ee;
+             return Me === Ne[0] && Pe === Ne[1] && Be === Ne[2]
+           }))) return {
+           root: ee,
+           rot: Me
+         }
+       }
+       const [ge, Ue] = fe.p[Qe], Ke = ee(Me[0] - ge, Me[1], Me[2] - Ue);
+       return {
+ ... (3 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2003` → after: `L4096-L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4096-L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4096-L4316) · [Before (L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2003)

```diff
-     var iO = new WeakMap;
+   },
+   40737: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Re,
+       e: () => Se,
+       i: () => De,
+       m: () => be,
+       n: () => de,
+       q: () => Ke,
+       u: () => ie,
+       v: () => ve,
+       w: () => ne,
+       x: () => ke
+     });
+     var Be = Pe(7631),
+       fe = Pe(39514),
+ ... (205 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2006` → after: `L4319-L4321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4319-L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4319-L4321) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2006)

```diff
-       return jO(xx, kx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), xx
+       for (const Me of fe.d)
+         if (Ke[Me].meshItemName === ee) return Me;
+       return null
```

#### 47. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2009-L2015` → after: `L4324-L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4324-L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4324-L4330) · [Before (L2009-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2009-L2015)

```diff
-     function IO(xx, Hx, Ox) {
-       let rx = Hx;
-       for (; void 0 !== rx;) {
-         let Hx = xx.parent(rx);
-         if (Hx === Ox) return rx;
-         rx = Hx
-       }
+     function de(ee, Me) {
+       const Pe = ee.validBlockIds;
+       if (Array.isArray(Pe)) return Pe.includes(Me);
+       if (Me === Fe) return !1;
+       if ("solidBlocks" === Pe) return !0 !== Ee.h[Me].Si;
+       if ("solidBlocksOrFluid" === Pe) return !0;
+       throw new Error(`Unsupported validBlockIds for ${Me}: ${JSON.stringify(Pe)}`)
```

#### 48. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2017-L2074` → after: `L4332-L4336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4332-L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4332-L4336) · [Before (L2017-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2017-L2074)

```diff
- 
-     function jO(xx, Hx, Ox) {
-       var rx;
-       let Kx = xx.nodes().filter((Hx => xx.children(Hx).length)),
-         hx = {};
-       Kx.forEach((rx => {
-         let Kx = xx.node(rx);
-         if (Kx && Kx.rankdir) {
-           let cx = new Rx({
-             multigraph: !0,
-             compound: !0
-           });
-           cx.setGraph({
-             rankdir: Kx.rankdir
-           });
-           let Jx = xx.children(rx);
- ... (42 more removed lines; see GitHub link above)
+     const me = {
+         meshAttachment: {
+           size: .12,
+           offset: [0, 1.8, -.24],
+           rotation: [0, 0, 0]
```

#### 49. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2076-L2091` → after: `L4338-L4344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4338-L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4338-L4344) · [Before (L2076-L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2076-L2091)

```diff
-       }));
-       let cx = [],
-         Jx = new Map;
-       Kx.forEach((Hx => {
-         let Ox = xx.node(Hx);
-         Ox && Ox.rankdir && hx[Hx] && Jx.set(Hx, (xx.children(Hx) || []).filter((xx => xx !== Hx)))
-       }));
-       let tx = new Set([...Jx.values()].flat()),
-         Sx = new Map;
-       Jx.forEach(((Hx, Ox) => {
-         tx.has(Ox) || Sx.set(Ox, (Hx => {
-           let Ox = [],
-             rx = (xx.children(Hx) || []).filter((xx => xx !== Hx));
-           for (; rx.length > 0;) {
-             let Hx = rx.shift();
-             Ox.push(Hx), (xx.children(Hx) || []).filter((xx => xx !== Hx)).forEach((xx => rx.push(xx)))
+       },
+       Oe = {
+         "Yellow Balloon": {
+           ...me,
+           physicsState: {
+             type: Be.o.BALLOON,
+             tier: Be.b.YELLOW
```

#### 50. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2102-L2239` → after: `L4347-L4351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4347-L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4347-L4351) · [Before (L2102-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2102-L2239)

```diff
-         ix = [];
-       xx.edges().forEach((Hx => {
-         (Dx.has(Hx.v) || Dx.has(Hx.w)) && ix.push({
-           edge: Hx,
-           label: xx.edge(Hx)
-         })
-       }));
-       let Xx = new Map;
-       Dx.forEach((Hx => {
-         let Ox = xx.parent(Hx);
-         Xx.set(Hx, "string" == typeof Ox ? Ox : void 0)
-       })), Sx.forEach(((Hx, Ox) => {
-         let rx = xx.node(Ox),
-           Kx = [];
-         Hx.forEach((Hx => {
-           let Ox = xx.node(Hx);
- ... (122 more removed lines; see GitHub link above)
+         "White Balloon": {
+           ...me,
+           physicsState: {
+             type: Be.o.BALLOON,
+             tier: Be.b.WHITE
```

#### 51. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2241-L2251` → after: `L4353-L4358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4353-L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4353-L4358) · [Before (L2241-L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2241-L2251)

```diff
-         }))
-       }(xx))), Hx("    acyclic", (() => XH(xx, Jx))), Hx("    nestingGraph.run", (() => pH(xx))), Hx("    rank", (() => sH(qx(xx)))), Hx("    injectEdgeLabelProxies", (() => function(xx) {
-         xx.edges().forEach((Hx => {
-           let Ox = xx.edge(Hx);
-           if (Ox.width && Ox.height) {
-             let Ox = xx.node(Hx.v),
-               rx = {
-                 rank: (xx.node(Hx.w).rank - Ox.rank) / 2 + Ox.rank,
-                 e: Hx
-               };
-             Ux(xx, "edge-proxy", rx, "_ep")
+         },
+         "Red Balloon": {
+           ...me,
+           physicsState: {
+             type: Be.o.BALLOON,
+             tier: Be.b.RED
```

#### 52. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2253-L2293` → after: `L4360-L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4360-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4360-L4365) · [Before (L2253-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2253-L2293)

```diff
-         }))
-       }(xx))), Hx("    removeEmptyRanks", (() => function(xx) {
-         let Hx = xx.nodes().map((Hx => xx.node(Hx).rank)).filter((xx => void 0 !== xx)),
-           Ox = Zx(Math.min, Hx),
-           rx = [];
-         xx.nodes().forEach((Hx => {
-           let Kx = xx.node(Hx).rank - Ox;
-           rx[Kx] || (rx[Kx] = []), rx[Kx].push(Hx)
-         }));
-         let Kx = 0,
-           hx = xx.graph().nodeRankFactor;
-         Array.from(rx).forEach(((Hx, Ox) => {
-           void 0 === Hx && Ox % hx !== 0 ? --Kx : void 0 !== Hx && Kx && Hx.forEach((Hx => xx.node(Hx).rank += Kx))
-         }))
-       }(xx))), Hx("    nestingGraph.cleanup", (() => function(xx) {
-         let Hx = xx.graph();
- ... (25 more removed lines; see GitHub link above)
+         },
+         "Purple Balloon": {
+           ...me,
+           physicsState: {
+             type: Be.o.BALLOON,
+             tier: Be.b.PURPLE
```

#### 53. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2295-L2416` → after: `L4367-L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4367-L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4367-L4372) · [Before (L2295-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2295-L2416)

```diff
-         }))
-       }(xx))), Hx("    normalize.run", (() => IH(xx))), Hx("    parentDummyChains", (() => eH(xx))), Hx("    addBorderSegments", (() => RH(xx))), Hx("    order", (() => OO(xx, Ox, tx))), Hx("    insertSelfEdges", (() => function(xx) {
-         Vx(xx).forEach((Hx => {
-           let Ox = 0;
-           Hx.forEach(((Hx, rx) => {
-             let Kx = xx.node(Hx);
-             "number" != typeof Kx.rank && (Kx.rank = 0), Kx.order = rx + Ox, (Kx.selfEdges || []).forEach((Hx => {
-               Ux(xx, "selfedge", {
-                 width: Hx.label.width,
-                 height: Hx.label.height,
-                 rank: Kx.rank,
-                 order: rx + ++Ox,
-                 e: Hx.e,
-                 edgeLabel: Hx.label
-               }, "_se"), (!Array.isArray(Hx.label.points) || 7 !== Hx.label.points.length) && (Hx.label.points = [{
-                 x: 0,
- ... (106 more removed lines; see GitHub link above)
+         },
+         "Pink Balloon": {
+           ...me,
+           physicsState: {
+             type: Be.o.BALLOON,
+             tier: Be.b.PINK
```

#### 54. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2418-L2438` → after: `L4374-L4379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4374-L4379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4374-L4379) · [Before (L2418-L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2418-L2438)

```diff
-         })), xx.nodes().forEach((Hx => {
-           "border" === xx.node(Hx).dummy && xx.removeNode(Hx)
-         }))
-       }(xx))), Hx("    normalize.undo", (() => function(xx) {
-         xx.graph().dummyChains.forEach((Hx => {
-           let Ox, rx = xx.node(Hx),
-             Kx = rx.edgeLabel;
-           for (xx.setEdge(rx.edgeObj, Kx); rx.dummy;) Ox = xx.successors(Hx)[0], xx.removeNode(Hx), Kx.points.push({
-             x: rx.x,
-             y: rx.y
-           }), "edge-label" === rx.dummy && (Kx.x = rx.x, Kx.y = rx.y, Kx.width = rx.width, Kx.height = rx.height), Hx = Ox, rx = xx.node(Hx)
-         }))
-       }(xx))), Hx("    fixupEdgeLabelCoords", (() => function(xx) {
-         xx.edges().forEach((Hx => {
-           let Ox = xx.edge(Hx);
-           if (Object.hasOwn(Ox, "x")) switch (("l" === Ox.labelpos || "r" === Ox.labelpos) && (Ox.width -= Ox.labeloffset), Ox.labelpos) {
- ... (5 more removed lines; see GitHub link above)
+         },
+         "Orange Balloon": {
+           ...me,
+           physicsState: {
+             type: Be.o.BALLOON,
+             tier: Be.b.ORANGE
```

#### 55. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2440-L2488` → after: `L4381-L4386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4381-L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4381-L4386) · [Before (L2440-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2440-L2488)

```diff
-         }))
-       }(xx))), Hx("    undoCoordinateSystem", (() => qH(xx))), Hx("    translateGraph", (() => function(xx) {
-         let Hx = Number.POSITIVE_INFINITY,
-           Ox = 0,
-           rx = Number.POSITIVE_INFINITY,
-           Kx = 0,
-           hx = xx.graph(),
-           cx = hx.marginx || 0,
-           Jx = hx.marginy || 0;
- 
-         function tx(xx) {
-           let hx = xx.x,
-             cx = xx.y,
-             Jx = xx.width,
-             tx = xx.height;
-           Hx = Math.min(Hx, hx - Jx / 2), Ox = Math.max(Ox, hx + Jx / 2), rx = Math.min(rx, cx - tx / 2), Kx = Math.max(Kx, cx + tx / 2)
- ... (33 more removed lines; see GitHub link above)
+         },
+         "Magenta Balloon": {
+           ...me,
+           physicsState: {
+             type: Be.o.BALLOON,
+             tier: Be.b.MAGENTA
```

#### 56. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2490-L2495` → after: `L4388-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4388-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4388-L4452) · [Before (L2490-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2490-L2495)

```diff
-         }))
-       }(xx))), {
-         graph: xx,
-         rawNodes: Sx
-       }
-     }
+         },
+         "Lime Balloon": {
+           ...me,
+           physicsState: {
+             type: Be.o.BALLOON,
+             tier: Be.b.LIME
+           }
+         },
+         "Light Gray Balloon": {
+           ...me,
+           physicsState: {
+             type: Be.o.BALLOON,
+             tier: Be.b.LIGHT_GRAY
+           }
+         },
+         "Light Blue Balloon": {
+ ... (49 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2497-L2506` → after: `L4454-L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4454-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4454-L4456) · [Before (L2497-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2497-L2506)

```diff
-     function AO(xx, Hx) {
-       xx.nodes().forEach((Ox => {
-         let rx = xx.node(Ox),
-           Kx = Hx.node(Ox);
-         rx && (rx.x = Kx.x, rx.y = Kx.y, rx.order = Kx.order, rx.rank = Kx.rank, Hx.children(Ox).length && (rx.width = Kx.width, rx.height = Kx.height))
-       })), xx.edges().forEach((Ox => {
-         let rx = xx.edge(Ox),
-           Kx = Hx.edge(Ox);
-         rx.points = Kx.points, Object.hasOwn(Kx, "x") && (rx.x = Kx.x, rx.y = Kx.y)
-       })), xx.graph().width = Hx.graph().width, xx.graph().height = Hx.graph().height
+     function Re(ee) {
+       var Me;
+       return null === ee || void 0 === ee ? null : null !== (Me = Oe[ee]) && void 0 !== Me ? Me : null
```

#### 58. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2508-L2520` → after: `L4458-L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4458-L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4458-L4463) · [Before (L2508-L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2508-L2520)

```diff
-     var fO = ["nodesep", "edgesep", "ranksep", "marginx", "marginy"],
-       TO = {
-         ranksep: 50,
-         edgesep: 20,
-         nodesep: 50,
-         rankdir: "TB",
-         rankalign: "center"
-       },
-       aO = ["acyclicer", "ranker", "rankdir", "align", "rankalign"],
-       PO = ["width", "height", "rank"],
-       zO = {
-         width: 0,
-         height: 0
+     const ue = {
+         meshAttachment: {
+           size: 3,
+           offset: [0, .72, .3],
+           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+         }
```

#### 59. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2524-L2531` → after: `L4466-L4494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4466-L4494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4466-L4494) · [Before (L2524-L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2524-L2531)

```diff
-         minlen: 1,
-         weight: 1,
-         width: 0,
-         height: 0,
-         labeloffset: 10,
-         labelpos: "r"
-       },
-       FO = ["labelpos"];
+         "Wood Hang Glider": {
+           ...ue,
+           physicsState: {
+             type: Be.o.GLIDER,
+             tier: Be.j.WOOD
+           }
+         },
+         "Iron Hang Glider": {
+           ...ue,
+           physicsState: {
+             type: Be.o.GLIDER,
+             tier: Be.j.IRON
+           }
+         },
+         "Gold Hang Glider": {
+           ...ue,
+ ... (13 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2534-L2549` → after: `L4497-L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4497-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4497-L4498) · [Before (L2534-L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2534-L2549)

```diff
-       let Hx = new Rx({
-           multigraph: !0,
-           compound: !0
-         }),
-         Ox = GO(xx.graph());
-       return Hx.setGraph(Object.assign({}, TO, dO(Ox, fO), HH(Ox, aO))), xx.nodes().forEach((Ox => {
-         let rx = dO(GO(xx.node(Ox)), PO);
-         Object.keys(zO).forEach((xx => {
-           void 0 === rx[xx] && (rx[xx] = zO[xx])
-         })), Hx.setNode(Ox, rx);
-         let Kx = xx.parent(Ox);
-         void 0 !== Kx && Hx.setParent(Ox, Kx)
-       })), xx.edges().forEach((Ox => {
-         let rx = GO(xx.edge(Ox));
-         Hx.setEdge(Ox, Object.assign({}, YO, dO(rx, WO), HH(rx, FO)))
-       })), Hx
+       var Me;
+       return null === ee || void 0 === ee ? null : null !== (Me = Ze[ee]) && void 0 !== Me ? Me : null
```

#### 61. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2552-L2553` → after: `L4503-L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4503-L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4503-L4504) · [Before (L2552-L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2552-L2553)

```diff
-     function dO(xx, Hx) {
-       return OH(HH(xx, Hx), Number)
+     function De(ee) {
+       return re.has(ee)
```

#### 62. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2557-L2561` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4508) · [Before (L2557-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2557-L2561)

```diff
-       let Hx = {};
-       return xx && Object.entries(xx).forEach((xx => {
-         let [Ox, rx] = xx;
-         "string" == typeof Ox && (Ox = Ox.toLowerCase()), Hx[Ox] = rx
-       })), Hx
+       return Ie.has(ee)
```

#### 63. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2565-L2581` → after: `L4512-L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4512-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4512-L4514) · [Before (L2565-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2565-L2581)

```diff
-       let Hx = Vx(xx),
-         Ox = new Rx({
-           compound: !0,
-           multigraph: !0
-         }).setGraph({});
-       return xx.nodes().forEach((Hx => {
-         Ox.setNode(Hx, {
-           label: Hx
-         }), Ox.setParent(Hx, "layer" + xx.node(Hx).rank)
-       })), xx.edges().forEach((xx => Ox.setEdge(xx.v, xx.w, {}, xx.name))), Hx.forEach(((xx, Hx) => {
-         let rx = "layer" + Hx;
-         Ox.setNode(rx, {
-           rank: "same"
-         }), xx.reduce(((xx, Hx) => (Ox.setEdge(xx, Hx, {
-           style: "invis"
-         }), Hx)))
- ... (1 more removed lines; see GitHub link above)
+       return ee === Be.o.DEFAULT || function(ee) {
+         return re.has(ee) || Ie.has(ee)
+       }(ee)
```

#### 64. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2583-L2595` → after: `L4516-L4572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4516-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/136.js#L4516-L4572) · [Before (L2583-L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/136.js#L2583-L2595)

```diff
-     var MO = {
-         time: Cx,
-         notime: kx
-       },
-       QO = {
-         graphlib: hx,
-         version: hH,
-         layout: XO,
-         debug: bO,
-         util: {
-           time: Cx,
-           notime: kx
-         }
+ 
+     function ne(ee) {
+       return !ve(ee) && ee !== Be.o.SLEEPING
+     }
+   },
+   7631: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ne,
+       e: () => fe,
+       h: () => Fe,
+       j: () => Ee,
+       n: () => ge,
+       o: () => Be,
+       r: () => Qe
+     });
+     let Be = function(ee) {
+ ... (41 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L3951` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/137.js#L4) · [Before (L4-L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/137.js#L4-L3951)

```diff
-   39067: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox, rx) {
-       return !(Ox && !xx.aimable) && (!Hx || xx.gun && "head" !== rx)
-     }
- 
-     function Kx(xx) {
-       return Math.max(.1 * xx, 1)
-     }
- 
-     function hx(xx, Hx) {
-       return !xx && Hx
-     }
-     Ox.d(Hx, {
-       e: () => hx,
-       g: () => Kx,
-       j: () => rx
- ... (3932 more removed lines; see GitHub link above)
+   7635: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L3953-L3957` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/137.js#L6) · [Before (L3953-L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/137.js#L3953-L3957)

```diff
-       c: () => Wx,
-       d: () => Ax,
-       f: () => tx,
-       h: () => ox,
-       k: () => Yx
+       c: () => Be
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4459-L4573` → after: `L9-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L9-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/137.js#L9-L173) · [Before (L4459-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/137.js#L4459-L4573)

```diff
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
-         }
-       },
-       Tx = {
-         "Wood Hang Glider": {
-           ...fx,
-           physicsState: {
-             type: rx.s.GLIDER,
-             tier: rx.p.WOOD
-           }
-         },
-         "Iron Hang Glider": {
-           ...fx,
- ... (99 more removed lines; see GitHub link above)
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (149 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/138.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/138.js#L4)

```diff
-   7785: (xx, Hx, Ox) => {
+   7661: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/138.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/138.js#L6)

```diff
-       e: () => rx
+       e: () => Ne,
+       i: () => fe,
+       m: () => Ee
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L9-L47` → after: `L467-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L467-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/138.js#L467-L508) · [Before (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/138.js#L9-L47)

```diff
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
-       musicVolumeLevel: .6,
- ... (23 more removed lines; see GitHub link above)
+         targetBytes: Ne,
+         leastBytes: Fe
+       },
+       Se = {
+         targetBytes: Qe,
+         leastBytes: Fe
+       };
+ 
+     function re(ee) {
+       return {
+         targetBytes: ee,
+         leastBytes: 0
+       }
+     }
+ 
+     function Ie(ee) {
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L49-L174` → after: `L510-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L510-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/138.js#L510-L700) · [Before (L49-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/138.js#L49-L174)

```diff
-       },
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
-       survivalOnboarding: null,
- ... (110 more removed lines; see GitHub link above)
+       }
+       shedDistanceInUse() {
+         return this.distanceInUse
+       }
+       setFootprint(ee) {
+         this.footprint = ee
+       }
+       setGcPressure(ee) {
+         this.gcPressure = {
+           highEpisode: ee,
+           shedEpisode: null,
+           nextAt: null
+         }
+       }
+       setCeiling(ee) {
+         this.ceilingBytes = ee, this.call((() => {
+ ... (175 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (199 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L2)

```diff
- export const ids = [139, 720];
+ export const ids = [139, 730];
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L4)

```diff
-   38682: (xx, Hx, Ox) => {
+   38783: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L8-L18` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L8-L18) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L8-L18)

```diff
-     var rx = Ox(390),
-       Kx = Ox(5085),
-       hx = Ox(5132),
-       cx = Ox(5118),
-       Jx = Ox(5116),
-       tx = Ox(1360),
-       Sx = Ox(29),
-       Dx = Ox(2082),
-       ox = Ox(1672),
-       ix = Ox(1778),
-       Xx = Ox(1271),
+     var Be = Pe(340),
+       fe = Pe(4969),
+       Ee = Pe(5024),
+       Ne = Pe(5009),
+       Qe = Pe(5001),
+       Fe = Pe(1355),
+       ge = Pe(36),
+       Ue = Pe(2034),
+       Ke = Pe(1617),
+       ke = Pe(1702),
+       ie = Pe(1251),
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L20-L38` → after: `L20-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L20-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L20-L38) · [Before (L20-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L20-L38)

```diff
-       jx = Ox(2027),
-       Nx = Ox(64),
-       Ax = Ox(83),
-       fx = Ox(3528),
-       Tx = Ox(1622),
-       ax = Ox(1948),
-       Px = Ox(1289),
-       zx = Ox(4949),
-       Wx = Ox(5654),
-       Yx = Ox(3848),
-       Fx = Ox(2290),
-       ux = Ox(5080),
-       dx = Ox(2093),
-       Gx = Ox(1824),
-       bx = Ox(3410),
-       Mx = Ox(1636),
- ... (3 more removed lines; see GitHub link above)
+       me = Pe(1951),
+       Oe = Pe(59),
+       Re = Pe(80),
+       ue = Pe(3443),
+       Ze = Pe(1564),
+       Se = Pe(1875),
+       re = Pe(1272),
+       Ie = Pe(4860),
+       De = Pe(5539),
+       be = Pe(3775),
+       ve = Pe(2242),
+       ne = Pe(4965),
+       Ae = Pe(2043),
+       ae = Pe(1754),
+       oe = Pe(3311),
+       we = Pe(1576),
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L45` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L45-L46) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L45)

```diff
-         eventName: Ox
+         eventName: Pe,
+         children: Be
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L49` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L50) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L49)

```diff
-       } = (0, tx.D)(), Kx = dx.f[Ox], [hx, cx] = (0, Nx.useState)((() => Date.now() >= Kx.endsAt.getTime())), [Jx, Sx] = (0, Nx.useState)("overall"), Dx = function(xx, Hx) {
+       } = (0, Fe.A)(), Ee = Ae.h[Pe], [Ne, Qe] = (0, Oe.useState)((() => Date.now() >= Ee.endsAt.getTime())), [ge, Ue] = (0, Oe.useState)("overall"), Ke = function(ee, Me) {
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L53` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L54) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L53)

```diff
-         } = (0, Px.b)(), Kx = `${xx}:${Hx}`, [hx, cx] = (0, Nx.useState)({
+         } = (0, re.c)(), fe = `${ee}:${Me}`, [Ee, Ne] = (0, Oe.useState)({
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L64` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L65) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L64)

```diff
-               const rx = await Gx.b.getGameEventLeaderboard(Ox, {
+               const Be = await ae.e.getGameEventLeaderboard(Pe, {
```

#### 9. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L76` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L77) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L76)

```diff
-               Jx || cx((xx => xx.requestKey === Kx && "loaded" === xx.leaderboard.status ? xx : {
+               Qe || Ne((ee => ee.requestKey === fe && "loaded" === ee.leaderboard.status ? ee : {
```

#### 10. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L121` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L122) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L121)

```diff
-       }(Dx), Xx = bx.h[`profileEffect_${Kx.prizePack}`];
+       }(Ke), me = oe.f[`profileEffect_${Ee.prizePack}`];
```

#### 11. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L124` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L125) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L124)

```diff
-         Ax = null !== (Hx = null === jx || void 0 === jx ? void 0 : jx.entries) && void 0 !== Hx ? Hx : null,
+         ue = null !== (Me = null === Re || void 0 === Re ? void 0 : Re.entries) && void 0 !== Me ? Me : null,
```

#### 12. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L141` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L142) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L141)

```diff
-                 children: [rx("gameEvents:endsIn"), (0, sx.jsx)(Yx.e, {
+                 children: [fe("gameEvents:endsIn"), (0, le.jsx)(be.d, {
```

#### 13. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L180` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L181) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L180)

```diff
-               }), (0, sx.jsx)(mx.b, {
+               }), (0, le.jsx)(Xe.d, {
```

#### 14. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L184` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L185) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L184)

```diff
-                   label: rx(`gameEvents:${xx}Scope`)
+                   label: fe(`gameEvents:${ee}Scope`)
```

#### 15. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L191` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L192) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L191)

```diff
-               children: (0, sx.jsx)(Mx.c, {})
+               children: (0, le.jsx)(we.d, {})
```

#### 16. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L212` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L213) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L212)

```diff
-                     children: (0, sx.jsx)(Qx.g, {
+                     children: (0, le.jsx)(Je.f, {
```

#### 17. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L243` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L244) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L243)

```diff
-           })]
+           }), Be]
```

#### 18. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L255` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L256) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L255)

```diff
-       } = (0, tx.D)(), Kx = null !== Ox && Hx.prizeGoals.some(((xx, Hx) => Ox[Hx] >= xx.target));
+       } = (0, Fe.A)(), fe = null !== Pe && Me.prizeGoals.some(((ee, Me) => Pe[Me] >= ee.target));
```

#### 19. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L281` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L282) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L281)

```diff
-                       width: (null !== Kx && void 0 !== Kx ? Kx : 0) / xx.target * 100 + "%"
+                       width: (null !== fe && void 0 !== fe ? fe : 0) / ee.target * 100 + "%"
```

#### 20. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L294-L298` → after: `L295-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L295-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L295-L299) · [Before (L294-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L294-L298)

```diff
-     var Ex = Ox(1881),
-       Rx = Ox(1934),
-       Ux = Ox(1258),
-       qx = Ox(907),
-       Lx = Ox(5064);
+     var Ce = Pe(1802),
+       We = Pe(1860),
+       Ye = Pe(1235),
+       Te = Pe(879),
+       xe = Pe(4952);
```

#### 21. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L304` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L305) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L304)

```diff
-       const Ox = (0, Ex.y)(Hx),
+       const Pe = (0, Ce.C)(Me),
```

#### 22. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L309` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L310) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L309)

```diff
-           return (0, Rx.k)(Ox).then((Hx => {
+           return (0, We.j)(Pe).then((Me => {
```

#### 23. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L312` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L313) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L312)

```diff
-             console.error(`Failed to load the page copy for ${Ox.name}`, xx)
+             console.error(`Failed to load the page copy for ${Pe.name}`, ee)
```

#### 24. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L318-L319` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L319-L320) · [Before (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L318-L319)

```diff
-         cx = new Set((0, Ux.b)((0, qx.r)()).map((xx => (0, Ex.q)(xx)))),
-         Jx = rx.similarGames.filter((xx => cx.has((0, Ex.q)(xx))));
+         Ne = new Set((0, Ye.e)((0, Te.h)()).map((ee => (0, Ce.v)(ee)))),
+         Qe = Be.similarGames.filter((ee => Ne.has((0, Ce.v)(ee))));
```

#### 25. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L381` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L382) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L381)

```diff
-                 children: (0, sx.jsx)(Lx.f, {
+                 children: (0, le.jsx)(xe.h, {
```

#### 26. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L396-L418` → after: `L397-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L397-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L397-L419) · [Before (L396-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L396-L418)

```diff
-     var wx = Ox(1641),
-       Bx = Ox(99),
-       Zx = Ox(1294),
-       gx = Ox(36049),
-       Cx = Ox(1990),
-       kx = Ox(1857),
-       yx = Ox(1844),
-       vx = Ox(1945),
-       xH = Ox(1789),
-       HH = Ox(1662),
-       OH = Ox(38691),
-       rH = Ox(1416),
-       KH = Ox(1235),
-       hH = Ox(409),
-       cH = Ox(1243),
-       JH = Ox(1872),
- ... (7 more removed lines; see GitHub link above)
+     var qe = Pe(1585),
+       ze = Pe(105),
+       pe = Pe(1276),
+       ce = Pe(36210),
+       je = Pe(1918),
+       se = Pe(1780),
+       he = Pe(1769),
+       te = Pe(1866),
+       eM = Pe(1712),
+       MM = Pe(1605),
+       PM = Pe(38785),
+       BM = Pe(1405),
+       fM = Pe(1211),
+       EM = Pe(349),
+       NM = Pe(1223),
+       QM = Pe(1799),
+ ... (7 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L425-L426` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L426-L427) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L425-L426)

```diff
-       const rx = null === Hx ? null : (0, hx.f)(Hx, "small"),
-         cx = (0, Kx.e)(null !== rx && void 0 !== rx ? rx : hx.s);
+       const Be = null === Me ? null : (0, Ee.g)(Me, "small"),
+         Ne = (0, fe.f)(null !== Be && void 0 !== Be ? Be : Ee.t);
```

#### 28. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L431` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L432) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L431)

```diff
-         children: (0, sx.jsx)(wx.e, {
+         children: (0, le.jsx)(qe.c, {
```

#### 29. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L436` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L437) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L436)

```diff
-         style: (0, Jx.g)(cx),
+         style: (0, Qe.f)(Ne),
```

#### 30. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L439` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L440) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L439)

```diff
-         children: (0, sx.jsx)(Jx.c, {
+         children: (0, le.jsx)(Qe.d, {
```

#### 31. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L452-L453` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L453-L454) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L452-L453)

```diff
-       } = (0, Px.b)(), hx = (0, IH.d)(), [cx, Jx] = (0, Nx.useState)(null), [tx, Sx] = (0, Nx.useState)(null), [Dx, ox] = (0, Nx.useState)(!1), Xx = (0, Nx.useCallback)((() => {
-         Sx(null), Gx.b.getFeaturedGames(Kx).then((xx => {
+       } = (0, re.c)(), Ee = (0, dM.b)(), [Ne, Qe] = (0, Oe.useState)(null), [Fe, ge] = (0, Oe.useState)(null), [Ue, Ke] = (0, Oe.useState)(!1), ie = (0, Oe.useCallback)((() => {
+         ge(null), ae.e.getFeaturedGames(fe).then((ee => {
```

#### 32. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L463` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L464) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L463)

```diff
-         Dx || (ox(!0), Gx.b.setFeaturedGame(Kx, xx, Hx).then((() => {
+         Ue || (Ke(!0), ae.e.setFeaturedGame(fe, ee, Me).then((() => {
```

#### 33. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L478` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L479) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L478)

```diff
-           children: (0, sx.jsx)(Mx.c, {})
+           children: (0, le.jsx)(we.d, {})
```

#### 34. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L490` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L491) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L490)

```diff
-                 } = rx.L[xx.slotId];
+                 } = Be.T[ee.slotId];
```

#### 35. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L500` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L501) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L500)

```diff
-                     children: [(0, rx.hb)(hx), " \xb7 position", " ", (0, rx.N)(xx.slotId, rx.Kb) + 1, " of", " ", (0, rx.Jb)(hx, rx.Kb)]
+                     children: [(0, Be.Bb)(Ee), " \xb7 position", " ", (0, Be.U)(ee.slotId, Be.ac) + 1, " of", " ", (0, Be.Zb)(Ee, Be.ac)]
```

#### 36. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L509` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L510) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L509)

```diff
-                     children: [(0, sx.jsx)(wx.e, {
+                     children: [(0, le.jsx)(qe.c, {
```

#### 37. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L515` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L516) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L515)

```diff
-                   children: [Kx && (0, sx.jsxs)(ix.r, {
+                   children: [fe && (0, le.jsxs)(ke.v, {
```

#### 38. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L521` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L522) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L521)

```diff
-                     children: [(0, sx.jsx)(wx.e, {
+                     children: [(0, le.jsx)(qe.c, {
```

#### 39. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L524` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L525) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L524)

```diff
-                   }), !Kx && !Ox && (0, sx.jsxs)(ix.R, {
+                   }), !fe && !Pe && (0, le.jsxs)(ke.S, {
```

#### 40. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L530` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L531) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L530)

```diff
-                     children: [(0, sx.jsx)(wx.e, {
+                     children: [(0, le.jsx)(qe.c, {
```

#### 41. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L533` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L534) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L533)

```diff
-                   }), !Kx && (0, sx.jsxs)(ix.M, {
+                   }), !fe && (0, le.jsxs)(ke.K, {
```

#### 42. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L539` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L540) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L539)

```diff
-                     children: [(0, sx.jsx)(wx.e, {
+                     children: [(0, le.jsx)(qe.c, {
```

#### 43. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L553-L555` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L554-L556) · [Before (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L553-L555)

```diff
-     var AH = Ox(5814),
-       fH = Ox(5682),
-       TH = Ox(4972);
+     var RM = Pe(5751),
+       uM = Pe(5568),
+       ZM = Pe(4887);
```

#### 44. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L584-L590` → after: `L585-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L585-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L585-L591) · [Before (L584-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L584-L590)

```diff
-     var WH = Ox(5691),
-       YH = Ox(5702),
-       FH = Ox(5661),
-       uH = Ox(5166),
-       dH = Ox(5768),
-       GH = Ox(10435);
-     var bH = Ox(232);
+     var DM = Pe(5574),
+       bM = Pe(5593),
+       vM = Pe(5550),
+       nM = Pe(5046),
+       AM = Pe(5685),
+       aM = Pe(10396);
+     var oM = Pe(230);
```

#### 45. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L592` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L593) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L592)

```diff
-       skyblock: [Ox(38714).d]
+       skyblock: [Pe(38809).e]
```

#### 46. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L594` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L595) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L594)

```diff
-     var QH = Ox(730);
+     var JM = Pe(666);
```

#### 47. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L597` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L598) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L597)

```diff
-       backgroundImage: hx.s,
+       backgroundImage: Ee.t,
```

#### 48. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L614` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L615) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L614)

```diff
-       const Ox = oH.i[xx.schematicId];
+       const Pe = KM.g[ee.schematicId];
```

#### 49. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L617` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L618) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L617)

```diff
-         backgroundImage: (0, hx.f)(xx, "large"),
+         backgroundImage: (0, Ee.g)(ee, "large"),
```

#### 50. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L636` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L637) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L636)

```diff
-       return null !== (Hx = null !== (Ox = (0, bH.o)() ? function(xx) {
+       return null !== (Me = null !== (Pe = (0, oM.i)() ? function(ee) {
```

#### 51. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L638` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L639) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L638)

```diff
-           const rx = [Hx, ...Ox.map((xx => (0, hH.Wb)(Hx, xx)))];
+           const Be = [Me, ...Pe.map((ee => (0, EM.Pb)(Me, ee)))];
```

#### 52. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L642` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L643) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L642)

```diff
-       }(xx) : null) && void 0 !== Ox ? Ox : null === (rx = oH.e[xx]) || void 0 === rx ? void 0 : rx.listedVariations) && void 0 !== Hx ? Hx : null
+       }(ee) : null) && void 0 !== Pe ? Pe : null === (Be = KM.d[ee]) || void 0 === Be ? void 0 : Be.listedVariations) && void 0 !== Me ? Me : null
```

#### 53. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L648-L649` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L649-L650) · [Before (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L648-L649)

```diff
-       } = (0, kx.C)();
-       if ((0, Nx.useEffect)(uH.p, []), xx && (0, rH.s)(xx)) return (0, sx.jsx)(eH, {
+       } = (0, se.A)();
+       if ((0, Oe.useEffect)(nM.o, []), ee && (0, BM.q)(ee)) return (0, le.jsx)(yM, {
```

#### 54. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L652` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L653) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L652)

```diff
-       const Hx = xx && (0, KH.l)(xx) ? xx : "firstParty";
+       const Me = ee && (0, fM.m)(ee) ? ee : "firstParty";
```

#### 55. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L662` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L663) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L662)

```diff
-       } = (0, tx.D)(), {
+       } = (0, Fe.A)(), {
```

#### 56. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L665` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L666) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L665)

```diff
-       } = (0, Px.b)(), hx = (0, Nx.useMemo)((() => (0, Cx.j)(Hx)), [Hx]);
+       } = (0, re.c)(), Ee = (0, Oe.useMemo)((() => (0, je.h)(Me)), [Me]);
```

#### 57. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L669-L670` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L670-L671) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L669-L670)

```diff
-         (null !== xx ? Gx.b.getGame(xx, hx.schematicId) : Zx.userContextManager.getCurrentUserContext().then((xx => Gx.b.getGame(xx, hx.schematicId)))).catch((xx => {
-           null === (0, Gx.f)(xx) && console.error(`Failed to get the custom game ${hx.schematicId}`, xx), (0, Cx.f)(Hx)
+         (null !== ee ? ae.e.getGame(ee, Ee.schematicId) : pe.userContextManager.getCurrentUserContext().then((ee => ae.e.getGame(ee, Ee.schematicId)))).catch((ee => {
+           null === (0, ae.h)(ee) && console.error(`Failed to get the custom game ${Ee.schematicId}`, ee), (0, je.g)(Me)
```

#### 58. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L673` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L674) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L673)

```diff
-       const [cx, Jx] = (0, Nx.useState)(null), Sx = (0, gx.c)();
+       const [Ne, Qe] = (0, Oe.useState)(null), ge = (0, ce.b)();
```

#### 59. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L677` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L678) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L677)

```diff
-         return Gx.b.getGameByUrlId(rx, Hx).then((rx => {
+         return ae.e.getGameByUrlId(Be, Me).then((Be => {
```

#### 60. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L683-L684` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L684-L685) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L683-L684)

```diff
-           const Kx = null !== (0, Gx.f)(rx);
-           Kx || console.error(`Failed to find the custom game with urlId ${Hx}`, rx), xx && (Kx ? pH(Ox, null) : (0, yx.navigateToHomePage)())
+           const fe = null !== (0, ae.h)(Be);
+           fe || console.error(`Failed to find the custom game with urlId ${Me}`, Be), ee && (fe ? LM(Pe, null) : (0, he.navigateToHomePage)())
```

#### 61. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L689-L691` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L690-L692) · [Before (L689-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L689-L691)

```diff
-       const Dx = null !== hx && void 0 !== hx ? hx : (null === cx || void 0 === cx ? void 0 : cx.urlId) === Hx ? cx.game : null;
-       return null === Dx ? (0, sx.jsx)(Mx.c, {}) : Sx ? (0, sx.jsx)(EH, {
-         gameNameWithVariation: (0, KH.y)(Dx.schematicId),
+       const Ue = null !== Ee && void 0 !== Ee ? Ee : (null === Ne || void 0 === Ne ? void 0 : Ne.urlId) === Me ? Ne.game : null;
+       return null === Ue ? (0, le.jsx)(we.d, {}) : ge ? (0, le.jsx)(CM, {
+         gameNameWithVariation: (0, fM.x)(Ue.schematicId),
```

#### 62. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L708-L710` → after: `L709-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L709-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L709-L711) · [Before (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L708-L710)

```diff
-       } = (0, tx.D)();
-       (0, DH.h)();
-       const Rx = (0, DH.m)(),
+       } = (0, Fe.A)();
+       (0, UM.i)();
+       const We = (0, UM.n)(),
```

#### 63. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L714-L715` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L715-L716) · [Before (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L714-L715)

```diff
-         } = (0, Px.b)(),
-         Lx = (0, FH.e)(),
+         } = (0, re.c)(),
+         xe = (0, vM.d)(),
```

#### 64. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L717` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L718) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L717)

```diff
-         gx = (0, kx.C)(),
+         ce = (0, se.A)(),
```

#### 65. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L721` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L722) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L721)

```diff
-         xH = (0, tH.c)(Cx),
+         eM = (0, FM.e)(je),
```

#### 66. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L727` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L728) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L727)

```diff
-             const Kx = Sx.g.getItem((0, fx.k)(xx));
+             const fe = ge.k.getItem((0, ue.i)(ee));
```

#### 67. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L729` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L730) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L729)

```diff
-             return null !== (Hx = null === (Ox = oH.e[xx]) || void 0 === Ox ? void 0 : Ox.defaultListedVariation) && void 0 !== Hx ? Hx : rx[0]
+             return null !== (Me = null === (Pe = KM.d[ee]) || void 0 === Pe ? void 0 : Pe.defaultListedVariation) && void 0 !== Me ? Me : Be[0]
```

#### 68. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L731` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L732) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L731)

```diff
-           return xx === xH.gameNameWithVariation ? xH : {
+           return ee === eM.gameNameWithVariation ? eM : {
```

#### 69. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L738` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L739) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L738)

```diff
-         rH.gameNameWithVariation !== xx && xx !== (0, hH.Yb)(xx) && Zx((0, Ex.t)(rH.gameNameWithVariation), {
+         BM.gameNameWithVariation !== ee && ee !== (0, EM.Sb)(ee) && pe((0, Ce.x)(BM.gameNameWithVariation), {
```

#### 70. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L742` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L743) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L742)

```diff
-       const [IH, jH] = (0, Nx.useState)(""), TH = Nx.useRef(null), [aH, PH] = (0, Nx.useState)(), uH = (0, KH.l)(rH.gameNameWithVariation), GH = (0, Nx.useMemo)((() => uH ? null : function(xx, Hx, Ox) {
+       const [dM, mM] = (0, Oe.useState)(""), ZM = Oe.useRef(null), [SM, rM] = (0, Oe.useState)(), nM = (0, fM.m)(BM.gameNameWithVariation), aM = (0, Oe.useMemo)((() => nM ? null : function(ee, Me, Pe) {
```

#### 71. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L744-L745` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L745-L746) · [Before (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L744-L745)

```diff
-         const cx = oH.e[xx];
-         return (0, QH.O)(cx) ? null : {
+         const Ne = KM.d[ee];
+         return (0, JM.M)(Ne) ? null : {
```

#### 72. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L747` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L748) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L747)

```diff
-           backgroundImage: (0, hx.m)(xx, (0, hx.e)(cx)),
+           backgroundImage: (0, Ee.m)(ee, (0, Ee.d)(Ne)),
```

#### 73. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L754` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L755) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L754)

```diff
-           ccu: null !== Hx ? null !== (rx = Hx[xx]) && void 0 !== rx ? rx : 0 : null,
+           ccu: null !== Me ? null !== (Be = Me[ee]) && void 0 !== Be ? Be : 0 : null,
```

#### 74. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L760` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L761) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L760)

```diff
-           countdownInformation: (0, fx.i)(xx)
+           countdownInformation: (0, ue.e)(ee)
```

#### 75. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L762` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L763) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L762)

```diff
-       }(rH.gameNameWithVariation, Rx, px)), [uH, rH.gameNameWithVariation, Rx, px]), [bH, MH] = (0, Nx.useState)(!1), [lH, eH] = (0, Nx.useState)(null), [EH, UH] = (0, Nx.useState)((() => lx ? sH(lx, px) : mH)), qH = null !== GH && void 0 !== GH ? GH : EH, [LH] = (0, Nx.useState) … [truncated]
+       }(BM.gameNameWithVariation, We, Le)), [nM, BM.gameNameWithVariation, We, Le]), [oM, wM] = (0, Oe.useState)(!1), [VM, yM] = (0, Oe.useState)(null), [CM, YM] = (0, Oe.useState)((() => Ve ? lM(Ve, Le) : XM)), TM = null !== aM && void 0 !== aM ? aM : CM, [xM] = (0, Oe.useState) … [truncated]
```

#### 76. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L771-L772` → after: `L772-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L772-L773) · [Before (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L771-L772)

```diff
-             const Ox = (0, KH.t)(xx),
-               rx = Hx.find((Hx => "custom" === Hx.type ? Hx.schematicId === Ox : Hx.gameNameWithVariation === xx));
+             const Pe = (0, fM.s)(ee),
+               Be = Me.find((Me => "custom" === Me.type ? Me.schematicId === Pe : Me.gameNameWithVariation === ee));
```

#### 77. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L776` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L777) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L776)

```diff
-           Jx = null !== (Kx = Sx.g.getItem(cx)) && void 0 !== Kx ? Kx : [],
+           Qe = null !== (fe = ge.k.getItem(Ne)) && void 0 !== fe ? fe : [],
```

#### 78. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L779` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L780) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L779)

```diff
-         for (const Sx of tx)(0, iH.I)(Sx) && !ox.includes(Sx) && ox.push(Sx);
+         for (const ge of Fe)(0, kM.C)(ge) && !Ke.includes(ge) && Ke.push(ge);
```

#### 79. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L788` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L789) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L788)

```diff
-         for (const Sx of Ix)(0, iH.I)(Sx) || Xx.includes(Sx) || Xx.push(Sx);
+         for (const ge of de)(0, kM.C)(ge) || ie.includes(ge) || ie.push(ge);
```

#### 80. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L802` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L803) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L802)

```diff
-         null === SH.b.get("gameEntrySource") && (0, SH.j)("gameInformationPageDirect")
+         null === gM.d.get("gameEntrySource") && (0, gM.k)("gameInformationPageDirect")
```

#### 81. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L815` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L816) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L815)

```diff
-       }), []), (0, zx.b)("Enter", (xx => {
+       }), []), (0, Ie.e)("Enter", (ee => {
```

#### 82. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L820` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L821) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L820)

```diff
-       })), (0, Wx.c)(yx.navigateToHomePage);
+       })), (0, De.d)(he.navigateToHomePage);
```

#### 83. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L826-L827` → after: `L827-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L827-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L827-L828) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L826-L827)

```diff
-         DO = null !== (Ox = null === (cx = qH.badges.find((xx => "event" === xx.type))) || void 0 === cx ? void 0 : cx.event) && void 0 !== Ox ? Ox : null,
-         oO = JO ? ix.l : ix.g,
+         UP = null !== (Pe = null === (Ne = TM.badges.find((ee => "event" === ee.type))) || void 0 === Ne ? void 0 : Ne.event) && void 0 !== Pe ? Pe : null,
+         KP = QP ? ke.o : ke.h,
```

#### 84. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L838` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L839) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L838)

```diff
-             label: null !== Kx && void 0 !== Kx ? Kx : rx("general:join"),
+             label: null !== fe && void 0 !== fe ? fe : Be("general:join"),
```

#### 85. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L842` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L843) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L842)

```diff
-         XO = (0, sx.jsx)(ox.e, {
+         iP = (0, le.jsx)(Ke.g, {
```

#### 86. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L857` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L858) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L857)

```diff
-                 children: [(0, sx.jsx)(wx.e, {
+                 children: [(0, le.jsx)(qe.c, {
```

#### 87. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L867-L868` → after: `L868-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L868-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L868-L869) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L867-L868)

```diff
-         const Hx = (0, KH.t)(rH.gameNameWithVariation);
-         return Gx.b.getGame(Ux, Hx).then((Hx => {
+         const Me = (0, fM.s)(BM.gameNameWithVariation);
+         return ae.e.getGame(Ye, Me).then((Me => {
```

#### 88. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L873` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L874) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L873)

```diff
-           const Ox = null !== (0, Gx.f)(Hx);
+           const Pe = null !== (0, ae.h)(Me);
```

#### 89. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L877` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L878) · [Before (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L877)

```diff
-         })), Gx.b.getFavouriteGames(Ux).then((Ox => {
+         })), ae.e.getFavouriteGames(Ye).then((Pe => {
```

#### 90. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L893` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L894) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L893)

```diff
-         (0, dH.d)(), Zx((0, Tx.d)(rH.gameNameWithVariation, xx))
+         (0, AM.f)(), pe((0, Ze.e)(BM.gameNameWithVariation, ee))
```

#### 91. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L899` → after: `L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L900) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L899)

```diff
-         return null !== qH.showWorldsInsteadOfCustomLobbies && !1 === qx && (gH(!0), Gx.b.getFavouriteLobbies(Ux).then((xx => {
+         return null !== TM.showWorldsInsteadOfCustomLobbies && !1 === Te && (cM(!0), ae.e.getFavouriteLobbies(Ye).then((ee => {
```

#### 92. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L901` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L902) · [Before (L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L901)

```diff
-         })), Gx.b.getOpenCustomLobbies(Ux, {
+         })), ae.e.getOpenCustomLobbies(Ye, {
```

#### 93. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L918` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L919) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L918)

```diff
-             yH.includes(xx) ? (Gx.b.unfavouriteLobby(Ux, xx), vH(yH.filter((Hx => Hx !== xx)))) : (Gx.b.favouriteLobby(Ux, xx).catch((xx => {
+             hM.includes(ee) ? (ae.e.unfavouriteLobby(Ye, ee), tM(hM.filter((Me => Me !== ee)))) : (ae.e.favouriteLobby(Ye, ee).catch((ee => {
```

#### 94. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L925-L927` → after: `L926-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L926-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L926-L928) · [Before (L925-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L925-L927)

```diff
-         AO = (null === aH || void 0 === aH ? void 0 : aH.schematicId) === (0, KH.t)(xH.gameNameWithVariation) ? aH : null,
-         fO = AO && (0, Ex.B)(xH.gameNameWithVariation, (xx => px(xx)), AO);
-       (0, vx.e)(AO && (0, Ex.t)(xH.gameNameWithVariation, AO));
+         RP = (null === SM || void 0 === SM ? void 0 : SM.schematicId) === (0, fM.s)(eM.gameNameWithVariation) ? SM : null,
+         uP = RP && (0, Ce.E)(eM.gameNameWithVariation, (ee => Le(ee)), RP);
+       (0, te.e)(RP && (0, Ce.x)(eM.gameNameWithVariation, RP));
```

#### 95. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L941` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L942) · [Before (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L941)

```diff
-           children: [fO && (0, sx.jsx)(ax.b, {
+           children: [uP && (0, le.jsx)(Se.d, {
```

#### 96. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L953-L954` → after: `L954-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L954-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L954-L955) · [Before (L953-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L953-L954)

```diff
-                   style: (0, Jx.g)(VH),
-                   children: (0, sx.jsx)(Jx.c, {
+                   style: (0, Qe.f)(HM),
+                   children: (0, le.jsx)(Qe.d, {
```

#### 97. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L960` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L961) · [Before (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L960)

```diff
-                 children: [(0, sx.jsx)(AH.d, {}), (0, sx.jsxs)("div", {
+                 children: [(0, le.jsx)(RM.b, {}), (0, le.jsxs)("div", {
```

#### 98. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L969-L970` → after: `L970-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L970-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L970-L971) · [Before (L969-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L969-L970)

```diff
-                         className: `GameInformationHeaderTag AnimFadeInScaleUp ${xx.type}`,
-                         children: (0, sx.jsx)(ux.d, {
+                         className: `GameInformationHeaderTag AnimFadeInScaleUp ${ee.type}`,
+                         children: (0, le.jsx)(ne.b, {
```

#### 99. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L976` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L977) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L976)

```diff
-                           text: (0, rx.Z)({
+                           text: (0, Be.qb)({
```

#### 100. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L984` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L985) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L984)

```diff
-                             str: (0, rx.ab)(qH.category).toUpperCase()
+                             str: (0, Be.ub)(TM.category).toUpperCase()
```

#### 101. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L989` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L990) · [Before (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L989)

```diff
-                         children: [(0, sx.jsx)(wx.e, {
+                         children: [(0, le.jsx)(qe.c, {
```

#### 102. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L991` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L992) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L991)

```diff
-                         }), (0, iH.N)(qH.ccu), " online"]
+                         }), (0, kM.F)(TM.ccu), " online"]
```

#### 103. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L996` → after: `L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L997) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L996)

```diff
-                         }), (0, sx.jsx)(Qx.g, {
+                         }), (0, le.jsx)(Je.f, {
```

#### 104. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1013` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1014) · [Before (L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1013)

```diff
-                       }), null !== qH.favourites && (null !== qH.isFavourite || uH && !bH) && (0, sx.jsx)(ix.v, {
+                       }), null !== TM.favourites && (null !== TM.isFavourite || nM && !oM) && (0, le.jsx)(ke.B, {
```

#### 105. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1017` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1018) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1017)

```diff
-                               const xx = (0, KH.t)(rH.gameNameWithVariation);
+                               const ee = (0, fM.s)(BM.gameNameWithVariation);
```

#### 106. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1019` → after: `L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1020) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1019)

```diff
-                               qH.isFavourite ? (Hx = -1, Gx.b.unfavouriteGame(Ux, xx).catch((xx => {
+                               TM.isFavourite ? (Me = -1, ae.e.unfavouriteGame(Ye, ee).catch((ee => {
```

#### 107. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1023` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1024) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1023)

```diff
-                               }))) : (Hx = 1, Gx.b.favouriteGame(Ux, xx).catch((xx => {
+                               }))) : (Me = 1, ae.e.favouriteGame(Ye, ee).catch((ee => {
```

#### 108. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1044` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1045) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1044)

```diff
-                         targetId: (0, KH.t)(rH.gameNameWithVariation),
+                         targetId: (0, fM.s)(BM.gameNameWithVariation),
```

#### 109. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1046` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1047) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1046)

```diff
-                       }), (Ux.playerHasRank("developer") || Ux.playerHasRank("admin") && SO) && (0, sx.jsxs)(ix.l, {
+                       }), (Ye.playerHasRank("developer") || Ye.playerHasRank("admin") && gP) && (0, le.jsxs)(ke.o, {
```

#### 110. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1049` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1050) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1049)

```diff
-                           Zx((0, JH.r)((0, cH.g)(rH.gameNameWithVariation, !0)))
+                           pe((0, QM.x)((0, NM.g)(BM.gameNameWithVariation, !0)))
```

#### 111. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1051` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1052) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1051)

```diff
-                         children: [(0, sx.jsx)(wx.e, {
+                         children: [(0, le.jsx)(qe.c, {
```

#### 112. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1054` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1055) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1054)

```diff
-                       }), uH && Ux.playerHasRank("developer") && (0, sx.jsxs)(ix.g, {
+                       }), nM && Ye.playerHasRank("developer") && (0, le.jsxs)(ke.h, {
```

#### 113. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1057-L1058` → after: `L1058-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1058-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1058-L1059) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1057-L1058)

```diff
-                           (0, XH.c)({
-                             schematicId: (0, KH.t)(rH.gameNameWithVariation),
+                           (0, iM.e)({
+                             schematicId: (0, fM.s)(BM.gameNameWithVariation),
```

#### 114. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1062` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1063) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1062)

```diff
-                         children: [(0, sx.jsx)(wx.e, {
+                         children: [(0, le.jsx)(qe.c, {
```

#### 115. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1065` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1066) · [Before (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1065)

```diff
-                       }), uH && Ux.playerHasRank("developer") && (0, sx.jsxs)(ix.g, {
+                       }), nM && Ye.playerHasRank("developer") && (0, le.jsxs)(ke.h, {
```

#### 116. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1070` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1071) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1070)

```diff
-                               schematicId: (0, KH.t)(rH.gameNameWithVariation),
+                               schematicId: (0, fM.s)(BM.gameNameWithVariation),
```

#### 117. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1078` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1079) · [Before (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1078)

```diff
-                         children: [(0, sx.jsx)(wx.e, {
+                         children: [(0, le.jsx)(qe.c, {
```

#### 118. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1085` → after: `L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1086) · [Before (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1085)

```diff
-                           children: ["Update in ", (0, sx.jsx)(Yx.e, {
+                           children: ["Update in ", (0, le.jsx)(be.d, {
```

#### 119. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1099` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1100) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1099)

```diff
-                           children: [qH.title, " ", qH.variationTitle && (null === (Mx = oH.e[rH.gameNameWithVariation]) || void 0 === Mx ? void 0 : Mx.variationThumbnailUseBigRatio) && (0, sx.jsx)("span", {
+                           children: [TM.title, " ", TM.variationTitle && (null === (we = KM.d[BM.gameNameWithVariation]) || void 0 === we ? void 0 : we.variationThumbnailUseBigRatio) && (0, le.jsx)("span", {
```

#### 120. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1106` → after: `L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1107) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1106)

```diff
-                           GameInformationVariationListBig: null === (mx = oH.e[rH.gameNameWithVariation]) || void 0 === mx ? void 0 : mx.variationThumbnailUseBigRatio
+                           GameInformationVariationListBig: null === (Xe = KM.d[BM.gameNameWithVariation]) || void 0 === Xe ? void 0 : Xe.variationThumbnailUseBigRatio
```

#### 121. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1117` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1118) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1117)

```diff
-                                 children: [(0, sx.jsx)(wx.e, {
+                                 children: [(0, le.jsx)(qe.c, {
```

#### 122. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1119` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1120) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1119)

```diff
-                                 }), " ", (0, iH.N)(null !== (Hx = Rx[xx]) && void 0 !== Hx ? Hx : 0)]
+                                 }), " ", (0, kM.F)(null !== (Me = We[ee]) && void 0 !== Me ? Me : 0)]
```

#### 123. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1123` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1124) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1123)

```diff
-                               children: px(null !== (Ox = oH.e[xx].variationTitle) && void 0 !== Ox ? Ox : oH.e[xx].title)
+                               children: Le(null !== (Pe = KM.d[ee].variationTitle) && void 0 !== Pe ? Pe : KM.d[ee].title)
```

#### 124. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1126` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1127) · [Before (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1126)

```diff
-                               children: (0, Dx.filterBadges)(oH.e[xx].badges).map((xx => (0, sx.jsx)("div", {
+                               children: (0, Ue.filterBadges)(KM.d[ee].badges).map((ee => (0, le.jsx)("div", {
```

#### 125. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1130` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1131) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1130)

```diff
-                                   children: (0, sx.jsx)(ux.d, {
+                                   children: (0, le.jsx)(ne.b, {
```

#### 126. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1147` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1148) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1147)

```diff
-                       children: [!JO && (0, sx.jsx)(ox.e, {
+                       children: [!QP && (0, le.jsx)(Ke.g, {
```

#### 127. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1152` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1153) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1152)

```diff
-                         children: (0, sx.jsx)(ix.l, {
+                         children: (0, le.jsx)(ke.o, {
```

#### 128. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1161` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1162) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1161)

```diff
-                             children: [(0, sx.jsx)(wx.e, {
+                             children: [(0, le.jsx)(qe.c, {
```

#### 129. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1173` → after: `L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1174) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1173)

```diff
-                         children: [(0, sx.jsx)(wx.e, {
+                         children: [(0, le.jsx)(qe.c, {
```

#### 130. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1176` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1177) · [Before (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1176)

```diff
-                         }), (0, sx.jsx)(jx.b, {
+                         }), (0, le.jsx)(me.d, {
```

#### 131. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1179` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1180) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1179)

```diff
-                           maxLength: iH.L,
+                           maxLength: kM.E,
```

#### 132. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1187` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1188) · [Before (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1187)

```diff
-                         }), (0, sx.jsx)(ix.g, {
+                         }), (0, le.jsx)(ke.h, {
```

#### 133. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1213` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1214) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1213)

```diff
-                           children: [(0, sx.jsx)(wx.e, {
+                           children: [(0, le.jsx)(qe.c, {
```

#### 134. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1220` → after: `L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1221) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1220)

```diff
-                       }), (0, sx.jsx)(YH.d, {
+                       }), (0, le.jsx)(bM.e, {
```

#### 135. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1231-L1232` → after: `L1232-L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1232-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1232-L1234) · [Before (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1231-L1232)

```diff
-                 eventName: DO
-               })]
+                 eventName: UP,
+                 children: !1
+               }), !1]
```

#### 136. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1243` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1245) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1243)

```diff
-                     children: [(0, sx.jsx)(wx.e, {
+                     children: [(0, le.jsx)(qe.c, {
```

#### 137. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1254` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1256) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1254)

```diff
-                     children: [(0, sx.jsx)(wx.e, {
+                     children: [(0, le.jsx)(qe.c, {
```

#### 138. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1262` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1264) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1262)

```diff
-                   }), (0, sx.jsx)(ix.R, {
+                   }), (0, le.jsx)(ke.S, {
```

#### 139. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1268` → after: `L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1270) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1268)

```diff
-                   }), (0, sx.jsx)(ix.R, {
+                   }), (0, le.jsx)(ke.S, {
```

#### 140. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1274` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1276) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1274)

```diff
-                   }), (0, sx.jsx)(ix.R, {
+                   }), (0, le.jsx)(ke.S, {
```

#### 141. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1285` → after: `L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1287) · [Before (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1285)

```diff
-                     children: [(0, sx.jsx)(fH.d, {
+                     children: [(0, le.jsx)(uM.c, {
```

#### 142. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1317-L1320` → after: `L1319-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1319-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1319-L1322) · [Before (L1317-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1317-L1320)

```diff
-       const tx = oH.e[Hx],
-         Dx = (0, hx.m)(Hx, (0, hx.q)(tx)),
-         ox = (0, Kx.e)(Dx),
-         ix = (0, cx.e)([(0, hx.i)(Hx, (0, hx.e)(tx))]);
+       const Fe = KM.d[Me],
+         Ue = (0, Ee.m)(Me, (0, Ee.p)(Fe)),
+         Ke = (0, fe.f)(Ue),
+         ke = (0, Ne.g)([(0, Ee.j)(Me, (0, Ee.d)(Fe))]);
```

#### 143. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1322` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1324) · [Before (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1322)

```diff
-         to: (0, Ex.t)(Hx),
+         to: (0, Ce.x)(Me),
```

#### 144. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1328-L1330` → after: `L1330-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1330-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1330-L1332) · [Before (L1328-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1328-L1330)

```diff
-           if (!(0, xH.b)(xx)) return;
-           const Ox = (0, fx.k)(Hx);
-           Sx.g.setItem(Ox, Hx)
+           if (!(0, eM.d)(ee)) return;
+           const Pe = (0, ue.i)(Me);
+           ge.k.setItem(Pe, Me)
```

#### 145. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1336-L1337` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1338-L1339) · [Before (L1336-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1336-L1337)

```diff
-         style: (0, Jx.g)(ox),
-         children: [(0, sx.jsx)(Jx.c, {
+         style: (0, Qe.f)(Ke),
+         children: [(0, le.jsx)(Qe.d, {
```

#### 146. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1343` → after: `L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1345) · [Before (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1343)

```diff
-   7812: (xx, Hx, Ox) => {
+   7680: (ee, Me, Pe) => {
```

#### 147. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1345` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1347) · [Before (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1345)

```diff
-       c: () => fx
+       e: () => ue
```

#### 148. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1347-L1355` → after: `L1349-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1349-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1349-L1357) · [Before (L1347-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1347-L1355)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1778),
-       hx = Ox(1824),
-       cx = Ox(5068),
-       Jx = Ox(1289),
-       tx = Ox(1636),
-       Sx = Ox(1672),
-       Dx = Ox(1641),
-       ox = Ox(1271),
+     var Be = Pe(59),
+       fe = Pe(1702),
+       Ee = Pe(1754),
+       Ne = Pe(4956),
+       Qe = Pe(1272),
+       Fe = Pe(1576),
+       ge = Pe(1617),
+       Ue = Pe(1585),
+       Ke = Pe(1251),
```

#### 149. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1357-L1358` → after: `L1359-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1359-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1359-L1360) · [Before (L1357-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1357-L1358)

```diff
-       Xx = Ox(7809),
-       Ix = Ox(1484);
+       ie = Pe(7674),
+       de = Pe(1456);
```

#### 150. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1368` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1370) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1368)

```diff
-       } = (0, Xx.f)();
+       } = (0, ie.g)();
```

#### 151. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1373` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1375) · [Before (L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1373)

```diff
-           children: [(0, Ix.jsx)(Dx.e, {
+           children: [(0, de.jsx)(Ue.c, {
```

#### 152. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1387` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1389) · [Before (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1387)

```diff
-               children: [(0, Ix.jsx)(Dx.e, {
+               children: [(0, de.jsx)(Ue.c, {
```

#### 153. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1404-L1405` → after: `L1406-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1406-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1406-L1407) · [Before (L1404-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1404-L1405)

```diff
-     var Nx = Ox(1360),
-       Ax = Ox(1662);
+     var Oe = Pe(1355),
+       Re = Pe(1605);
```

#### 154. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1426` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1428) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1426)

```diff
-       } = (0, Nx.D)(), {
+       } = (0, Oe.A)(), {
```

#### 155. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1428-L1429` → after: `L1430-L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1430-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1430-L1431) · [Before (L1428-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1428-L1429)

```diff
-       } = (0, Jx.b)(), Ax = (0, cx.d)(), [fx, Tx] = (0, rx.useState)(null), [ax, Px] = (0, rx.useState)(null), [zx, Wx] = (0, rx.useState)(!1), Yx = (0, rx.useCallback)((() => {
-         Px(null), hx.b.getGameApprovalInfo(Xx, Hx).then((xx => {
+       } = (0, Qe.c)(), Re = (0, Ne.b)(), [ue, Ze] = (0, Be.useState)(null), [Se, re] = (0, Be.useState)(null), [Ie, De] = (0, Be.useState)(!1), be = (0, Be.useCallback)((() => {
+         re(null), Ee.e.getGameApprovalInfo(ie, Me).then((ee => {
```

#### 156. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1439` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1441) · [Before (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1439)

```diff
-         zx || (Wx(!0), hx.b.setGameApproval(Xx, Hx, xx).then((() => {
+         Ie || (De(!0), Ee.e.setGameApproval(ie, Me, ee).then((() => {
```

#### 157. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1454` → after: `L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1456) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1454)

```diff
-           children: (0, Ix.jsx)(tx.c, {})
+           children: (0, de.jsx)(Fe.d, {})
```

#### 158. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1463` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1465) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1463)

```diff
-             children: [!0 !== fx.manualOverride && (0, Ix.jsx)(Sx.e, {
+             children: [!0 !== ue.manualOverride && (0, de.jsx)(ge.g, {
```

#### 159. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1467` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1469) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1467)

```diff
-               children: (0, Ix.jsxs)(Kx.l, {
+               children: (0, de.jsxs)(fe.o, {
```

#### 160. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1473` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1475) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1473)

```diff
-                 children: [(0, Ix.jsx)(Dx.e, {
+                 children: [(0, de.jsx)(Ue.c, {
```

#### 161. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1477` → after: `L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1479) · [Before (L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1477)

```diff
-             }), !1 !== fx.manualOverride && (0, Ix.jsx)(Sx.e, {
+             }), !1 !== ue.manualOverride && (0, de.jsx)(ge.g, {
```

#### 162. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1481` → after: `L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1483) · [Before (L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1481)

```diff
-               children: (0, Ix.jsxs)(Kx.M, {
+               children: (0, de.jsxs)(fe.K, {
```

#### 163. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1487` → after: `L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1489) · [Before (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1487)

```diff
-                 children: [(0, Ix.jsx)(Dx.e, {
+                 children: [(0, de.jsx)(Ue.c, {
```

#### 164. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1491` → after: `L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1493) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1491)

```diff
-             }), null !== fx.manualOverride && (0, Ix.jsx)(Sx.e, {
+             }), null !== ue.manualOverride && (0, de.jsx)(ge.g, {
```

#### 165. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1495` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1497) · [Before (L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1495)

```diff
-               children: (0, Ix.jsxs)(Kx.g, {
+               children: (0, de.jsxs)(fe.h, {
```

#### 166. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1501` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1503) · [Before (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1501)

```diff
-                 children: [(0, Ix.jsx)(Dx.e, {
+                 children: [(0, de.jsx)(Ue.c, {
```

#### 167. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1511` → after: `L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1513) · [Before (L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1511)

```diff
-   7809: (xx, Hx, Ox) => {
+   7674: (ee, Me, Pe) => {
```

#### 168. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1513-L1514` → after: `L1515-L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1515-L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1515-L1516) · [Before (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1513-L1514)

```diff
-       c: () => Jx,
-       f: () => cx
+       e: () => Qe,
+       g: () => Ne
```

#### 169. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1516-L1517` → after: `L1518-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1518-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1518-L1519) · [Before (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1516-L1517)

```diff
-     var rx = Ox(409),
-       Kx = Ox(1360);
+     var Be = Pe(349),
+       fe = Pe(1355);
```

#### 170. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1531` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1533) · [Before (L1531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1531)

```diff
-       } = (0, Kx.D)();
+       } = (0, fe.A)();
```

#### 171. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1535-L1536` → after: `L1537-L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1537-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1537-L1538) · [Before (L1535-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1535-L1536)

```diff
-           const hx = (xx, Ox) => (0, rx.ab)((0, Kx.p)(Hx.code, xx), 0, Ox),
-             cx = (Hx, Ox) => null === Ox ? Hx : xx("studio:approvalWithMinDays", {
+           const Ee = (ee, Pe) => (0, Be.bb)((0, fe.j)(Me.code, ee), 0, Pe),
+             Ne = (Me, Pe) => null === Pe ? Me : ee("studio:approvalWithMinDays", {
```

#### 172. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1593` → after: `L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1595) · [Before (L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1593)

```diff
-   36049: (xx, Hx, Ox) => {
+   36210: (ee, Me, Pe) => {
```

#### 173. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1595` → after: `L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1597) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1595)

```diff
-       c: () => hx
+       b: () => Ee
```

#### 174. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1597-L1598` → after: `L1599-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1599-L1600) · [Before (L1597-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1597-L1598)

```diff
-     var rx = Ox(64),
-       Kx = Ox(4972);
+     var Be = Pe(59),
+       fe = Pe(4887);
```

#### 175. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1612` → after: `L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1614) · [Before (L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1612)

```diff
-   10435: (xx, Hx, Ox) => {
+   10396: (ee, Me, Pe) => {
```

#### 176. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1614` → after: `L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1616) · [Before (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1614)

```diff
-       d: () => Nx,
+       e: () => Oe,
```

#### 177. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1617-L1629` → after: `L1619-L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1619-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1619-L1631) · [Before (L1617-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1617-L1629)

```diff
-     var rx = Ox(170),
-       Kx = Ox(212),
-       hx = Ox(1235),
-       cx = Ox(1243),
-       Jx = Ox(1399),
-       tx = Ox(2318),
-       Sx = Ox(3528),
-       Dx = Ox(1824),
-       ox = Ox(1662),
-       ix = Ox(1294),
-       Xx = Ox(10444),
-       Ix = Ox(1844),
-       jx = Ox(1872);
+     var Be = Pe(177),
+       fe = Pe(219),
+       Ee = Pe(1211),
+       Ne = Pe(1223),
+       Qe = Pe(1394),
+       Fe = Pe(2269),
+       ge = Pe(3443),
+       Ue = Pe(1754),
+       Ke = Pe(1605),
+       ke = Pe(1276),
+       ie = Pe(10404),
+       de = Pe(1769),
+       me = Pe(1799);
```

#### 178. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1633` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1635) · [Before (L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1633)

```diff
-         hx = Ox || Hx.code === rx.k.REQUEST_TO_MATCHMAKING ? (0, Xx.j)(Hx.message) : null;
+         Ee = Pe || Me.code === Be.m.REQUEST_TO_MATCHMAKING ? (0, ie.j)(Me.message) : null;
```

#### 179. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1640` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1642) · [Before (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1640)

```diff
-         } = tx.gameBridge.latest("connectedGame"), Kx = "classic" === Hx && (0, Jx.C)(Ox) ? rx : await (0, Sx.f)(xx, Hx, Ox);
+         } = Fe.gameBridge.latest("connectedGame"), fe = "classic" === Me && (0, Qe.A)(Pe) ? Be : await (0, ge.c)(ee, Me, Pe);
```

#### 180. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1650` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1652) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1650)

```diff
-       return Dx === Kx.e.schematicNotPublished.code ? (async function(xx, Hx) {
+       return Ue === fe.c.schematicNotPublished.code ? (async function(ee, Me) {
```

#### 181. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1657` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1659) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1657)

```diff
-       }(xx, Hx.message), !0) : (Dx === Kx.e.schematicBanned.code || Dx === Kx.e.customGameTakenDown.code) && (ax(fx()).then((Hx => {
+       }(ee, Me.message), !0) : (Ue === fe.c.schematicBanned.code || Ue === fe.c.customGameTakenDown.code) && (Se(ue()).then((Me => {
```

#### 182. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1663` → after: `L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1665) · [Before (L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1663)

```diff
-       !0 !== (null === Hx || void 0 === Hx ? void 0 : Hx.takenDown) ? Px(xx, xx("general:cantJoinThisGame"), Kx.e.customGameTakenDown.text) : Tx(xx, "lock", xx("studio:gameTakenDownTitle", {
+       !0 !== (null === Me || void 0 === Me ? void 0 : Me.takenDown) ? re(ee, ee("general:cantJoinThisGame"), fe.c.customGameTakenDown.text) : Ze(ee, "lock", ee("studio:gameTakenDownTitle", {
```

#### 183. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1669` → after: `L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1671) · [Before (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1669)

```diff
-       return (0, hx.t)(tx.gameBridge.latest("connectedGame").gameNameWithVariation)
+       return (0, Ee.s)(Fe.gameBridge.latest("connectedGame").gameNameWithVariation)
```

#### 184. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1677` → after: `L1679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1679) · [Before (L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1677)

```diff
-       }).getResult() && (0, Ix.navigatePreserveSearch)((0, jx.r)((0, cx.d)(Kx), "manage"))
+       }).getResult() && (0, de.navigatePreserveSearch)((0, me.x)((0, Ne.d)(fe), "manage"))
```

#### 185. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1681` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1683) · [Before (L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1681)

```diff
-         return await Dx.b.getGame(await ix.userContextManager.getCurrentUserContext(), xx, !0)
+         return await Ue.e.getGame(await ke.userContextManager.getCurrentUserContext(), ee, !0)
```

#### 186. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1683` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1685) · [Before (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1683)

```diff
-         return (0, Dx.e)(Hx) || console.error(`Failed to get game ${xx}`, Hx), null
+         return (0, Ue.g)(Me) || console.error(`Failed to get game ${ee}`, Me), null
```

#### 187. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1697` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1699) · [Before (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1697)

```diff
-   10471: (xx, Hx, Ox) => {
+   10431: (ee, Me, Pe) => {
```

#### 188. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1699` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1701) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1699)

```diff
-       c: () => cx
+       e: () => Ne
```

#### 189. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1701-L1703` → after: `L1703-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1703-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1703-L1705) · [Before (L1701-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1701-L1703)

```diff
-     var rx = Ox(1622),
-       Kx = Ox(1399),
-       hx = Ox(730);
+     var Be = Pe(1564),
+       fe = Pe(1394),
+       Ee = Pe(666);
```

#### 190. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1711-L1712` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1713-L1714) · [Before (L1711-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1711-L1712)

```diff
-           cx = null !== (Ox = Kx) && void 0 !== Ox ? Ox : xx.lobbyName,
-           Jx = null !== hx && void 0 !== hx ? hx : xx.directJoinVmUrl;
+           Ne = null !== (Pe = fe) && void 0 !== Pe ? Pe : ee.lobbyName,
+           Qe = null !== Ee && void 0 !== Ee ? Ee : ee.directJoinVmUrl;
```

#### 191. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1720-L1721` → after: `L1722-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1722-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1722-L1723) · [Before (L1720-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1720-L1721)

```diff
-         if ((0, hx.O)(xx.directJoinVmUrl)) return xx;
-         const Hx = (0, Kx.X)(xx.directJoinVmUrl);
+         if ((0, Ee.M)(ee.directJoinVmUrl)) return ee;
+         const Me = (0, fe.Q)(ee.directJoinVmUrl);
```

#### 192. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1725-L1726` → after: `L1727-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1727-L1728) · [Before (L1725-L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1725-L1726)

```diff
-         if ((0, hx.O)(xx.gameNameWithVariation)) return xx;
-         return xx.gameNameWithVariation = (0, rx.o)(xx.gameNameWithVariation), xx
+         if ((0, Ee.M)(ee.gameNameWithVariation)) return ee;
+         return ee.gameNameWithVariation = (0, Be.k)(ee.gameNameWithVariation), ee
```

#### 193. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1730` → after: `L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1732) · [Before (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1730)

```diff
-   10444: (xx, Hx, Ox) => {
+   10404: (ee, Me, Pe) => {
```

#### 194. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1732-L1733` → after: `L1734-L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1734-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1734-L1735) · [Before (L1732-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1732-L1733)

```diff
-       e: () => hx,
-       i: () => cx,
+       c: () => Ee,
+       g: () => Ne,
```

#### 195. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1738-L1739` → after: `L1740-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1740-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1740-L1741) · [Before (L1738-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1738-L1739)

```diff
-     var rx = Ox(212),
-       Kx = Ox(5712);
+     var Be = Pe(219),
+       fe = Pe(5607);
```

#### 196. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1742` → after: `L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1744) · [Before (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1742)

```diff
-       return cx(xx) === rx.e.gameOrPluginOnPlayerAuthRejected.code
+       return Ne(ee) === Be.c.gameOrPluginOnPlayerAuthRejected.code
```

#### 197. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1751` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1753) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1751)

```diff
-       return null !== (Hx = Object.keys(Kx.d).find((Hx => Kx.d[Hx] === xx))) && void 0 !== Hx ? Hx : null
+       return null !== (Me = Object.keys(fe.d).find((Me => fe.d[Me] === ee))) && void 0 !== Me ? Me : null
```

#### 198. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1764` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1766) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1764)

```diff
-   38714: (xx, Hx, Ox) => {
+   38809: (ee, Me, Pe) => {
```

#### 199. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L1766-L1767` → after: `L1768-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1768-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/139.js#L1768-L1769) · [Before (L1766-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/139.js#L1766-L1767)

```diff
-       d: () => Kx,
-       h: () => rx
+       e: () => fe,
+       f: () => Be
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   10215: (xx, Hx, Ox) => {
+   10183: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L7-L9` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L7-L9) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L7-L9)

```diff
-       c: () => hx
-     });
-     var rx = Ox(2389);
+       d: () => Ee
+     });
+     var Be = Pe(2341);
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L12-L17` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L12-L17) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L12-L17)

```diff
-       cx = xx => "Space" === xx ? "_" : rx.g[xx]
-   },
-   38934: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Kx,
-       h: () => hx
+       Ne = ee => "Space" === ee ? "_" : Be.k[ee]
+   },
+   39017: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => fe,
+       d: () => Ee
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L29-L31` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L29-L31) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L29-L31)

```diff
-   42237: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => rx
+   42537: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Be
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L45)

```diff
-         this.minWindowAvg = null === this.minWindowAvg ? Ox : Math.min(this.minWindowAvg, Ox), null === this.episode && Ox < 20 ? (this.episode = {
+         this.minWindowAvg = null === this.minWindowAvg ? Pe : Math.min(this.minWindowAvg, Pe), null === this.episode && Pe < 20 ? (this.episode = {
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L83-L87` → after: `L83-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L83-L87) · [Before (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L83-L87)

```diff
-   42222: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Kx
-     });
-     var rx = Ox(1526);
+   42515: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => fe
+     });
+     var Be = Pe(1480);
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L100-L123` → after: `L100-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L100-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L100-L123) · [Before (L100-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L100-L123)

```diff
-         const xx = `${Hx.name}: ${Hx.message}`;
-         return !(0, rx.j)(null !== (Ox = Hx.stack) && void 0 !== Ox ? Ox : "") && !(0, rx.h)(xx) && !(0, rx.i)(xx)
-       }
-       return "string" === typeof Hx && !(0, rx.h)(Hx)
-     }
-   },
-   42230: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => ux
-     });
-     var rx = Ox(17),
-       Kx = Ox(2336),
-       hx = Ox(38934),
-       cx = Ox(21),
-       Jx = Ox(1975),
-       tx = Ox(41946),
- ... (8 more removed lines; see GitHub link above)
+         const ee = `${Me.name}: ${Me.message}`;
+         return !(0, Be.o)(null !== (Pe = Me.stack) && void 0 !== Pe ? Pe : "") && !(0, Be.i)(ee) && !(0, Be.k)(ee)
+       }
+       return "string" === typeof Me && !(0, Be.i)(Me)
+     }
+   },
+   42522: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => ne
+     });
+     var Be = Pe(24),
+       fe = Pe(2293),
+       Ee = Pe(39017),
+       Ne = Pe(26),
+       Qe = Pe(1901),
+       Fe = Pe(42217),
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L145)

```diff
-         this.source = xx, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.UJ = new Uint8Array(jx.d.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, xx … [truncated]
+         this.source = ee, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.Gg = new Uint8Array(me.c.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.pointerLocked = !1, this.mouseButtons = 0, this.keyTable = null, ee … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L199` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L202) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L199)

```diff
-         if (0 !== this.UJ[Ox]) return;
+         if (0 !== this.Gg[Pe]) return;
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L204` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L207) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L204)

```diff
-         this.UJ[Ox] = 1 + (hx ? 1 : 0) + (rx ? 2 : 0) + (cx ? 4 : 0), this.heldCount++, this.emit(Ox, !0, hx, rx, cx), cx && this.updateActionBits()
+         this.Gg[Pe] = 1 + (Ee ? 1 : 0) + (Be ? 2 : 0) + (Ne ? 4 : 0), this.heldCount++, this.emit(Pe, !0, Ee, Be, Ne), Ne && this.updateActionBits()
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L218` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L221) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L218)

```diff
-         for (let Hx = 0; this.heldCount > 0 && Hx < this.UJ.length; Hx++) xx = this.release(Hx) || xx;
+         for (let Me = 0; this.heldCount > 0 && Me < this.Gg.length; Me++) ee = this.release(Me) || ee;
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L222` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L225) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L222)

```diff
-         const Hx = this.UJ[xx];
+         const Me = this.Gg[ee];
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L224` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L227) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L224)

```diff
-         this.UJ[xx] = 0, this.heldCount--;
+         this.Gg[ee] = 0, this.heldCount--;
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L232-L233` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L235-L236) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L232-L233)

```diff
-           for (let Ox = 0; Ox < this.UJ.length; Ox++) {
-             const rx = this.UJ[Ox];
+           for (let Pe = 0; Pe < this.Gg.length; Pe++) {
+             const Be = this.Gg[Pe];
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L244-L245` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L247-L248) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L244-L245)

```diff
-           const Ox = new Uint8Array(jx.d.length),
-             rx = new Uint16Array(jx.d.length);
+           const Pe = new Uint8Array(me.c.length),
+             Be = new Uint16Array(me.c.length);
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L251` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L254) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L251)

```diff
-               cx = void 0 === xx ? 0 : (0, jx.l)(xx);
+               Ne = void 0 === ee ? 0 : (0, me.j)(ee);
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L267` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L270) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L267)

```diff
-         const hx = jx.d[xx],
+         const Ee = me.c[ee],
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L275` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L278) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L275)

```diff
-       return null !== (Hx = xx.composedPath()[0]) && void 0 !== Hx ? Hx : xx.target
+       return null !== (Me = ee.composedPath()[0]) && void 0 !== Me ? Me : ee.target
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L284` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L287) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L284)

```diff
-       Wx = new Set([...ox.C, ...ox.n].filter((xx => "replayViewerOpen" !== xx && "toggleFreeCam" !== xx)));
+       De = new Set([...Ke.B, ...Ke.j].filter((ee => "replayViewerOpen" !== ee && "toggleFreeCam" !== ee)));
```

#### 20. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L289-L294` → after: `L292-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L292-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L292-L297) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L289-L294)

```diff
-       return (null !== (xx = Kx.b.get("customButtons")) && void 0 !== xx ? xx : []).filter(Sx.c).map((xx => xx.keycode))
-     }
- 
-     function ux() {
-       return null === Yx && "0" !== String(ix.g.getItem(zx)) && (Yx = new Tx({
-         isInPlay: () => "inGame" === rx.b.get("gameState") && !(0, Jx.j)() && !(0, hx.d)(),
+       return (null !== (ee = fe.e.get("customButtons")) && void 0 !== ee ? ee : []).filter(ge.d).map((ee => ee.keycode))
+     }
+ 
+     function ne() {
+       return null === be && "0" !== String(ke.k.getItem(Ie)) && (be = new Ze({
+         isInPlay: () => "inGame" === Be.d.get("gameState") && !(0, Qe.s)() && !(0, Ee.c)(),
```

#### 21. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L297` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L300) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L297)

```diff
-           ...ox.v,
+           ...Ke.s,
```

#### 22. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L299` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L302) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L299)

```diff
-           pageKeys: (0, tx.d)()
+           pageKeys: (0, Fe.h)()
```

#### 23. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L303` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L306) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L303)

```diff
-           cx.j.subscribe("customBindingsChanged", xx), Kx.b.subscribe("customButtons", xx), Kx.b.subscribeReset(xx), (0, tx.e)(xx)
+           Ne.i.subscribe("customBindingsChanged", ee), fe.e.subscribe("customButtons", ee), fe.e.subscribeReset(ee), (0, Fe.l)(ee)
```

#### 24. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L305` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L308) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L305)

```diff
-         now: Xx.c
+         now: ie.b
```

#### 25. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L309-L311` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L312-L313) · [Before (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L309-L311)

```diff
-   41946: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx,
+   42217: (ee, Me, Pe) => {
+     Pe.d(Me, {
```

#### 26. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L313` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L315-L316) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L313)

```diff
-       e: () => tx
+       h: () => Qe,
+       l: () => Fe
```

#### 27. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L324` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L327) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L324)

```diff
-       return rx.set(xx, (null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : 0) + 1), hx(), () => {
+       return Be.set(ee, (null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : 0) + 1), Ee(), () => {
```

#### 28. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L338-L345` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L341-L348) · [Before (L338-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L338-L345)

```diff
-   7826: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => rx,
-       d: () => hx,
-       g: () => Kx,
-       k: () => cx,
-       n: () => tx,
-       o: () => Jx
+   7688: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Be,
+       e: () => Ee,
+       i: () => fe,
+       l: () => Ne,
+       m: () => Fe,
+       p: () => Qe
```

#### 29. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L357-L362` → after: `L360-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L360-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L360-L365) · [Before (L357-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L357-L362)

```diff
-       return Jx(Hx) > Jx(xx) ? Hx : xx
-     }
-   },
-   7833: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => rx,
+       return Qe(Me) > Qe(ee) ? Me : ee
+     }
+   },
+   7694: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Be,
```

#### 30. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L364-L367` → after: `L367-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L367-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L367-L370) · [Before (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L364-L367)

```diff
-       i: () => Jx,
-       l: () => Sx
-     });
-     const rx = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((xx => `Key${xx}`)), ...Array.from({
+       f: () => Qe,
+       j: () => ge
+     });
+     const Be = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ee => `Key${ee}`)), ...Array.from({
```

#### 31. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L369` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L372) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L369)

```diff
-       }, ((xx, Hx) => `Digit${Hx}`)), ...Array.from({
+       }, ((ee, Me) => `Digit${Me}`)), ...Array.from({
```

#### 32. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L371` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L374) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L371)

```diff
-       }, ((xx, Hx) => `F${Hx+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+       }, ((ee, Me) => `F${Me+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L373` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L376) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L373)

```diff
-       }, ((xx, Hx) => `Numpad${Hx}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       }, ((ee, Me) => `Numpad${Me}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
```

#### 34. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L378` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/140.js#L381) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/140.js#L378)

```diff
-       return null !== (Hx = Kx.get(xx)) && void 0 !== Hx ? Hx : 0
+       return null !== (Me = fe.get(ee)) && void 0 !== Me ? Me : 0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L4)

```diff
-   7853: (xx, Hx, Ox) => {
+   7715: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L6)

```diff
-       d: () => Kx
+       e: () => fe
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L8)

```diff
-     var rx = Ox(1484);
+     var Be = Pe(1456);
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L27)

```diff
-   7845: (xx, Hx, Ox) => {
+   7708: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L32-L33` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L33-L36) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L32-L33)

```diff
-       f: () => tx,
-       j: () => Jx
+       h: () => Ue,
+       k: () => ge,
+       o: () => Fe,
+       p: () => Qe
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L35-L37` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L38-L40) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L35-L37)

```diff
-     var rx = Ox(1360),
-       Kx = Ox(7853),
-       hx = Ox(1484);
+     var Be = Pe(1355),
+       fe = Pe(7715),
+       Ee = Pe(1456);
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L40` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L43-L45) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L40)

```diff
-       tx = "https://openai.com/policies/privacy-policy/";
+       Fe = "https://openai.com/policies/privacy-policy/",
+       ge = "https://openai.com/enterprise-privacy/",
+       Ue = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L45` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L50) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L45)

```diff
-       } = (0, rx.D)();
+       } = (0, Be.A)();
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L47` → after: `L52-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L52-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L52-L67) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L47)

```diff
-         children: [xx("superBotXd:deepSeekNotice"), " ", (0, hx.jsx)(Kx.d, {
+         children: [ee("aiHelperSafetyCheck:notice"), " ", (0, Ee.jsx)(fe.e, {
+           href: ge,
+           children: ee("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Ee.jsx)(fe.e, {
+           href: Ue,
+           children: ee("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function ke() {
+       const {
+         t: ee
+       } = (0, Be.A)();
+       return (0, Ee.jsxs)(Ee.Fragment, {
+         children: [ee("superBotXd:deepSeekNotice"), " ", (0, Ee.jsx)(fe.e, {
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L57` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L77) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L57)

```diff
-       } = (0, rx.D)();
+       } = (0, Be.A)();
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L59` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L79) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L59)

```diff
-         children: [xx("aiHelperChatGpt:notice"), " ", (0, hx.jsx)(Kx.d, {
+         children: [ee("aiHelperChatGpt:notice"), " ", (0, Ee.jsx)(fe.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L62` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L82) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L62)

```diff
-         }), " ", (0, hx.jsx)(Kx.d, {
+         }), " ", (0, Ee.jsx)(fe.e, {
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L69` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L89) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L69)

```diff
-   7838: (xx, Hx, Ox) => {
+   7706: (ee, Me, Pe) => {
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L73-L84` → after: `L93-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L93-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L93-L104) · [Before (L73-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L73-L84)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1360),
-       hx = Ox(142),
-       cx = Ox(255),
-       Jx = Ox(1778),
-       tx = Ox(1595),
-       Sx = Ox(17),
-       Dx = Ox(2033),
-       ox = Ox(4922),
-       ix = Ox(4929),
-       Xx = Ox(4620),
-       Ix = Ox(1484);
+     var Be = Pe(59),
+       fe = Pe(1355),
+       Ee = Pe(151),
+       Ne = Pe(243),
+       Qe = Pe(1702),
+       Fe = Pe(1540),
+       ge = Pe(24),
+       Ue = Pe(1962),
+       Ke = Pe(4844),
+       ke = Pe(4847),
+       ie = Pe(4559),
+       de = Pe(1456);
```

#### 15. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L172` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L192) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L172)

```diff
-           }), ix.b && (0, Ix.jsxs)("tr", {
+           }), ke.d && (0, de.jsxs)("tr", {
```

#### 16. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L217` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L237) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L217)

```diff
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L304` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L324) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L304)

```diff
-         }), ix.b && (0, Ix.jsxs)(Ix.Fragment, {
+         }), ke.d && (0, de.jsxs)(de.Fragment, {
```

#### 18. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L457` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L477) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L457)

```diff
-                 children: ix.b ? "To secure accounts, ensure the website functions correctly, and understand how players use the store so we can improve it (section 2.6)." : "To secure accounts and ensure the website functions correctly."
+                 children: ke.d ? "To secure accounts, ensure the website functions correctly, and understand how players use the store so we can improve it (section 2.6)." : "To secure accounts and ensure the website functions correctly."
```

#### 19. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L615` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L635) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L615)

```diff
-           }), ix.b && (0, Ix.jsxs)("tr", {
+           }), ke.d && (0, de.jsxs)("tr", {
```

#### 20. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1449` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1469) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1449)

```diff
-               return Ox.startsWith(`${rx}-`) && xx(Kx)
+               return Pe.startsWith(`${Be}-`) && ee(fe)
```

#### 21. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1552-L1553` → after: `L1572-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1572-L1573) · [Before (L1552-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1552-L1553)

```diff
-             children: ["Withdraw Consent: Where we rely on your consent, withdraw it at any time, as described in section 3.2, or for the AI Helper in section", ix.b ? " 2.7" : " 2.5", "."]
-           }), ix.b && (0, Ix.jsx)("li", {
+             children: ["Withdraw Consent: Where we rely on your consent, withdraw it at any time, as described in section 3.2, or for the AI Helper in section", ke.d ? " 2.7" : " 2.5", "."]
+           }), ke.d && (0, de.jsx)("li", {
```

#### 22. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1570` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1590) · [Before (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1570)

```diff
-         }), ix.b && (0, Ix.jsx)("p", {
+         }), ke.d && (0, de.jsx)("p", {
```

#### 23. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1614` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1634) · [Before (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1614)

```diff
-     var ux = Ox(7845);
+     var ne = Pe(7708);
```

#### 24. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1616-L1641` → after: `L1636-L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1636-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1636-L1641) · [Before (L1616-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1616-L1641)

```diff
-     function dx() {
-       const {
-         t: xx
-       } = (0, Kx.D)(), Hx = !(0, cx.shouldUseUkPrivacyPolicy)(), Ox = ix.b ? "2.7" : "2.5";
-       return (0, Ix.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Ix.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: xx("homePage:privacyPolicy")
-         }), (0, Ix.jsx)("p", {
-           children: (0, Ix.jsxs)("em", {
-             children: ["Last updated: ", ox.e.toLocaleDateString()]
-           })
-         }), (0, Ix.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, Ix.jsx)("h2", {
- ... (10 more removed lines; see GitHub link above)
+     function Ae(ee) {
+       let {
+         section: Me
+       } = ee;
+       return (0, de.jsxs)(de.Fragment, {
+         children: [(0, de.jsxs)("h3", {
```

#### 25. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1646-L1647` → after: `L1646-L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1646-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1646-L1650) · [Before (L1646-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1646-L1647)

```diff
-           children: [(0, Ix.jsx)("li", {
-             children: "Bot.xd: your browser sends them to OVHcloud, a company in France, whose AI models answer."
+           children: [(0, de.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: ne.k,
+               children: "business privacy terms"
+             }), " say."]
```

#### 26. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1651-L1652` → after: `L1654-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1654-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1654-L1655) · [Before (L1651-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1651-L1652)

```diff
-             children: ["ChatGPT: when Bot.xd isn\u2019t working on our website, you can ask ChatGPT instead. We open it in a new tab that sends OpenAI, a company in the United States, your question, the code of the file you have open, the names and line counts of your other files … [truncated]
-               href: ux.j,
+             children: ["ChatGPT: when Bot.xd isn\u2019t working on our website, or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab that sends OpenAI, a company in the United States, your question, the code of the file you have open, the names … [truncated]
+               href: ne.p,
```

#### 27. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1654-L1655` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1657-L1658) · [Before (L1654-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1654-L1655)

```diff
-             }), " and ", (0, Ix.jsx)("a", {
-               href: ux.f,
+             }), " and", " ", (0, de.jsx)("a", {
+               href: ne.o,
```

#### 28. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1672` → after: `L1665-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1665-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1665-L1668) · [Before (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1672)

```diff
-           children: ["This Privacy Policy applies only to the Bloxd.io game and its related services when accessed through the official Bloxd.io website or our mobile apps (such as those on iOS and Android).", " "]
+           children: ["Safety check: Bot.xd\u2019s and Super Bot.xd\u2019s questions, the code sent with them and their answers are also sent to Mistral AI, a company in France, whose moderation model checks them for harmful content. So are your own keys\u2019 questions and answer … [truncated]
+             href: ne.h,
+             children: "privacy policy"
+           }), " says. Where we ask for your consent, that consent is our basis for sending this data; otherwise our basis is providing the AI Helper you asked to use."]
```

#### 29. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1674-L1678` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1670) · [Before (L1674-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1674-L1678)

```diff
-           children: "If you use Bloxd.io through a third-party platform or website, this Privacy Policy does not cover those environments. We recommend checking the privacy policies of those sites or platforms and making sure you understand how your data is used before engaging w … [truncated]
-         }), (0, Ix.jsx)("p", {
-           children: "We may also work with third-party services for some features in our game. These third parties have their own privacy policies, which apply in addition to ours. We encourage you to review those policies as well."
-         }), (0, Ix.jsx)("h3", {
-           children: "3.2 Advertisers"
+           children: "If you agree when asked, we keep what the AI was sent for each question, as listed above, and its answers, linked to your account or guest account, to improve the AI Helper. You can change this in the AI Helper\u2019s AI settings. To stop sending anything to  … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1680-L1684` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1672) · [Before (L1680-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1680-L1684)

```diff
-           children: "Bloxd.io displays ads from selected partners. On our website, ads are managed and delivered by our web advertising partners; within our mobile apps (available on iOS and Android), ads are delivered through Google AdMob."
-         }), Hx && (0, Ix.jsx)("p", {
-           children: "With your consent, we may display personalized ads tailored to your interests based on information such as your browsing history, device information, your device\u2019s advertising identifier, and your interactions with our site and apps. Where you do not pro … [truncated]
-         }), !Hx && (0, Ix.jsx)("p", {
-           children: "These ads are non-personalized, meaning they are not based on your personal data or browsing behavior, but rather on general context. We do not collect personal data from children under 13 for advertising purposes."
+           children: "Data Retention: AI Helper chats you agreed to share are deleted after 30 days."
```

#### 31. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1686-L1689` → after: `L1674-L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1674-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1674-L1684) · [Before (L1686-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1686-L1689)

```diff
-           children: "Where the EU or UK General Data Protection Regulation (GDPR) applies, our website asks for your advertising and cookie choices through a consent prompt registered with the IAB Transparency and Consent Framework when you first visit. You can review, change or  … [truncated]
-         }), (0, Ix.jsx)(Ax, {
-           allowsPersonalizedAds: Hx
-         }), (0, Ix.jsx)("h4", {
+           children: "Studio\u2019s AI overview: to write a game\u2019s overview, our game servers send OpenAI the game\u2019s analytics data, name, description, a summary of its World Code and its custom event names, with the same code made from your account ID, under the same te … [truncated]
+         })]
+       })
+     }
+ 
+     function ae(ee) {
+       let {
+         section: Me
+       } = ee;
+       return (0, de.jsxs)(de.Fragment, {
+         children: [(0, de.jsx)("h4", {
```

#### 32. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1717` → after: `L1712-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1712-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1712-L1746) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1717)

```diff
-                 children: "Runs the AI models that answer Bot.xd and some Super Bot.xd questions, and the safety check."
+                 children: "Runs the AI models that answer some Super Bot.xd questions."
+               })
+             })]
+           }), (0, de.jsxs)("tr", {
+             children: [(0, de.jsx)("td", {
+               children: (0, de.jsx)("p", {
+                 children: (0, de.jsx)("a", {
+                   href: ne.k,
+                   children: "OpenAI"
+                 })
+               })
+             }), (0, de.jsx)("td", {
+               children: (0, de.jsxs)("p", {
+                 children: ["AI Helper questions, game code and chats, as section ", Me, " describes"]
+               })
+             }), (0, de.jsx)("td", {
+ ... (19 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1799` → after: `L1883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1883) · [Before (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1799)

```diff
-           children: ["Your data may be transferred to servers in other countries. All international transfers comply with relevant data protection regulations, ensuring that your information is safeguarded.", ix.b && " Session recordings are stored in the United States by Amazon  … [truncated]
+           children: ["Your data may be transferred to servers in other countries. All international transfers comply with relevant data protection regulations, ensuring that your information is safeguarded.", ke.d && " Session recordings are stored in the United States by Amazon  … [truncated]
```

#### 34. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1815` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1899) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1815)

```diff
-           }), ix.b && (0, Ix.jsxs)(Ix.Fragment, {
+           }), ke.d && (0, de.jsxs)(de.Fragment, {
```

#### 35. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1822` → after: `L1906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1906) · [Before (L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1822)

```diff
-             children: ["AI Helper Chats:\xa0Kept only if you agree to share them, and deleted after 30 days", ix.b && " (section 2.7)", "."]
+             children: ["AI Helper Chats:\xa0Kept only if you agree to share them, and deleted after 30 days", ke.d && " (section 2.7)", "."]
```

#### 36. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1850` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1934) · [Before (L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1850)

```diff
-       } = (0, Sx.k)(["adMobPrivacyOptionsRequired"]);
+       } = (0, ge.o)(["adMobPrivacyOptionsRequired"]);
```

#### 37. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1852` → after: `L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1936) · [Before (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1852)

```diff
-       return (0, Ix.jsx)(Jx.g, {
+       return (0, de.jsx)(Qe.h, {
```

#### 38. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1857` → after: `L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1941) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1857)

```diff
-               await Dx.c.request("ads.showPrivacyOptions", {})
+               await Ue.e.request("ads.showPrivacyOptions", {})
```

#### 39. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1874` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1958) · [Before (L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1874)

```diff
-           children: (0, Ix.jsx)(Jx.g, {
+           children: (0, de.jsx)(Qe.h, {
```

#### 40. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1877` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1961) · [Before (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1877)

```diff
-               (0, tx.t)()
+               (0, Fe.s)()
```

#### 41. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L1881` → after: `L1965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/141.js#L1965) · [Before (L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/141.js#L1881)

```diff
-         }), (0, Ix.jsx)(Gx, {}), (0, Ix.jsx)(Xx.c, {
+         }), (0, de.jsx)(we, {}), (0, de.jsx)(ie.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/142.js#L4)

```diff
-   7845: (xx, Hx, Ox) => {
+   7708: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L9-L10` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/142.js#L10-L13) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/142.js#L9-L10)

```diff
-       f: () => tx,
-       j: () => Jx
+       h: () => Ue,
+       k: () => ge,
+       o: () => Fe,
+       p: () => Qe
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L12-L14` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/142.js#L15-L17) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/142.js#L12-L14)

```diff
-     var rx = Ox(1360),
-       Kx = Ox(7853),
-       hx = Ox(1484);
+     var Be = Pe(1355),
+       fe = Pe(7715),
+       Ee = Pe(1456);
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L17` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/142.js#L20-L22) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/142.js#L17)

```diff
-       tx = "https://openai.com/policies/privacy-policy/";
+       Fe = "https://openai.com/policies/privacy-policy/",
+       ge = "https://openai.com/enterprise-privacy/",
+       Ue = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L22` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/142.js#L27) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/142.js#L22)

```diff
-       } = (0, rx.D)();
+       } = (0, Be.A)();
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L24` → after: `L29-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L29-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/142.js#L29-L44) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/142.js#L24)

```diff
-         children: [xx("superBotXd:deepSeekNotice"), " ", (0, hx.jsx)(Kx.d, {
+         children: [ee("aiHelperSafetyCheck:notice"), " ", (0, Ee.jsx)(fe.e, {
+           href: ge,
+           children: ee("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Ee.jsx)(fe.e, {
+           href: Ue,
+           children: ee("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function ke() {
+       const {
+         t: ee
+       } = (0, Be.A)();
+       return (0, Ee.jsxs)(Ee.Fragment, {
+         children: [ee("superBotXd:deepSeekNotice"), " ", (0, Ee.jsx)(fe.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L34` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/142.js#L54) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/142.js#L34)

```diff
-       } = (0, rx.D)();
+       } = (0, Be.A)();
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L36` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/142.js#L56) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/142.js#L36)

```diff
-         children: [xx("aiHelperChatGpt:notice"), " ", (0, hx.jsx)(Kx.d, {
+         children: [ee("aiHelperChatGpt:notice"), " ", (0, Ee.jsx)(fe.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L39` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/142.js#L59) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/142.js#L39)

```diff
-         }), " ", (0, hx.jsx)(Kx.d, {
+         }), " ", (0, Ee.jsx)(fe.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/143.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/143.js#L2)

```diff
- export const ids = [143];
+ export const ids = [142, 143, 727];
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/143.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/143.js#L4-L6)

```diff
-   7857: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       default: () => hx
+   7715: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => fe
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/143.js#L8-L45) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/143.js#L8-L9)

```diff
-     var rx = Ox(1360),
-       Kx = Ox(1484);
+     var Be = Pe(1456);
+ 
+     function fe(ee) {
+       let {
+         href: Me,
+         children: Pe
+       } = ee;
+       return (0, Be.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: Me,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Pe, " ", (0, Be.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L14-L224` → after: `L50-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L50-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/143.js#L50-L84) · [Before (L14-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/143.js#L14-L224)

```diff
-       } = (0, rx.D)();
-       return (0, Kx.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Kx.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: xx("homePage:termsOfService")
-         }), (0, Kx.jsx)("p", {
-           children: (0, Kx.jsx)("em", {
-             children: "Last updated: November 30, 2026"
-           })
-         }), (0, Kx.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, Kx.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, Kx.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (195 more removed lines; see GitHub link above)
+       } = (0, Be.A)();
+       return (0, Ee.jsxs)(Ee.Fragment, {
+         children: [ee("aiHelperSafetyCheck:notice"), " ", (0, Ee.jsx)(fe.e, {
+           href: ge,
+           children: ee("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Ee.jsx)(fe.e, {
+           href: Ue,
+           children: ee("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function ke() {
+       const {
+         t: ee
+       } = (0, Be.A)();
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/144.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/144.js#L4)

```diff
-   7861: (xx, Hx, Ox) => {
+   7719: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L53` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/144.js#L8-L9) · [Before (L8-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/144.js#L8-L53)

```diff
-     var rx = Ox(1857),
-       Kx = Ox(1892),
-       hx = Ox(4374),
-       cx = Ox(3273),
-       Jx = Ox(1778),
-       tx = Ox(1844),
-       Sx = Ox(1289),
-       Dx = Ox(64),
-       ox = Ox(1641),
-       ix = Ox(1484);
- 
-     function Xx(xx) {
-       let {
-         iconName: Hx,
-         iconCountPerGroup: Ox,
-         animation: rx,
- ... (30 more removed lines; see GitHub link above)
+     var Be = Pe(1355),
+       fe = Pe(1456);
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L59-L78` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/144.js#L14) · [Before (L59-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/144.js#L59-L78)

```diff
-       } = (0, Ix.D)(), {
-         pack: Ox
-       } = (0, rx.C)(), {
-         userContext: Dx
-       } = (0, Sx.b)();
-       if (Ox) {
-         const xx = Kx.d[Ox];
-         if (null === xx || void 0 === xx || !xx.purchasable) return (0, ix.jsx)(tx.NavigatePreserveSearch, {
-           to: "/"
-         })
-       }
-       const Nx = Ox ? Kx.d[Ox] : null,
-         Ax = Ox ? hx.i[(0, cx.j)(Ox)] : null,
-         fx = void 0 !== (null === Nx || void 0 === Nx ? void 0 : Nx.characterSet) || null !== Nx && void 0 !== Nx && Nx.singleItem ? Nx.displayName : `${null!==(xx=null===Nx||void 0===Nx?void 0:Nx.displayName)&&void 0!==xx?xx:Ox} Pack`,
-         Tx = Date.now(),
-         ax = Hx((0, jx.o)(Tx).nameKey),
- ... (4 more removed lines; see GitHub link above)
+       } = (0, Be.A)();
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L80-L105` → after: `L16-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L16-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/144.js#L16-L224) · [Before (L80-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/144.js#L80-L105)

```diff
-         className: "PurchaseWelcome AnimFadeInScaleUp",
-         children: [Ax && (0, ix.jsx)(Ax, {}), !Nx && (0, ix.jsx)(Xx, {
-           iconName: "bolt",
-           iconCountPerGroup: 10,
-           animation: "Fall",
-           midShowerStart: !0,
-           customClass: "SuperRankWelcomeIconShower"
-         }), (0, ix.jsx)("div", {
-           className: "PurchaseWelcomeTitle FullyFancyText",
-           children: Px
-         }), (0, ix.jsx)("div", {
-           className: "PurchaseWelcomeText",
-           children: zx
-         }), Wx && (0, ix.jsxs)("div", {
-           className: "PurchaseWelcomeWarning",
-           children: [(0, ix.jsx)(ox.e, {
- ... (10 more removed lines; see GitHub link above)
+         className: "LegalText",
+         children: [(0, fe.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: ee("homePage:termsOfService")
+         }), (0, fe.jsx)("p", {
+           children: (0, fe.jsx)("em", {
+             children: "Last updated: November 30, 2026"
+           })
+         }), (0, fe.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, fe.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, fe.jsx)("p", {
+           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
+         }), (0, fe.jsx)("h3", {
+           children: "2. Definitions"
+ ... (193 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145];
+ export const ids = [145, 729];
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/145.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/145.js#L4)

```diff
-   7868: (xx, Hx, Ox) => {
+   7725: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L8-L16` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/145.js#L8-L56) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/145.js#L8-L16)

```diff
-     var rx = Ox(1636),
-       Kx = Ox(64),
-       hx = Ox(107),
-       cx = Ox(1857),
-       Jx = Ox(1408),
-       tx = Ox(390),
-       Sx = Ox(769);
-     const Dx = new URL(Jx.o[tx.b.PRODUCTION]).origin;
-     var ox = Ox(1484);
+     var Be = Pe(1780),
+       fe = Pe(1824),
+       Ee = Pe(638),
+       Ne = Pe(1814),
+       Qe = Pe(4286),
+       Fe = Pe(3201),
+       ge = Pe(1702),
+       Ue = Pe(1769),
+       Ke = Pe(1272),
+       ke = Pe(59),
+       ie = Pe(1585),
+       de = Pe(1456);
+ 
+     function me(ee) {
+       let {
+         iconName: Me,
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L19-L39` → after: `L59-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L59-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/145.js#L59-L70) · [Before (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/145.js#L19-L39)

```diff
-       const xx = (0, cx.C)();
-       return (0, Kx.useEffect)((() => {
-         const Hx = hx.currentUrl.getSearchParam("code");
-         hx.currentUrl.removeSearchParam("code"), null === Hx && (console.error("No authorization code found in the URL"), window.close());
-         const Ox = {
-           type: `oauth_authentication_${xx.providerName}`,
-           code: Hx
-         };
-         for (const xx of (Kx = window.location.origin) === Dx ? [Kx, `https://${Sx.c}`] : [Kx]) {
-           var rx;
-           null === (rx = window.opener) || void 0 === rx || rx.postMessage(Ox, xx)
-         }
-         var Kx;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (5 more removed lines; see GitHub link above)
+       var ee;
+       const {
+         t: Me
+       } = (0, Oe.A)(), {
+         pack: Pe
+       } = (0, Be.A)(), {
+         userContext: ke
+       } = (0, Ke.c)();
+       if (Pe) {
+         const ee = Ne.e[Pe];
+         if (null === ee || void 0 === ee || !ee.purchasable) return (0, de.jsx)(Ue.NavigatePreserveSearch, {
+           to: "/"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/146.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/146.js#L4)

```diff
-   7876: (xx, Hx, Ox) => {
+   7729: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L8-L10` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/146.js#L8) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/146.js#L8-L10)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1857),
-       hx = Ox(1271),
+     var Be = Pe(1251),
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L12-L34` → after: `L10-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L10-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/146.js#L10-L535) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/146.js#L12-L34)

```diff
-       Jx = Ox(390),
-       tx = Ox(7884),
-       Sx = Ox(1641),
-       Dx = Ox(1844),
-       ox = Ox(5656),
-       ix = Ox(1778),
-       Xx = Ox(4623),
-       Ix = Ox(5658),
-       jx = Ox(2027),
-       Nx = Ox(5654),
-       Ax = Ox(1289),
-       fx = Ox(17),
-       Tx = Ox(1824),
-       ax = Ox(1373),
-       Px = Ox(99),
-       zx = Ox(1360),
- ... (7 more removed lines; see GitHub link above)
+       Ee = Pe(638),
+       Ne = Pe(1355),
+       Qe = Pe(1702),
+       Fe = Pe(2381),
+       ge = Pe(1769),
+       Ue = Pe(1272),
+       Ke = Pe(1266),
+       ke = Pe(1585),
+       ie = Pe(7736),
+       de = Pe(3416),
+       me = Pe(1456);
+ 
+     function Oe() {
+       const {
+         t: ee
+       } = (0, Ne.A)(), {
+ ... (510 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L37-L39` → after: `L538-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L538-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/146.js#L538-L543) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/146.js#L37-L39)

```diff
-         view: Ox,
-         favourite: rx,
-         notice: Kx
+         state: fe,
+         busy: Ne,
+         onOpen: Ue,
+         onAct: Ke,
+         onNeedRecipient: ie,
+         onLogin: Oe
```

#### 5. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L42-L79` → after: `L546-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L546-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/146.js#L546-L603) · [Before (L42-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/146.js#L42-L79)

```diff
-         width: hx,
-         height: Jx
-       } = tx.s.thumb, {
-         live: ox
-       } = Hx;
-       return (0, dx.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, dx.jsxs)("div", {
-           className: "ShaderPackCardTile",
-           children: [(0, dx.jsxs)(Dx.LinkPreserveSearch, {
-             to: (0, Fx.Z)(Hx.packId),
-             className: "ShaderPackCardLink",
-             children: [ox && (0, dx.jsx)("img", {
-               className: "ShaderPackCardImage",
-               src: (0, tx.v)(ax.clientSideServerUrls.s3Url, ox, Ox, "thumb"),
-               width: hx,
- ... (22 more removed lines; see GitHub link above)
+         t: ve
+       } = (0, ge.A)(), Ae = Qe.e[Pe], we = ke.j[Pe], Je = (0, de.s)(Pe), Ge = (0, Be.useRef)(null);
+       (0, re.m)(Pe, Ge);
+       const Ve = ae(fe),
+         ye = null !== (Me = Ae.displayName) && void 0 !== Me ? Me : Pe,
+         Le = (0, ue.e)((() => {
+           (0, Re.d)();
+           const ee = (0, re.g)(Pe);
+           void 0 !== ee && (0, Se.g)((0, re.c)(ee))
+         })),
+         [Ce] = (0, Be.useState)(Ze.d);
+       return (0, ne.jsxs)("div", {
+         className: Ee()("StoreTile StorePackTile", le[Ae.tier], {
+           StorePackTileOwned: "owned" === fe,
+           StorePackTileRecipientOwns: "recipientOwns" === fe,
+           StoreTileGift: Ve
+ ... (42 more added lines; see GitHub link above)
```
