# Changed — Bundle Modifications Report (Part 033 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `33 / 117` (**291** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (779 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 94. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2003-L2006` → after: `L2101-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2101-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2101-L2228) · [Before (L2003-L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2003-L2006)

```diff
-           showRedDotPubSubId: "RedDotOpenInventoryIcon",
-           showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
-           touchIconPosition: "topleft"
-         })
+           circleInfoText: Px("settingsMenu:chunkLoadDistanceInfo")
+         }), (0, hx.jsx)(wx.i, {
+           name: Px("settingsMenu:verticalChunkLoadDistance"),
+           min: ox[1],
+           max: mx,
+           selectableMax: Ox,
+           cappedNote: Wx,
+           cappedNoteOnPush: !0,
+           formatLabel: dK(Ox, Nx, ox),
+           step: 1,
+           initValue: Math.min(null !== (rx = cx("chunkVertAddDist")) && void 0 !== rx ? rx : ox[1], Ox),
+           onChange: xx => {
+             Tx("chunkVertAddDist", xx, Nx.toSave(xx, Ox, ox)), rK.l.ap("updatedChunkLoadDist")
+           },
+           circleInfoText: Px("settingsMenu:chunkLoadDistanceInfo"),
+           className: "VerticalChunkLoadSlider"
+ ... (112 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2008-L2011` → after: `L2230-L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2230-L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2230-L2260) · [Before (L2008-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2008-L2011)

```diff
-     }));
-     var jt = If(4096),
-       Rt = If(1720);
-     const Pt = (0, Rt.g)((ff => ff.PadSneakChip));
+     }
+     var wK = Hx(11583),
+       DK = Hx(37408),
+       FK = Hx(11596),
+       XK = Hx(11670),
+       qK = Hx(37414);
+     const gK = {
+         color: 16777215,
+         name: "white"
+       },
+       VK = {
+         color: 0,
+         name: "black"
+       },
+       IK = [gK, {
+         color: 5046092,
+ ... (15 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2014-L2034` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2263) · [Before (L2014-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2014-L2034)

```diff
-       const [tf, If, bf] = function(ff) {
-         const tf = parseInt(ff.substring(1), 16),
-           If = (tf >> 16) / 255,
-           bf = (tf >> 8 & 255) / 255,
-           ef = (255 & tf) / 255,
-           Lf = Math.max(If, bf, ef),
-           nf = Math.min(If, bf, ef),
-           Ef = (Lf + nf) / 2,
-           af = Lf - nf;
-         if (0 === af) return [0, 0, Ef];
-         const df = af / (1 - Math.abs(2 * Ef - 1));
-         let sf;
-         sf = Lf === If ? (bf - ef) / af % 6 : Lf === bf ? (ef - If) / af + 2 : (If - bf) / af + 4;
-         return [(60 * sf + 360) % 360, df, Ef]
-       }(ff), ef = 0 === If ? 0 : Math.min(.6, If + .03), Lf = bf > .5 ? -1 : 1, nf = mt(bf + .09 * Lf);
-       return {
- ... (5 more removed lines; see GitHub link above)
+       return `${xx} px`
```

#### 97. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2038` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2267) · [Before (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2038)

```diff
-       return Math.min(1, Math.max(0, ff))
+       return `${xx}%`
```

#### 98. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2041-L2048` → after: `L2270-L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2270-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2270-L2351) · [Before (L2041-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2041-L2048)

```diff
-     function ht(ff, tf, If) {
-       const bf = (1 - Math.abs(2 * If - 1)) * tf,
-         ef = bf * (1 - Math.abs(ff / 60 % 2 - 1)),
-         Lf = If - bf / 2;
-       let nf;
-       return nf = ff < 60 ? [bf, ef, 0] : ff < 120 ? [ef, bf, 0] : ff < 180 ? [0, bf, ef] : ff < 240 ? [0, ef, bf] : ff < 300 ? [ef, 0, bf] : [bf, 0, ef], "#" + nf.map((ff => function(ff) {
-         return Math.round(255 * ff).toString(16).padStart(2, "0")
-       }(ff + Lf))).join("")
+     function kK(xx) {
+       let {
+         settings: Ex,
+         onChange: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, fx.J)(), rx = (xx, Kx) => {
+         Hx((0, qK.s)(Ex, xx, Kx))
+       }, vx = function(xx, Hx) {
+         let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yK;
+         const {
+           min: vx,
+           max: Bx,
+           step: ox
+         } = qK.c[xx];
+ ... (66 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2050-L2052` → after: `L2353-L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2353-L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2353-L2359) · [Before (L2050-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2050-L2052)

```diff
-     var vt = If(3959),
-       Nt = If(37343),
-       Gt = If(37346);
+     var MK = Hx(1497),
+       JK = Hx(6762),
+       eK = Hx(6880),
+       mK = Hx(6921),
+       LK = Hx(6938);
+     const OK = ["sky", "grass", "stone", "sand", "snow", "night"],
+       WK = "4rem";
```

#### 100. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2054-L2077` → after: `L2361-L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2361-L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2361-L2367) · [Before (L2054-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2054-L2077)

```diff
-     function Zt() {
-       (0, ef.useEffect)((() => function(ff) {
-         let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
-           If = null,
-           bf = -1 / 0,
-           ef = null;
-         const Lf = () => {
-           ef = null;
-           const Lf = (0, Nt.i)((0, Gt.b)());
-           Lf !== If && (If = Lf, bf = tf(), ff(Lf))
-         };
-         Lf();
-         const nf = (0, Gt.i)((() => {
-           null === ef && (ef = setTimeout(Lf, Math.max(0, bf + 500 - tf())))
-         }));
-         return () => {
- ... (8 more removed lines; see GitHub link above)
+     function iK(xx) {
+       return {
+         backgroundImage: `url(${xx})`,
+         backgroundSize: `${WK} ${WK}`,
+         backgroundRepeat: "repeat",
+         imageRendering: "pixelated"
+       }
```

#### 101. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2104-L2106` → after: `L2371-L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2371-L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2371-L2392) · [Before (L2104-L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2104-L2106)

```diff
-       for (let If = ff.length - 1; If >= 0; If--) {
-         const bf = "string" === typeof(tf = ff[If]) ? tf : "str" in tf && "string" === typeof tf.str ? tf.str : "";
-         if ("" !== bf.trim()) return bf
+       return {
+         ...(() => {
+           switch (xx) {
+             case "sky":
+               return {
+                 backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
+               };
+             case "grass":
+               return iK(JK);
+             case "stone":
+               return iK(eK);
+             case "sand":
+               return iK(mK);
+             case "snow":
+               return iK(LK);
+             case "night":
+ ... (6 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2113-L2121` → after: `L2397-L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2397-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2397-L2402) · [Before (L2113-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2113-L2121)

```diff
-       let {
-         messages: tf,
-         reportedPlayers: If
-       } = ff;
-       return (0, sf.jsx)(sf.Fragment, {
-         children: tf.map((ff => (0, sf.jsx)(oI, {
-           message: ff,
-           reportedPlayers: If
-         }, ff.clientChatMsgId)))
+       return Object.freeze({
+         ...qK.f,
+         style: "shapes",
+         outline: 1,
+         lines: !1,
+         ...xx
```

#### 103. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2124-L2125` → after: `L2405-L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2405-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2405-L2475) · [Before (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2124-L2125)

```diff
-     const oI = (0, ef.memo)((function(ff) {
-       var tf;
+     const CK = [{
+         id: "default",
+         settings: qK.f
+       }, {
+         id: "cross",
+         settings: NK({
+           color: 5046092,
+           lines: !0,
+           lineLength: 7,
+           lineThickness: 2,
+           gap: 3
+         })
+       }, {
+         id: "crossDot",
+         settings: NK({
+           color: 65535,
+ ... (55 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2127-L2128` → after: `L2477-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2477-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2477-L2482) · [Before (L2127-L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2127-L2128)

```diff
-         message: If,
-         reportedPlayers: bf
+         label: Ex,
+         selected: Hx,
+         onClick: Kx,
+         className: rx,
+         style: vx,
+         children: ox
```

#### 105. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2130-L2188` → after: `L2484-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2484-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2484-L2492) · [Before (L2130-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2130-L2188)

```diff
-       const Lf = (0, ef.useRef)(null),
-         [Ef] = (0, ef.useState)(zI.f),
-         {
-           author: af
-         } = If,
-         Df = null === af || void 0 === af ? void 0 : af.id,
-         zf = null !== (tf = null === af || void 0 === af ? void 0 : af.name) && void 0 !== tf ? tf : void 0,
-         Xf = (0, eI.d)(zf),
-         of = null !== af && void 0 !== af && af.profileEffect ? nI.e[af.profileEffect] : void 0,
-         Cf = null !== af && !af.local,
-         {
-           worldCodeLineId: wf
-         } = If,
-         Uf = (0, pf.g)("hiddenPlayerNames", (ff => (0, EI.m)(Cf, zf, ff))),
-         Jf = null === If.serverChatMsgId || null === af ? null : {
-           text: uI(If.content),
- ... (43 more removed lines; see GitHub link above)
+       return (0, hx.jsx)("button", {
+         type: "button",
+         role: "radio",
+         "aria-checked": Hx,
+         title: Ex,
+         "aria-label": Ex,
+         "data-pad-focusable": !0,
+         className: Bx()("CrosshairBackdropSwatch", rx, {
+           Selected: Hx
```

#### 106. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2190-L2240` → after: `L2494-L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2494-L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2494-L2498) · [Before (L2190-L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2190-L2240)

```diff
-         "data-replay-hidden": If.hiddenFromReplay ? "" : void 0,
-         onContextMenu: Uf ? ff => {
-           (0, aI.h)(Lf, ff, {
-             ...(0, EI.l)(Df, zf),
-             showLocation: !1,
-             status: null,
-             extraActions: Kf,
-             moderationActions: (0, DI.c)(zf),
-             friendRequestSource: "chat"
-           }, rf.c.get("isTouchScreen"))
-         } : void 0,
-         onPointerDown: Uf ? ff => {
-           (0, dI.b)(ff, (() => (0, EI.l)(Df, zf).playerSocialPreview))
-         } : void 0,
-         children: [of && (0, sf.jsx)(of, {
-           className: "ChatMessageBackground",
- ... (35 more removed lines; see GitHub link above)
+         style: vx,
+         onClick: Kx,
+         children: ox
+       })
+     }
```

#### 107. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2242-L2245` → after: `L2500-L2529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2500-L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2500-L2529) · [Before (L2242-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2242-L2245)

```diff
-     function UI(ff, tf) {
-       for (let If = 0; If < ff.length; If++)
-         if (ff[If].identifier === tf) return ff[If];
-       return null
+     function Hr(xx) {
+       let {
+         backdrop: Ex,
+         onChange: Hx,
+         game: Kx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)();
+       return (0, hx.jsxs)("div", {
+         className: "CrosshairBackdrops",
+         role: "radiogroup",
+         "aria-label": rx("crosshairSettings:background"),
+         children: [Kx && (0, hx.jsx)(Er, {
+           label: rx("crosshairSettings:bg_game"),
+           selected: Kx.selected,
+ ... (14 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2248-L2249` → after: `L2532-L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2532-L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2532-L2582) · [Before (L2248-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2248-L2249)

```diff
-     function JI(ff, tf) {
-       return null !== UI(ff, tf)
+     function Kr(xx) {
+       let {
+         settings: Ex,
+         touch: Hx,
+         backdrop: Kx,
+         onChange: rx
+       } = xx;
+       const {
+         t: vx
+       } = (0, fx.J)(), ox = function(xx) {
+         var Ex;
+         return null !== (Ex = CK.find((Ex => (0, qK.o)(Ex.settings, xx, sK)))) && void 0 !== Ex ? Ex : null
+       }(Ex);
+       return (0, hx.jsx)("div", {
+         className: "CrosshairPresets",
+         role: "radiogroup",
+ ... (35 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2251-L2257` → after: `L2584-L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2584-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2584-L2605) · [Before (L2251-L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2251-L2257)

```diff
-     var rI = If(37291),
-       TI = If(1464);
-     const OI = ["touchstart", "touchend", "touchcancel"];
-     const kI = new class {
-       constructor() {
-         this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = ff => {
-           this.touchesDown = ff.touches.length, this.due && 0 === this.touchesDown && this.putBack()
+     var rr = Hx(2097);
+ 
+     function vr(xx, Ex) {
+       const [Hx, rx] = (0, Kx.useState)(!1), vx = () => {
+         rx(!1)
+       }, [Bx, ox] = (0, Kx.useState)(!1), fx = (0, Kx.useRef)({
+         growOnClick: xx.growOnClick,
+         forGuns: xx.forGuns
+       });
+       (0, Kx.useEffect)((() => {
+         const Ex = fx.current;
+         fx.current = {
+           growOnClick: xx.growOnClick,
+           forGuns: xx.forGuns
+         }, (xx.growOnClick && !Ex.growOnClick || xx.forGuns && !Ex.forGuns) && ox(!0)
+       }), [xx.growOnClick, xx.forGuns]), (0, Kx.useEffect)((() => {
+ ... (6 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2259-L2271` → after: `L2607-L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2607-L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2607-L2620) · [Before (L2259-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2259-L2271)

```diff
-       }
-       keyboardUp() {
-         if (!this.saved) {
-           this.saved = {
-             x: window.scrollX,
-             y: window.scrollY,
-             viewportTop: window.visualViewport.offsetTop,
-             viewportLeft: window.visualViewport.offsetLeft
-           };
-           for (const ff of OI) window.addEventListener(ff, this.countTouches, {
-             capture: !0,
-             passive: !0
-           })
+       }), [Bx]);
+       const cx = Hx || Bx;
+       return {
+         view: {
+           pressed: cx,
+           spread: cx && xx.forGuns && !xx.growOnClick ? 6 : 0
+         },
+         handlers: {
+           onPointerDown: xx => {
+             !xx.target.closest(Ex) && (0, rr.c)(xx.currentTarget, xx.pointerId) && rx(!0)
+           },
+           onPointerUp: vx,
+           onPointerCancel: vx,
+           onLostPointerCapture: vx
```

#### 111. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2281-L2294` → after: `L2623-L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2623-L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2623-L2648) · [Before (L2281-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2281-L2294)

```diff
-       putBack() {
-         if (!this.saved) return;
-         if (this.touchesDown > 0) return void(this.due = !0);
-         this.due = !1;
-         const {
-           x: ff,
-           y: tf,
-           viewportTop: If,
-           viewportLeft: bf
-         } = this.saved, ef = window.visualViewport;
-         if (window.scrollX === ff && window.scrollY === tf && ef.offsetTop === If && ef.offsetLeft === bf || window.scrollTo(ff, tf), this.settled) {
-           this.saved = null, this.settled = !1;
-           for (const ff of OI) window.removeEventListener(ff, this.countTouches, {
-             capture: !0
+     }
+ 
+     function Br(xx) {
+       let {
+         settings: Ex,
+         touch: Hx,
+         backdrop: Kx,
+         className: rx,
+         children: vx,
+         label: ox
+       } = xx;
+       const fx = vr(Ex, ".CrosshairStageControls");
+       return (0, hx.jsxs)(WE.b, {
+         level: 2,
+         className: Bx()("CrosshairStage", rx),
+         style: zK(Kx),
+ ... (10 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2296-L2303` → after: `L2650-L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2650-L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2650-L2653) · [Before (L2296-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2296-L2303)

```diff
-         }
-       }
-     };
-     rI.e.onRelease((() => {
-       kI.keyboardSettled()
-     }));
-     var KI = If(11282),
-       lI = If(11276);
+         }), vx]
+       })
+     }
+     const or = "crosshairFullScreen";
```

#### 113. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2305` → after: `L2655-L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2655-L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2655-L2664) · [Before (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2305)

```diff
-     function BI() {
+     function fr(xx) {
+       let {
+         settings: Ex,
+         touch: Hx,
+         backdrop: vx,
+         onBackdrop: cx,
+         inGame: px,
+         onChange: Px,
+         onClose: Zx
+       } = xx;
```

#### 114. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2308-L2321` → after: `L2667-L2689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2667-L2689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2667-L2689) · [Before (L2308-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2308-L2321)

```diff
-       } = (0, kf.B)(), [tf, If] = (0, ef.useState)(!1), [bf, Lf] = (0, ef.useState)(0), [Ef, af] = (0, ef.useState)(null), df = (0, ef.useRef)(null), Df = (0, ef.useRef)(null), zf = (0, KI.q)();
-       (0, ef.useEffect)((() => {
-         if (!tf) return;
-         const ff = ff => {
-           var tf;
-           ff.target instanceof Node && null !== (tf = df.current) && void 0 !== tf && tf.contains(ff.target) || If(!1)
-         };
-         return document.addEventListener("pointerdown", ff, {
-           capture: !0,
-           passive: !0
-         }), () => {
-           document.removeEventListener("pointerdown", ff, {
-             capture: !0
-           })
+       } = (0, fx.J)(), Yx = (0, Kx.useRef)(null);
+       (0, MK.t)("popup", Yx, Zx),
+       function(xx) {
+         const Ex = (0, Kx.useRef)(xx);
+         Ex.current = xx, (0, Kx.useEffect)((() => {
+           window.history.pushState({
+             ...window.history.state,
+             [or]: !0
+           }, "");
+           let xx = !1;
+           const Hx = () => {
+             xx = !0, Ex.current()
+           };
+           return window.addEventListener("popstate", Hx), () => {
+             var Ex;
+             window.removeEventListener("popstate", Hx), !xx && null !== (Ex = window.history.state) && void 0 !== Ex && Ex[or] && window.history.back()
+ ... (7 more added lines; see GitHub link above)
```

#### 115. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2323-L2330` → after: `L2691-L2692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2691-L2692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2691-L2692) · [Before (L2323-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2323-L2330)

```diff
-       }), [tf]), (0, ef.useEffect)((() => {
-         const ff = bf - performance.now();
-         if (!tf || ff <= 0) return;
-         const If = setTimeout((() => {
-           Lf(0)
-         }), ff);
-         return () => {
-           clearTimeout(If)
+         return window.addEventListener("keydown", xx, !0), () => {
+           window.removeEventListener("keydown", xx, !0)
```

#### 116. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2332-L2344` → after: `L2694-L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2694-L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2694-L2703) · [Before (L2332-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2332-L2344)

```diff
-       }), [tf, bf]), (0, ef.useLayoutEffect)((() => {
-         var ff;
-         const If = Df.current,
-           bf = df.current;
-         if (!tf || !If || !bf) return void af(null);
-         const ef = () => {
-           const ff = bf.getBoundingClientRect(),
-             tf = window.innerWidth - 8 - ff.left;
-           If.style.maxWidth = `${tf>=256?tf:window.innerWidth-16}px`;
-           const ef = Math.max(8, Math.min(ff.left, window.innerWidth - 8 - If.offsetWidth));
-           af({
-             above: ff.bottom + If.offsetHeight + 8 > window.innerHeight && ff.top > window.innerHeight - ff.bottom,
-             shiftPx: ef - ff.left
+       }), []);
+       const dx = vr(Ex, ".CrosshairFullScreenPanel"),
+         [Gx, ux] = (0, Kx.useState)(!0),
+         ax = Gx && px;
+       (0, Kx.useEffect)((() => {
+         if (ax) return Dx.d.set({
+           crosshairGameView: !0
+         }), () => {
+           Dx.d.set({
+             crosshairGameView: !1
```

#### 117. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2355-L2356` → after: `L2707-L2708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2707-L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2707-L2708) · [Before (L2355-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2355-L2356)

```diff
-       const uf = bf > performance.now();
-       return (0, sf.jsxs)("div", {
+       const [Rx, tx] = (0, Kx.useState)(!0);
+       return (0, rx.createPortal)((0, hx.jsxs)("div", {
```

#### 118. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2358-L2376` → after: `L2710-L2721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2710-L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2710-L2721) · [Before (L2358-L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2358-L2376)

```diff
-         className: "QuickChat",
-         children: [(0, sf.jsx)("button", {
-           type: "button",
-           className: nf()("QuickChatIconWrapper SmallTextLight", {
-             Open: tf
-           }),
-           "aria-label": ff("touchKeys:quickChat"),
-           "aria-expanded": tf,
-           ...(0, wI.d)((() => {
-             If(!tf), Lf(lI.h.nextClaimMs())
-           }), "pointerup"),
-           children: (0, sf.jsx)(mf.b, {
-             name: "comment-smile",
-             className: "QuickChatIcon"
-           })
-         }), tf && (0, sf.jsx)("div", {
- ... (3 more removed lines; see GitHub link above)
+         className: "CrosshairFullScreen",
+         style: ax ? void 0 : zK(vx),
+         ...dx.handlers,
+         children: [(0, hx.jsx)(xr.d, {
+           settings: Ex,
+           touch: Hx,
+           inEditor: !0,
+           ...dx.view
+         }), (0, hx.jsxs)(WE.b, {
+           level: 2,
+           className: Bx()("CrosshairFullScreenPanel", {
+             Collapsed: !Rx
```

#### 119. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2378-L2397` → after: `L2723-L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2723-L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2723-L2762) · [Before (L2378-L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2378-L2397)

```diff
-           style: {
-             left: (null === Ef || void 0 === Ef ? void 0 : Ef.shiftPx) || void 0
-           },
-           role: "menu",
-           children: zf.map(((ff, tf) => (0, sf.jsx)("button", {
-             type: "button",
-             role: "menuitem",
-             className: nf()("QuickChatPhrase SmallTextLight", {
-               Waiting: uf
-             }),
-             "aria-disabled": uf,
-             ...(0, wI.d)((() => {
-               var tf;
-               lI.h.claim(performance.now()) ? (If(!1), null === (tf = (0, pt.b)()) || void 0 === tf || tf.sendLine(ff)) : Lf(lI.h.nextClaimMs())
-             }), "pointerup"),
-             children: (0, sf.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+           children: [(0, hx.jsxs)("div", {
+             className: "CrosshairFullScreenBar",
+             children: [(0, hx.jsx)(Hr, {
+               backdrop: vx,
+               onChange: xx => {
+                 ux(!1), cx(xx)
+               },
+               game: px ? {
+                 selected: ax,
+                 onSelect: () => {
+                   ux(!0)
+                 }
+               } : void 0
+             }), (0, hx.jsx)(Tx.ab, {
+               className: "CrosshairPanelToggle",
+               ariaLabel: jx(Rx ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
+ ... (24 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2399` → after: `L2764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2764) · [Before (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2399)

```diff
-       })
+       }), document.body)
```

#### 121. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2401-L2445` → after: `L2766-L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2766-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2766-L2767) · [Before (L2401-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2401-L2445)

```diff
-     var QI = If(37198);
-     const YI = If.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
-       AI = If.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
-       SI = If.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
-       VI = If.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
-       jI = If.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
-       RI = If.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
-       PI = If.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
-       yI = If.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
-       mI = If.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
-       hI = If.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
-       vI = If.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
-       NI = If.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
-       GI = If.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
-       ZI = If.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
-       xI = If.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
- ... (29 more removed lines; see GitHub link above)
+     var cr = Hx(4991),
+       Tr = Hx(37430);
```

#### 122. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2447-L2454` → after: `L2769-L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2769-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2769-L2824) · [Before (L2447-L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2447-L2454)

```diff
-     function tb() {
-       var ff, tf;
-       (0, Ht.e)();
-       const If = null !== (ff = null === (tf = (0, Rt.d)()) || void 0 === tf ? void 0 : tf.getBoundButton("keyboardChannel")) && void 0 !== ff ? ff : null;
-       return If ? (0, sf.jsx)(Ft.e, {
-         className: "ChatInputChannelGlyph",
-         glyph: If
-       }) : null
+     function pr(xx) {
+       let {
+         settings: Ex,
+         onChange: Hx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)(), vx = (0, Tr.f)(Ex), [cx, px] = (0, cr.h)(), [Px, Zx] = (0, Kx.useState)(!1), jx = (0, Kx.useRef)(null), [Yx, Sx] = (0, cr.h)(), [dx, Gx] = (0, Kx.useState)(!1);
+       return (0, hx.jsxs)("div", {
+         className: "SettingBox CrosshairShare",
+         children: [(0, hx.jsxs)("div", {
+           className: "CrosshairShareRow",
+           children: [(0, hx.jsxs)(Tx.ab, {
+             className: Bx()("CrosshairCopy", {
+               ActiveSecondaryButton: cx
+             }),
+ ... (40 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2457` → after: `L2829-L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2829-L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2829-L2832) · [Before (L2457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2457)

```diff
-     function Ib() {
+     function Zr(xx) {
+       let {
+         showing: Ex
+       } = xx;
```

#### 124. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2460` → after: `L2835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2835) · [Before (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2460)

```diff
-       } = (0, kf.B)(), {
+       } = (0, fx.J)(), {
```

#### 125. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2462-L2523` → after: `L2837-L2926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2837-L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2837-L2926) · [Before (L2462-L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2462-L2523)

```diff
-         isChatFoldedByPostMatch: If
-       } = (0, rf.m)(["isTouchScreen", "isChatFoldedByPostMatch"]), bf = (0, lt.b)(), Lf = tf && bf, Ef = (0, ft.u)(), [Df, zf] = (0, ef.useState)(!1), uf = (0, ef.useRef)(Df), of = (0, ef.useRef)(null), {
-         messages: wf,
-         reportedPlayers: Uf,
-         channel: Jf
-       } = (0, fI.n)(), Tf = (0, ef.useRef)(0), Of = (0, ef.useRef)(""), Kf = (0, ef.useRef)(null);
-       var lf;
-       lf = Kf, (0, ef.useEffect)((() => {
-         if (!(0, Wt.isIOS)()) return;
-         const ff = lf.current;
-         let tf = null;
-         const If = If => {
-             const bf = If.changedTouches[0];
-             tf = "none" === getComputedStyle(ff).pointerEvents ? {
-               id: bf.identifier,
-               y: bf.clientY
- ... (46 more removed lines; see GitHub link above)
+         gameState: vx,
+         clientEscMenuOptions: Bx
+       } = (0, Dx.j)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), cx = (0, hr.k)(), [px, Px] = (0, Kx.useState)(Pr), Zx = xx => {
+         Pr = xx, Px(xx)
+       }, [jx, Yx] = (0, Kx.useState)(!1);
+       return (0, Kx.useEffect)((() => {
+         Ex || Yx(!1)
+       }), [Ex]), (0, hx.jsxs)("div", {
+         className: "SettingsMenuRightInner CrosshairCategory",
+         children: [(0, hx.jsx)("div", {
+           className: "CrosshairPreviewSticky",
+           children: (0, hx.jsx)(Br, {
+             className: "CrosshairPreviewStage",
+             settings: cx,
+             touch: rx,
+             backdrop: px,
+ ... (74 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2526-L2527` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2929) · [Before (L2526-L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2526-L2527)

```diff
-         let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         Kf.current && (!ff && Vf.current || (Kf.current.scrollTop = 1e5))
+         Zx && tx.gameBridge.send("toggleRecording", null)
```

#### 127. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2529-L2555` → after: `L2931-L2979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2931-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2931-L2979) · [Before (L2529-L2555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2529-L2555)

```diff
-       return (0, Mt.d)(!0, Df, "ChatComponent", !0), (0, ef.useEffect)((() => ((0, QI.s)(Df), () => {
-           (0, QI.s)(!1)
-         })), [Df]), (0, ef.useEffect)((() => {
-           (0, pI.c)((() => {
-             for (const ff of Object.values(FI))(0, gI.e)(ff)
-           }))
-         }), []), (0, af.e)("appManagerUpdated|openEverythingMenuName", (() => {
-           (0, gt.n)() && zf(!1)
-         })), (0, ef.useEffect)((() => {
-           yf.current.addEventListener("blur", (ff => {
-             if (null === yf.current) return;
-             Array.from(document.querySelectorAll(":hover")).some((ff => ff.classList.contains("ChatInputChannel") || ff.classList.contains("ChatMsgSelectWrapper"))) || ((0, Wt.isMobile)() && uf.current && "" !== yf.current.value && vf.current(), zf(!1))
-           }));
-           const ff = ff => {
-             of.current.contains(ff.target) || (0, pt.m)(ff.target) || zf(!1)
-           };
- ... (11 more removed lines; see GitHub link above)
+       return (0, hx.jsxs)("div", {
+         className: "SettingsMenuRightInner ReplayViewerCategory",
+         children: [(0, hx.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, hx.jsx)("div", {
+             className: "ReplayViewerCategoryRecordingRow",
+             children: Ex ? (0, hx.jsxs)(hx.Fragment, {
+               children: [(0, hx.jsxs)(Tx.W, {
+                 className: "ReplayViewerCategoryButton",
+                 onClick: Sx,
+                 disabled: !Zx,
+                 children: [(0, hx.jsx)("span", {
+                   children: "Stop Recording"
+                 }), (0, hx.jsx)(ur.c, {
+                   noaAction: "recordGame"
+                 })]
+ ... (33 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2557-L2560` → after: `L2981-L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2981-L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2981-L2993) · [Before (L2557-L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2557-L2560)

```diff
-             bf = () => {
-               clearTimeout(jf.current), jf.current = setTimeout((() => {
-                 Zf(!1), gf()
-               }), 4e3)
+             className: Bx()({
+               SettingBoxDisabled: !jx
+             })
+           }), (0, hx.jsx)(wx.i, {
+             name: "Clip duration (seconds)",
+             min: tr.j,
+             max: tr.i,
+             step: tr.c,
+             initValue: xx.clipDurationSeconds,
+             onChange: function(xx) {
+               Dx.d.setClientEscMenuOptions({
+                 clipDurationSeconds: xx
+               })
```

#### 129. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2562-L2683` → after: `L2995-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2995-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L2995-L3024) · [Before (L2562-L2683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2562-L2683)

```diff
-             ef = () => {
-               document.pointerLockElement ? (zf(!1), Sf(!0), Rf.current = !1, Zf(!1), gf()) : Sf(!1)
-             };
-           Kf.current.addEventListener("pointermove", (ff => {
-             "touch" === ff.pointerType || Rf.current || document.pointerLockElement || (Rf.current = !0, clearTimeout(jf.current))
-           })), Kf.current.addEventListener("pointerleave", (ff => {
-             "touch" !== ff.pointerType && (Rf.current = !1, Vf.current && bf())
-           })), Kf.current.addEventListener("pointerdown", (ff => {
-             "touch" === ff.pointerType || document.pointerLockElement || (Rf.current = !0, If())
-           })), Kf.current.addEventListener("wheel", (ff => {
-             document.pointerLockElement || ff.deltaY >= 0 && Math.abs(Kf.current.scrollTop) < 1 || (If(), Rf.current || (jf.current = setTimeout((() => {
-               Zf(!1)
-             }), 4e3)))
-           }), {
-             passive: !0
-           }), Kf.current.addEventListener("touchstart", If), Kf.current.addEventListener("touchend", bf), Kf.current.addEventListener("touchcancel", bf), document.addEventListener("pointerlockchange", ef);
- ... (106 more removed lines; see GitHub link above)
+             circleInfoText: "Longer clip durations use more memory and may affect performance.",
+             disabled: !jx || !xx.enableClipping
+           })]
+         }), (0, hx.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, hx.jsxs)(Tx.f, {
+             className: "ReplayViewerCategoryButton",
+             onClick: function() {
+               Yx && tx.gameBridge.send("saveClip", null)
+             },
+             disabled: !Yx,
+             children: [(0, hx.jsx)("span", {
+               children: "Record clip"
+             }), (0, hx.jsx)(ur.c, {
+               noaAction: "recordClip"
+             })]
+ ... (14 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2685-L2729` → after: `L3026-L3031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3026-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3026-L3031) · [Before (L2685-L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2685-L2729)

```diff
-             }), (tf || If) && !Df && !Lf && (0, sf.jsxs)("div", {
-               className: "ChatIcons",
-               children: [(0, sf.jsx)("button", {
-                 type: "button",
-                 className: "ChatIconWrapper SmallTextLight",
-                 "aria-label": ff("general:chat"),
-                 ...(0, wI.d)((() => {
-                   zf(!0), hf.current.style.display = "flex", (0, Wt.isIOS)() && yf.current.focus()
-                 }), "pointerup"),
-                 children: (0, sf.jsx)(mf.b, {
-                   name: "comment-dots",
-                   className: "ChatIcon"
-                 })
-               }), tf && (0, sf.jsx)(BI, {})]
-             }), (0, sf.jsxs)("div", {
-               ref: hf,
- ... (29 more removed lines; see GitHub link above)
+             },
+             disabled: ox,
+             children: [(0, hx.jsx)("span", {
+               children: "Open Replay Mode"
+             }), (0, hx.jsx)(ur.c, {
+               noaAction: "replayViewerOpen"
```

#### 131. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2731-L2732` → after: `L3033-L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3033-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3033-L3060) · [Before (L2731-L2732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2731-L2732)

```diff
-           })
-         })
+           }), ox && (0, hx.jsx)("div", {
+             className: "ReplayViewerCategoryHint",
+             children: "Replay Mode is already open."
+           })]
+         }), (0, hx.jsxs)("div", {
+           className: "SettingBox",
+           children: [(0, hx.jsx)("div", {
+             className: "ReplayViewerCategoryTutorialTitle",
+             children: "How to use Replay Mode"
+           }), (0, hx.jsx)("iframe", {
+             className: "ReplayViewerCategoryTutorial",
+             src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
+             title: "How to use Replay Mode",
+             allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
+             allowFullScreen: !0,
+             loading: "lazy"
+ ... (12 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2740-L2752` → after: `L3063-L3069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3063-L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3063-L3069) · [Before (L2740-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2740-L2752)

```diff
-     function ab(ff, tf, If, bf) {
-       ff.style.display = "";
-       const ef = ff.offsetWidth,
-         Lf = ff.offsetHeight,
-         nf = Math.min(Math.max((tf.left + tf.right) / 2 - ef / 2, 8), window.innerWidth - 8 - ef);
-       let Ef = tf.top - If - Lf;
-       const af = [...bf].sort(((ff, tf) => tf.top - ff.top));
-       for (const df of af) nf < df.right && nf + ef > df.left && Ef < df.bottom && Ef + Lf > df.top && (Ef = df.top - 8 - Lf);
-       return Ef < 8 ? (ff.style.display = "none", null) : (ff.style.transform = `translate(${nf-tf.left}px, ${Ef-tf.top}px)`, {
-         left: nf,
-         top: Ef,
-         right: nf + ef,
-         bottom: Ef + Lf
+     function nr() {
+       const {
+         t: xx
+       } = (0, fx.J)();
+       return (0, hx.jsx)("div", {
+         className: "SettingsMenuRightInner",
+         children: xx("shaderPack:tabLoadFailed")
```

#### 133. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2757-L2762` → after: `L3078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3078) · [Before (L2757-L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2757-L2762)

```diff
-       const tf = [];
-       for (const If of document.querySelectorAll(ff)) {
-         const ff = If.getBoundingClientRect();
-         ff.width > 0 && "visible" === getComputedStyle(If).visibility && tf.push(ff)
-       }
-       return tf
+       return Object.keys(xx).some((xx => xx.startsWith("__reactFiber$")))
```

#### 134. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2765-L2766` → after: `L3082-L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3082-L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3082-L3084) · [Before (L2765-L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2765-L2766)

```diff
-     function cb(ff, tf) {
-       return ff.clientX >= tf.left - 8 && ff.clientX <= tf.right + 8 && ff.clientY >= tf.top - 8 && ff.clientY <= tf.bottom + 8
+     function Vr(xx) {
+       var Ex;
+       return (null !== (Ex = xx.textContent) && void 0 !== Ex ? Ex : "").replace(/\s+/g, " ").trim()
```

#### 135. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2768-L2808` → after: `L3086-L3096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3086-L3096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3086-L3096) · [Before (L2768-L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2768-L2808)

```diff
-     var sb = If(11398);
-     const Db = 1e3;
-     class zb {
-       constructor(ff) {
-         this.deps = ff, this.phase = "idle", this.armTimer = null, this.suspended = !1
-       }
-       get locked() {
-         return "locked" === this.phase
-       }
-       get offered() {
-         return "armed" === this.phase || "ready" === this.phase
-       }
-       target(ff) {
-         ff && "armed" === this.phase ? this.setPhase("ready") : ff || "ready" !== this.phase || this.setPhase("armed")
-       }
-       lift() {
- ... (25 more removed lines; see GitHub link above)
+ 
+     function Ir(xx) {
+       for (const Ex of function(xx) {
+           const Ex = new Set;
+           for (const Hx of xx.querySelectorAll(".MenuSideBarBodyTab, [data-pad-tab]")) Ex.add(Hx);
+           for (const Hx of [xx, ...xx.querySelectorAll(gr)])
+             for (const xx of Hx.children) Ex.add(xx);
+           return [...Ex]
+         }(xx))
+         if (!qr(Ex) || !Ex.matches(gr) && Fr.test(Vr(Ex))) return Ex;
+       return null
```

#### 136. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2810-L2827` → after: `L3098-L3100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3098-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3098-L3100) · [Before (L2810-L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2810-L2827)

```diff
-     const ub = 25 * Math.PI / 180,
-       Xb = 45 * Math.PI / 180;
-     class ob extends zb {
-       constructor() {
-         super(...arguments), this.speed = 0, this.armedSpeed = 0
-       }
-       get lockedSpeed() {
-         return this.armedSpeed
-       }
-       move(ff, tf, If) {
-         this.speed = If;
-         const bf = Math.hypot(ff, tf),
-           ef = bf > 0 ? Math.acos(Math.min(1, -tf / bf)) : Math.PI;
-         this.hold(bf >= .8 && ef <= ub, bf >= .5 && ef <= Xb)
-       }
-       onArm() {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function lr(xx) {
+       return xx.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
```

#### 137. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2829` → after: `L3102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3102) · [Before (L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2829)

```diff
-     var Cb = If(4013);
+     const yr = new Set(["STYLE", "SCRIPT", "TITLE"]);
```

#### 138. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2832-L2840` → after: `L3105-L3119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3105-L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3105-L3119) · [Before (L2832-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2832-L2840)

```diff
-       return ff.animate([{
-         strokeDashoffset: 1
-       }, {
-         strokeDashoffset: 0
-       }], {
-         delay: 400,
-         duration: 600,
-         fill: "forwards"
-       })
+       const Ex = document.createTreeWalker(xx, NodeFilter.SHOW_TEXT, {
+         acceptNode: xx => {
+           var Ex, Hx;
+           return yr.has(null !== (Ex = null === (Hx = xx.parentElement) || void 0 === Hx ? void 0 : Hx.tagName.toUpperCase()) && void 0 !== Ex ? Ex : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
+         }
+       });
+       for (let vx = Ex.nextNode(); null !== vx; vx = Ex.nextNode()) {
+         var Hx;
+         const xx = (null !== (Hx = vx.textContent) && void 0 !== Hx ? Hx : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
+         if ("" !== xx) {
+           var Kx, rx;
+           return (null !== (Kx = null === (rx = xx.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === rx ? void 0 : rx[0]) && void 0 !== Kx ? Kx : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
+         }
+       }
+       return ""
```

#### 139. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2865-L2907` → after: `L3123-L3124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3123-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3123-L3124) · [Before (L2865-L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2865-L2907)

```diff
-       const If = (0, ef.useRef)(tf);
-       If.current = tf;
-       const bf = (0, ef.useRef)(ff);
-       bf.current = ff, (0, ef.useEffect)((() => {
-         if (!ff) return;
-         const tf = ff => {
-             If.current(ff)
-           },
-           bf = () => {
-             "hidden" === document.visibilityState && tf({
-               cause: "hidden"
-             })
-           },
-           ef = () => {
-             tf({
-               cause: "blur"
- ... (27 more removed lines; see GitHub link above)
+       const Hx = lr(Ex).slice(0, 40) || "blank";
+       return `${(lr(xx.toLowerCase())||"none").slice(0,Math.max(23,Dr.W-1-Hx.length))}:${Hx}`.slice(0, Dr.W)
```

#### 140. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2911-L2954` → after: `L3128-L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3128-L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3128-L3129) · [Before (L2911-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2911-L2954)

```diff
-       const If = (0, ef.useRef)(null),
-         bf = (0, ef.useRef)(tf);
-       return bf.current = tf, (0, ef.useEffect)((() => {
-         if (!ff) return;
-         const {
-           create: tf,
-           elementRef: ef,
-           ringRef: Lf,
-           classPrefix: nf
-         } = bf.current, Ef = {
-           charging: `${nf}Charging`,
-           armed: `${nf}Armed`,
-           ready: `${nf}Ready`,
-           locked: `${nf}Locked`
-         };
-         let af = null;
- ... (28 more removed lines; see GitHub link above)
+       const Hx = 10 ** Ex;
+       return Math.round(xx * Hx) / Hx
```

#### 141. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2958-L2961` → after: `L3132-L3133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3132-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3132-L3133) · [Before (L2958-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2958-L2961)

```diff
-     function kb(ff) {
-       var tf, If;
-       const bf = null === (tf = (If = ff).closest) || void 0 === tf ? void 0 : tf.call(If, `[${Ob}]`);
-       return bf instanceof HTMLElement ? bf : null
+     function Jr(xx, Ex) {
+       return `${Mr(xx,1)}x${Mr(Ex,1)}`
```

#### 142. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2963-L2991` → after: `L3135-L3137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3135-L3137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3135-L3137) · [Before (L2963-L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2963-L2991)

```diff
-     class Kb {
-       constructor() {
-         this.tap = null
-       }
-       get touchId() {
-         var ff, tf;
-         return null !== (ff = null === (tf = this.tap) || void 0 === tf ? void 0 : tf.id) && void 0 !== ff ? ff : null
-       }
-       land(ff, tf) {
-         null === this.tap && (this.tap = {
-           key: ff,
-           id: tf.identifier,
-           x: tf.clientX,
-           y: tf.clientY
-         }, (0, Jt.g)(ff, !0))
-       }
- ... (13 more removed lines; see GitHub link above)
+ 
+     function er(xx, Ex, Hx, Kx) {
+       return `${Jr(xx,Ex)}+${Mr(Hx,1)}+${Mr(Kx,1)}`
```

#### 143. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2995-L3028` → after: `L3140-L3153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3140-L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3140-L3153) · [Before (L2995-L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L2995-L3028)

```diff
-     function Bb(ff, tf, If) {
-       const bf = function(ff, tf, If) {
-         const bf = If.map((If => ({
-             left: Math.max(0, If.left),
-             top: Math.max(0, If.top),
-             right: Math.min(ff, If.right),
-             bottom: Math.min(tf, If.bottom)
-           }))).filter((ff => ff.right > ff.left && ff.bottom > ff.top)),
-           ef = [...new Set([0, tf, ...bf.flatMap((ff => [ff.top, ff.bottom]))])].sort(((ff, tf) => ff - tf)),
-           Lf = [];
-         for (let nf = 0; nf < ef.length - 1; nf++) {
-           const tf = ef[nf],
-             If = ef[nf + 1],
-             Ef = bf.filter((ff => ff.top <= tf && ff.bottom >= If)).map((ff => [ff.left, ff.right])).sort(((ff, tf) => ff[0] - tf[0]));
-           let af = 0;
-           for (const [ff, bf] of Ef) ff > af && Lf.push({
- ... (18 more removed lines; see GitHub link above)
+     function mr() {
+       var xx, Ex;
+       const Hx = [`inner ${Jr(window.innerWidth,window.innerHeight)}`, `screen ${Jr(window.screen.width,window.screen.height)}`],
+         Kx = window.visualViewport;
+       Kx && Hx.push(`visual ${er(Kx.width,Kx.height,Kx.offsetLeft,Kx.offsetTop)}@${Mr(Kx.scale,2)}`), Hx.push(`dpr ${Mr(window.devicePixelRatio,2)}`, "fullscreen " + ((0, aH.u)() ? "yes" : "no"));
+       const rx = null === (xx = window.screen.orientation) || void 0 === xx ? void 0 : xx.type;
+       rx && Hx.push(`orientation ${rx}`);
+       const vx = null !== (Ex = document.getElementById("wasm-game-canvas")) && void 0 !== Ex ? Ex : document.getElementById("noa-canvas");
+       if (vx) {
+         const xx = vx.getBoundingClientRect(),
+           Ex = "hidden" === getComputedStyle(vx).visibility ? " hidden" : "";
+         Hx.push(`canvas ${er(xx.width,xx.height,xx.left,xx.top)}${Ex}`)
+       } else Hx.push("canvas none");
+       return Hx.join(" ")
```

#### 144. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3031-L3047` → after: `L3182-L3184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3182-L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3182-L3184) · [Before (L3031-L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3031-L3047)

```diff
-     function Qb(ff, tf, If) {
-       let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
-       const ef = [],
-         Lf = 2 * If / bf;
-       for (let nf = 0; nf < bf; nf++) {
-         const bf = tf - If + nf * Lf,
-           Ef = bf + Lf,
-           af = Math.min(Math.max(tf, bf), Ef) - tf,
-           df = Math.sqrt(Math.max(0, If * If - af * af));
-         ef.push({
-           left: ff - df,
-           top: bf,
-           right: ff + df,
-           bottom: Ef
-         })
-       }
- ... (1 more removed lines; see GitHub link above)
+     function Bv(xx) {
+       var Ex;
+       return (new TextEncoder).encode(null !== (Ex = JSON.stringify(xx)) && void 0 !== Ex ? Ex : "").length
```

#### 145. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3052` → after: `L3188-L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3188-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3188-L3232) · [Before (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3052)

```diff
-       const tf = ff.getBoundingClientRect(),
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
+           var xx, Ex;
+           const Hx = null !== (xx = null === (Ex = Vx.userContextManager.peekCurrentUserContext()) || void 0 === Ex ? void 0 : Ex.getMetricsCookies()) && void 0 !== xx ? xx : null;
+           return rv - (null === Hx ? 4096 : Bv(Hx) + 512)
+         }(),
+         Hx = xx;
+       for (const Kx of vv) {
+         if (Bv(Hx) <= Ex) break;
+         const xx = {
+           ...Hx.context
+         };
+         delete xx[Kx], Hx = {
+           ...Hx,
+           context: xx
+         }
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3054-L3057` → after: `L3234-L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3234-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3234-L3238) · [Before (L3054-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3054-L3057)

```diff
-           left: tf.left,
-           top: tf.top,
-           right: tf.right,
-           bottom: tf.bottom
+           build: "" === Kx ? String(fv.d) : `${fv.d}+${Kx}`,
+           client: Pv.v.client,
+           site: gx.siteUsed,
+           userAgent: navigator.userAgent.slice(0, Ex.userAgentLength),
+           language: nE.c.get().getCurrentLanguageCode()
```

#### 147. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3059-L3079` → after: `L3240-L3249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3240-L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3240-L3249) · [Before (L3059-L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3059-L3079)

```diff
-         bf = (0, nb.h)(ff);
-       if (bf.whole) return [If];
-       const ef = function(ff) {
-           const tf = ff.right - ff.left,
-             If = ff.bottom - ff.top,
-             bf = Math.min(tf, If) / 2,
-             ef = (ff.left + ff.right) / 2,
-             Lf = (ff.top + ff.bottom) / 2;
-           return tf >= If ? [{
-             left: ff.left + bf,
-             top: ff.top,
-             right: ff.right - bf,
-             bottom: ff.bottom
-           }, ...Qb(ff.left + bf, Lf, bf), ...Qb(ff.right - bf, Lf, bf)] : [{
-             left: ff.left,
-             top: ff.top + bf,
- ... (5 more removed lines; see GitHub link above)
+         vx = (0, Sv.peekVisitSessionId)();
+       null !== vx && (rx.visitSessionId = vx);
+       const Bx = (0, Tv.b)().route.slice(0, Ex.routeLength);
+       "" !== Bx && (rx.route = Bx), rx.viewport = function() {
+         var xx;
+         return null !== (xx = Lr) && void 0 !== xx ? xx : mr()
+       }().slice(0, Ex.stringLength);
+       const ox = (0, hv.k)();
+       null !== ox && (rx.replayRecordingId = ox);
+       const fx = pv.appBridge.appHello;
```

#### 148. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3081-L3088` → after: `L3251-L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3251-L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3251-L3317) · [Before (L3081-L3088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3081-L3088)

```diff
-         const ff = (If.left + If.right) / 2,
-           tf = (If.top + If.bottom) / 2;
-         ef.push({
-           left: ff - Lf.width / 2,
-           top: tf - Lf.height / 2,
-           right: ff + Lf.width / 2,
-           bottom: tf + Lf.height / 2
-         })
+         rx.app = {
+           platform: fx.platform
+         };
+         const xx = [fx.appVersion, "" === fx.build ? "" : `(${fx.build})`].filter(Boolean).join(" ");
+         "" !== xx && (rx.app.version = xx.slice(0, Ex.stringLength))
+       }
+       const cx = (0, dv.k)();
+       null !== cx.renderBackend && (rx.renderBackend = cx.renderBackend.slice(0, Ex.stringLength));
+       const Tx = (0, Zv.c)();
+       if (null !== Tx.gameNameWithVariation) {
+         rx.game = Tx.gameNameWithVariation, null !== Tx.lobbyName && (rx.lobby = (0, cv.D)(Tx.lobbyName) ? String(Tx.lobbyName) : "private");
+         const xx = function(xx) {
+           if (null !== xx) try {
+             return new URL(xx).host || void 0
+           } catch {
+             return
+ ... (51 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3093-L3095` → after: `L3321-L3326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3321-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3321-L3326) · [Before (L3093-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3093-L3095)

```diff
-     function Sb(ff) {
-       const tf = ff.getBoundingClientRect();
-       return 0 === tf.width && 0 === tf.height || "visible" !== getComputedStyle(ff).visibility ? [] : [(0, Yb.n)(tf, 44)]
+     function Dv() {
+       return null !== Av || null !== Rv || performance.now() < bv || (Av = (0, av.j)(fE.B).catch((xx => (console.warn("The player reports flag couldn't be read", xx), null))).then((xx => {
+         if (Av = null, null === xx) return void(bv = performance.now() + 6e4);
+         const Ex = nv();
+         Rv = xx, nv() !== Ex && wv()
+       }))), nv()
```

#### 150. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3098-L3134` → after: `L3329-L3339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3329-L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3329-L3339) · [Before (L3098-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3098-L3134)

```diff
-     function Vb(ff, tf) {
-       (0, ef.useEffect)((() => {
-         const If = ff.current;
-         if (!tf || !If) return;
-         const bf = () => {
-           const ff = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
-             tf = ff.find((ff => ff.classList.contains("TouchInteractHit")));
-           tf !== ef && (ef && Lf.unobserve(ef), ef = tf, tf && Lf.observe(tf));
-           const bf = Array.from(document.querySelectorAll(Ct.e)),
-             nf = [...ff.flatMap((ff => Ab(ff))), ...bf.flatMap(Sb)],
-             Ef = function(ff, tf) {
-               const If = tf.map((tf => ({
-                 left: tf.left - ff.left,
-                 top: tf.top - ff.top,
-                 right: tf.right - ff.left,
-                 bottom: tf.bottom - ff.top
- ... (21 more removed lines; see GitHub link above)
+     function Fv(xx) {
+       const {
+         maxAttachments: Ex,
+         contentTypes: Hx
+       } = function(xx) {
+         return xx ? {
+           maxAttachments: 2,
+           contentTypes: Cr
+         } : {
+           maxAttachments: 5,
+           contentTypes: sr
```

#### 151. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3136` → after: `L3341-L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3341-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3341-L3348) · [Before (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3136)

```diff
-       }), [ff, tf])
+       }(xx);
+       return {
+         maxFiles: Ex,
+         contentTypes: Hx,
+         maxFileBytes: 10485760,
+         minTextLength: 10,
+         maxTextLength: 1e3
+       }
```

#### 152. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3140` → after: `L3351-L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3351-L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3351-L3359) · [Before (L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3140)

```diff
-     function Rb(ff) {
+     function Xv() {
+       return Fv(function() {
+         var xx;
+         const Ex = null === (xx = Vx.userContextManager.peekCurrentUserContext()) || void 0 === xx ? void 0 : xx.signedInAccountId();
+         return void 0 === Ex || null === Ex
+       }())
+     }
+ 
+     function qv(xx, Ex) {
```

#### 153. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3142-L3146` → after: `L3361-L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3361-L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3361-L3365) · [Before (L3142-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3142-L3146)

```diff
-         onMove: tf,
-         mode: If,
-         speedCurve: bf,
-         autorun: Lf = !1,
-         keys: nf
+         kind: Hx,
+         category: Kx,
+         severity: rx,
+         text: vx,
+         files: Bx
```

#### 154. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3148-L3206` → after: `L3367-L3378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3367-L3378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3367-L3378) · [Before (L3148-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3148-L3206)

```diff
-       const Ef = (0, ef.useRef)(null),
-         af = (0, ef.useRef)(null),
-         df = (0, ef.useRef)(null),
-         Df = (0, ef.useRef)(null),
-         zf = (0, ef.useRef)(null),
-         uf = (0, ef.useRef)(null),
-         of = (0, ef.useRef)(new Kb).current,
-         Cf = (0, ef.useRef)(null),
-         wf = (0, ef.useRef)(null),
-         Uf = (0, ef.useRef)(null),
-         Jf = (0, ef.useRef)(!1),
-         Tf = (0, ef.useRef)({
-           clientX: 0,
-           clientY: 0
-         }),
-         {
- ... (43 more removed lines; see GitHub link above)
+       if (!(Hx in zr)) return "invalid";
+       if (!zr[Hx].includes(Kx)) return "badCategory";
+       if (! function(xx, Ex) {
+           return void 0 === Ex || null === Ex ? "bug" !== xx : Nr.includes(Ex)
+         }(Hx, rx)) return "badSeverity";
+       if (vx.length < Ex.minTextLength) return "textTooShort";
+       if (vx.length > Ex.maxTextLength) return "textTooLong";
+       if (Bx.length > Ex.maxFiles) return "tooManyAttachments";
+       for (const ox of Bx) {
+         if (!Ex.contentTypes.includes(ox.type)) return "attachmentTypeNotAllowed";
+         if (ox.size < 1) return "invalid";
+         if (ox.size > Ex.maxFileBytes) return "attachmentTooLarge"
```

#### 155. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3209-L3217` → after: `L3406-L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3406-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3406-L3440) · [Before (L3209-L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3209-L3217)

```diff
-       function hf() {
-         const {
-           innerWidth: ff,
-           innerHeight: tf
-         } = window, If = (0, Ct.R)(jf, ff, tf, (0, Ct.Y)(lf, ff, tf), Qf.current);
-         return {
-           left: If[3],
-           bottom: If[2]
-         }
+     function Vv(xx) {
+       if (!(xx instanceof sx.c)) return {
+         ok: !1,
+         reason: "failed"
+       };
+       if (435 === xx.httpCode) {
+         const Ex = xx.responseBody,
+           Hx = function(xx) {
+             return "string" === typeof xx && Ev.includes(xx)
+           }(null === Ex || void 0 === Ex ? void 0 : Ex.reason) ? Ex.reason : "invalid";
+         return "disabled" === Hx ? (function() {
+           const xx = nv();
+           tv = !0, xx && wv()
+         }(), {
+           ok: !1,
+           reason: Hx
+ ... (19 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3220-L3224` → after: `L3444-L3495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3444-L3495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3444-L3495) · [Before (L3220-L3224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3220-L3224)

```diff
-       function vf() {
-         const {
-           innerWidth: ff,
-           innerHeight: tf
-         } = window, If = hf(), bf = Bf * ff / 100 + If.left, ef = Ef.current.offsetHeight || tf, Lf = ((0, ot.k)(ff, tf) ? jb.l : jb.i) + If.bottom;
+     function Iv(xx) {
+       return (0, Vx.postJsonWithMetricsCookiesAndJsonResponse)(`${HH.clientSideServerUrls.indexUrl}/index/player-report/submit`, xx, {
+         retries: 0
+       })
+     }
+     async function lv(xx) {
+       try {
+         if (!1 === Rv || tv) return {
+           ok: !1,
+           reason: "disabled"
+         };
+         const Hx = {
+             ...xx,
+             text: xx.text.trim(),
+             files: [...xx.files]
+           },
+ ... (36 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3226-L3227` → after: `L3497-L3505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3497-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3497-L3505) · [Before (L3226-L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3226-L3227)

```diff
-           x: Math.min(ff - Rf, Math.max(Rf, bf + jb.n + Af * ff)),
-           y: Math.min(ef - Rf, Math.max(Rf, ef - Lf + Sf * ef))
+           ok: !0,
+           reportId: String(ox.reportId),
+           attachmentsFailed: cx.length,
+           attachmentsRefused: fx
+         }
+       } catch (Hx) {
+         return console.warn("A player report couldn't be sent", Hx instanceof Error ? Hx.name : ""), {
+           ok: !1,
+           reason: "failed"
```

#### 158. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3231-L3233` → after: `L3527-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3527-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3527-L3531) · [Before (L3231-L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3231-L3233)

```diff
-       function Nf(ff) {
-         df.current.style.transform = `translate(${ff.x-Rf}px, ${ff.y-Rf}px)`
-       }
+     function ev() {
+       var xx;
+       const Ex = Vx.userContextManager.peekCurrentUserContextOwner();
+       return null === Ex ? null : null !== (xx = Ex.signedInAccountId()) && void 0 !== xx ? xx : "guest"
+     }
```

#### 159. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3235-L3238` → after: `L3533-L3535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3533-L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3533-L3535) · [Before (L3235-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3235-L3238)

```diff
-       function Gf(ff) {
-         const tf = df.current;
-         tf.classList.add("Resting"), tf.classList.remove("AutorunHome"), tf.classList.toggle("Returning", ff), tf.style.display = "fixed_hidden" === If ? "none" : "block", Nf(vf())
-       }
+     function mv(xx, Ex) {
+       return xx.kind === Ex.kind && xx.categories.bug === Ex.categories.bug && xx.categories.feedback === Ex.categories.feedback && xx.severities.bug === Ex.severities.bug && xx.severities.feedback === Ex.severities.feedback && xx.text === Ex.text && xx.game === Ex.game
+     }
```

#### 160. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3240-L3245` → after: `L3537-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3537-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3537-L3542) · [Before (L3240-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3240-L3245)

```diff
-       function Zf() {
-         var ff;
-         if (null !== (ff = Pf.current) && void 0 !== ff && ff.locked) {
-           const ff = df.current;
-           ff.classList.remove("Resting", "Returning"), ff.classList.add("AutorunHome"), ff.style.display = "block", Nf(vf())
-         } else Gf(!1)
+     function Lv() {
+       const xx = ev();
+       return null !== xx && null !== Mv && xx !== Mv && Wv(), {
+         opened: kv,
+         owner: null !== xx && void 0 !== xx ? xx : Mv,
+         confirmedSends: Jv
```

#### 161. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3247-L3250` → after: `L3544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3544) · [Before (L3247-L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3247-L3250)

```diff
-       const xf = (0, ef.useRef)({
-         rehomeFixed: Zf,
-         release: qf
-       });
+     }
```

#### 162. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3252-L3257` → after: `L3546-L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3546-L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3546-L3555) · [Before (L3252-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3252-L3257)

```diff
-       function Mf() {
-         Kf ? Gf("fixed_shown" === If) : "floating" === If && (df.current.style.display = "none"), tf({
-           x: 0,
-           y: 0
-         })
-       }
+     function Ov(xx, Ex) {
+       kv = function(xx) {
+         let {
+           categories: Ex,
+           text: Hx,
+           game: Kx
+         } = xx;
+         return null === Ex.bug && null === Ex.feedback && "" === Hx && "" === Kx
+       }(xx) ? Uv : xx, Mv = null !== Ex && void 0 !== Ex ? Ex : ev()
+     }
```

#### 163. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3259-L3261` → after: `L3557-L3594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3557-L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3557-L3594) · [Before (L3259-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3259-L3261)

```diff
-       function Wf() {
-         uf.current = null, zf.current = null, df.current.classList.remove("Held"), Df.current.style.transform = "translate(-50%, -50%)"
-       }
+     function Wv() {
+       kv = Uv, Mv = null
+     }
+     const iv = {
+         bug: "feedback:kindBug",
+         feedback: "feedback:kindFeedback"
+       },
+       zv = {
+         performance: "feedback:bugPerformance",
+         connection: "feedback:bugConnection",
+         gameplay: "feedback:bugGameplay",
+         controls: "feedback:bugControls",
+         graphics: "feedback:bugGraphics",
+         ui: "feedback:bugUi",
+         audio: "feedback:bugAudio",
+         account: "feedback:bugAccount",
+ ... (22 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3263-L3270` → after: `L3596-L3598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3596-L3598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3596-L3598) · [Before (L3263-L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3263-L3270)

```diff
-       function qf(ff) {
-         Wf();
-         const If = Pf.current;
-         ff && null !== If && void 0 !== If && If.lift() ? tf({
-           x: 0,
-           y: -If.lockedSpeed
-         }) : (null === If || void 0 === If || If.cancel(), Mf())
-       }
+     function EB(xx) {
+       return xx.contentTypes.some((xx => xx.startsWith("video/")))
+     }
```

#### 165. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3272-L3293` → after: `L3600-L3604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3600-L3604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3600-L3604) · [Before (L3272-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3272-L3293)

```diff
-       function gf(ff) {
-         var tf;
-         if (null === (tf = Pf.current) || void 0 === tf || tf.startTouch(), df.current.classList.add("Held"), "pinned" === If) {
-           const ff = df.current.getBoundingClientRect();
-           zf.current = {
-             x: ff.left + ff.width / 2,
-             y: ff.top + ff.height / 2
-           }
-         } else {
-           zf.current = {
-             x: ff.clientX,
-             y: ff.clientY
-           }, df.current.classList.remove("Resting", "Returning", "AutorunHome"), df.current.style.display = "block";
-           const tf = Ef.current.getBoundingClientRect();
-           Nf({
-             x: ff.clientX - tf.left,
- ... (6 more removed lines; see GitHub link above)
+     function HB(xx) {
+       return {
+         min: String(xx.minTextLength),
+         max: String(xx.maxFiles),
+         size: String(Math.floor(xx.maxFileBytes / xB))
```

#### 166. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3296-L3461` → after: `L3618-L3619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3618-L3619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3618-L3619) · [Before (L3296-L3461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3296-L3461)

```diff
-       function pf(ff) {
-         const If = of.slidFrom(Array.from(ff.touches));
-         If && null === uf.current && (uf.current = If.identifier, gf(If));
-         const ef = Array.from(ff.touches).find((ff => ff.identifier === uf.current));
-         if (null === zf.current || null === uf.current || (0, Dt.D)(ef)) return;
-         const Lf = Pf.current,
-           nf = ef.clientX - zf.current.x,
-           Ef = ef.clientY - zf.current.y,
-           af = Math.hypot(nf, Ef),
-           df = af > 0 ? Math.min(1, Rf / af) : 0,
-           sf = nf * df,
-           Xf = Ef * df,
-           Cf = Math.hypot(sf, Xf) / Rf,
-           wf = bf && Cf > 0 ? bf(Cf) / Cf : 1;
-         Df.current.style.transform = `translate(calc(-50% + ${sf}px), calc(-50% + ${Xf}px))`;
-         const rf = sf / Rf,
- ... (150 more removed lines; see GitHub link above)
+     function rB(xx, Ex) {
+       return "attachmentTypeNotAllowed" !== xx || EB(Ex) ? KB[xx] : "feedback:fileTypeImages"
```

#### 167. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3463` → after: `L3621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3621) · [Before (L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3463)

```diff
-     var Pb = If(944);
+     var vB = Hx(5569);
```

#### 168. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3465-L3487` → after: `L3623-L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3623-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3623-L3629) · [Before (L3465-L3487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3465-L3487)

```diff
-         deadZone: .1,
-         creepEnd: .35,
-         fullSpeedAt: .85,
-         creepMin: .06,
-         creepMax: .22
-       },
-       mb = {
-         short_creep: {
-           ...yb,
-           creepEnd: .25,
-           fullSpeedAt: .75
-         },
-         long_creep: {
-           ...yb,
-           creepEnd: .45,
-           fullSpeedAt: .95
- ... (7 more removed lines; see GitHub link above)
+       png: "image/png",
+       jpg: "image/jpeg",
+       jpeg: "image/jpeg",
+       webp: "image/webp",
+       mp4: "video/mp4",
+       webm: "video/webm"
+     };
```

#### 169. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3490-L3528` → after: `L3632-L3638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3632-L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3632-L3638) · [Before (L3490-L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3490-L3528)

```diff
-       return function(ff, tf) {
-         const {
-           deadZone: If,
-           creepEnd: bf,
-           fullSpeedAt: ef,
-           creepMin: Lf,
-           creepMax: nf
-         } = ff;
-         if (tf < If) return 0;
-         if (tf < bf) {
-           const ff = (tf - If) / (bf - If);
-           return Lf + (nf - Lf) * ff * ff
-         }
-         return tf < ef ? nf + (1 - nf) * (tf - bf) / (ef - bf) : 1
-       }(mb[Pb.d.mobile_walk_curve_v1], ff)
-     }
- ... (23 more removed lines; see GitHub link above)
+       var Ex;
+       const Hx = null === (Ex = /\.([a-z0-9]+)$/i.exec(xx.name)) || void 0 === Ex ? void 0 : Ex[1].toLowerCase(),
+         Kx = "" === xx.type && void 0 !== Hx ? BB[Hx] : void 0;
+       return void 0 === Kx ? xx : new File([xx], xx.name, {
+         type: Kx,
+         lastModified: xx.lastModified
+       })
```

#### 170. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3533` → after: `L3642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3642) · [Before (L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3533)

```diff
-       return null === tf ? null : UI(ff.nativeEvent.changedTouches, tf.id)
+       return xx.contentTypes.some((xx => xx === Ex))
```

#### 171. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3538` → after: `L3647-L3650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3647-L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3647-L3650) · [Before (L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3538)

```diff
-         lockable: tf
+         files: Ex,
+         onChange: Hx,
+         limits: rx,
+         disabled: vx
```

#### 172. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3542-L3652` → after: `L3654-L3662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3654-L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3654-L3662) · [Before (L3542-L3652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3542-L3652)

```diff
-       } = (0, kf.B)(), bf = (0, ef.useRef)(!1);
-       (0, vb.r)(eb.u.Jump, bf);
-       const Lf = (0, ef.useRef)(null),
-         nf = (0, ef.useRef)(null),
-         Ef = (0, ef.useRef)(null),
-         af = (0, ef.useRef)(null),
-         df = (0, ef.useRef)(null),
-         Df = (0, ef.useRef)(null),
-         zf = (0, ef.useRef)(!1),
-         uf = (ff, tf) => {
-           bf.current = ff, (0, Lb.w)(eb.u.Jump, ff, tf)
-         },
-         Xf = function() {
-           let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-             isTrusted: !0,
-             timeStamp: performance.now()
- ... (95 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), cx = (0, Kx.useRef)(null), [px, Px] = (0, Kx.useState)(null), Zx = HB(rx);
+       return (0, hx.jsxs)("div", {
+         className: "PlayerFeedbackAttachments",
+         children: [(0, hx.jsxs)("div", {
+           className: "PlayerFeedbackAttachRow",
+           children: [(0, hx.jsxs)("div", {
+             className: "PlayerFeedbackHint",
+             children: [EB(rx) && Bx("feedback:attachHintClips", Zx), !EB(rx) && Bx("feedback:attachHintImages", Zx)]
+           }), (0, hx.jsx)("input", {
```

#### 173. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3654-L3657` → after: `L3664-L3693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3664-L3693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3664-L3693) · [Before (L3654-L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3654-L3657)

```diff
-             className: "JumpLockTarget",
-             children: [(0, sf.jsx)(mf.b, {
-               name: "lock"
-             }), If("settingsMenu:jumpLock")]
+             type: "file",
+             accept: rx.contentTypes.join(","),
+             multiple: !0,
+             hidden: !0,
+             onChange: xx => {
+               var Kx;
+               const vx = Array.from(null !== (Kx = xx.target.files) && void 0 !== Kx ? Kx : []);
+               xx.target.value = "";
+               const Bx = function(xx, Ex, Hx) {
+                 const Kx = [...xx];
+                 let rx = null;
+                 for (const vx of Ex.map(oB)) {
+                   let xx = null;
+                   fB(Hx, vx.type) ? 0 === vx.size ? xx = "invalid" : vx.size > Hx.maxFileBytes ? xx = "attachmentTooLarge" : Kx.length >= Hx.maxFiles && (xx = "tooManyAttachments") : xx = "attachmentTypeNotAllowed", null === xx ? Kx.push(vx) : rx ??= xx
+                 }
+                 return {
+ ... (14 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3664-L3744` → after: `L3734-L3735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3734-L3735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3734-L3735) · [Before (L3664-L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3664-L3744)

```diff
-     function Mb(ff) {
-       let {
-         hidden: tf
-       } = ff;
-       const {
-         t: If
-       } = (0, kf.B)(), bf = (0, Tf.j)("useInventory"), Lf = (0, ef.useRef)(null), nf = (0, ef.useRef)(null), Ef = (0, ef.useRef)(null), af = () => {
-         var ff;
-         const tf = Ef.current;
-         null !== tf && (Ef.current = null, clearTimeout(tf.timer), tf.ring.cancel(), tf.stopWatching(), null === (ff = Lf.current) || void 0 === ff || ff.classList.remove("DropKeyCharging"))
-       }, df = () => {
-         af(), Lf.current && (0, Jt.g)(Lf.current, !1)
-       }, Df = ff => {
-         null !== Ef.current && Ef.current.pointerId !== ff.pointerId || df()
-       };
-       (0, pf.c)("hotbarSlotRequested", af), (0, pf.c)("hotbarScrolled", af);
- ... (65 more removed lines; see GitHub link above)
+     function TB(xx, Ex) {
+       return xx.attachmentsRefused && Ex > 0 ? "feedback:sentWithoutAttachments" : xx.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : "feedback:sent"
```

#### 175. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3750` → after: `L3740-L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3740-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3740-L3741) · [Before (L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3750)

```diff
-         atHome: tf
+         shown: Ex,
+         onSent: Hx
```

#### 176. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3754-L3807` → after: `L3745-L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3745-L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3745-L3797) · [Before (L3754-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3754-L3807)

```diff
-       } = (0, kf.B)(), bf = (0, Wb.k)((0, Tf.j)("runningSpeed"), (0, Tf.j)("walkingSpeed")), Lf = (0, Cb.s)((0, lb.f)().hudElements, "sprint"), Ef = (0, af.f)(Wb.d, (0, Wb.g)()), df = (0, lt.b)();
-       return (0, ef.useEffect)((() => {
-         bf && !Lf || (0, Wb.i)(!0)
-       }), [bf, Lf]), (0, ef.useEffect)((() => () => {
-         (0, Wb.i)(!0)
-       }), []), !bf || df ? null : (0, sf.jsx)("div", {
-         className: nf()("TouchSprintHit", {
-           AtHome: tf
-         }),
-         role: "switch",
-         "aria-checked": Ef,
-         "aria-label": If("touchKeys:sprint"),
-         [Ob]: "",
-         onClick: () => {
-           (0, Wb.i)(!(0, Wb.g)())
-         },
- ... (38 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), {
+         gameState: vx
+       } = (0, Dx.j)(["gameState"]), Bx = Xv(), [ox] = (0, Kx.useState)(Lv), {
+         opened: cx
+       } = ox, [px, Px] = (0, Kx.useState)(cx.kind), [Zx, jx] = (0, Kx.useState)(cx.categories), [Yx, Sx] = (0, Kx.useState)(cx.severities), [dx, Gx] = (0, Kx.useState)(cx.text), [ux, ax] = (0, Kx.useState)(cx.game), [tx, Ax] = (0, Kx.useState)([]), [bx, nx] = (0, Kx.useState)(!1) … [truncated]
+       Vx.current = Ex;
+       const Ix = (0, Kx.useRef)(!1),
+         lx = (0, Kx.useRef)(cx);
+       lx.current = {
+         kind: px,
+         categories: Zx,
+         severities: Yx,
+         text: dx,
+         game: ux
+       }, (0, Kx.useEffect)((() => () => {
+         gx.current = !1, Ix.current || function(xx, Ex) {
+ ... (37 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3819-L3855` → after: `L3800-L3964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3800-L3964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3800-L3964) · [Before (L3819-L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3819-L3855)

```diff
-         }, this.onEnd = ff => {
-           for (let tf = 0; tf < ff.changedTouches.length; tf++) this.release(ff.changedTouches[tf].identifier)
-         }, this.onVisibilityChange = () => {
-           document.hidden && this.releaseAll()
-         }
-       }
-       start() {
-         const ff = {
-           passive: !0
-         };
-         return document.addEventListener("touchstart", this.onStart, ff), document.addEventListener("touchmove", this.onMove, ff), document.addEventListener("touchend", this.onEnd, ff), document.addEventListener("touchcancel", this.onEnd, ff), document.addEventListener("visibilit … [truncated]
-           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
-         }
-       }
-       releaseMissing(ff) {
-         for (const tf of [...this.followed.keys()]) JI(ff, tf) || this.release(tf)
- ... (21 more removed lines; see GitHub link above)
+           if (!0 === rx.ok) return Jv++, mv(kv, Kx) && Wv(), kH.l.showMessage({
+             translationKey: TB(rx, tx.length)
+           }), void Hx();
+           if (!gx.current || !Vx.current) {
+             const xx = "disabled" === rx.reason ? "feedback:disabled" : function(xx) {
+               const Ex = ev();
+               return mv(kv, xx) && (null === Ex || null === Mv || Ex === Mv)
+             }(Kx) ? "feedback:failedKept" : "feedback:failed";
+             kH.l.showMessage({
+               translationKey: xx
+             })
+           }
+           if (!gx.current) return;
+           const vx = function(xx, Ex) {
+             switch (xx.reason) {
+               case "rateLimited":
+ ... (149 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3858` → after: `L3967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3967) · [Before (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3858)

```diff
-     function Hb(ff, tf, If) {
+     function hB(xx) {
```

#### 179. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3860-L3863` → after: `L3969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3969) · [Before (L3860-L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3860-L3863)

```diff
-         key: bf,
-         x: ef,
-         y: Lf,
-         reach: nf
+         showing: Ex
```

#### 180. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3865-L3878` → after: `L3971-L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3971-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3971-L3989) · [Before (L3865-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3865-L3878)

```diff
-       const Ef = tf - ef,
-         af = If - Lf,
-         df = Math.min(1, nf / (Math.hypot(Ef, af) || 1));
-       bf.style.translate = `${Ef*df}px ${af*df}px`
-     }
-     var fe = If(1799),
-       te = If(1641);
-     const Ie = "threeFingerHintShown",
-       be = {
-         android: "touchHint:threeFingerAndroid",
-         ios: "touchHint:threeFingerIos"
-       };
-     let ee = 0,
-       Le = !1;
+       const [Hx, rx] = (0, Kx.useState)(0);
+       return (0, Kx.useEffect)((() => {
+         Ex && function() {
+           try {
+             Lr = mr()
+           } catch (xx) {
+             Lr = null, console.warn("The player report's viewport wasn't read", xx)
+           }
+         }()
+       }), [Ex]), (0, hx.jsx)("div", {
+         className: "SettingsMenuRightInner",
+         children: (0, hx.jsx)(pB, {
+           shown: Ex,
+           onSent: () => {
+             rx((xx => xx + 1))
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 181. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3881-L3924` → after: `L3992-L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3992-L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3992-L3995) · [Before (L3881-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3881-L3924)

```diff
-       const ff = new Set;
-       let tf = -1 / 0,
-         If = -1 / 0,
-         bf = null,
-         ef = 0;
-       const Lf = () => {
-           ff.clear()
-         },
-         nf = Lf => {
-           if (Lf.touches.length > 0) return;
-           for (let tf = 0; tf < Lf.changedTouches.length; tf++) ff.add(Lf.changedTouches[tf].identifier);
-           const nf = ff.size;
-           if (nf < 3 || !(0, Jb.s)()) return;
-           if (ef = nf, null !== bf) return;
-           const Ef = performance.now(),
-             af = tf >= Ef - 200;
- ... (28 more removed lines; see GitHub link above)
+       const [xx, Ex] = (0, Kx.useState)(Dv);
+       return (0, Kx.useEffect)((() => {
+         const xx = () => {
+           Ex(Dv())
```

#### 182. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3926-L3928` → after: `L3997-L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3997-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L3997-L4001) · [Before (L3926-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3926-L3928)

```diff
-       return document.addEventListener("touchstart", Lf, df), document.addEventListener("touchcancel", nf, df), document.addEventListener("visibilitychange", Ef), window.addEventListener("blur", af), window.addEventListener("resize", Ef), window.addEventListener("orientationchang … [truncated]
-         document.removeEventListener("touchstart", Lf, df), document.removeEventListener("touchcancel", nf, df), document.removeEventListener("visibilitychange", Ef), window.removeEventListener("blur", af), window.removeEventListener("resize", Ef), window.removeEventListener("ori … [truncated]
-       }
+         return xx(), Hx = xx, Qv.add(Hx), () => {
+           Qv.delete(Hx)
+         };
+         var Hx
+       }), []), xx
```

#### 183. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3930-L3935` → after: `L4003-L4006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4003-L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4003-L4006) · [Before (L3930-L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3930-L3935)

```diff
-     const Ee = () => {
-       const ff = (0, Kt.o)(),
-         tf = (0, ft.y)(),
-         If = (0, Mf.i)();
-       return ff || tf || If
-     };
+     const ZB = (0, Kx.lazy)((() => Hx.e(320).then((() => Hx(42609))).then((xx => ({
+         default: xx.BloxdInformation
+       }))))),
+       jB = (0, Kx.lazy)(Qr);
```

#### 184. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3938` → after: `L4009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4009) · [Before (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3938)

```diff
-       (0, nb.m)(ff.x, ff.y), 0 === ff.x && 0 === ff.y || uf.f.Os("stickMoved")
+       return xx ? "general" : "account"
```

#### 185. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3940-L3963` → after: `L4011-L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4011-L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4011-L4097) · [Before (L3940-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3940-L3963)

```diff
-     const de = (0, ef.memo)((function() {
-         const ff = Ee(),
-           tf = (0, lt.b)(),
-           {
-             joystickMode: If,
-             touchSpeedCurve: bf,
-             autorun: Lf
-           } = (0, rf.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
-         return (0, ef.useEffect)((() => ((0, Eb.h)(eb.x.TouchControls, eb.x.TouchControls), () => {
-           (0, Eb.h)(eb.x.TouchControls, 0), (0, nb.m)(0, 0)
-         })), []), (0, ef.useEffect)(ne, []), (0, sf.jsx)("div", {
-           className: nf()("TouchMovementWrapper", {
-             Hidden: ff,
-             UnderInventory: tf
-           }),
-           "data-camera-keeper": "",
- ... (8 more removed lines; see GitHub link above)
+     const SB = new Map,
+       dB = (0, Kx.memo)((function(xx) {
+         let {
+           show: Ex,
+           setBeforeResumeCallback: Hx
+         } = xx;
+         (0, ax.d)();
+         const {
+           gameState: rx,
+           openSettingsCategory: vx
+         } = (0, Dx.j)(["gameState", "openSettingsCategory"]), {
+           userContext: Bx
+         } = (0, dx.c)(), {
+           t: cx
+         } = (0, fx.J)(), px = (0, Sx.e)(), Px = PB(), Zx = (0, ux.l)("minChunkAddDist"), jx = "inGame" === rx, [Qx, nx] = (0, Kx.useState)(YB(jx)), [wx, Fx] = (0, Kx.useState)(null), [qx, Vx] = (0, Kx.useState)([]), Ix = (0, Kx.useRef)(function() {
+           const xx = new Date,
+ ... (71 more added lines; see GitHub link above)
```

#### 186. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3978-L3985` → after: `L4100-L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4100-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4100-L4115) · [Before (L3978-L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3978-L3985)

```diff
-         const Ef = (0, ef.useRef)(null),
-           af = (0, gb.g)(Lf, Ef);
-         return (0, sf.jsxs)("div", {
-           ref: Ef,
-           className: nf()("TouchComponentsButtons", {
-             Hidden: If
-           }),
-           "data-camera-keeper": "",
+         const Mx = (0, Kx.useCallback)((async () => {
+           wx && (await wx(), Fx(null))
+         }), [wx]);
+ 
+         function Jx() {
+           Dx.d.set({
+             openEverythingMenuName: null
+           })
+         }
+         return (0, Kx.useEffect)((() => {
+           Hx((() => Mx))
+         }), [Mx, Hx]), (0, hx.jsxs)("div", {
+           className: "SettingsMenu Menu",
+           style: Ex ? {} : {
+             display: "none"
+           },
```

#### 187. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3987-L3993` → after: `L4117-L4201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4117-L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4117-L4201) · [Before (L3987-L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3987-L3993)

```diff
-             lockable: bf.jumpLock && !If
-           }), (0, sf.jsx)(Te, {
-             hidden: If,
-             actionButtons: Lf,
-             contextSlots: af
-           }), (0, sf.jsx)(se, {}), (0, sf.jsx)(De, {}), (0, sf.jsx)(Mb, {
-             hidden: If
+             columnRef: yx,
+             shown: Ex,
+             items: kx.map((xx => {
+               const Ex = br.e[xx].icon;
+               return {
+                 id: xx,
+                 faIcon: "string" === typeof Ex ? Ex : void 0,
+                 iconElement: "string" === typeof Ex ? void 0 : (0, hx.jsx)(Ex, {}),
+                 title: cx(br.e[xx].displayName),
+                 redDot: !1
+               }
+             })),
+             selectedItemId: Qx,
+             onClick: xx => {
+               !async function(xx) {
+                 await Mx(), nx(xx), SB.set(jx, xx)
+ ... (69 more added lines; see GitHub link above)
```

#### 188. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L3998-L4013` → after: `L4211-L4266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4211-L4266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4211-L4266) · [Before (L3998-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L3998-L4013)

```diff
-     function se() {
-       const ff = (0, Tf.j)("canCrouch"),
-         tf = (0, pf.i)("crouching"),
-         {
-           keyRef: If,
-           handlers: bf
-         } = (0, vb.o)(eb.u.Crouch, !1 !== ff);
-       return !1 === ff ? null : (0, sf.jsx)(vb.d, {
-         ref: If,
-         slot: vb.f.Crouch,
-         className: "CrouchKey",
-         lit: tf,
-         ...bf,
-         children: (0, sf.jsx)(mf.b, {
-           name: "arrow-down-to-line"
-         })
+     function AB(xx) {
+       var Ex, Hx, rx;
+       let {
+         show: vx
+       } = xx;
+       const {
+         userContext: Bx
+       } = (0, dx.c)(), ox = (0, ZE.usePurchasesAllowed)(), fx = (0, Kx.useRef)(null);
+       var cx, Tx;
+       Bx !== Vx.NULL_USER_CONTEXT && (null === (Ex = fx.current) || void 0 === Ex ? void 0 : Ex.whamm) !== Bx.whamm && (fx.current = {
+         whamm: Bx.whamm,
+         mountKey: (null !== (cx = null === (Tx = fx.current) || void 0 === Tx ? void 0 : Tx.mountKey) && void 0 !== cx ? cx : -1) + 1
+       });
+       const [px, Px] = (0, Kx.useState)("characters"), [Zx, jx] = (0, Kx.useState)({
+         tab: "characters",
+         seq: 0
+ ... (40 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4017` → after: `L4281-L4285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4281-L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4281-L4285) · [Before (L4017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4017)

```diff
-     function De() {
+     function lB(xx) {
+       let {
+         item: Ex,
+         size: Hx
+       } = xx;
```

#### 190. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4019-L4032` → after: `L4287-L4315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4287-L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4287-L4315) · [Before (L4019-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4019-L4032)

```diff
-         t: ff
-       } = (0, kf.B)(), tf = (0, Tf.j)("canUseZoomKey"), {
-         keyRef: If,
-         handlers: bf
-       } = (0, vb.o)(eb.u.Zoom, !1 !== tf);
-       return !1 === tf ? null : (0, sf.jsx)(vb.d, {
-         ref: If,
-         slot: vb.f.Zoom,
-         className: "ZoomKey",
-         role: "img",
-         "aria-label": ff("touchKeys:zoom"),
-         ...bf,
-         children: (0, sf.jsx)(mf.b, {
-           name: "magnifying-glass-plus"
+         image: Kx,
+         schematicId: rx,
+         imageColour: vx
+       } = Ex;
+       if (rx) return (0, hx.jsx)("div", {
+         className: "ShopSchematic",
+         style: Hx && {
+           width: `${Hx.width}rem`,
+           height: `${Hx.height}rem`
+         },
+         children: (0, hx.jsx)(IB.c, {
+           game: {
+             schematicId: rx
+           }
+         })
+       });
+ ... (13 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4055-L4066` → after: `L4335-L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4335-L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4335-L4377) · [Before (L4055-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4055-L4066)

```diff
-     function Ue(ff, tf, If, bf) {
-       return {
-         id: JSON.stringify(tf),
-         render: ef => (0, sf.jsx)(Oe, {
-           code: ff,
-           slot: ef,
-           icon: tf,
-           label: bf,
-           hidden: If
-         })
-       }
-     }
+     function yB(xx) {
+       let {
+         image: Ex,
+         width: Hx
+       } = xx;
+       const {
+         gameNameWithVariation: Kx
+       } = (0, RH.m)("connectedGame"), rx = Ex.endsWith(".jpg");
+       return (0, hx.jsx)("img", {
+         className: Bx()({
+           ShopPixelImage: !rx
+         }),
+         style: void 0 === Hx ? void 0 : {
+           width: `${rx?1.6*Hx:Hx}rem`,
+           height: "auto",
+           fontSize: "1.25rem"
+ ... (27 more added lines; see GitHub link above)
```

#### 192. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4068-L4076` → after: `L4379-L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4379-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4379-L4388) · [Before (L4068-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4068-L4076)

```diff
-     function Je(ff, tf) {
-       return {
-         id: "fly",
-         render: If => (0, sf.jsx)(re, {
-           slot: If,
-           flying: ff,
-           label: tf
-         })
-       }
+     function iB(xx) {
+       for (const {
+           threshold: Ex,
+           suffix: Hx
+         }
+         of WB)
+         if (xx >= Ex) {
+           const Kx = xx / Ex;
+           return Kx >= 100 ? `${Math.floor(Kx)}${Hx}` : Kx >= 10 ? `${Kx.toFixed(1).replace(/\.0$/,"")}${Hx}` : `${Kx.toFixed(2).replace(/\.?0+$/,"")}${Hx}`
+         } return String(xx)
```

#### 193. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4081-L4083` → after: `L4414-L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4414-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4414-L4416) · [Before (L4081-L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4081-L4083)

```diff
-         slot: tf,
-         flying: If,
-         label: bf
+         amount: Ex,
+         exact: Hx = !1,
+         className: Kx
```

#### 194. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4085-L4095` → after: `L4418-L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4418-L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4418-L4426) · [Before (L4085-L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4085-L4095)

```diff
-       return (0, sf.jsx)(vb.d, {
-         slot: tf,
-         className: "FlyKey",
-         lit: If,
-         label: bf,
-         ...(0, vb.k)(((ff, tf) => {
-           (0, Lb.w)(eb.u.Fly, ff, tf)
-         })),
-         children: (0, sf.jsx)(mf.b, {
-           name: "feather-pointed"
-         })
+       return (0, hx.jsxs)("span", {
+         className: Bx()("SmpGold", Kx),
+         children: [(0, hx.jsx)("span", {
+           className: "SmpCoin",
+           children: (0, hx.jsx)(VB.e, {
+             itemName: "Gold Coin",
+             amount: 0
+           })
+         }), Hx ? Ex.toLocaleString("en-US") : iB(Ex)]
```

#### 195. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4102-L4104` → after: `L4432-L4433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4432-L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4432-L4433) · [Before (L4102-L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4102-L4104)

```diff
-         hidden: ef,
-         actionButtons: Lf,
-         contextSlots: nf
+         count: Ex = 5,
+         grid: Hx = !1
```

#### 196. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4106-L4145` → after: `L4435-L4448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4435-L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4435-L4448) · [Before (L4106-L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4106-L4145)

```diff
-       const {
-         t: Ef
-       } = (0, kf.B)(), {
-         gun: af,
-         aimable: df,
-         chargeName: Df
-       } = (0, pf.i)("heldItemAim"), zf = (0, pf.i)("gliderBoostFuel"), {
-         canFly: uf,
-         flying: Xf
-       } = (0, pf.i)("flight"), of = (0, Tf.j)("touchscreenActionButton"), Cf = (0, Cb.s)((0, lb.f)().hudElements, "extra"), wf = af ? ze : of, Uf = df ? {
-         icon: ue,
-         label: Ef("touchKeys:aim")
-       } : null, Jf = null !== Df ? {
-         icon: [{
-           icon: Df
-         }]
- ... (24 more removed lines; see GitHub link above)
+       return (0, hx.jsx)("div", {
+         className: Hx ? "SmpCardGrid" : "SmpList",
+         "aria-hidden": "true",
+         children: Array.from({
+           length: Ex
+         }, ((xx, Ex) => (0, hx.jsxs)("div", {
+           className: Bx()(Hx ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
+           children: [(0, hx.jsx)("div", {
+             className: Bx()("SmpSlot", Hx ? "SmpSlot-big" : "SmpSlot-normal")
+           }), (0, hx.jsxs)("div", {
+             className: "SmpRowText",
+             children: [(0, hx.jsx)("b", {}), (0, hx.jsx)("small", {})]
+           }), (0, hx.jsx)("div", {
+             className: "SmpSkeletonButton"
```

#### 197. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4147-L4156` → after: `L4450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4450) · [Before (L4147-L4156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4147-L4156)

```diff
-         }), (0, vb.i)(lf, nf), zf > 0 && (0, sf.jsx)(Oe, {
-           code: nb.e.Boost,
-           slot: vb.f.Context,
-           className: "BoostKey",
-           icon: we,
-           label: Ef("touchKeys:boost", {
-             fuel: zf > 99 ? "99+" : zf
-           }),
-           hidden: ef
-         })]
+         }, Ex)))
```

#### 198. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4162-L4168` → after: `L4456-L4457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4456-L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4456-L4457) · [Before (L4162-L4168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4162-L4168)

```diff
-         code: tf,
-         slot: If,
-         icon: bf,
-         label: ef,
-         name: Lf,
-         hidden: Ef,
-         className: af
+         title: Ex,
+         children: Hx
```

#### 199. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4170-L4181` → after: `L4459-L4467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4459-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4459-L4467) · [Before (L4170-L4181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4170-L4181)

```diff
-       const Df = (0, vb.s)(tf, Ef);
-       return (0, sf.jsx)(vb.d, {
-         ref: Df,
-         slot: If,
-         className: nf()("TouchActionKey", af),
-         canvasZone: !0,
-         label: ef,
-         role: void 0 !== Lf ? "img" : void 0,
-         "aria-label": Lf,
-         children: (0, sf.jsx)(df.d, {
-           text: bf
-         })
+       return (0, hx.jsxs)(WE.b, {
+         level: 2,
+         surface: "raised",
+         className: "SmpEmpty",
+         children: [(0, hx.jsx)("b", {
+           children: Ex
+         }), Hx && (0, hx.jsx)("small", {
+           children: Hx
+         })]
```

#### 200. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4191-L4214` → after: `L4472-L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4472-L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4472-L4482) · [Before (L4191-L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4191-L4214)

```diff
-       return "string" === typeof ff ? ff : "str" in ff && "string" === typeof ff.str ? ff.str : null
-     }
- 
-     function Ae(ff) {
-       let tf = null,
-         If = !1;
-       for (let Lf = 0; Lf < ff.length; Lf++) {
-         const nf = Ye(ff[Lf]);
-         if (null === nf) continue;
-         const Ef = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(nf);
-         if (null !== tf || null === Ef && /\d/.test(nf)) return null;
-         if (null !== Ef && (If || Ef[1].includes("+"))) {
-           var bf, ef;
-           const ff = null !== (bf = null === (ef = Ef[3]) || void 0 === ef ? void 0 : ef.length) && void 0 !== bf ? bf : 0;
-           tf = {
-             part: Lf,
- ... (8 more removed lines; see GitHub link above)
+       let {
+         entry: Ex
+       } = xx;
+       return (0, hx.jsx)(xo, {
+         title: (0, hx.jsx)(UB.c, {
+           text: Ex.item.customTitle
+         }),
+         children: (0, hx.jsx)(UB.c, {
+           text: Ex.item.description
+         })
+       })
```

#### 201. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4218` → after: `L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4486) · [Before (L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4218)

```diff
-       return "string" === typeof ff ? "" : {
+       return (0, hx.jsx)(yv.d, {
```

#### 202. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4220-L4221` → after: `L4488-L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4488-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4488-L4490) · [Before (L4220-L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4220-L4221)

```diff
-         str: ""
-       }
+         className: Bx()("SmpChoice", xx.className),
+         reselectable: !0
+       })
```

#### 203. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4224-L4237` → after: `L4493-L4497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4493-L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4493-L4497) · [Before (L4224-L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4224-L4237)

```diff
-     function Ve(ff, tf) {
-       const If = Ae(ff),
-         bf = Ae(tf);
-       if (null === If || null === bf || ff.length !== tf.length || If.part !== bf.part || If.before !== bf.before) return null;
-       if (!ff.every(((ff, bf) => bf === If.part ? Qe()(Se(ff), Se(tf[bf])) : Qe()(ff, tf[bf])))) return null;
-       const ef = Math.max(If.decimals, bf.decimals);
-       if (ef > 20) return null;
-       const Lf = (If.amount + bf.amount).toFixed(ef);
-       if (Number(Lf) > Number.MAX_SAFE_INTEGER) return null;
-       const nf = `${If.before}${0===ef?Lf:Lf.replace(/\.?0+$/,"")} XP`;
-       return ff.map(((ff, tf) => tf !== If.part ? ff : "string" === typeof ff ? nf : {
-         ...ff,
-         str: nf
-       }))
+     function Ko() {
+       return (0, hx.jsx)("span", {
+         className: "SmpLoader",
+         children: (0, hx.jsx)(nx.d, {})
+       })
```

#### 204. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4241-L4261` → after: `L4501-L4523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4501-L4523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4501-L4523) · [Before (L4241-L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4241-L4261)

```diff
-       return null !== Ae(ff)
-     }
-     const Re = (0, ef.memo)((function() {
-       (0, Qf.b)();
-       const ff = (0, ef.useRef)([]),
-         tf = (0, Nf.e)(),
-         If = (0, ef.useRef)(0),
-         bf = (0, ef.useRef)(0),
-         Lf = (0, ef.useRef)([]),
-         nf = (0, ef.useRef)(null);
- 
-       function Ef(tf) {
-         ff.current = ff.current.filter((ff => ff.id !== tf))
-       }
- 
-       function Df(If, bf, ef, Lf, nf) {
- ... (5 more removed lines; see GitHub link above)
+       let {
+         value: Ex,
+         onChange: Hx,
+         min: rx = 1,
+         max: vx,
+         step: Bx = 1,
+         label: ox
+       } = xx;
+       const fx = (0, Kx.useRef)(null),
+         cx = (0, Kx.useRef)(Ex);
+       cx.current = Ex;
+       const [Tx, px] = (0, Kx.useState)(null), Px = xx => Math.max(rx, Math.min(vx, Math.floor(xx))), Zx = xx => {
+         const Ex = cx.current,
+           Kx = "function" === typeof Bx ? Bx(Ex, xx) : Bx,
+           rx = Px(Ex + Kx * xx);
+         cx.current = rx, Hx(rx)
+ ... (7 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4263-L4303` → after: `L4525-L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4525-L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4525-L4532) · [Before (L4263-L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4263-L4303)

```diff
-             Ef(af), tf()
-           }), Lf);
-         Xf.gameBridge.send("recordFlyingMiddleText", {
-           content: If,
-           Wt: bf,
-           angle: ef,
-           gt: Lf
-         }), ff.current.push({
-           id: af,
-           content: If,
-           Wt: bf,
-           gt: Lf,
-           removeTimeout: df,
-           angle: ef,
-           isMessage: nf
-         }), tf()
- ... (25 more removed lines; see GitHub link above)
+             xx = setInterval((() => {
+               Zx(Tx);
+               const xx = cx.current;
+               (Tx > 0 ? xx >= vx : xx <= rx) && Ex()
+             }), 70)
+           }), 380);
+         return window.addEventListener("pointerup", Ex), window.addEventListener("pointercancel", Ex), window.addEventListener("blur", Ex), () => {
+           clearTimeout(Hx), clearInterval(xx), window.removeEventListener("pointerup", Ex), window.removeEventListener("pointercancel", Ex), window.removeEventListener("blur", Ex)
```

#### 206. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4305-L4309` → after: `L4534-L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4534-L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4534-L4539) · [Before (L4305-L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4305-L4309)

```diff
-         af || Lf.current.push({
-           content: tf,
-           Wt: ef,
-           gt: Ef
-         });
+       }), [Tx]), (0, Kx.useEffect)((() => {
+         const xx = fx.current;
+         xx && document.activeElement !== xx && xx.value !== String(Ex) && (xx.value = String(Ex))
+       }), [Ex]), (0, Kx.useEffect)((() => {
+         const xx = fx.current;
+         if (!xx) return;
```

#### 207. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4311-L4330` → after: `L4541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4541) · [Before (L4311-L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4311-L4330)

```diff
-           const {
-             content: ff,
-             Wt: tf,
-             gt: ef
-           } = Lf.current.shift(), nf = function(ff) {
-             const tf = -Math.PI / 4,
-               If = Math.PI / 4,
-               bf = If - tf,
-               ef = (1 + Math.sqrt(5)) / 2,
-               Lf = 2 * Math.PI / (ef * ef);
-             let nf = ff + Lf;
-             for (; nf > If;) nf -= bf;
-             for (; nf < tf;) nf += bf;
-             const Ef = Math.PI / 6;
-             if (Math.abs(nf - ff) < Ef) {
-               nf = ff + (Math.sign(nf - ff) || 1) * Ef, nf > If && (nf = ff - Ef), nf < tf && (nf = ff + Ef)
- ... (4 more removed lines; see GitHub link above)
+           xx.value = String(cx.current)
```

#### 208. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4332-L4336` → after: `L4543-L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4543-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4543-L4544) · [Before (L4332-L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4332-L4336)

```diff
-         if (!nf.current) {
-           const ff = () => {
-             Lf.current.length > 0 && df(), 0 === Lf.current.length && (clearInterval(nf.current), nf.current = null)
-           };
-           nf.current = setInterval(ff, 200), If.current + 200 < Date.now() && ff()
+         return xx.addEventListener("blur", Ex), () => {
+           xx.removeEventListener("blur", Ex)
```

#### 209. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4338-L4380` → after: `L4546-L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4546-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4546-L4576) · [Before (L4338-L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4338-L4380)

```diff
-         for (; Lf.current.length > 4;) df()
-       })), (0, af.e)("forceFlyingMiddleMessage", (ff => {
-         let {
-           content: tf,
-           Wt: If,
-           angle: bf,
-           gt: ef
-         } = ff;
-         Df(tf, If, bf, ef, !0)
-       })), (0, ef.useEffect)((() => () => {
-         clearInterval(nf.current), nf.current = null;
-         for (const tf of ff.current) clearTimeout(tf.removeTimeout)
-       }), []), (0, le.d)(ff.current.some((ff => ff.isMessage))), (0, sf.jsx)("div", {
-         className: "FlyingMiddleTextWrapper",
-         children: ff.current.map((ff => {
-           const {
- ... (27 more removed lines; see GitHub link above)
+       }), []);
+       const jx = xx => (0, hx.jsx)("button", {
+         type: "button",
+         className: "SmpStepButton",
+         "aria-label": `${xx>0?"More":"Less"} ${ox}`,
+         disabled: xx > 0 ? Ex >= vx : Ex <= rx,
+         onPointerDown: Ex => {
+           0 === Ex.button && (Zx(xx), px(xx))
+         },
+         onKeyDown: Ex => {
+           "Enter" !== Ex.key && " " !== Ex.key || Zx(xx)
+         },
+         onContextMenu: xx => {
+           xx.preventDefault()
+         },
+         children: xx > 0 ? "+" : "\u2212"
+ ... (15 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4382` → after: `L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4578) · [Before (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4382)

```diff
-     }));
+     }
```

#### 211. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4385-L4408` → after: `L4581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4581) · [Before (L4385-L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4385-L4408)

```diff
-       let {
-         children: tf,
-         className: If,
-         classNames: bf,
-         timeout: Lf,
-         enterActiveStyle: nf
-       } = ff;
-       const [Ef, af] = (0, ef.useState)(!1), [df, Df] = (0, ef.useState)(!1), zf = (0, ef.useRef)(null);
-       return (0, ef.useEffect)((() => {
-         af(!0)
-       }), []), (0, sf.jsx)(ke.e, {
-         className: If,
-         classNames: bf || If,
-         in: Ef,
-         timeout: Lf,
-         nodeRef: zf,
- ... (8 more removed lines; see GitHub link above)
+       return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, xx))) - 1))
```

#### 212. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4410` → after: `L4583-L4588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4583-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4583-L4588) · [Before (L4410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4410)

```diff
-     var ye = If(40495);
+     var Bo = Hx(37493),
+       oo = Hx(759);
+     const fo = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
+     oo.q, Ox.Uc.length;
+     new Map;
+     var co = Hx(5728);
```

#### 213. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4412-L4430` → after: `L4590-L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4590-L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4590-L4592) · [Before (L4412-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4412-L4430)

```diff
-     function me() {
-       const ff = (0, pf.i)("health");
-       return (0, sf.jsxs)("div", {
-         className: "BottomScreenStatBarList",
-         children: [(0, sf.jsx)(ye.e, {
-           placement: "statBars"
-         }), (0, sf.jsx)(he, {
-           actualValue: ff.shield,
-           maxValue: ff.maxShield,
-           hideAtValue: 0,
-           icon: "shield",
-           className: "ShieldBar"
-         }), (0, sf.jsx)(he, {
-           actualValue: ff.health,
-           maxValue: ff.maxHealth,
-           icon: "heart",
- ... (3 more removed lines; see GitHub link above)
+     function To(xx, Ex) {
+       var Hx;
+       return Ex && (null === (Hx = xx[Ex]) || void 0 === Hx ? void 0 : Hx.smp) || null
```

#### 214. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4433-L4456` → after: `L4595-L4603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4595-L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4595-L4603) · [Before (L4433-L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4433-L4456)

```diff
-     function he(ff) {
-       let {
-         actualValue: tf,
-         maxValue: If,
-         hideAtValue: bf,
-         icon: ef,
-         className: Lf
-       } = ff;
-       return (0, Qf.c)(), null === tf || null === If || tf === bf || If === bf ? null : (0, sf.jsx)("div", {
-         className: "BottomScreenStatBarWrapper",
-         children: (0, sf.jsxs)("div", {
-           className: "BottomScreenStatBarBackground",
-           children: [(0, sf.jsx)("div", {
-             className: `BottomScreenStatBar ${Lf}`,
-             style: {
-               transform: `scaleX(${Math.max(tf/If,0)})`,
- ... (8 more removed lines; see GitHub link above)
+     function po(xx, Ex) {
+       const Hx = [];
+       for (const rx of (0, OB.n)(xx)) {
+         var Kx;
+         const vx = xx[rx];
+         (null === (Kx = vx.smp) || void 0 === Kx ? void 0 : Kx.kind) === Ex && Hx.push({
+           key: rx,
+           item: vx,
+           meta: vx.smp
```

#### 215. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4458` → after: `L4605-L4606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4605-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4605-L4606) · [Before (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4458)

```diff
-       })
+       }
+       return Hx
```

#### 216. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4475-L4479` → after: `L4610-L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4610-L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4610-L4611) · [Before (L4475-L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4475-L4479)

```diff
-       let {
-         shownName: If,
-         lifeformType: bf
-       } = ff;
-       return null !== If ? If : null !== bf ? tf(`lifeform:${(0,Wf.Md)(bf)}`) : null
+       var Hx;
+       return null !== (Hx = po(xx, Ex)[0]) && void 0 !== Hx ? Hx : null
```

#### 217. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4481-L4487` → after: `L4613-L4626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4613-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4613-L4626) · [Before (L4481-L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4481-L4487)

```diff
-     var tL = If(4806),
-       IL = If(4820),
-       bL = If(5928),
-       eL = If(4667),
-       LL = If(4678),
-       nL = If(37508),
-       EL = If(4633);
+     const Po = "50% 0% 50% 0%",
+       Zo = [{
+         divisor: 864e5,
+         suffix: "d"
+       }, {
+         divisor: 36e5,
+         suffix: "h"
+       }, {
+         divisor: 6e4,
+         suffix: "m"
+       }, {
+         divisor: 1e3,
+         suffix: "s"
+       }];
```

#### 218. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4490-L4546` → after: `L4629-L4636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4629-L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4629-L4636) · [Before (L4490-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4490-L4546)

```diff
-       let {
-         config: tf,
-         track: If,
-         xp: bf,
-         tileState: ef
-       } = ff;
-       const {
-         t: Lf
-       } = (0, kf.B)(), Ef = (0, Uf.c)().userContext.getOwnedCosmeticPacks(), af = (0, eL.j)(tf, bf), df = (0, eL.m)(tf, bf), Df = af < tf.tierCount ? af + 1 : null, zf = Math.min(4, tf.tierCount), uf = Math.max(1, Math.min(af - 1, tf.tierCount - zf + 1)), Xf = null !== Df ? Df -  … [truncated]
-         "--road-cols": zf,
-         "--road-fill": Xf,
-         "--road-chip": of
-       }, rf = [];
-       for (let nf = 0; nf < zf; nf++) rf.push(uf + nf);
-       return (0, sf.jsxs)("div", {
-         className: "SeasonPassRoad",
- ... (41 more removed lines; see GitHub link above)
+       const Ex = xx - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
+       for (const {
+           divisor: Hx,
+           suffix: Kx
+         }
+         of Zo)
+         if (Ex >= Hx) return `${Math.floor(Ex/Hx)}${Kx}`;
+       return "<1s"
```

#### 219. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4585-L4603` → after: `L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4689) · [Before (L4585-L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4585-L4603)

```diff
-       let {
-         config: If,
-         view: bf,
-         xp: ef
-       } = ff;
-       const Lf = null !== bf && void 0 !== bf && bf.state.hasHyperRank ? "hyper" : "free",
-         nf = bf ? {
-           ...bf.state,
-           xp: Math.max(ef, bf.state.xp)
-         } : null;
-       return (0, sf.jsx)(aL, {
-         config: If,
-         track: Lf,
-         xp: null !== (tf = null === nf || void 0 === nf ? void 0 : nf.xp) && void 0 !== tf ? tf : ef,
-         tileState: ff => nf ? (0, tL.l)(If, nf, {
-           tier: ff,
- ... (3 more removed lines; see GitHub link above)
+       return null !== (Hx = null === xx || void 0 === xx ? void 0 : xx[Ex]) && void 0 !== Hx ? Hx : Ex
```

#### 220. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4605-L4608` → after: `L4691-L4705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4691-L4705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4691-L4705) · [Before (L4605-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4605-L4608)

```diff
-     var DL = If(5737),
-       zL = If(5744),
-       uL = If(5307),
-       XL = If(5980);
+ 
+     function ao(xx, Ex) {
+       const Hx = xx.userInput;
+       return void 0 !== Ex && "dropdown" === (null === Hx || void 0 === Hx ? void 0 : Hx.type) && Hx.dropdownOptions.map(XB.f).includes(Ex) ? Ex : function(xx) {
+         const Ex = xx.userInput;
+         if ("dropdown" !== (null === Ex || void 0 === Ex ? void 0 : Ex.type) || 0 === Ex.dropdownOptions.length) return null;
+         const Hx = Ex.dropdownOptions.map(XB.f);
+         return Ex.initialValue && Hx.includes(Ex.initialValue) ? Ex.initialValue : Hx[Hx.length - 1]
+       }(xx)
+     }
+ 
+     function Ro(xx) {
+       return void 0 === xx ? "" : JSON.stringify(xx)
+     }
+     const to = (0, Kx.createContext)(null);
```

#### 221. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4611-L4614` → after: `L4708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4708) · [Before (L4611-L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4611-L4614)

```diff
-       const {
-         isUiHiddenByPostMatch: ff
-       } = (0, rf.m)(["isUiHiddenByPostMatch"]), tf = !0 === (0, XL.l)();
-       return ff && tf && (0, uL.j)()
+       return (0, Kx.useContext)(to)
```

#### 222. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4616-L4739` → after: `L4710-L4722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4710-L4722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4710-L4722) · [Before (L4616-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4616-L4739)

```diff
-     var CL = If(40497);
-     const wL = {
-         FallDamage: "respawnPage:diedFallDamage",
-         VoidJump: "respawnPage:diedVoid",
-         Lava: "respawnPage:diedLava",
-         "Toxic Waste": "respawnPage:diedToxicWaste",
-         "Poison Potion": "respawnPage:diedPoisoned",
-         "Rotten Brain": "respawnPage:diedPoisoned"
-       },
-       UL = (0, ef.memo)((function() {
-         var ff, tf;
-         const If = (0, Qf.b)(),
-           bf = (0, of.useNavigatePreserveSearch)(),
-           {
-             t: Lf
-           } = (0, kf.B)(),
- ... (108 more removed lines; see GitHub link above)
+     var bo = Hx(5074);
+     const Qo = (0, Kx.memo)((function(xx) {
+         let {
+           name: Ex,
+           label: Hx,
+           onPick: Kx
+         } = xx;
+         return (0, hx.jsxs)("button", {
+           type: "button",
+           className: "SmpCatalogueTile",
+           title: Hx,
+           onClick: () => {
+             Kx(Ex)
```

#### 223. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4741-L4758` → after: `L4724-L4744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4724-L4744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4724-L4744) · [Before (L4741-L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4741-L4758)

```diff
-           It = (0, ef.useMemo)((() => {
-             var ff;
-             return null === (ff = (0, pe.p)(Sf)) || void 0 === ff ? void 0 : ff.otherGameLinksOnRespawnPage
-           }), [Sf]),
-           bt = 0 === Vf.current,
-           et = (null === wf || void 0 === wf ? void 0 : wf.deathCount) === hf.current ? wf.text : null,
-           Lt = oL(),
-           nt = !1 === (0, XL.l)(),
-           Et = null === (0, Tf.j)("postMatchReport"),
-           [dt, ct] = (0, ef.useState)(!1),
-           [st, Dt] = (0, ef.useState)(Lt);
-         st !== Lt ? (Dt(Lt), ct(!Lt && Et)) : dt && Df && ct(!1), (0, ef.useEffect)((() => {
-           if (!dt) return;
-           const ff = setTimeout((() => {
-             ct(!1)
-           }), 3e3);
- ... (2 more removed lines; see GitHub link above)
+           children: [(0, hx.jsx)(NB, {
+             item: Ex,
+             size: "big"
+           }), (0, hx.jsx)("span", {
+             children: Hx
+           })]
+         })
+       })),
+       no = (0, Kx.memo)((function(xx) {
+         let {
+           items: Ex,
+           query: Hx,
+           onPick: rx
+         } = xx;
+         const {
+           t: vx
+ ... (5 more added lines; see GitHub link above)
```

#### 224. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4760-L4766` → after: `L4746-L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4746-L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4746-L4753) · [Before (L4760-L4766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4760-L4766)

```diff
-         }), [dt]);
-         const zt = Lt || dt && !Df,
-           ut = (Df && uf || zt) && !Ef,
-           Xt = df && Ff && null !== (ff = null === (tf = (0, Rt.d)()) || void 0 === tf ? void 0 : tf.getBoundButton("menuConfirm")) && void 0 !== ff ? ff : null,
-           ot = ff => bt ? ff : Lf("respawnPage:actionInSeconds", {
-             action: ff,
-             seconds: Vf.current
+           return [...fo, "other"].filter((xx => Ex.has(xx))).map((xx => ({
+             category: xx,
+             items: Ex.get(xx)
+           })))
+         }(Ex)), [Ex]), Tx = (0, Kx.useMemo)((() => Go(Ex, Hx).slice(0, 60)), [Ex, Hx]);
+         return Hx.trim() ? 0 === Tx.length ? (0, hx.jsx)(xo, {
+           title: vx("smpShop:noItemsFound", {
+             query: Hx.trim()
```

#### 225. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4768-L4922` → after: `L4755-L4784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4755-L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4755-L4784) · [Before (L4768-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4768-L4922)

```diff
-           Ct = (0, sf.jsxs)(sf.Fragment, {
-             children: [null === Xt && (jf.current ? Lf("respawnPage:pressAnywhereToContinue") : bt ? Lf("respawnPage:respawning") : ot(Lf("general:respawn"))), null !== Xt && (0, sf.jsx)(DL.d, {
-               text: Lf("controller:screensPressToContinue", {
-                 button: DL.h
-               }),
-               glyph: Xt,
-               className: "AutoRespawnContinueGlyph"
-             })]
-           });
-         return (0, sf.jsx)(ve.c, {
-           showing: Df,
-           globallyUniqueKey: "RespawnComponent",
-           alwaysMountChildren: !0,
-           children: (0, sf.jsx)(Me.e, {
-             show: Df || zt,
-             className: nf()({
- ... (139 more removed lines; see GitHub link above)
+           children: vx("smpShop:tryShorterName")
+         }) : (0, hx.jsx)(bo.d, {
+           lazyLoadedClassName: "SmpCatalogueGrid",
+           observerRoot: "SmpBody",
+           rootMargin: Po,
+           observerUpdateDeps: [Hx],
+           children: Tx.map((xx => (0, hx.jsx)(Qo, {
+             name: xx.name,
+             label: xx.label,
+             onPick: rx
+           }, xx.name)))
+         }) : (0, hx.jsx)(hx.Fragment, {
+           children: cx.map((xx => {
+             let {
+               category: Ex,
+               items: Hx
+ ... (14 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4926-L4929` → after: `L4798-L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4798-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4798-L4800) · [Before (L4926-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4926-L4929)

```diff
-             })
-           })
-         });
-         var wt
+             }, Ex)
+           }))
+         })
```

#### 227. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4936` → after: `L4889-L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4889-L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4889-L4912) · [Before (L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4936)

```diff
-       return (0, pf.g)("connectedGame", (ff => ff.replay)) ? null : (0, ef.createElement)(ef.Fragment, null, tf)
+       const {
+         t: Kx
+       } = (0, fx.J)(), rx = Ao();
+       return (0, hx.jsxs)("div", {
+         className: "SmpTopBar",
+         children: [(0, hx.jsx)("div", {
+           className: "SmpSearch",
+           children: (0, hx.jsx)(Qx.b, {
+             className: "SmpSearchInput",
+             placeholderText: Kx("smpShop:searchPlaceholder"),
+             defaultValue: Ex.query,
+             onValueChange: xx => {
+               Ex.setQuery(xx), Ex.searched && xx.trim() && Ex.searchFor(null)
+             },
+             blurOnEnter: !0,
+             onEnter: () => {
+ ... (8 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4948` → after: `L4917-L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4917-L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4917-L4919) · [Before (L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4948)

```diff
-         view: tf
+         browser: Ex,
+         recentLabel: Hx,
+         children: Kx
```

#### 229. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4950-L5042` → after: `L4921-L4937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4921-L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4921-L4937) · [Before (L4950-L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L4950-L5042)

```diff
-       const If = (0, pf.i)("players"),
-         bf = tf.advanced,
-         [Lf, Ef] = (0, ef.useState)((() => new Set)),
-         af = tf.groups.flatMap((ff => ff.rows)),
-         Df = (0, ef.useRef)(null),
-         {
-           after: zf
-         } = (0, BL.i)(Df, "x");
-       return (0, sf.jsx)("div", {
-         ref: Df,
-         className: nf()("PostMatchAdvanced", {
-           MoreRight: zf
-         }),
-         children: (0, sf.jsxs)("table", {
-           className: "PostMatchAdvancedTable",
-           children: [(0, sf.jsx)("thead", {
- ... (77 more removed lines; see GitHub link above)
+       const {
+         t: rx
+       } = (0, fx.J)();
+       return (0, hx.jsxs)("div", {
+         className: "SmpViewBar",
+         children: [(0, hx.jsx)(Ho, {
+           options: [{
+             value: "recent",
+             label: Hx
+           }, {
+             value: "browse",
+             label: rx("smpShop:browseItems")
+           }],
+           value: Ex.browsing ? "browse" : "recent",
+           onChange: Ex.setView,
+           ariaLabel: rx("smpShop:show")
+ ... (1 more added lines; see GitHub link above)
```

#### 230. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5090-L5092` → after: `L4943-L4947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4943-L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4943-L4947) · [Before (L5090-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5090-L5092)

```diff
-         Vs: tf,
-         arrivedAt: If,
-         close: bf
+         item: Ex,
+         names: Hx,
+         summary: Kx,
+         onBack: rx,
+         children: vx
```

#### 231. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5094-L5160` → after: `L4949-L4966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4949-L4966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4949-L4966) · [Before (L5094-L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5094-L5160)

```diff
-       const Lf = (0, pf.i)("players"),
-         Ef = (0, ef.useMemo)((() => {
-           var ff;
-           return (0, OL.g)(tf, null !== (ff = Lf.localId) && void 0 !== ff ? ff : null)
-         }), [tf, Lf.localId]),
-         af = (0, YL.f)(If + 1e3 * tf.secsUntilLobby),
-         [df] = (0, ef.useState)((() => performance.now())),
-         Df = (0, AL.k)(df),
-         [zf, uf] = (0, ef.useState)(!1),
-         Xf = Ef.advanced.length > 0,
-         of = oL(),
-         Cf = function() {
-           const [ff] = (0, Qf.b)();
-           return ff > 925
-         }(),
-         {
- ... (51 more removed lines; see GitHub link above)
+       const {
+         t: Bx
+       } = (0, fx.J)();
+       return (0, hx.jsxs)("div", {
+         className: "SmpItemHeader",
+         children: [(0, hx.jsx)(Tx.c, {
+           className: "SmpBackButton",
+           onClick: rx,
+           children: Bx("general:back")
+         }), (0, hx.jsx)(NB, {
+           item: Ex,
+           size: "big"
+         }), (0, hx.jsxs)("div", {
+           className: "SmpItemHeaderText",
+           children: [(0, hx.jsx)("b", {
+             children: uo(Hx, Ex)
+ ... (2 more added lines; see GitHub link above)
```

#### 232. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5162` → after: `L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4968) · [Before (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5162)

```diff
-         })
+         }), vx]
```

#### 233. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5168` → after: `L4974-L4982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4974-L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4974-L4982) · [Before (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5168)

```diff
-         seconds: tf
+         browser: Ex,
+         className: Hx,
+         action: Kx,
+         above: rx,
+         list: vx,
+         summary: ox,
+         recentLabel: fx,
+         listControls: cx,
+         onBack: Tx
```

#### 234. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5170-L5176` → after: `L4984-L5007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4984-L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L4984-L5007) · [Before (L5170-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5170-L5176)

```diff
-       const {
-         t: If
-       } = (0, kf.B)();
-       return (0, sf.jsx)(sf.Fragment, {
-         children: If("postMatch:nextGameIn", {
-           seconds: String(tf)
-         })
+       return (0, hx.jsxs)("div", {
+         className: Bx()("SmpScreen", Hx),
+         children: [(0, hx.jsx)(Do, {
+           browser: Ex,
+           children: Kx
+         }), Ex.shown && (0, hx.jsx)(Xo, {
+           item: Ex.shown,
+           names: Ex.names,
+           summary: !Ex.loading && ox,
+           onBack: () => {
+             null === Tx || void 0 === Tx || Tx(), Ex.searchFor(null)
+           },
+           children: cx
+         }), rx, Ex.shown ? vx : (0, hx.jsxs)(hx.Fragment, {
+           children: [(0, hx.jsx)(Fo, {
+             browser: Ex,
+ ... (8 more added lines; see GitHub link above)
```

#### 235. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5180` → after: `L5011-L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5011-L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5011-L5021) · [Before (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5180)

```diff
-     function yL(ff) {
+     function go(xx, Ex) {
+       const Hx = xx.map((xx => {
+         let {
+           meta: Ex
+         } = xx;
+         return Ex.pricePerItem
+       }));
+       return "min" === Ex ? Math.min(...Hx) : Math.max(...Hx)
+     }
+     var Vo = Hx(8996);
+     const Io = (0, Kx.memo)((function(xx) {
```

#### 236. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5187-L5190` → after: `L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5025) · [Before (L5187-L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5187-L5190)

```diff
-       } = (0, kf.B)(), {
-         Vs: ef,
-         result: Lf
-       } = If, nf = If.winningGroup;
+       } = (0, fx.J)(), Kx = null === xx.seller, rx = xx.quantity * xx.pricePerItem;
```

#### 237. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5192-L5195` → after: `L5027-L5052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5027-L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5027-L5052) · [Before (L5192-L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5192-L5195)

```diff
-         className: "PostMatchBanner",
-         children: [(0, sf.jsx)("div", {
-           className: "PostMatchResult FullyFancyText",
-           children: bf(VL[Lf])
+         className: xx.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
+         children: [(0, hx.jsx)(NB, {
+           item: xx.item,
+           amount: xx.quantity,
+           size: xx.grid ? "big" : "normal",
+           tier: xx.tier
+         }), (0, hx.jsxs)("div", {
+           className: "SmpRowText",
+           children: [(0, hx.jsx)("b", {
+             children: (0, hx.jsx)(UB.c, {
+               text: null !== (Ex = xx.title) && void 0 !== Ex ? Ex : `${xx.quantity}x ${xx.item}`
+             })
+           }), (0, hx.jsxs)("small", {
+             className: "SmpListingFacts",
+             children: [(0, hx.jsx)("span", {
+               children: Kx ? Hx("smpShop:you") : (0, hx.jsx)(UB.c, {
+ ... (10 more added lines; see GitHub link above)
```

#### 238. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5197-L5206` → after: `L5054-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5054-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5054-L5058) · [Before (L5197-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5197-L5206)

```diff
-           className: "PostMatchSubline SmallTextBold",
-           children: [null !== ef.headline && (0, sf.jsx)(df.d, {
-             text: ef.headline
-           }), null === ef.headline && void 0 !== nf && (0, sf.jsxs)("span", {
-             children: [(0, sf.jsx)(kL.n, {
-               Vs: ef,
-               group: nf
-             }), " ", bf(void 0 === (null === (tf = ef.teamLabels) || void 0 === tf ? void 0 : tf[nf.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
-           }), null === ef.headline && void 0 === nf && !ef.teams && (0, sf.jsx)(mL, {
-             view: If
+           className: "SmpRowPrice",
+           children: [(0, hx.jsx)(CB, {
+             amount: xx.pricePerItem
+           }), (0, hx.jsx)("small", {
+             children: Hx("smpShop:each")
```

#### 239. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5210` → after: `L5072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5072) · [Before (L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5210)

```diff
-     }
+     }));
```

#### 240. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5214` → after: `L5076-L5077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5076-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5076-L5077) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5214)

```diff
-         view: tf
+         view: Ex,
+         onChange: Hx
```

#### 241. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5218-L5239` → after: `L5081-L5100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5081-L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5081-L5100) · [Before (L5218-L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5218-L5239)

```diff
-       } = (0, kf.B)(), {
-         local: bf
-       } = tf, ef = tf.rows.filter((ff => !0 !== ff.left)), Lf = ef.find((ff => ff.won)), nf = ef.filter((ff => !ff.isLocal));
-       if (null !== bf && bf.won) {
-         var Ef, af;
-         if (2 === ef.length) return (0, sf.jsx)("span", {
-           children: If("postMatch:youBeat", {
-             name: null !== (Ef = null === (af = nf[0]) || void 0 === af ? void 0 : af.name) && void 0 !== Ef ? Ef : ""
-           })
-         });
-         if (ef.length < 2) return null
-       }
-       return null !== bf && ef.length > 2 && (0, OL.k)(tf.Vs) ? (0, sf.jsxs)("span", {
-         children: [If("postMatch:yourPlace", {
-           place: String((0, OL.o)(bf)),
-           count: String(tf.rows.length)
- ... (6 more removed lines; see GitHub link above)
+       } = (0, fx.J)();
+       return (0, hx.jsx)(yv.d, {
+         className: "SmpChoice SmpViewToggle",
+         ariaLabel: Kx("smpShop:layout"),
+         options: [{
+           value: "list",
+           label: (0, hx.jsx)(ox.c, {
+             name: "list"
+           }),
+           ariaLabel: Kx("smpShop:listView")
+         }, {
+           value: "grid",
+           label: (0, hx.jsx)(ox.c, {
+             name: "grid-2"
+           }),
+           ariaLabel: Kx("smpShop:gridView")
+ ... (4 more added lines; see GitHub link above)
```

#### 242. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5244-L5246` → after: `L5105-L5106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5105-L5106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5105-L5106) · [Before (L5244-L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5244-L5246)

```diff
-         enabled: tf,
-         close: If,
-         advancedToggle: bf
+         entries: Ex,
+         view: Hx
```

#### 243. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5250-L5382` → after: `L5110-L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5110-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5110-L5120) · [Before (L5250-L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5250-L5382)

```diff
-       } = (0, kf.B)(), Lf = (0, CL.e)(), nf = (0, Tf.j)("usePlayAgainButton");
-       return (0, sf.jsxs)("div", {
-         className: "PostMatchActions",
-         children: [null !== bf && (0, sf.jsxs)(xe.k, {
-           className: "PostMatchAction PostMatchAdvancedToggle",
-           onClick: bf.toggle,
-           analyticsClick: {
-             id: "post_match.advanced",
-             value: bf.open ? "close" : "open"
-           },
-           touchPressOn: "pointerup",
-           children: [(0, sf.jsx)(mf.b, {
-             name: bf.open ? "arrow-left" : "list"
-           }), " ", ef(bf.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
-         }), (0, sf.jsx)(xe.i, {
-           className: "PostMatchAction",
- ... (117 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), rx = Ao(), vx = "grid" === Hx;
+       return (0, hx.jsxs)(hx.Fragment, {
+         children: [!vx && (0, hx.jsxs)("div", {
+           className: "SmpColumns",
+           "aria-hidden": "true",
+           children: [(0, hx.jsx)("span", {}), (0, hx.jsx)("span", {
+             children: Kx("smpShop:columnItem")
+           }), (0, hx.jsx)("span", {
+             children: Kx("smpShop:columnPriceEach")
+           }), (0, hx.jsx)("span", {
+             children: Kx("smpShop:columnTotal")
```

#### 244. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5384-L5423` → after: `L5122-L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5122-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5122-L5151) · [Before (L5384-L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5384-L5423)

```diff
-         })
-       }));
-     var WL = If(11218);
- 
-     function qL() {
-       const ff = (0, ef.useRef)(!0);
-       return (0, af.e)("localBlockMined", (() => {
-         sb.e.play("blockMined")
-       })), (0, af.e)("yourAttackHit", (0, WL.h)((() => {
-         sb.e.play("hitLanded")
-       }))), (0, af.e)("localGunHitmarker", (() => {
-         sb.e.play("hitLanded")
-       })), (0, af.e)("damagedByOtherPlayer", (0, WL.h)((() => {
-         sb.e.play("damageTaken")
-       }))), (0, pf.c)("localPlayerAliveSet", (tf => {
-         !tf && ff.current && sb.e.play("death"), ff.current = tf
- ... (24 more removed lines; see GitHub link above)
+         }), (0, hx.jsx)(bo.d, {
+           lazyLoadedClassName: vx ? "SmpCardGrid" : "SmpList",
+           observerRoot: "SmpBody",
+           rootMargin: Po,
+           observerUpdateDeps: [Ex.length],
+           children: Ex.map((xx => {
+             var Ex, Hx;
+             let {
+               key: Kx,
+               item: Bx,
+               meta: ox
+             } = xx;
+             const fx = ox.quantity * ox.pricePerItem;
+             return (0, hx.jsx)(Io, {
+               itemKey: Kx,
+               item: ox.item,
+ ... (14 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5427-L5431` → after: `L5157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5157) · [Before (L5427-L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5427-L5431)

```diff
-       return (0, WL.b)(ff.id, (() => ff.local))
-     }
-     const an = "MeasuringRows",
-       dn = "OverTouchKeys";
-     const cn = (0, ef.memo)((function() {
+       var Ex, Hx, rx, vx, cx, px, Px, Zx, jx, Yx;
```

#### 246. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5434-L5532` → after: `L5160-L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5160-L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5160-L5180) · [Before (L5434-L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5434-L5532)

```diff
-       } = (0, kf.B)(), tf = (0, ef.useRef)([]), If = (0, Nf.e)(), [bf, Lf] = (0, ef.useState)(null), Ef = function(ff) {
-         const [tf, If] = (0, ef.useState)(0), bf = (0, ef.useCallback)((ff => {
-           const tf = () => {
-               var tf, bf, ef, Lf;
-               ff.classList.add(an);
-               const nf = [...ff.querySelectorAll(":scope > .IndividualKillWrapper")].map((ff => ff.getBoundingClientRect()));
-               ff.classList.remove(an);
-               const Ef = null !== (tf = null === (bf = nf[0]) || void 0 === bf ? void 0 : bf.top) && void 0 !== tf ? tf : 0,
-                 af = null !== (ef = null === (Lf = nf.at(-1)) || void 0 === Lf ? void 0 : Lf.bottom) && void 0 !== ef ? ef : 0,
-                 df = [];
-               let sf = 1 / 0,
-                 Df = -1 / 0;
-               for (let ff = nf.length - 1; ff >= 0; ff--) sf = Math.min(sf, nf[ff].left), Df = Math.max(Df, nf[ff].right), df[ff] = {
-                 left: sf,
-                 right: Df
-               };
- ... (83 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), dx = Ao(), {
+         creator: Gx,
+         mode: ux
+       } = xx, [ax, Rx] = (0, Kx.useState)(null !== (Ex = null === Gx || void 0 === Gx ? void 0 : Gx.meta.item) && void 0 !== Ex ? Ex : null), [tx, Ax] = (0, Kx.useState)(1), [bx, nx] = (0, Kx.useState)(0), [wx, Dx] = (0, Kx.useState)(""), [Fx, Xx] = (0, Kx.useState)(0), qx = (0,  … [truncated]
+       (0, Kx.useEffect)((() => {
+         xx.searching || null === lx || lx === qx.current || (qx.current = lx, gx.current = !1, Rx(lx), nx(0), Ax("list" === ux ? Math.max(1, yx) : 1))
+       }), [lx, xx.searching]);
+       const Ux = !!Gx && !!ax && Gx.meta.item === ax,
+         kx = Ux ? Gx.meta.owned : null !== (vx = null === (cx = xx.inventory) || void 0 === cx || null === (px = cx.find((xx => xx.item === ax))) || void 0 === px ? void 0 : px.quantity) && void 0 !== vx ? vx : 0,
+         Mx = "list" === ux ? Math.max(1, kx) : 45954,
+         Jx = null !== (Px = xx.prices[0]) && void 0 !== Px ? Px : null,
+         ex = xx.prices.length ? Math.round(xx.prices.reduce(((xx, Ex) => xx + Ex), 0) / xx.prices.length) : null,
+         mx = null === (Zx = xx.inventory) || void 0 === Zx || null === (jx = Zx.find((xx => xx.item === ax))) || void 0 === jx ? void 0 : jx.sellPrice;
+       (0, Kx.useEffect)((() => {
+         var xx;
+         Ux && (Ax((xx => "list" === ux ? Math.min(Math.max(1, xx), Math.max(1, kx)) : xx)), gx.current || nx(null !== (xx = null !== Jx && void 0 !== Jx ? Jx : ex) && void 0 !== xx ? xx : Math.max(1, null !== mx && void 0 !== mx ? mx : 1)))
+ ... (5 more added lines; see GitHub link above)
```

#### 247. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5534-L5573` → after: `L5182-L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5182-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5182-L5256) · [Before (L5534-L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5534-L5573)

```diff
-           let {
-             kill: ef,
-             arrivedAt: Lf,
-             deadName: Ef,
-             killerName: af,
-             withItem: zf,
-             wasHeadshot: uf,
-             killstreak: Xf,
-             killstreakLabel: of,
-             isLocal: Cf,
-             killerBackground: wf,
-             deadBackground: Uf,
-             killerColour: Jf,
-             deadColour: rf,
-             reactId: Tf,
-             isFriend: Of
- ... (24 more removed lines; see GitHub link above)
+           qx.current = Ex, gx.current = !1, Ix(!1), Dx(""), Xx((xx => xx + 1)), Rx(Ex), nx(0), Ax("list" === ux && null !== (Hx = null === (Kx = xx.inventory) || void 0 === Kx || null === (rx = Kx.find((xx => xx.item === Ex))) || void 0 === rx ? void 0 : rx.quantity) && void 0 != … [truncated]
+         },
+         Wx = tx * bx,
+         ix = "list" === ux && null !== Gx && void 0 !== Gx && Gx.meta.fee ? function(xx, Ex) {
+           const Hx = Math.max(0, Ex - xx.taxFreeAllowance);
+           return Math.ceil(Math.round(Hx * xx.rate * 1e6) / 1e6)
+         }(Gx.meta.fee, Wx) : 0,
+         zx = !!Gx && dx.isPending(Gx.key),
+         Nx = Ux && !xx.searching && tx >= 1 && bx >= 1 && ("order" === ux || kx >= tx) && !zx,
+         Cx = !!ax && !Ux && !xx.searching && tx >= 1 && bx >= 1,
+         sx = () => {
+           Nx ? dx.act(Gx.key, `${tx}|${bx}`) : Cx && (xx.onPickItem(ax), Ix(!0))
+         };
+       (0, Kx.useEffect)((() => {
+         Vx && Ux && !xx.searching && (Ix(!1), sx())
+       }), [Vx, Ux, xx.searching]);
+ ... (59 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5575-L5579` → after: `L5258-L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5258-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5258-L5263) · [Before (L5575-L5579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5575-L5579)

```diff
-               children: (0, sf.jsx)(Rf.c, {
-                 itemName: zf,
-                 amount: 0,
-                 gunTransform: "scaleX(-1)",
-                 itemMarginTop: 0
+               onClick: () => {
+                 Ox(Ex)
+               },
+               children: (0, hx.jsx)(NB, {
+                 item: Ex,
+                 amount: Hx
```

#### 249. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5581-L5609` → after: `L5265-L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5265-L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5265-L5374) · [Before (L5581-L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5581-L5609)

```diff
-             }), uf ? (0, sf.jsx)(mf.b, {
-               name: "crosshairs",
-               className: "3x KillfeedHeadshotIcon"
-             }) : null, (null === kf || void 0 === kf ? void 0 : kf.tag) && (0, sf.jsx)("div", {
-               className: "KillfeedTag",
-               children: kf.tag
-             }), (0, sf.jsx)("div", {
-               className: "KillfeedDeadName",
-               children: null !== (bf = null === kf || void 0 === kf ? void 0 : kf.victimName) && void 0 !== bf ? bf : Ef
-             }), Of.dead && (0, sf.jsx)(HL.b, {})]
-           }, Tf)
-         }))
-       })
-     }));
-     var sn = If(40535);
-     const Dn = [zn()];
- ... (13 more removed lines; see GitHub link above)
+             }, Ex)
+           })) : (0, hx.jsx)("span", {
+             className: "SmpMuted",
+             children: Sx("smpShop:nothingToList")
+           })
+         }), ("list" === ux || !ax) && (0, hx.jsxs)("div", {
+           className: "SmpItemSearch",
+           children: [(0, hx.jsx)(Qx.b, {
+             className: "SmpSearchInput",
+             placeholderText: Sx("list" === ux ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
+             defaultValue: wx,
+             onValueChange: Dx,
+             blurOnEnter: !0,
+             onEnter: () => {
+               HE[0] && Ox(HE[0].name)
+             }
+ ... (94 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5612-L5617` → after: `L5377-L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5377-L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5377-L5388) · [Before (L5612-L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5612-L5617)

```diff
-     function Xn(ff) {
-       clearTimeout(ff.timeout), ff.source = null, ff.direction = null, ff.writtenAngle = null, ff.Asf && (ff.Asf.style.rotate = "")
-     }
-     const Cn = (0, ef.memo)((function() {
-       const [, ff] = (0, ef.useReducer)((ff => ff + 1), 0);
-       return (0, af.e)("damagedByOtherPlayer", (tf => {
+     function eo() {
+       var xx;
+       const {
+         t: Ex
+       } = (0, fx.J)(), Hx = Ao(), rx = null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, vx = ho(rx, "search"), Bx = ho(rx, "creator"), ox = po(rx, "enchantedCreator"), cx = po(rx, "listing"), px = ho(rx, "empty"), Px = wo(vx, cx.length > 0 || null … [truncated]
+         searched: Zx,
+         shown: jx,
+         loading: Yx
+       } = Px, [Sx, dx] = (0, Kx.useState)(!1), [Gx, ux] = function() {
+         const [xx, Ex] = (0, Vo.c)("smpMarketView", "list");
+         return ["grid" === xx ? "grid" : "list", Ex]
+       }(), ax = "grid" === Gx, Rx = (0, Kx.useMemo)((() => cx.filter((xx => {
```

#### 251. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5619-L5620` → after: `L5390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5390) · [Before (L5619-L5620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5619-L5620)

```diff
-           Mb: If,
-           direction: bf
+           meta: Ex
```

#### 252. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5622-L5639` → after: `L5392-L5393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5392-L5393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5392-L5393) · [Before (L5622-L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5622-L5639)

```diff
-         const ef = If || "nonDirectional",
-           Lf = function(ff) {
-             var tf;
-             const If = null !== (tf = un(ff)) && void 0 !== tf ? tf : Dn.find((ff => null === ff.source));
-             if (If) return If;
-             const bf = {
-               source: null,
-               direction: null,
-               Asf: null,
-               timeout: void 0,
-               writtenAngle: null
-             };
-             return Dn.push(bf), bf
-           }(ef);
-         clearTimeout(Lf.timeout), Lf.source = ef, Lf.direction = bf, Lf.timeout = setTimeout((() => {
-           Xn(Lf), ff()
- ... (2 more removed lines; see GitHub link above)
+         return null !== Ex.seller && Ex.item === Zx
+       })).map((xx => {
```

#### 253. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5641-L5642` → after: `L5395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5395) · [Before (L5641-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5641-L5642)

```diff
-           killer: If,
-           victim: bf
+           meta: Ex
```

#### 254. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5644-L5655` → after: `L5397-L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5397-L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5397-L5437) · [Before (L5644-L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5644-L5655)

```diff
-         const ef = (0, WL.b)(If.id, (() => If.local)) && un(bf.id);
-         ef && (Xn(ef), ff())
-       })), (0, ef.useEffect)((() => {
-         const ff = (0, sn.i)("turnDamageIndicators", wn);
-         return () => {
-           ff(), Dn.forEach(Xn)
-         }
-       }), []), (0, sf.jsx)("div", {
-         className: "DirectionalDamage",
-         children: Dn.map(((ff, tf) => (0, sf.jsx)("div", {
-           ref: tf => {
-             ff.Asf = tf
+         return Ex.pricePerItem
+       })).sort(((xx, Ex) => xx - Ex))), [cx, Zx]), tx = (0, Kx.useMemo)((() => {
+         const xx = new Set(Px.catalogue.map((xx => {
+           let {
+             name: Ex
+           } = xx;
+           return Ex
+         })));
+         return function(xx) {
+           for (const Ex in xx)
+             if ("sell" === xx[Ex].smp) return po(xx[Ex].items, "sell").filter((xx => {
+               let {
+                 item: Ex
+               } = xx;
+               return !Ex.enchant
+             })).map((xx => {
+ ... (25 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5657-L5661` → after: `L5439-L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5439-L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5439-L5478) · [Before (L5657-L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5657-L5661)

```diff
-           className: nf()("DamageIndicator", {
-             DamageIndicatorFullCircle: (0, Dt.D)(ff.direction),
-             DamageIndicatorIdle: null === ff.source
-           })
-         }, tf)))
+           children: Ex("smpShop:sell")
+         }),
+         above: Sx && (0, hx.jsxs)(hx.Fragment, {
+           children: [(0, hx.jsx)(Jo, {
+             mode: "list",
+             creator: Bx,
+             inventory: tx,
+             catalogue: Px.catalogue,
+             names: Px.names,
+             searching: Yx,
+             prices: Rx,
+             onPickItem: Px.searchFor,
+             onClose: () => {
+               dx(!1)
+             }
+           }), ox.length > 0 && (0, hx.jsx)(mo, {
+ ... (24 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5749-L5809` → after: `L5483-L5485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5483-L5485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5483-L5485) · [Before (L5749-L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5749-L5809)

```diff
-       An = ff;
-       for (const tf of kn) null !== tf.kind && jn(tf, ff)
-     }
-     const Pn = (0, ef.memo)((function() {
-         const ff = (0, ef.useRef)(null);
-         return (0, ef.useEffect)((() => {
-           const tf = ff.current,
-             If = () => {
-               const {
-                 anywhere: ff,
-                 boxes: If
-               } = (0, le.c)();
-               tf.classList.toggle("SoundDirectionsHidden", ff), Bn = tf.getBoundingClientRect(), Qn = If;
-               for (const tf of kn) Yn(tf)
-             };
-           let bf = 0;
- ... (45 more removed lines; see GitHub link above)
+       let {
+         entries: Ex
+       } = xx;
```

#### 257. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5811-L5851` → after: `L5487-L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5487-L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5487-L5492) · [Before (L5811-L5851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5811-L5851)

```diff
-         clientEscMenuOptions: ff
-       } = (0, rf.m)(["clientEscMenuOptions"]), tf = ff.showTeamSymbols;
-       return (0, ef.useEffect)((() => {
-         (0, hn.f)(tf)
-       }), [tf]), null
-     }));
-     var Nn = If(40546),
-       Gn = If(1490);
-     const Zn = {},
-       xn = (0, ef.memo)((function() {
-         const ff = (0, ef.useRef)({}),
-           [, tf] = (0, ef.useReducer)((ff => ff + 1), 0);
-         (0, af.e)("setDirectionArrow", (If => {
-           let {
-             id: bf,
-             position: ef,
- ... (25 more removed lines; see GitHub link above)
+         t: Hx
+       } = (0, fx.J)(), rx = Ao(), [vx, Bx] = (0, Kx.useState)({});
+       return (0, hx.jsx)("div", {
+         className: "SmpList",
+         children: Ex.map((xx => {
+           var Ex, Kx, ox;
```

#### 258. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5853` → after: `L5494-L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5494-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5494-L5496) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5853)

```diff
-             id: bf
+             key: fx,
+             item: cx,
+             meta: px
```

#### 259. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5855-L5899` → after: `L5498-L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5498-L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5498-L5520) · [Before (L5855-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5855-L5899)

```diff
-           const ef = ff.current;
-           if (null === bf)
-             for (const ff in ef) delete ef[ff];
-           else delete ef[bf];
-           tf()
-         })), (0, ef.useEffect)((() => {
-           const tf = ff.current,
-             If = (0, Gn.I)((() => {
-               ! function(ff) {
-                 const tf = Xf.gameBridge.lookup("localPos", null),
-                   If = zt.b - Mn,
-                   bf = (0, zt.i)() - Mn;
-                 for (const ef in ff) {
-                   const Lf = ff[ef];
-                   if (!Lf.Asf) continue;
-                   const nf = Xf.gameBridge.lookup("screenPos", Lf.position),
- ... (29 more removed lines; see GitHub link above)
+           const Px = null !== (Ex = vx[fx]) && void 0 !== Ex ? Ex : 1;
+           return (0, hx.jsxs)("div", {
+             className: "SmpRow",
+             children: [(0, hx.jsx)(NB, {
+               item: px.item,
+               amount: px.quantity,
+               tier: null !== (Kx = null === (ox = cx.enchant) || void 0 === ox ? void 0 : ox.tier) && void 0 !== Kx ? Kx : null
+             }), (0, hx.jsxs)("div", {
+               className: "SmpRowText",
+               children: [(0, hx.jsx)("b", {
+                 children: (0, hx.jsx)(UB.c, {
+                   text: cx.customTitle
+                 })
+               }), (0, hx.jsx)("small", {
+                 children: Hx("smpShop:enchantedListing")
+               })]
+ ... (7 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5901-L5904` → after: `L5522-L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5522-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5522-L5528) · [Before (L5901-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5901-L5904)

```diff
-               className: "DirectionArrow",
-               style: {
-                 fontSize: ef.style.fontSize,
-                 opacity: ef.style.opacity
+               max: 9999999,
+               step: vo,
+               label: Hx("smpShop:pricePerItem")
+             }), (0, hx.jsxs)(Tx.u, {
+               loading: rx.isPending(fx),
+               onClick: () => {
+                 rx.act(fx, String(Px))
```

#### 261. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5906-L5957` → after: `L5530-L5531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5530-L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5530-L5531) · [Before (L5906-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5906-L5957)

```diff
-               children: [(0, sf.jsxs)("div", {
-                 className: "DirectionArrowChevron",
-                 ref: ff => {
-                   If[bf] && (If[bf].chevronElement = ff)
-                 },
-                 children: [(0, sf.jsxs)("div", {
-                   className: "DirectionArrowShadowLayer",
-                   children: [(0, sf.jsx)("div", {
-                     className: "DirectionArrowBar"
-                   }), (0, sf.jsx)("div", {
-                     className: "DirectionArrowBar"
-                   })]
-                 }), (0, sf.jsxs)("div", {
-                   className: "DirectionArrowBarLayer",
-                   children: [(0, sf.jsx)("div", {
-                     className: "DirectionArrowBar",
- ... (36 more removed lines; see GitHub link above)
+               children: [Hx("smpShop:list"), " ", (0, hx.jsx)(CB, {
+                 amount: Px
```

#### 262. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5959-L5963` → after: `L5533-L5537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5533-L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5533-L5537) · [Before (L5959-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5959-L5963)

```diff
-             }, bf)
-           }))
-         })
-       })),
-       Mn = .5;
+             })]
+           }, fx)
+         }))
+       })
+     }
```

#### 263. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5966` → after: `L5573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5573) · [Before (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5966)

```diff
-           isTouchScreen: tf
+           key: Ex
```

#### 264. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L5968-L6034` → after: `L5575-L5585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5575-L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5575-L5585) · [Before (L5968-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L5968-L6034)

```diff
-         return (0, sf.jsxs)("div", {
-           className: "BottomRightElements",
-           "data-camera-keeper-host": "",
-           children: [(0, sf.jsx)(Fn, {}), tf && (0, sf.jsx)(ce, {})]
-         })
-       })),
-       qn = {
-         readyForNext: 0,
-         running: 1
-       },
-       gn = 50;
- 
-     function pn(ff) {
-       console.assert(ff.state.current === qn.readyForNext);
-       const tf = ff.queue.current,
-         If = ff.foreground.current;
- ... (51 more removed lines; see GitHub link above)
+         return Ex === cx
+       }));
+       return 0 === vx.length ? (0, hx.jsx)("div", {
+         className: "SmpScreen",
+         children: (0, hx.jsx)(xo, {
+           title: ox ? (0, hx.jsx)(UB.c, {
+             text: ox.item.customTitle
+           }) : Ex("smpShop:nothingToSell"),
+           children: ox && (0, hx.jsx)(UB.c, {
+             text: ox.item.description
+           })
```

#### 265. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6059-L6060` → after: `L5634-L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5634-L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5634-L5636) · [Before (L6059-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6059-L6060)

```diff
-         classes: tf,
-         gone: If
+         entry: vx,
+         choice: Bx,
+         onChoose: ox
```

#### 266. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6073-L6116` → after: `L5639-L5672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5639-L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5639-L5672) · [Before (L6073-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6073-L6116)

```diff
-         isTouchScreen: tf
-       } = (0, rf.m)(["isTouchScreen"]);
-       (0, ef.useLayoutEffect)((() => {
-         if (!tf) return;
-         const If = ff.current,
-           bf = document.querySelector(`.${In.q}`),
-           ef = ff => {
-             const tf = () => {
-               const tf = ff.querySelector(Hn.g),
-                 bf = tE(ff);
-               tf && function(ff, tf) {
-                 (0, Hn.C)(ff, IE(tf), (() => bE(tf)))
-               }(tf, bf);
-               const ef = `${Math.floor(function(ff,tf,If){const bf=document.documentElement,ef=bf.classList.contains((0,Ct.N)("menu")),Lf=bf.style.getPropertyValue((0,Ct.V)("menu"));if(!ef&&""===Lf)return ff.getBoundingClientRect().left;const nf=tf?(0,Hn.n)(tf):()=>{},Ef=bE(If);b … [truncated]
-               If.style.getPropertyValue("--InGameHeaderMaxWidth") !== ef && If.style.setProperty("--InGameHeaderMaxWidth", ef)
-             };
- ... (28 more removed lines; see GitHub link above)
+         t: cx
+       } = (0, fx.J)(), px = Ao(), {
+         key: Px,
+         item: Zx,
+         meta: jx
+       } = vx, Yx = Yo("dropdown" === (null === (Ex = Zx.userInput) || void 0 === Ex ? void 0 : Ex.type) ? Zx.userInput.dropdownOptions : []), Sx = null === Bx ? 0 : -(0, XB.c)(Zx, Bx);
+       return (0, hx.jsxs)(hx.Fragment, {
+         children: [(0, hx.jsx)(NB, {
+           item: jx.item,
+           amount: jx.quantity,
+           tier: null !== (Hx = null === (Kx = Zx.enchant) || void 0 === Kx ? void 0 : Kx.tier) && void 0 !== Hx ? Hx : null
+         }), (0, hx.jsxs)("div", {
+           className: "SmpRowText",
+           children: [(0, hx.jsx)("b", {
+             children: (0, hx.jsx)(UB.c, {
+               text: null !== (rx = Zx.customTitle) && void 0 !== rx ? rx : jx.item
+ ... (18 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6119-L6265` → after: `L5684-L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5684-L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5684-L5688) · [Before (L6119-L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6119-L6265)

```diff
-           Lf = () => bf.querySelector(".TopRightIconsContainer"),
-           nf = Lf();
-         let Ef;
-         if (nf) Ef = ef(nf);
-         else {
-           const ff = new MutationObserver((() => {
-             const tf = Lf();
-             tf && (ff.disconnect(), Ef = ef(tf))
-           }));
-           ff.observe(bf, {
-             childList: !0,
-             subtree: !0
-           }), Ef = () => {
-             ff.disconnect()
-           }
-         }
- ... (131 more removed lines; see GitHub link above)
+           children: [cx("smpShop:sellButton"), " ", (0, hx.jsx)(CB, {
+             amount: Sx
+           })]
+         })]
+       })
```

#### 268. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6269-L6282` → after: `L5696-L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5696-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5696-L5698) · [Before (L6269-L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6269-L6282)

```diff
-       const tf = (0, ef.useRef)(null),
-         If = !(0, WL.d)();
-       (0, ef.useEffect)((() => (0, WL.l)((() => {
-         tf.current = null
-       }))), []), (0, ef.useEffect)((() => {
-         var bf;
-         If && null !== ff && !0 === (null === (bf = tf.current) || void 0 === bf ? void 0 : bf.own) && ff < tf.current.value && (0, rE.K)(Date.now()), tf.current = null === ff ? null : {
-           value: ff,
-           own: If
-         }
-       }), [ff, If])
-     }
- 
-     function QE() {
+       let {
+         count: Ex
+       } = xx;
```

#### 269. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6285-L6303` → after: `L5701-L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5701-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5701-L5709) · [Before (L6285-L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6285-L6303)

```diff
-       } = (0, kf.B)(), {
-         openEverythingMenuName: tf,
-         openInGameMenuName: If,
-         isTouchScreen: bf
-       } = (0, rf.m)(["openEverythingMenuName", "openInGameMenuName", "isTouchScreen"]), ef = null !== tf || null !== If;
-       if (ef && bf) return null;
-       const Lf = (0, sf.jsxs)("div", {
-         className: ef ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
-         children: [(0, sf.jsxs)(xe.q, {
-           className: "SaveProgressChipSave",
-           onClick: () => {
-             (0, rE.r)() && (0, rE.Q)("prompt.accept", "hud", "signIn"), (0, TE.m)("hud")
-           },
-           children: [(0, sf.jsx)(mf.b, {
-             name: "shield"
-           }), ff("savePrompt:chip")]
- ... (3 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), Kx = (0, dx.c)().userContext.getPlayerRanks().includes(Wx.g.rank), rx = (0, No.f)(), vx = Kx ? io.l : io.f;
+       return (0, hx.jsxs)("h3", {
+         className: "SmpSectionTitle SmpListingsTitle",
+         children: [Hx(Ex > vx ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
+           count: Ex,
+           limit: vx
+         }), !Kx && rx && (0, hx.jsxs)("button", {
+           type: "button",
+           className: "SmpLink SmpHyperLimit",
```

#### 270. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6305` → after: `L5711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5711) · [Before (L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6305)

```diff
-             (0, rE.Q)("prompt.dismiss", "hud", "signIn"), (0, rE.V)(!1)
+             (0, Co.u)("smpListings", "hyperLimit")
```

#### 271. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6307-L6309` → after: `L5713-L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5713-L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5713-L5715) · [Before (L6307-L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6307-L6309)

```diff
-           children: (0, sf.jsx)(mf.b, {
-             name: "xmark"
-           })
+           children: [(0, hx.jsx)(zo.e, {}), " ", Hx("smpShop:hyperRankUpTo", {
+             count: io.l
+           })]
```

#### 272. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6311-L6312` → after: `L5717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5717) · [Before (L6311-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6311-L6312)

```diff
-       });
-       return ef ? (0, CE.createPortal)(Lf, document.body) : Lf
+       })
```

#### 273. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6314-L6343` → after: `L5719-L5738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5719-L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5719-L5738) · [Before (L6314-L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6314-L6343)

```diff
-     var YE = If(2520);
-     const AE = (0, ef.memo)((function(ff) {
-         let {
-           durationMs: tf,
-           endsAtMs: If
-         } = ff;
-         const [, bf] = (0, ef.useReducer)((ff => ff + 1), 0), Lf = null === If ? tf : Math.max(If - Date.now(), 0);
-         return (0, ef.useEffect)((() => {
-           if (null === If || Lf <= 0) return;
-           const ff = setTimeout(bf, Lf - 1e3 * (Math.ceil(Lf / 1e3) - 1));
-           return () => {
-             clearTimeout(ff)
-           }
-         })), (0, sf.jsx)("div", {
-           className: "EffectInfoDuration SmallTextLight",
-           children: (0, Wf.fb)(Lf)
- ... (14 more removed lines; see GitHub link above)
+ 
+     function xf() {
+       var xx;
+       const {
+         t: Ex
+       } = (0, fx.J)(), Hx = Ao(), Kx = null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, rx = po(Kx, "collect"), vx = po(Kx, "myListing"), Bx = (xx, Ex) => Hx.isPending(xx) || !1 === Ex.canBuy;
+       return (0, hx.jsxs)("div", {
+         className: "SmpScreen",
+         children: [(0, hx.jsx)("h3", {
+           className: "SmpSectionTitle",
+           children: Ex("smpShop:readyToCollect")
+         }), rx.length > 0 ? (0, hx.jsx)("div", {
+           className: "SmpList",
+           children: rx.map((xx => {
+             var Kx, rx;
+             let {
+ ... (4 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6345-L6348` → after: `L5740-L5744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5740-L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5740-L5744) · [Before (L6345-L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6345-L6348)

```diff
-               className: "EffectInfo",
-               children: [(0, sf.jsx)(YE.b, {
-                 icon: If,
-                 className: "EffectInfoIcon"
+               className: "SmpRow",
+               children: [(0, hx.jsx)(NB, {
+                 item: "sold" === fx.type ? "Gold Coin" : fx.item,
+                 amount: "sold" === fx.type ? 0 : fx.quantity,
+                 tier: null !== (Kx = null === (rx = ox.enchant) || void 0 === rx ? void 0 : rx.tier) && void 0 !== Kx ? Kx : null
```

#### 275. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6350-L6364` → after: `L5746-L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5746-L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5746-L5754) · [Before (L6350-L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6350-L6364)

```diff
-                 className: nf()("EffectInfoRightSide", {
-                   Untimed: null === ef
-                 }),
-                 children: [(0, sf.jsxs)("div", {
-                   className: "EffectInfoNameWrapper",
-                   children: [(0, sf.jsx)(df.d, {
-                     text: null !== bf && void 0 !== bf ? bf : tf,
-                     className: "EffectInfoName SmallTextBold"
-                   }), Ef > 1 && (0, sf.jsx)("div", {
-                     className: "EffectInfoName SmallTextBold",
-                     children: (0, Wf.L)(Ef)
-                   })]
-                 }), null !== ef && (0, sf.jsx)(AE, {
-                   durationMs: ef,
-                   endsAtMs: Lf
+                 className: "SmpRowText",
+                 children: [(0, hx.jsx)("b", {
+                   children: (0, hx.jsx)(UB.c, {
+                     text: ox.customTitle
+                   })
+                 }), (0, hx.jsx)("small", {
+                   children: (0, hx.jsx)(UB.c, {
+                     text: ox.description
+                   })
```

#### 276. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6368-L6392` → after: `L5764-L5815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5764-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5764-L5815) · [Before (L6368-L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6368-L6392)

```diff
-           })), (0, sf.jsx)(ye.e, {
-             placement: "bottomLeft"
-           })]
-         })
-       }));
-     var VE = If(2610),
-       jE = If(6279);
- 
-     function RE(ff) {
-       let {
-         className: tf,
-         style: If,
-         vw: bf,
-         maxPx: ef,
-         children: Lf
-       } = ff;
- ... (9 more removed lines; see GitHub link above)
+           }))
+         }) : (0, hx.jsx)(xo, {
+           title: Ex("smpShop:nothingToCollect"),
+           children: Ex("smpShop:nothingToCollectHint")
+         }), (0, hx.jsx)(so, {
+           count: vx.length
+         }), vx.length > 0 ? (0, hx.jsx)("div", {
+           className: "SmpList",
+           children: vx.map((xx => {
+             var Kx, rx;
+             let {
+               key: vx,
+               item: ox,
+               meta: fx
+             } = xx;
+             return (0, hx.jsxs)("div", {
+ ... (36 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6399-L6400` → after: `L5821-L5822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5821-L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5821-L5822) · [Before (L6399-L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6399-L6400)

```diff
-         tasks: tf,
-         lastDisplayedTasks: If
+         done: Ex,
+         of: Hx
```

#### 278. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6402-L6406` → after: `L5824-L5830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5824-L5830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5824-L5830) · [Before (L6402-L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6402-L6406)

```diff
-       return (0, sf.jsx)(sf.Fragment, {
-         children: Object.keys(tf).map((ff => (0, sf.jsx)(mE, {
-           task: tf[ff],
-           lastDisplayedAs: If[ff]
-         }, tf[ff].text)))
+       return (0, hx.jsx)("span", {
+         className: "SmpProgress",
+         children: (0, hx.jsx)("i", {
+           style: {
+             width: `${Math.min(100,Ex/Math.max(1,Hx)*100)}%`
+           }
+         })
```

#### 279. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6412-L6413` → after: `L5837-L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5837-L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5837-L5839) · [Before (L6412-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6412-L6413)

```diff
-         task: tf,
-         lastDisplayedAs: If
+         entry: rx,
+         choice: vx,
+         onChoose: Bx
```

#### 280. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6415-L6438` → after: `L5841-L5868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5841-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5841-L5868) · [Before (L6415-L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6415-L6438)

```diff
-       const [bf, Lf] = (0, ef.useState)(null !== If && void 0 !== If && If.progress ? If.progress / tf.goal : 0), [nf, Ef] = (0, ef.useState)(!1), [af, df] = (0, ef.useState)(tf.claimed || !1);
-       return (0, ef.useEffect)((() => {
-         Lf(tf.progress / tf.goal)
-       }), [tf.progress, tf.goal]), af ? null : (0, sf.jsxs)("div", {
-         className: "Task",
-         children: [(0, sf.jsx)("div", {
-           className: "TaskDescDiv",
-           children: (0, sf.jsx)(RE, {
-             className: "",
-             style: {},
-             vw: 1.5,
-             maxPx: 30,
-             children: tf.text
-           })
-         }), tf.progress < tf.goal ? (0, sf.jsxs)("div", {
-           className: "TaskProgress",
- ... (8 more removed lines; see GitHub link above)
+       const {
+         t: ox
+       } = (0, fx.J)(), cx = Ao(), {
+         key: px,
+         item: Px,
+         meta: Zx
+       } = rx, jx = "dropdown" === (null === (Ex = Px.userInput) || void 0 === Ex ? void 0 : Ex.type) ? Px.userInput.dropdownOptions : [], Yx = !0 === Zx.processing, Sx = null !== Zx.creator && (Zx.owned > 0 || Yx), dx = Sx && Zx.owned > 0 ? Yo(jx) : [], Gx = null === vx ? 0 : nul … [truncated]
+       return (0, hx.jsxs)("div", {
+         className: "SmpRow SmpOrderRow",
+         children: [(0, hx.jsx)(NB, {
+           item: Zx.item
+         }), (0, hx.jsxs)("div", {
+           className: "SmpRowText",
+           children: [(0, hx.jsx)("b", {
+             children: (0, hx.jsx)(UB.c, {
+               text: Px.customTitle
+ ... (12 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6440-L6450` → after: `L5870-L5901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5870-L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5870-L5901) · [Before (L6440-L6450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6440-L6450)

```diff
-         }) : (0, sf.jsx)(xe.q, {
-           className: "ClaimRewardButton",
-           onClick: () => {
-             Ef(!0)
-           },
-           children: (0, sf.jsx)(RE, {
-             className: "",
-             style: {},
-             vw: 1.5,
-             maxPx: 30,
-             children: "Claim Reward"
+         }), Sx ? (0, hx.jsxs)(hx.Fragment, {
+           children: [(0, hx.jsx)(Ho, {
+             options: dx.map((xx => {
+               let {
+                 label: Ex,
+                 quantity: Hx,
+                 isAll: Kx
+               } = xx;
+               return {
+                 value: Ex,
+                 label: Kx ? ox("smpShop:max", {
+                   count: Hx
+                 }) : String(Hx)
+               }
+             })),
+             value: vx,
+ ... (16 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6452-L6522` → after: `L5903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5903) · [Before (L6452-L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6452-L6522)

```diff
-         }), nf ? (0, sf.jsx)(hE, {
-           task: tf,
-           close: () => {
-             tf.claimed = !0, df(!0), Ef(!1)
-           }
-         }) : null]
-       })
-     }
- 
-     function hE(ff) {
-       let {
-         task: tf,
-         close: If
-       } = ff;
-       const [bf, Lf] = (0, ef.useState)({}), [nf, Ef] = (0, ef.useState)("closed");
-       (0, ef.useEffect)((() => {
- ... (55 more removed lines; see GitHub link above)
+         })]
```

#### 283. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6527-L6540` → after: `L5908-L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5908-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5908-L5930) · [Before (L6527-L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6527-L6540)

```diff
-       const [ff, tf] = (0, ef.useState)(0);
-       (0, ef.useEffect)((() => {
-         tf(1)
-       }), []);
-       return (0, sf.jsx)(sf.Fragment, {
-         children: Array.from({
-           length: 40
-         }).map(((tf, If) => (0, sf.jsx)(mf.b, {
-           name: "star",
-           className: "3x UiCurrencyIcon OpenStar",
-           style: {
-             bottom: 50 * ff * Math.cos(If / 40 * (2 * Math.PI)) + 50 + "vh",
-             left: 50 * ff * Math.sin(If / 40 * (2 * Math.PI)) + "vh",
-             opacity: 0 === ff ? 1 : 0
+       var xx;
+       const {
+         t: Ex
+       } = (0, fx.J)(), Hx = Ao(), rx = null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, vx = ho(rx, "search"), Bx = ho(rx, "creator"), ox = po(rx, "order"), cx = ho(rx, "empty"), px = wo(vx, ox.length > 0 || null !== cx), [Px, Zx] = (0, Kx.useStat … [truncated]
+       return (0, hx.jsx)(qo, {
+         browser: px,
+         recentLabel: Ex("smpShop:recentOrders"),
+         action: (0, hx.jsx)(Tx.u, {
+           onClick: () => {
+             Zx((xx => !xx))
+           },
+           children: Ex("smpShop:createOrder")
+         }),
+         above: Px && (0, hx.jsx)(Jo, {
+           mode: "order",
+           creator: Bx,
+ ... (7 more added lines; see GitHub link above)
```

#### 284. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6542` → after: `L5932-L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5932-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5932-L5959) · [Before (L6542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6542)

```diff
-         }, If)))
+         }),
+         onBack: () => {
+           Zx(!1)
+         },
+         summary: ox.length > 0 && Ex(1 === ox.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
+           count: ox.length,
+           price: iB(go(ox, "max"))
+         }),
+         list: px.loading ? (0, hx.jsx)(sB, {}) : ox.length > 0 ? (0, hx.jsx)(bo.d, {
+           lazyLoadedClassName: "SmpList",
+           observerRoot: "SmpBody",
+           rootMargin: Po,
+           observerUpdateDeps: [ox.length],
+           children: ox.map((xx => (0, hx.jsx)(Hf, {
+             entry: xx,
+             choice: ao(xx.item, jx[xx.key]),
+ ... (12 more added lines; see GitHub link above)
```

#### 285. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6547-L6551` → after: `L5964-L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5964-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L5964-L6022) · [Before (L6547-L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6547-L6551)

```diff
-       setTimeout((() => {
-         const ff = new Image,
-           tf = new Image;
-         ff.src = "/textures/miscImages/Treasure Chest open.png", tf.src = "/textures/miscImages/Treasure Chest closed.png"
-       }), 1e4)
+       var xx;
+       const {
+         t: Ex
+       } = (0, fx.J)(), Hx = Ao(), Kx = po(null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, "myOrder");
+       return 0 === Kx.length ? (0, hx.jsx)("div", {
+         className: "SmpScreen",
+         children: (0, hx.jsx)(xo, {
+           title: Ex("smpShop:noOrders"),
+           children: Ex("smpShop:noOrdersHint")
+         })
+       }) : (0, hx.jsx)("div", {
+         className: "SmpScreen",
+         children: (0, hx.jsx)("div", {
+           className: "SmpList",
+           children: Kx.map((xx => {
+             let {
+ ... (43 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6553-L6555` → after: `L6024-L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6024-L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6024-L6031) · [Before (L6553-L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6553-L6555)

```diff
-     rf.c.get("requiredLibrariesLoaded") ? NE() : uf.f.subscribe("requiredLibrariesLoaded", NE);
-     var GE = If(5414),
-       ZE = If(1776);
+     const vf = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
+       Bf = {
+         sell: "coins",
+         market: "store",
+         collect: "backpack",
+         orders: "file-clipboard",
+         myOrders: "location-check"
+       };
```

#### 287. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6557-L6563` → after: `L6033-L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6033-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6033-L6037) · [Before (L6557-L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6557-L6563)

```diff
-     function xE(ff) {
-       var tf, If;
-       let {
-         byId: bf,
-         localId: ef
-       } = ff;
-       return null === ef ? null : null !== (tf = null === (If = bf[ef]) || void 0 === If ? void 0 : If.name) && void 0 !== tf ? tf : null
+     function of(xx, Ex) {
+       let Hx = !1;
+       const Kx = {};
+       for (const rx in xx) Ex(rx, xx[rx]) ? Kx[rx] = xx[rx] : Hx = !0;
+       return Hx ? Kx : xx
```

#### 288. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6567-L6570` → after: `L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6041) · [Before (L6567-L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6567-L6570)

```diff
-       let {
-         lbStats: tf,
-         storedState: If = {}
-       } = ff;
+       var Ex, Hx, rx, vx;
```

#### 289. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6572-L6604` → after: `L6043-L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6043-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6043-L6067) · [Before (L6572-L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6572-L6604)

```diff
-         userContext: bf
-       } = (0, Uf.c)(), Lf = (0, pf.g)("players", xE), [nf, Ef] = (0, ef.useState)(If.selectedCat || (null === tf || void 0 === tf ? void 0 : tf[0]) || null), [Df, zf] = (0, ef.useState)(If.selectedTimeframe || "Today"), [uf, of] = (0, ef.useState)(null);
-       (0, ef.useEffect)((() => {
-         null === nf && null !== tf && tf.length > 0 && Ef(tf[0])
-       }), [tf, nf]);
-       const [Cf, wf] = (0, ef.useState)(If.seeingTop || !1), [Jf, rf] = (0, ef.useState)(!1), Tf = (0, ef.useRef)(null), Of = (0, ef.useCallback)((() => {
-         null !== nf && null !== Df && (Tf.current = {
-           category: nf.value,
-           timeframe: Df,
-           seeTop: Cf
-         }, Xf.gameBridge.send("requestLeaderboard", {
-           category: nf.value,
-           timeframe: Df,
-           seeTop: Cf
-         }), Kf(!0), Yf && Af(null))
-       }), [nf, Df, If, Cf]);
- ... (17 more removed lines; see GitHub link above)
+         show: cx,
+         shopInfo: Tx,
+         selectedCategoryKey: px
+       } = xx, {
+         t: Px
+       } = (0, fx.J)(), Zx = null !== px && void 0 !== px ? px : "", jx = To(Tx, Zx), Yx = null === (Ex = Tx[Zx]) || void 0 === Ex ? void 0 : Ex.items, Sx = null !== jx, [dx, Gx] = (0, Kx.useState)({}), [ux, ax] = (0, Kx.useState)([]), [Rx, tx] = (0, Kx.useState)(!1), [Ax, bx] = ( … [truncated]
+         items: Yx,
+         pending: dx,
+         shopInfo: Tx,
+         active: Sx,
+         show: cx,
+         canAfford: xx.canAfford,
+         buy: xx.buy
+       });
+       Dx.current = {
+         items: Yx,
+ ... (9 more added lines; see GitHub link above)
```

#### 290. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6606-L6616` → after: `L6069-L6073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6069-L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6069-L6073) · [Before (L6606-L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6606-L6616)

```diff
-         tf === (null === Lf || void 0 === Lf ? void 0 : Lf.category) && If === Lf.timeframe && bf === Lf.seeTop && (of(ef), Kf(!1))
-       }));
-       const [kf, Kf] = (0, ef.useState)(!0);
- 
-       function lf(ff) {
-         const tf = xE(Xf.gameBridge.latest("players"));
-         for (let If = 0; If < ff.length; If++)
-           if (ff[If].name === tf) return ff[If].place;
-         return null
-       }
-       const [Bf, Qf] = (0, ef.useState)(!1), [Yf, Af] = (0, ef.useState)(null);
+         ax((Hx => [{
+           id: Ex,
+           text: xx
+         }, ...Hx].slice(0, 8))), bx(Ex)
+       }), []);
```

#### 291. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6618-L6620` → after: `L6075-L6080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6075-L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6075-L6080) · [Before (L6618-L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6618-L6620)

```diff
-         if (uf && !Bf) {
-           const ff = lf(uf);
-           null !== ff && ff < (If.lastSeenPlayerPlace || 0) && Af(If.lastSeenPlayerPlace - ff), Qf(!0)
+         if (null === Ax) return;
+         const xx = setTimeout((() => {
+           bx(null)
+         }), OB.c);
+         return () => {
+           clearTimeout(xx)
```

#### 292. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6622-L6623` → after: `L6082-L6095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6082-L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6082-L6095) · [Before (L6622-L6623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6622-L6623)

```diff
-       }), [uf, If, Bf]), (0, ef.useEffect)((() => () => {
-         (null === uf || void 0 === uf ? void 0 : uf.length) > 0 && (If.lastSeenPlayerPlace = lf(uf))
+       }), [Ax]), (0, Kx.useEffect)((() => {
+         const Ex = xx.message;
+         if (!Ex) return;
+         const {
+           shopInfo: Hx,
+           active: Kx,
+           items: rx
+         } = Dx.current, vx = null !== Ex.categoryKey ? null !== To(Hx, Ex.categoryKey) : Kx;
+         (vx || Kx) && Fx(Ex.text), vx && Gx((xx => of(xx, (xx => {
+           var Ex, Hx;
+           return !vf.has(null === rx || void 0 === rx || null === (Ex = rx[xx]) || void 0 === Ex || null === (Hx = Ex.smp) || void 0 === Hx ? void 0 : Hx.kind)
+         }))))
+       }), [xx.message, Fx]), (0, Kx.useEffect)((() => {
+         Gx((xx => of(xx, ((xx, Ex) => Ro(null === Yx || void 0 === Yx ? void 0 : Yx[xx]) === Ex.snapshot))))
```

#### 293. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6625-L6658` → after: `L6097-L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6097-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6097-L6203) · [Before (L6625-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6625-L6658)

```diff
-       const Sf = (0, ef.useRef)(null),
-         [Vf, jf] = (0, ef.useState)(void 0);
-       return (0, ef.useEffect)((() => {
-         var ff, tf;
-         Vf !== (null === (ff = Sf.current) || void 0 === ff ? void 0 : ff.offsetHeight) && jf(null === (tf = Sf.current) || void 0 === tf ? void 0 : tf.offsetHeight)
-       })), bf.isLoggedIn() ? (0, sf.jsxs)(sf.Fragment, {
-         children: [(0, sf.jsxs)("div", {
-           className: "LeaderboardSelectors",
-           children: [(0, sf.jsx)("div", {
-             className: "LeaderboardSelect",
-             children: (0, sf.jsx)(GE.d, {
-               options: tf.map((ff => ({
-                 label: ff.label,
-                 value: ff.value
-               }))),
-               value: nf,
- ... (18 more removed lines; see GitHub link above)
+       const Xx = Object.keys(dx).length > 0;
+       (0, Kx.useEffect)((() => {
+         if (!Xx) return;
+         const xx = setInterval((() => {
+           const {
+             pending: xx,
+             items: Ex,
+             show: Hx
+           } = Dx.current;
+           if (!Hx) return;
+           Qx((xx => xx + 1));
+           const Kx = Date.now(),
+             rx = Object.keys(xx).filter((Hx => Kx - xx[Hx].at >= 12e3 && Ro(null === Ex || void 0 === Ex ? void 0 : Ex[Hx]) === xx[Hx].snapshot));
+           if (0 === rx.length) return;
+           const vx = rx.some((Hx => {
+             var Kx, rx;
+ ... (91 more added lines; see GitHub link above)
```

#### 294. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6660-L6692` → after: `L6205-L6218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6205-L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6205-L6218) · [Before (L6660-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6660-L6692)

```diff
-               controlClassName: "LBSelectClass",
-               arrowClassName: "LBSelectArrow",
-               menuClassName: "LBDropdownMenu"
-             })
-           }), Jf ? (0, sf.jsx)("div", {
-             className: "SeeTopText",
-             onClick: () => {
-               wf(!Cf)
-             },
-             children: Cf ? "See Yourself" : "See Top"
-           }) : null]
-         }), (0, sf.jsx)("div", {
-           className: "LBTableWrapper",
-           children: kf ? (0, sf.jsx)("div", {
-             className: "LoaderContainer",
-             children: (0, sf.jsx)(ZE.d, {})
- ... (17 more removed lines; see GitHub link above)
+               children: [Xx ? (0, hx.jsxs)("span", {
+                 className: "SmpStatusText",
+                 children: [(0, hx.jsx)(Ko, {}), Px(Ix ? "smpShop:slowConnection" : "smpShop:waiting")]
+               }) : ux[0] ? (0, hx.jsx)("span", {
+                 className: "SmpStatusText",
+                 children: (0, hx.jsx)(UB.c, {
+                   text: ux[0].text
+                 })
+               }, ux[0].id) : (0, hx.jsx)("span", {
+                 className: "SmpStatusText SmpMuted",
+                 children: Px("smpShop:ready")
+               }), lx && (0, hx.jsx)("small", {
+                 children: Px("smpShop:recentMessages", {
+                   count: ux.length
```

#### 295. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6727` → after: `L6221-L6230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6221-L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6221-L6230) · [Before (L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6727)

```diff
-             })
+             }), Rx && lx && (0, hx.jsx)(WE.b, {
+               level: 3,
+               surface: "panel",
+               className: "SmpStatusHistory",
+               children: ux.map((xx => (0, hx.jsx)("div", {
+                 children: (0, hx.jsx)(UB.c, {
+                   text: xx.text
+                 })
+               }, xx.id)))
+             })]
```

#### 296. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6729-L6738` → after: `L6232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6232) · [Before (L6729-L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6729-L6738)

```diff
-         })]
-       }) : (0, sf.jsxs)("div", {
-         className: "LBLoginDiv",
-         children: [(0, sf.jsx)("div", {
-           className: "LBLoginInfo",
-           children: "Login to see the leaderboard"
-         }), (0, sf.jsx)("div", {
-           className: "LBLoginInfo",
-           children: "You can login from the top left homescreen"
-         })]
+         })
```

#### 297. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6741-L6772` → after: `L6235-L6237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6235-L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6235-L6237) · [Before (L6741-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6741-L6772)

```diff
-     var ME = If(4131);
-     const WE = (0, ef.memo)((function(ff) {
-       let {
-         show: tf,
-         onClose: If
-       } = ff;
-       (0, Qf.b)();
-       const bf = (0, Tf.j)("_tasks"),
-         Lf = (0, Tf.j)("_availableLeaderboards"),
-         [nf, Ef] = (0, ef.useState)({});
-       bf && Object.keys(bf).length > 0 && 0 === Object.keys(nf).length && Ef(bf);
-       const [af] = (0, ef.useState)({
-         tasks: {},
-         leaderboard: {}
-       }), df = {
-         tasks: {
- ... (16 more removed lines; see GitHub link above)
+     var Tf = Hx(2460),
+       pf = Hx(37496);
+     const hf = "\x1floadout";
```

#### 298. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6774-L6777` → after: `L6239-L6246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6239-L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6239-L6246) · [Before (L6774-L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6774-L6777)

```diff
-       function Df() {
-         for (const ff in df)
-           if (df[ff].getIsDefined()) return ff;
-         return null
+     function Pf(xx) {
+       const Ex = [];
+       for (const Hx in xx) {
+         const Kx = xx[Hx].loadout;
+         Kx && Ex.push({
+           categoryKey: Hx,
+           config: Kx
+         })
```

#### 299. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6779` → after: `L6248-L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6248-L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6248-L6249) · [Before (L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6779)

```diff
-       const [zf, uf] = (0, ef.useState)(Df());
+       return Ex.sort(((xx, Ex) => Zf(xx.config) - Zf(Ex.config)))
+     }
```

#### 300. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6781-L6833` → after: `L6251-L6253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6251-L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6251-L6253) · [Before (L6781-L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6781-L6833)

```diff
-       function Xf() {
-         Ef({
-           ...bf
-         }), If()
-       }(0, ef.useEffect)((() => {
-         zf || uf(Df())
-       }), [Df()]), (0, jE.b)(!0, zf && tf), (0, ef.useEffect)((() => {
-         tf && !zf && (console.log("CLOSE"), Xf())
-       }), [tf, zf]);
-       const [of, Cf] = (0, ef.useState)(!1);
-       return (0, ef.useEffect)((() => {
-         tf && zf && !of && Cf(!0)
-       }), [tf, of, zf]), (0, ef.useEffect)((() => {
-         !of && bf && "tasks" !== zf && uf("tasks")
-       }), [of, bf, zf]), (0, sf.jsx)(sf.Fragment, {
-         children: zf ? (0, sf.jsx)(Me.e, {
- ... (37 more removed lines; see GitHub link above)
+     function Zf(xx) {
+       return "gun" === xx.slot ? 0 : xx.tier
+     }
```

#### 301. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6836-L6850` → after: `L6256-L6258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6256-L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6256-L6258) · [Before (L6836-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6836-L6850)

```diff
-       let {
-         selectedCat: tf,
-         setCategory: If,
-         menuCategories: bf
-       } = ff;
-       return (0, sf.jsx)("div", {
-         className: "MenuHeader",
-         children: Object.keys(bf).map((ff => bf[ff].getIsDefined() ? (0, sf.jsx)("div", {
-           className: "MenuHeaderCategory " + (ff === tf ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
-           onClick: () => {
-             If(ff)
-           },
-           children: bf[ff].Title
-         }, ff) : null))
-       })
+       const Ex = [];
+       for (const Hx of (0, OB.n)(xx)) xx[Hx].loadout ? Ex.includes(hf) || Ex.push(hf) : Ex.push(Hx);
+       return Ex
```

#### 302. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6853-L6928` → after: `L6261-L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6261-L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6261-L6268) · [Before (L6853-L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6853-L6928)

```diff
-     function gE() {
-       const ff = (0, Tf.j)("currencyAmounts");
-       return (0, sf.jsx)("div", {
-         className: "TopScreenCurrencies",
-         children: Object.keys(null !== ff && void 0 !== ff ? ff : {}).map((tf => {
-           const If = ff[tf];
-           return If.hidden ? null : (0, sf.jsxs)("div", {
-             className: "TopScreenCurrencyDiv",
-             children: [(0, sf.jsx)(mf.b, {
-               name: If.icon,
-               className: "3x UiCurrencyIcon",
-               style: {
-                 color: If.iconColour
-               }
-             }), (0, sf.jsx)("div", {
-               className: "UiCurrencyAmount",
- ... (60 more removed lines; see GitHub link above)
+     function Yf(xx, Ex) {
+       const Hx = [];
+       for (const Kx in xx) {
+         const rx = xx[Kx].loadout;
+         (null === rx || void 0 === rx ? void 0 : rx.kind) === Ex && Hx.push({
+           key: Kx,
+           item: xx[Kx],
+           meta: rx
```

#### 303. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6930-L6977` → after: `L6270-L6274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6270-L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6270-L6274) · [Before (L6930-L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6930-L6977)

```diff
-       };
-       for (const ef of tf) Df((0, ca.f)(ef.name, ef.cosmetics, ef.ranks), Lf("worldSocial:inThisWorld"));
-       if ("loaded" === nf.state.status)
-         for (const ef of nf.state.recentPlayers) ef.preview.name && !ef.preview.isError && Df({
-           ...ef.preview,
-           location: {
-             status: "offline"
-           }
-         }, Lf("worldSocial:playedWithYou"));
-       const zf = ff => {
-         af((tf => [...tf, ff])), bf(ff).finally((() => {
-           af((tf => tf.filter((tf => tf !== ff))))
-         }))
-       };
-       return (0, sf.jsx)(sf.Fragment, {
-         children: df.map(((ff, tf) => {
- ... (32 more removed lines; see GitHub link above)
+       }
+       return Hx.sort(((xx, Ex) => {
+         const Hx = df(xx.meta) - df(Ex.meta);
+         return 0 !== Hx ? Hx : xx.meta.free !== Ex.meta.free ? xx.meta.free ? -1 : 1 : xx.key.localeCompare(Ex.key)
+       }))
```

#### 304. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6979-L6985` → after: `L6276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6276) · [Before (L6979-L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6979-L6985)

```diff
-     var za = If(40601),
-       ua = If(2791),
-       Xa = If(429),
-       oa = If(1820),
-       Ca = If(3055),
-       wa = If(6350);
-     const Ua = ["auto", "auto_existing"];
+     const Sf = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];
```

#### 305. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6988` → after: `L6279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6279) · [Before (L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6988)

```diff
-       return Ua.includes(ff)
+       return "gun" === xx.kind ? Sf.indexOf(xx.gunClass) : 0
```

#### 306. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6992-L6993` → after: `L6284-L6296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6284-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6284-L6296) · [Before (L6992-L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6992-L6993)

```diff
-       const If = (0, Xa.ab)(ff);
-       return null !== tf && (0, Xa.ab)(tf) === If || (0, wa.b)().some((ff => (0, Xa.ab)(ff.name) === If))
+       var Hx, Kx, rx;
+       const vx = pf.d[xx];
+       if (!vx) return null;
+       const Bx = {
+         ...vx,
+         ...Ex
+       };
+       return {
+         damage: Bx.damage * (null !== (Hx = Bx.shotPelletCount) && void 0 !== Hx ? Hx : 1),
+         fireRate: af(Bx.fireRate, null !== (Kx = Bx.burstCount) && void 0 !== Kx ? Kx : 1, null !== (rx = Bx.burstDelay) && void 0 !== rx ? rx : 0),
+         accuracy: -(Bx.altInaccuracyStanding + Bx.altInaccuracyFromShot),
+         clipSize: Bx.clipSize
+       }
```

#### 307. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6997-L6998` → after: `L6299-L6300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6299-L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6299-L6300) · [Before (L6997-L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L6997-L6998)

```diff
-     function Oa(ff) {
-       return `worldSocialSeen:${ff}`
+     function af(xx, Ex, Hx) {
+       return 6e4 * Ex / (6e4 / xx + (Ex - 1) * Hx)
```

#### 308. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7001-L7002` → after: `L6303-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6303-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6303-L6306) · [Before (L7001-L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7001-L7002)

```diff
-     function ka(ff) {
-       return !ff || Ta.has(ff) || !0 === Of.l.getItem(Oa(ff))
+     function Rf(xx, Ex, Hx, Kx) {
+       if ("accuracy" !== xx) return Hx <= 0 ? 1 : Ex / Hx;
+       const rx = Math.sqrt(-Kx) - Math.sqrt(-Hx);
+       return rx <= 0 ? 1 : 1 - (Math.sqrt(-Ex) - Math.sqrt(-Hx)) / rx * .94
```

#### 309. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7006` → after: `L6310-L6319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6310-L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6310-L6319) · [Before (L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7006)

```diff
-       ff && !Ta.has(ff) && (Ta.add(ff), Of.l.setItem(Oa(ff), !0))
+       let {
+         iconName: Ex
+       } = xx;
+       return tx.gameBridge.lookup("isItemName", Ex) ? (0, hx.jsx)(VB.e, {
+         itemName: Ex,
+         amount: 1
+       }) : (0, hx.jsx)(ox.c, {
+         name: Ex,
+         className: "2x"
+       })
```

#### 310. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7013-L7015` → after: `L6324-L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6324-L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6324-L6326) · [Before (L7013-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7013-L7015)

```diff
-         show: tf,
-         onClose: If,
-         opener: bf
+         currency: Ex,
+         className: Hx,
+         iconRef: Kx
```

#### 311. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7017-L7024` → after: `L6328-L6335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6328-L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6328-L6335) · [Before (L7017-L7024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7017-L7024)

```diff
-       const {
-         lobbyName: Lf,
-         shownLobbyName: nf
-       } = (0, pf.i)("connectedGame");
-       return (0, ef.useEffect)((() => {
-         tf && (0, fe.reportAnalyticsClick)({
-           id: "world_social.open",
-           value: bf
+       return (0, hx.jsx)("span", {
+         ref: Kx,
+         className: Hx,
+         style: {
+           color: Ex.iconColour
+         },
+         children: (0, hx.jsx)(tf, {
+           iconName: Ex.icon
```

#### 312. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7045-L7047` → after: `L6353-L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6353-L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6353-L6359) · [Before (L7045-L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7045-L7047)

```diff
-         lobbyName: If,
-         worldCode: bf,
-         onClose: Lf
+         entry: Ex,
+         stats: Hx,
+         bars: Kx,
+         compared: rx,
+         buy: vx,
+         canAfford: cx,
+         currency: Tx
```

#### 313. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7051-L7134` → after: `L6363-L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6363-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6363-L6365) · [Before (L7051-L7134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7051-L7134)

```diff
-       } = (0, kf.B)(), Ef = (0, ef.useRef)(null), {
-         settings: af,
-         loading: df,
-         answered: Df,
-         change: zf,
-         retry: uf
-       } = (0, na.g)(If), Xf = (0, aE.i)(), of = (0, pf.i)("players"), Cf = (0, pf.i)("hiddenPlayerNames"), [wf, Jf] = (0, ef.useState)([]), [rf, Tf] = (0, ef.useState)([]), [Of, Kf] = (0, ef.useState)(!1), lf = (0, la.c)(), Bf = (0, ef.useMemo)((() => {
-         var ff, tf;
-         const If = null === of.localId ? null : null !== (ff = null === (tf = of.byId[of.localId]) || void 0 === tf ? void 0 : tf.name) && void 0 !== ff ? ff : null;
-         return of.ids.flatMap((ff => {
-           const tf = of.byId[ff];
-           return null !== tf && void 0 !== tf && tf.name && tf.name !== If ? [{
-             name: tf.name,
-             cosmetics: tf.cosmetics,
-             ranks: tf.ranks
-           }] : []
- ... (68 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), {
+         meta: Px
+       } = Ex;
```

#### 314. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7136-L7328` → after: `L6367-L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6367-L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6367-L6388) · [Before (L7136-L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7136-L7328)

```diff
-         ref: Ef,
-         className: "WorldSocialPopup AnimFadeInScaleUp",
-         tabIndex: -1,
-         onKeyDown: ff => {
-           ff.target === ff.currentTarget && " " === ff.key && ff.preventDefault()
-         },
-         role: "dialog",
-         "aria-modal": "true",
-         "aria-labelledby": "WorldSocialTitle",
-         children: [(0, sf.jsxs)("div", {
-           className: "WorldSocialHeader",
-           children: [(0, sf.jsx)("h2", {
-             id: "WorldSocialTitle",
-             className: "WorldSocialTitle SmallTextBold",
-             children: nf("worldSocial:title")
-           }), (0, sf.jsx)(xe.o, {
- ... (177 more removed lines; see GitHub link above)
+         className: Bx()("LoadoutCard", "LoadoutGunCard", {
+           LoadoutCardEquipped: Px.equipped,
+           LoadoutCardLocked: !Px.unlocked
+         }),
+         children: [!Px.unlocked && (0, hx.jsx)(ox.c, {
+           name: "lock",
+           className: "LoadoutCardLock"
+         }), (0, hx.jsx)("div", {
+           className: "LoadoutGunArt",
+           children: (0, hx.jsx)(VB.e, {
+             itemName: Px.gun,
+             amount: 0,
+             gunTransform: "none"
+           })
+         }), (0, hx.jsxs)("div", {
+           className: "LoadoutCardTitle",
+ ... (6 more added lines; see GitHub link above)
```

#### 315. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7332-L7342` → after: `L6392-L6421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6392-L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6392-L6421) · [Before (L7332-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7332-L7342)

```diff
-         }), lf && (0, sf.jsxs)(xe.db, {
-           className: "WorldSocialManageLobby SmallTextLight",
-           onClick: () => {
-             (0, Ba.h)({
-               page: "players",
-               source: "invite_popup"
-             }), Lf()
-           },
-           children: [(0, sf.jsx)(mf.b, {
-             name: "users-gear"
-           }), " ", nf("lobbyManageEntry:manageLobby")]
+         }), Hx && Kx && (0, hx.jsx)("div", {
+           className: "LoadoutStats",
+           children: Gf.map((xx => {
+             const Ex = rx ? function(xx, Ex) {
+               const Hx = Math.max(Math.abs(xx), Math.abs(Ex), 1);
+               return Math.abs(xx - Ex) / Hx < .05 ? null : xx > Ex ? "better" : "worse"
+             }(Hx[xx], rx[xx]) : null;
+             return (0, hx.jsxs)("div", {
+               className: "LoadoutStat",
+               children: [(0, hx.jsx)("span", {
+                 children: px(`loadoutShop:${xx}`)
+               }), (0, hx.jsx)("div", {
+                 className: "LoadoutBar",
+                 children: (0, hx.jsx)("i", {
+                   className: Bx()({
+                     LoadoutBarBetter: "better" === Ex,
+ ... (14 more added lines; see GitHub link above)
```

#### 316. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7350-L7352` → after: `L6428-L6431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6428-L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6428-L6431) · [Before (L7350-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7350-L7352)

```diff
-         show: tf,
-         onClose: If,
-         option: bf
+         entry: Ex,
+         buy: Hx,
+         canAfford: Kx,
+         currency: rx
```

#### 317. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7354-L7414` → after: `L6433-L6461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6433-L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6433-L6461) · [Before (L7354-L7414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7354-L7414)

```diff
-       const Lf = (0, pf.g)("connectedGame", (ff => (0, Aa.c)(ff) ? ff.lobbyName : null));
-       return function(ff) {
-         const {
-           gameEntrySource: tf,
-           loadingOverlayVisible: If
-         } = (0, rf.m)(["gameEntrySource", "loadingOverlayVisible"]), {
-           userContext: bf
-         } = (0, Uf.c)(), Lf = (0, pf.i)("localPlayerAlive"), nf = (0, pf.g)("players", (ff => null !== ff.localId && void 0 !== ff.byId[ff.localId])), Ef = (0, Cf.p)(), af = (0, ef.useRef)(null), df = (0, ef.useRef)(null), sf = "worldCreation" === tf, Df = bf.whamm, zf = bf.getPe … [truncated]
-         (0, ef.useEffect)((() => {
-           var tf;
-           null !== ff && (null === (tf = df.current) || void 0 === tf ? void 0 : tf.lobbyName) !== ff && null !== Pa(ff, sf, Df, zf) && (df.current = (0, na.d)(ff))
-         }), [sf, ff, Df, zf]), (0, ef.useEffect)((() => {
-           if (null !== ff && (!If && Lf && nf)) return Ef.whenShown((() => {
-             var tf;
-             const If = af.current === ff ? null : Pa(ff, sf, Df, zf);
-             if (null === If) return;
- ... (45 more removed lines; see GitHub link above)
+       const {
+         meta: vx
+       } = Ex;
+       return (0, hx.jsxs)("div", {
+         className: Bx()("LoadoutCard", "LoadoutPerkCard", {
+           LoadoutCardEquipped: vx.equipped,
+           LoadoutCardLocked: !vx.unlocked
+         }),
+         children: [!vx.unlocked && (0, hx.jsx)(ox.c, {
+           name: "lock",
+           className: "LoadoutCardLock"
+         }), (0, hx.jsx)("div", {
+           className: "LoadoutPerkIcon",
+           children: (0, hx.jsx)(ox.c, {
+             name: vx.icon
+           })
+ ... (13 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7424-L7440` → after: `L6466-L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6466-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6466-L6512) · [Before (L7424-L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7424-L7440)

```diff
-       Va.add(ff), Of.m.setItem(`worldSocialShown:${ff}`, !0)
-     }
- 
-     function Pa(ff, tf, If, bf) {
-       return ja(ff) ? null : function(ff) {
-         let {
-           justMade: tf,
-           playerId: If,
-           lobbyName: bf,
-           personalWorld: ef
-         } = ff;
-         return tf ? "auto" : !ka(If) && ra(bf, ef) ? "auto_existing" : null
-       }({
-         justMade: tf,
-         playerId: If,
-         lobbyName: ff,
- ... (1 more removed lines; see GitHub link above)
+       let {
+         entry: Ex,
+         buy: Hx,
+         canAfford: Kx,
+         currency: rx
+       } = xx;
+       const {
+         t: vx
+       } = (0, fx.J)(), {
+         meta: cx,
+         item: px
+       } = Ex, Px = () => {
+         Hx(Ex.key, px)
+       };
+       return (0, hx.jsxs)("div", {
+         className: "LoadoutCardFoot",
+ ... (31 more added lines; see GitHub link above)
```

#### 319. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7446` → after: `L6518-L6523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6518-L6523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6518-L6523) · [Before (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7446)

```diff
-         answer: tf
+         shopInfo: Ex,
+         selectedCategoryKey: Hx,
+         selectCategory: rx,
+         buy: vx,
+         canAfford: Bx,
+         currencyAmounts: ox
```

#### 320. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7448-L7527` → after: `L6525-L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6525-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6525-L6592) · [Before (L7448-L7527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7448-L7527)

```diff
-       return null !== tf && "settings" in tf && !tf.settings.canManage
-     }
-     const ma = 500,
-       ha = 3e4;
- 
-     function va(ff) {
-       return "inGame" === rf.c.get("gameState") && Xf.gameBridge.latest("connectedGame").lobbyName === ff
-     }
- 
-     function Na() {
-       return (0, QI.f)() || rf.c.get("loadingOverlayVisible") || (0, gt.l)()
-     }
-     var Ga = If(39695),
-       Za = If(5470),
-       xa = If(2387),
-       ia = If(5463);
- ... (64 more removed lines; see GitHub link above)
+       const {
+         t: cx
+       } = (0, fx.J)(), Tx = Pf(Ex), {
+         loadout: px,
+         items: Px
+       } = Ex[Hx], Zx = xx => Bx(xx, (0, XB.c)(xx, null)), jx = {
+         buy: (xx, Ex) => {
+           Zx(Ex) && vx(xx, Ex)
+         },
+         affordable: Zx,
+         currencyAmounts: ox
+       };
+       return (0, hx.jsx)("div", {
+         className: "LoadoutShopHost",
+         children: (0, hx.jsxs)("div", {
+           className: "LoadoutShop",
+ ... (52 more added lines; see GitHub link above)
```

#### 321. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7530` → after: `L6595-L6596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6595-L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6595-L6596) · [Before (L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7530)

```diff
-       }));
+       })
+     }
```

#### 322. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7532-L7533` → after: `L6598-L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6598-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6598-L6599) · [Before (L7532-L7533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7532-L7533)

```diff
-     function pa(ff) {
-       return 1.3 * ff
+     function Ff(xx, Ex) {
+       return Ex.currency ? null === xx || void 0 === xx ? void 0 : xx[Ex.currency] : void 0
```

#### 323. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7535-L7680` → after: `L6601-L6602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6601-L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6601-L6602) · [Before (L7535-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7535-L7680)

```diff
-     const Fa = (0, ef.memo)((function(ff) {
-         let {
-           show: tf,
-           onOpen: If,
-           onClose: bf
-         } = ff;
-         const [Lf, nf] = (0, ef.useState)(null), [Ef, af] = (0, ef.useState)(""), [df, Df] = (0, ef.useState)(0), [zf, uf] = (0, ef.useState)(null), [of, Cf] = (0, ef.useState)({
-           text: "",
-           textSize: 0
-         }), wf = (ff, tf) => zf ? (0, Ga.q)(ff, tf, zf.width, zf.height) : (0, Ga.j)(ff, tf), Uf = ff => {
-           af(wf(Ef, ff)), Df(ff), Of.l.setItem("lastBoardTextSize", ff)
-         }, Jf = () => {
-           bf(), zf && Ef === of.text && df === of.textSize || Xf.gameBridge.send("writeOnBoard", {
-             pos: Lf,
-             text: Ef,
-             Xd: (0, Ga.t)(of.text),
- ... (130 more removed lines; see GitHub link above)
+ 
+     function Xf(xx) {
```

#### 324. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7682-L7684` → after: `L6604-L6605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6604-L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6604-L6605) · [Before (L7682-L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7682-L7684)

```diff
-         show: tf,
-         onOpen: If,
-         onClose: bf
+         points: Ex,
+         reached: Hx
```

#### 325. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7686-L7799` → after: `L6607-L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6607-L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6607-L6624) · [Before (L7686-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7686-L7799)

```diff
-       const [Lf, nf] = (0, ef.useState)(""), [Ef, df] = (0, ef.useState)(0), [Df, zf] = (0, ef.useState)(!1), [uf, of] = (0, ef.useState)(["", "", "", "", "", "", "", "", "", ""]), [Cf, wf] = (0, ef.useState)("Title"), [Uf, Jf] = (0, ef.useState)(!0), [rf, Tf] = (0, ef.useState)( … [truncated]
-       (0, af.e)("EditBook", (ff => {
-         let {
-           pages: tf,
-           title: bf,
-           isPublished: ef
-         } = ff;
-         var Lf;
-         Wt.featureFlags.canSeePlayerWrittenText && (null !== tf ? (of(tf), nf(null !== (Lf = tf[0]) && void 0 !== Lf ? Lf : ""), wf(bf), df(0), zf(!1), Jf(!ef), Tf(!1), If()) : of(["", "", "", "", "", "", "", "", "", ""]))
-       }));
-       const Of = (0, ef.useRef)(null),
-         kf = (0, ef.useRef)(null);
-       qa(Of, tf), (0, pt.t)(Of, {
-         kind: "book"
-       }), (0, pt.t)(kf, {
-         kind: "bs"
- ... (98 more removed lines; see GitHub link above)
+       const {
+         t: Kx
+       } = (0, fx.J)();
+       return (0, hx.jsxs)("div", {
+         className: Bx()("LoadoutStep", {
+           LoadoutStepReached: Hx
+         }),
+         title: Kx("loadoutShop:pointsTooltip", {
+           points: Ex
+         }),
+         children: [(0, hx.jsx)(ox.c, {
+           name: "arrow-right",
+           className: "LoadoutStepArrow"
+         }), (0, hx.jsxs)("span", {
+           children: [Hx && (0, hx.jsx)(ox.c, {
+             name: "check"
+ ... (2 more added lines; see GitHub link above)
```

#### 326. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7803-L7805` → after: `L6628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6628) · [Before (L7803-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7803-L7805)

```diff
-     }));
-     var Id = If(3984),
-       bd = If(11176);
+     }
```

#### 327. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7809-L7810` → after: `L6632-L6635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6632-L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6632-L6635) · [Before (L7809-L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7809-L7810)

```diff
-         show: tf,
-         buttons: If
+         slot: Ex,
+         items: Hx,
+         selected: Kx,
+         onClick: rx
```

#### 328. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7814-L7854` → after: `L6639-L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6639-L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6639-L6672) · [Before (L7814-L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7814-L7854)

```diff
-       } = (0, kf.B)(), Lf = (0, ef.useRef)(null);
-       return (0, ef.useEffect)((() => {
-         var ff, If;
-         const bf = tf ? (0, Id.x)() : null;
-         if (!bf || !(0, ft.i)()) return;
-         const ef = (0, Id.k)().findIndex((ff => ff.id === bf));
-         (0, bd.p)(null !== (ff = null === (If = Lf.current) || void 0 === If ? void 0 : If.children[ef]) && void 0 !== ff ? ff : null)
-       }), [tf]), 0 === If.length ? null : (0, sf.jsx)("div", {
-         ref: Lf,
-         className: "ClientGameInventoryButtons",
-         onPointerDown: ff => {
-           ff.stopPropagation()
-         },
-         onPointerUp: ff => {
-           ff.stopPropagation()
-         },
- ... (25 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), {
+         config: cx
+       } = Ex, Tx = "gun" === cx.slot ? gf(Yf(Hx, "gun")) : gf(Yf(Hx, "perk")), px = "gun" === cx.slot ? vx("loadoutShop:gun") : vx("loadoutShop:tier", {
+         tier: cx.tier
+       });
+       return (0, hx.jsxs)("button", {
+         type: "button",
+         className: Bx()("LoadoutSlot", {
+           LoadoutSlotSelected: Kx,
+           LoadoutSlotEmpty: !Tx
+         }),
+         "data-pad-tab": !0,
+         "data-pad-selected": Kx ? "true" : void 0,
+         "aria-pressed": Kx,
+         onClick: rx,
+         children: [(0, hx.jsxs)("span", {
+ ... (18 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7868-L7885` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6678) · [Before (L7868-L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7868-L7885)

```diff
-       let {
-         draggedInfo: {
-           name: If,
-           attributes: bf,
-           amount: ef
-         },
-         toAddRef: Lf
-       } = ff;
-       return (0, sf.jsx)("div", {
-         className: "DraggedInvenItem",
-         ref: Lf,
-         children: (0, sf.jsx)(Rf.c, {
-           itemName: If,
-           amount: ef,
-           enchantmentTier: null === bf || void 0 === bf || null === (tf = bf.customAttributes) || void 0 === tf ? void 0 : tf.enchantmentTier,
-           bar: (0, gf.h)(bf)
- ... (2 more removed lines; see GitHub link above)
+       return null !== (Ex = xx.find((xx => xx.meta.equipped))) && void 0 !== Ex ? Ex : null
```

#### 330. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7890-L7892` → after: `L6683-L6686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6683-L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6683-L6686) · [Before (L7890-L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7890-L7892)

```diff
-         className: tf = "",
-         displayInfo: If,
-         domRef: bf
+         items: Ex,
+         buy: Hx,
+         affordable: Kx,
+         currencyAmounts: rx
```

#### 331. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7894-L7900` → after: `L6688-L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6688-L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6688-L6723) · [Before (L7894-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7894-L7900)

```diff
-       return (0, sf.jsxs)("div", {
-         className: `InvenHoveredItemInfo SmallTextBold ${tf}`,
-         ref: bf,
-         children: [(0, sf.jsx)(df.d, {
-           text: (0, Wf.wb)(If.name, {
-             fontStyle: If.fontStyle
-           })
+       const {
+         t: vx
+       } = (0, fx.J)(), Bx = Yf(Ex, "gun"), ox = gf(Bx), cx = {};
+       for (const {
+           meta: fx
+         }
+         of Bx) {
+         const xx = Tf.d.get(`${fx.gun}GunStats`),
+           Ex = uf(fx.gun, xx);
+         Ex && (cx[fx.gun] = Ex)
+       }
+       const Tx = function(xx) {
+           const Ex = {},
+             Hx = {};
+           for (const rx of Gf) {
+             Ex[rx] = -1 / 0, Hx[rx] = 1 / 0;
+ ... (20 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7902-L7905` → after: `L6725-L6734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6725-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6725-L6734) · [Before (L7902-L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7902-L7905)

```diff
-           className: "InvenHoveredItemInfoDescription",
-           children: (0, sf.jsx)(df.d, {
-             text: If.desc
-           })
+           className: "LoadoutGunGrid",
+           children: Bx.map((xx => (0, hx.jsx)(Qf, {
+             entry: xx,
+             stats: cx[xx.meta.gun],
+             bars: Tx[xx.meta.gun],
+             compared: xx.meta.equipped ? void 0 : px,
+             buy: Hx,
+             canAfford: Kx(xx.item),
+             currency: Ff(rx, xx.item)
+           }, xx.key)))
```

#### 333. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7912-L7913` → after: `L6757-L6761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6757-L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6757-L6761) · [Before (L7912-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7912-L7913)

```diff
-         info: tf,
-         draggedInfo: If
+         count: Ex,
+         max: Hx,
+         canReset: rx,
+         onReset: vx,
+         onDone: cx
```

#### 334. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7915-L7940` → after: `L6763-L6773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6763-L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6763-L6773) · [Before (L7915-L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7915-L7940)

```diff
-       const bf = (0, ef.useRef)(null);
-       return (0, ef.useLayoutEffect)((() => {
-         const ff = bf.current,
-           {
-             left: If,
-             top: ef
-           } = function(ff, tf, If, bf) {
-             const ef = bf.left * If.width / 100 + 4,
-               Lf = If.width - bf.right * If.width / 100 - 4 - tf.width,
-               nf = bf.top * If.height / 100 + 4,
-               Ef = If.height - 4 - tf.height;
-             return {
-               left: Math.max(ef, Math.min(ff.x - tf.width / 2, Lf)),
-               top: Math.max(nf, Math.min(ff.y - 48 - tf.height, Ef))
-             }
-           }({
- ... (10 more removed lines; see GitHub link above)
+       const {
+         t: Tx
+       } = (0, fx.J)(), [px, Px] = (0, Kx.useState)(!1);
+       return (0, Kx.useEffect)((() => {
+         if (!px) return;
+         const xx = window.setTimeout((() => {
+           Px(!1)
+         }), 3e3);
+         return () => {
+           window.clearTimeout(xx)
+         }
```

#### 335. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L7942-L8006` → after: `L6775-L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6775-L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6775-L6820) · [Before (L7942-L8006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L7942-L8006)

```diff
-         className: "LongHoldSplitInfoUI SmallTextBold",
-         ref: bf,
-         children: [(0, sf.jsx)("div", {
-           className: "LongHoldSplitInfoUIInner",
-           style: {
-             width: If.amount / tf.maxAmount * 100 + "%"
-           }
-         }), (0, sf.jsxs)("div", {
-           className: "LongHoldSplitInfoUIText",
-           children: [If.amount, "/", tf.maxAmount]
-         })]
-       })
-     }
-     var ud = If(876);
-     const Xd = (0, ef.memo)((function(ff) {
-       let {
- ... (49 more removed lines; see GitHub link above)
+         className: "BedwarsQuickBuyEditBar",
+         children: [(0, hx.jsx)("span", {
+           className: "BedwarsQuickBuyEditLabel",
+           children: Tx("bedwarsShop:editing")
+         }), (0, hx.jsxs)(WE.b, {
+           level: 2,
+           surface: "sunken",
+           as: "span",
+           className: Bx()("BedwarsQuickBuyEditCount", {
+             BedwarsQuickBuyEditCountFull: Ex >= Hx
+           }),
+           title: Tx("bedwarsShop:pinnedCount", {
+             pinned: Ex,
+             max: Hx
+           }),
+           children: [(0, hx.jsx)(ox.c, {
+ ... (30 more added lines; see GitHub link above)
```

#### 336. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8008` → after: `L6822-L6823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6822-L6823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6822-L6823) · [Before (L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8008)

```diff
-     }));
+     }
+     var mf = Hx(37526);
```

#### 337. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8012-L8016` → after: `L6827-L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6827-L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6827-L6829) · [Before (L8012-L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8012-L8016)

```diff
-         className: tf = "",
-         Aa: If,
-         onPasskeyUpdated: bf,
-         confirmText: ef,
-         onConfirm: Lf
+         item: Ex,
+         state: Hx,
+         currency: Kx
```

#### 338. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8020-L8038` → after: `L6833-L6855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6833-L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6833-L6855) · [Before (L8020-L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8020-L8038)

```diff
-       } = (0, kf.B)();
-       return (0, sf.jsxs)("div", {
-         className: `${tf} IronChestPasskeyInput`,
-         children: [(0, sf.jsx)("div", {
-           className: "SmallTextBold IronChestPasskeyInputTitle",
-           children: nf("ironChest:passkeyInputTitle")
-         }), (0, sf.jsx)("div", {
-           className: "IronChestPasskeyInputRow",
-           children: new Array(ud.d.ironChestPasskeyLength).fill(0).map(((ff, tf) => (0, sf.jsx)(Cd, {
-             digit: If[tf],
-             onPasskeyDigitUpdated: ff => {
-               const ef = [...If];
-               ef[tf] = ff, bf(ef)
-             }
-           }, tf)))
-         }), (0, sf.jsx)(xe.q, {
- ... (3 more removed lines; see GitHub link above)
+       } = (0, fx.J)();
+       if ("done" === Hx || "lost" === Hx) {
+         var vx;
+         const xx = null === (vx = Ex.bedwars) || void 0 === vx ? void 0 : vx.tiers,
+           Kx = void 0 !== xx && xx.owned >= xx.total;
+         return (0, hx.jsxs)("span", {
+           className: "BedwarsTilePrice",
+           children: [(0, hx.jsx)(ox.c, {
+             name: "done" === Hx ? "check" : "xmark"
+           }), Kx && rx("bedwarsShop:max"), !Kx && Ex.buyButtonText && (0, hx.jsx)(UB.c, {
+             text: Ex.buyButtonText
+           })]
+         })
+       }
+       return (0, hx.jsxs)("span", {
+         className: "BedwarsTilePrice",
+ ... (7 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8045-L8046` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6863) · [Before (L8045-L8046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8045-L8046)

```diff
-         digit: tf,
-         onPasskeyDigitUpdated: If
+         item: Hx
```

#### 340. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8048-L8070` → after: `L6865-L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6865-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6865-L6873) · [Before (L8048-L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8048-L8070)

```diff
-       return (0, sf.jsx)("div", {
-         className: "IronChestPasskeyDigitInputWrapper",
-         children: (0, sf.jsxs)("div", {
-           className: "IronChestPasskeyDigitInput",
-           children: [(0, sf.jsx)(xe.q, {
-             className: "IronChestPasskeyChangeDigitButton",
-             onClick: () => {
-               If(Wf.d.mod(tf + 1, 10))
-             },
-             children: (0, sf.jsx)(mf.b, {
-               name: "angle-up"
-             })
-           }), (0, sf.jsx)("div", {
-             className: "SmallTextBold IronChestPasskeyDigit",
-             children: tf
-           }), (0, sf.jsx)(xe.q, {
- ... (7 more removed lines; see GitHub link above)
+       return (0, hx.jsx)("span", {
+         className: "BedwarsTileArt",
+         children: (0, hx.jsxs)("span", {
+           className: "BedwarsTileArtBox",
+           children: [Hx.image && (0, hx.jsx)(lB, {
+             item: Hx
+           }), (null !== (Ex = Hx.amount) && void 0 !== Ex ? Ex : 0) > 1 && (0, hx.jsx)("b", {
+             className: "BedwarsTileAmount",
+             children: Hx.amount
```

#### 341. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8091-L8096` → after: `L6882-L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6882-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6882-L6889) · [Before (L8091-L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8091-L8096)

```diff
-         specialItemInfo: tf,
-         setHovered: If,
-         pointerDown: bf,
-         pointerUp: Lf,
-         enchantingTablePosition: nf,
-         enchantingTableBlockName: Ef
+         itemKey: Tx,
+         keyCode: px,
+         touch: Px,
+         item: Zx,
+         state: jx,
+         currency: Yx,
+         waiting: Sx,
+         actions: dx
```

#### 342. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8100-L8108` → after: `L6893-L6910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6893-L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6893-L6910) · [Before (L8100-L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8100-L8108)

```diff
-       } = (0, kf.B)(), [df, Df] = (0, ef.useState)(null), [zf, uf] = (0, ef.useState)(null), of = (0, Tf.j)("auraPerLevel"), Cf = wd((0, pf.i)("aura"), of);
-       (0, ef.useEffect)((() => {
-         if (!tf) return void Df(null);
-         let ff = !0;
-         return Xf.gameBridge.query("enchantingOffer", {
-           slot: tf.idx,
-           name: tf.name,
-           blockName: Ef
-         }).then((If => {
+       } = (0, fx.J)(), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)({
+         itemKey: Tx,
+         state: jx,
+         actions: dx
+       });
+       ax.current = {
+         itemKey: Tx,
+         state: jx,
+         actions: dx
+       };
+       const Rx = (0, Kx.useRef)(null),
+         tx = (0, Kx.useRef)(0),
+         Ax = (0, Kx.useRef)(0),
+         bx = (0, Kx.useRef)(null),
+         Qx = (0, Kx.useRef)(!1),
+         nx = !0 === (null === (Ex = Zx.bedwars) || void 0 === Ex ? void 0 : Ex.stackable),
+ ... (2 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8110-L8128` → after: `L6912-L6927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6912-L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6912-L6927) · [Before (L8110-L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8110-L8128)

```diff
-           let {
-             perks: Lf,
-             options: nf
-           } = If;
-           if (!ff) return;
-           const Ef = {
-             isEnchantable: Lf.length > 0,
-             possibleEnchantments: Lf,
-             options: nf.map((ff => {
-               let {
-                 level: tf,
-                 odds: If
-               } = ff;
-               return {
-                 level: tf,
-                 possibilities: Object.fromEntries(If.map(((ff, tf) => [`Tier ${tf+1}`, ff])))
- ... (3 more removed lines; see GitHub link above)
+           window.clearTimeout(tx.current), window.clearInterval(Ax.current), null === (xx = bx.current) || void 0 === xx || xx.abort(), bx.current = null, Rx.current = null, null === (Ex = ux.current) || void 0 === Ex || Ex.classList.remove("BedwarsTileHolding")
+         };
+       (0, Kx.useEffect)((() => Dx), []);
+       return (0, hx.jsxs)("button", {
+         ref: ux,
+         type: "button",
+         className: Bx()("BedwarsTile", `BedwarsTile-${jx}`),
+         "data-key-code": null !== px && void 0 !== px ? px : void 0,
+         "aria-disabled": "done" === jx || "lost" === jx || void 0,
+         "data-pad-repeat": null !== (rx = (0, eB.b)(Zx)) && void 0 !== rx ? rx : void 0,
+         "data-pad-repeat-wait": Sx || void 0,
+         onPointerDown: xx => {
+           if (xx.button > 0 || (0, JB.q)(xx.nativeEvent)) return;
+           Dx(), Qx.current = !1, Rx.current = {
+             x: xx.clientX,
+             y: xx.clientY
```

#### 344. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8130-L8137` → after: `L6929-L6949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6929-L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6929-L6949) · [Before (L8130-L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8130-L8137)

```diff
-           Df(Ef), (ff => {
-             const tf = ff.options.map((ff => Object.entries(ff.possibilities).map((ff => {
-               let [tf, If] = ff;
-               return {
-                 str: `${tf}: ${If>0?If<.01?If.toPrecision(1):If.toFixed(2):0}%\n`,
-                 style: {
-                   color: Wf.nb[tf]
-                 }
+           const Ex = "mouse" !== xx.pointerType;
+           tx.current = window.setTimeout((() => {
+             (xx => {
+               const Ex = ux.current;
+               if (!Rx.current || !Ex) return;
+               const Hx = nx && "buy" === ax.current.state;
+               if ((Hx || xx) && (Qx.current = !0, xx && ax.current.actions.showTip(ax.current.itemKey, Ex), Hx && ax.current.actions.attempt(ax.current.itemKey, Ex, !1))) {
+                 Ex.classList.add("BedwarsTileHolding");
+                 const xx = new AbortController;
+                 window.addEventListener("pointerdown", Dx, {
+                   capture: !0,
+                   signal: xx.signal
+                 }), window.addEventListener("blur", Dx, {
+                   signal: xx.signal
+                 }), document.addEventListener("visibilitychange", Dx, {
+                   signal: xx.signal
+ ... (5 more added lines; see GitHub link above)
```

#### 345. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8139-L8316` → after: `L6951-L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6951-L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6951-L6991) · [Before (L8139-L8316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8139-L8316)

```diff
-             }))));
-             uf(tf)
-           })(Ef)
-         })), () => {
-           ff = !1
-         }
-       }), [tf, nf, Ef]);
-       const wf = [];
-       for (let ef = 0; ef < rd.e; ef++) {
-         const ff = null === df || void 0 === df ? void 0 : df.options[ef],
-           bf = !ff || null === Cf || ff.level > Cf;
-         wf.push((0, sf.jsx)(xe.i, {
-           className: "EnchantmentButton",
-           onPointerEnter: ff ? ff => null === If || void 0 === If ? void 0 : If()(!0, {
-             name: "",
-             desc: zf[ef]
- ... (162 more removed lines; see GitHub link above)
+             })(Ex)
+           }), 380)
+         },
+         onPointerMove: xx => {
+           const Ex = Rx.current;
+           !Ex || Qx.current || (0, QB.b)(Ex, xx) || window.clearTimeout(tx.current)
+         },
+         onPointerUp: Dx,
+         onPointerCancel: Dx,
+         onPointerLeave: xx => {
+           Dx(), "mouse" === xx.pointerType && dx.showTip(null, null)
+         },
+         onPointerEnter: xx => {
+           "mouse" === xx.pointerType && ux.current && dx.showTip(Tx, ux.current)
+         },
+         onContextMenu: xx => {
+ ... (25 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8318-L8379` → after: `L6993-L6996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6993-L6996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L6993-L6996) · [Before (L8318-L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8318-L8379)

```diff
-           }), (0, sf.jsx)("div", {
-             className: "SalvagingTableRight",
-             children: (0, sf.jsx)(xe.i, {
-               className: "SalvageButton",
-               onClick: uf ? () => {
-                 const {
-                   idx: ff,
-                   name: tf,
-                   amount: ef
-                 } = If;
-                 Xf.gameBridge.send("salvageItem", {
-                   slot: ff,
-                   name: tf,
-                   amount: ef
-                 }) && (zf(null), bf(null))
-               } : void 0,
- ... (46 more removed lines; see GitHub link above)
+           }), Zx.badge && (0, hx.jsx)("span", {
+             className: "BedwarsTileBadge",
+             children: (0, hx.jsx)(UB.c, {
+               text: Zx.badge.text
```

#### 347. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8392-L8404` → after: `L7022-L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7022-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7022-L7037) · [Before (L8392-L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8392-L8404)

```diff
-     function Sd(ff, tf, If) {
-       const bf = ff.trim().toLowerCase();
-       if ("" === bf) return 0;
-       let ef = null;
-       for (const Lf of tf) {
-         const ff = Lf.toLowerCase().indexOf(bf);
-         if (0 === ff) return 0;
-         ff > 0 && (ef = 1)
-       }
-       if (null !== ef) return ef;
-       for (const Lf of If)
-         if (Lf.toLowerCase().includes(bf)) return 2;
-       return null
+     function zf(xx) {
+       xx.animate([{
+         translate: "0"
+       }, {
+         translate: "-6px"
+       }, {
+         translate: "5px"
+       }, {
+         translate: "-4px"
+       }, {
+         translate: "3px"
+       }, {
+         translate: "0"
+       }], {
+         duration: 420
+       })
```

#### 348. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8408-L8414` → after: `L7041-L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7041-L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7041-L7072) · [Before (L8408-L8414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8408-L8414)

```diff
-       return ff.map((ff => {
-         var tf;
-         return ff ? {
-           name: ff.name,
-           amount: null !== (tf = ff.amount) && void 0 !== tf ? tf : 1
-         } : null
-       }))
+       var Ex, Hx;
+       let {
+         itemKey: Kx,
+         item: rx,
+         className: vx,
+         corner: ox,
+         extra: fx,
+         bar: cx,
+         ...Tx
+       } = xx;
+       return (0, hx.jsxs)("button", {
+         type: "button",
+         className: Bx()("BedwarsTile", "BedwarsEditTile", vx),
+         onContextMenu: xx => {
+           xx.preventDefault()
+         },
+ ... (16 more added lines; see GitHub link above)
```

#### 349. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8418-L8447` → after: `L7076-L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7076-L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7076-L7132) · [Before (L8418-L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8418-L8447)

```diff
-       return ff < 1e3 ? `${ff}` : ff < 1e4 ? Math.floor(ff / 100) / 10 + "k" : `${Math.floor(ff/1e3)}k`
-     }
-     var Rd = If(40617),
-       Pd = If(4534);
-     const yd = xe.i,
-       md = {
-         initialDelayMs: 400,
-         intervalMs: 100
-       },
-       hd = () => {
-         const ff = (0, Rt.d)();
-         return ff ? ff.getPadRepeatTiming(md) : md
-       };
- 
-     function vd(ff, tf, If) {
-       var bf, ef;
- ... (14 more removed lines; see GitHub link above)
+       let {
+         shopInfo: Ex,
+         categoryKey: Hx,
+         editable: rx,
+         draft: vx,
+         setDraft: cx,
+         touch: Tx,
+         tileStateOf: px,
+         currencyOf: Px,
+         keyCodes: Zx
+       } = xx;
+       const {
+         t: jx
+       } = (0, fx.J)(), Yx = rx.maxPins, [Sx, dx] = (0, Kx.useState)(null), Gx = null !== Sx && vx.includes(Sx) ? Sx : null, ux = function(xx) {
+         const [Ex, Hx] = (0, Kx.useState)(null), rx = (0, Kx.useRef)(null), vx = (0, Kx.useRef)(null), Bx = (0, Kx.useRef)(!1), ox = (0, Kx.useRef)(xx);
+         return ox.current = xx, (0, Kx.useEffect)((() => () => {
+ ... (41 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8449-L8452` → after: `L7134-L7169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7134-L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7134-L7169) · [Before (L8449-L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8449-L8452)

```diff
-         }), nf.push({
-           str: " "
-         }), nf.push(...(0, Wf.wb)((0, Hf.v)(tf, ff))), nf.push({
-           str: "\n"
+         }
+       }(((xx, Ex, Hx) => {
+         var Kx;
+         const rx = null === (Kx = document.elementFromPoint(Ex, Hx)) || void 0 === Kx ? void 0 : Kx.closest("[data-qb-slot]"),
+           Bx = rx ? Math.min(Number(rx.dataset.qbSlot), vx.length - 1) : -1; - 1 !== Bx && vx[Bx] !== xx && cx(kf(vx, xx, Bx))
+       })), ax = Ex[Hx].items;
+       if (Hx !== rx.categoryKey) return (0, hx.jsx)("div", {
+         className: "BedwarsShopGrid",
+         children: (0, Uf.w)(ax).map((xx => {
+           var Ex;
+           const Hx = ax[xx],
+             Kx = null === (Ex = Hx.bedwars) || void 0 === Ex ? void 0 : Ex.pin,
+             rx = void 0 !== Kx && vx.includes(Kx);
+           return (0, hx.jsx)(Nf, {
+             itemKey: xx,
+             item: Hx,
+ ... (20 more added lines; see GitHub link above)
```

#### 351. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8454-L8458` → after: `L7171-L7322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7171-L7322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7171-L7322) · [Before (L8454-L8458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8454-L8458)

```diff
-       }
-       return {
-         name: Lf,
-         desc: nf
-       }
+       });
+       const Rx = function(xx) {
+           const Ex = new Map;
+           for (const {
+               categoryKey: Kx,
+               tab: rx
+             }
+             of(0, Uf.k)(xx)) {
+             if (null === rx || "quickBuy" === rx) continue;
+             const vx = xx[Kx].items;
+             for (const xx in vx) {
+               var Hx;
+               const rx = null === (Hx = vx[xx].bedwars) || void 0 === Hx ? void 0 : Hx.pin;
+               void 0 === rx || Ex.has(rx) || Ex.set(rx, {
+                 categoryKey: Kx,
+                 itemKey: xx
+ ... (136 more added lines; see GitHub link above)
```

#### 352. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8463-L8464` → after: `L7342-L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7342-L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7342-L7350) · [Before (L8463-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8463-L8464)

```diff
-         name: tf,
-         Ed: If
+         tabs: Ex,
+         labels: Hx,
+         named: Kx,
+         selectedCategoryKey: rx,
+         selectCategory: vx,
+         quickBuyDot: Tx,
+         disabled: px,
+         editKey: Px,
+         manageLobby: Zx
```

#### 353. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8466` → after: `L7352-L7425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7352-L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7352-L7425) · [Before (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8466)

```diff
-       return `${tf}_${If}`
+       const {
+         t: jx
+       } = (0, fx.J)();
+       return (0, hx.jsxs)("nav", {
+         className: Bx()("BedwarsShopTabs", {
+           BedwarsShopTabsNamed: Kx
+         }),
+         "data-pad-tabs": "2",
+         children: [Ex.map(((xx, Ex) => {
+           var fx;
+           const {
+             categoryKey: Px,
+             tab: Zx
+           } = xx, jx = Px === rx, Yx = Hx[Ex];
+           return (0, hx.jsxs)(WE.b, {
+             level: 2,
+ ... (58 more added lines; see GitHub link above)
```

#### 354. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8471-L8507` → after: `L7430-L7476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7430-L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7430-L7476) · [Before (L8471-L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8471-L8507)

```diff
-       let {
-         onClick: If,
-         itemName: bf,
-         recipeId: Lf,
-         isSelected: Ef,
-         haveIngredients: af,
-         craftable: Df,
-         setHovered: zf,
-         padActions: uf,
-         marked: Xf,
-         lock: of,
-         itemInfo: Cf
-       } = ff;
-       const wf = (0, ef.useRef)(null);
-       return (0, Yd.f)(wf, {
-         press: ff => !af || "secondary" === ff && !Df ? (uf.refuse(), !1) : "primary" === ff ? (uf.choose(), !0) : uf.craft(),
- ... (21 more removed lines; see GitHub link above)
+       const Hx = function(xx) {
+           var Ex;
+           const Hx = (0, Uf.k)(xx).find((xx => {
+               let {
+                 tab: Ex
+               } = xx;
+               return "quickBuy" === Ex
+             })),
+             Kx = Hx && (null === (Ex = xx[Hx.categoryKey].bedwars) || void 0 === Ex ? void 0 : Ex.quickBuy);
+           return Hx && Kx ? {
+             categoryKey: Hx.categoryKey,
+             ...Kx
+           } : null
+         }(xx),
+         [rx, vx] = (0, Kx.useState)(null),
+         Bx = (0, Kx.useRef)(rx);
+ ... (31 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8509-L8510` → after: `L7478-L7482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7478-L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7478-L7482) · [Before (L8509-L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8509-L8510)

```diff
-         onPointerLeave: () => {
-           null === zf || void 0 === zf || zf(!1)
+         start: () => {
+           Hx && vx({
+             from: Hx.pins,
+             pins: [...Hx.pins]
+           })
```

#### 356. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8512-L8527` → after: `L7484-L7485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7484-L7485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7484-L7485) · [Before (L8512-L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8512-L8527)

```diff
-         children: [(0, sf.jsx)(Rf.c, {
-           itemName: bf,
-           amount: 1
-         }), Xf && (0, sf.jsx)("span", {
-           className: "CraftableItemMarkBadge",
-           "aria-hidden": "true",
-           children: "!"
-         }), of && (0, sf.jsxs)("span", {
-           className: "CraftableItemLockTag",
-           children: [(0, sf.jsx)(mf.b, {
-             name: "lock"
-           }), (0, sf.jsx)(df.d, {
-             text: of.tag
-           })]
-         })]
-       })
+         finish: hx
+       }
```

#### 357. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8532-L8538` → after: `L7490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7490) · [Before (L8532-L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8532-L8538)

```diff
-         idx: tf,
-         status: If,
-         shownItem: bf,
-         dim: Lf,
-         onHoverStart: Ef,
-         onHoverEnd: af,
-         onPadBack: df
+         scrollerRef: Ex
```

#### 358. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8540-L8545` → after: `L7492-L7511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7492-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7492-L7511) · [Before (L8540-L8545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8540-L8545)

```diff
-       const Df = (0, ef.useRef)(null);
-       (0, Yd.f)(Df, {
-         press: () => !1,
-         back: df,
-         hints: {
-           back: "inventoryBackToRecipes"
+       const Hx = (0, Kx.useRef)(null),
+         rx = (0, Kx.useRef)(null);
+       (0, Kx.useEffect)((() => {
+         const xx = Ex.current,
+           Kx = Hx.current,
+           vx = rx.current;
+         if (!xx || !Kx || !vx) return;
+         const Bx = () => {
+           const Ex = xx.clientHeight / Math.max(1, xx.scrollHeight);
+           Kx.classList.toggle("BedwarsShopScrollbarIdle", xx.scrollHeight - xx.clientHeight <= 1);
+           const Hx = Math.max(28, Math.round(Kx.clientHeight * Math.min(1, Ex))),
+             rx = Math.max(1, xx.scrollHeight - xx.clientHeight);
+           vx.style.height = `${Hx}px`, vx.style.transform = `translateY(${Math.round((Kx.clientHeight-Hx)*xx.scrollTop/rx)}px)`
+         };
+         Bx(), xx.addEventListener("scroll", Bx, {
+           passive: !0
+ ... (4 more added lines; see GitHub link above)
```

#### 359. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8547-L8549` → after: `L7513-L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7513-L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7513-L7514) · [Before (L8547-L8549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8547-L8549)

```diff
-       });
-       const zf = If.need > 0 ? Math.min(If.have / If.need, 1) : 1;
-       return (0, sf.jsxs)("div", {
+       }), [Ex]);
+       return (0, hx.jsx)("div", {
```

#### 360. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8551-L8556` → after: `L7516-L7525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7516-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7516-L7525) · [Before (L8551-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8551-L8556)

```diff
-         className: nf()("CupTile", {
-           Short: If.missing > 0
-         }),
-         style: {
-           width: Lf,
-           height: Lf
+         className: "BedwarsShopScrollbar",
+         onPointerDown: xx => {
+           const Hx = Ex.current,
+             Kx = rx.current;
+           if (!Hx || !Kx || xx.target !== xx.currentTarget) return;
+           const vx = xx.clientY < Kx.getBoundingClientRect().top;
+           Hx.scrollBy({
+             top: (vx ? -1 : 1) * Hx.clientHeight * .8,
+             behavior: "smooth"
+           })
```

#### 361. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8558-L8564` → after: `L7527-L7548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7527-L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7527-L7548) · [Before (L8558-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8558-L8564)

```diff
-         "data-craft-ingredient": tf,
-         onPointerEnter: Ef,
-         onPointerLeave: af,
-         children: [(0, sf.jsx)("div", {
-           className: "CupFill",
-           style: {
-             transform: `scaleY(${zf})`
+         "aria-hidden": !0,
+         children: (0, hx.jsx)(WE.b, {
+           level: 2,
+           surface: "control",
+           ref: rx,
+           className: "BedwarsShopScrollbarThumb",
+           onPointerDown: xx => {
+             const Kx = Ex.current,
+               vx = Hx.current,
+               Bx = rx.current;
+             if (!Kx || !vx || !Bx) return;
+             xx.preventDefault(), xx.stopPropagation(), Bx.setPointerCapture(xx.pointerId);
+             const ox = xx.clientY,
+               fx = Kx.scrollTop,
+               cx = (Kx.scrollHeight - Kx.clientHeight) / Math.max(1, vx.clientHeight - Bx.offsetHeight),
+               Tx = xx => {
+ ... (6 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8566-L8572` → after: `L7550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7550) · [Before (L8566-L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8566-L8572)

```diff
-         }), (0, sf.jsx)(Rf.c, {
-           itemName: bf,
-           amount: 0
-         }), (0, sf.jsxs)("div", {
-           className: "CupCount SmallTextBold",
-           children: [jd(If.have), "/", jd(If.need)]
-         })]
+         })
```

#### 363. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8579-L8595` → after: `L7559-L7561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7559-L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7559-L7561) · [Before (L8579-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8579-L8595)

```diff
-         show: af,
-         recipeItem: {
-           name: Df,
-           Ed: zf,
-           requires: uf,
-           produces: of,
-           haveIngredients: Cf
-         },
-         detail: wf,
-         onCraft: Uf,
-         setHovered: Jf,
-         craftButtonRef: rf,
-         onPadBack: Tf,
-         showPadShortcut: Of,
-         refusedCount: Kf,
-         lock: lf,
- ... (1 more removed lines; see GitHub link above)
+         currencyAmounts: Ex,
+         fx: Hx,
+         onFxEnd: Kx
```

#### 364. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8597-L8615` → after: `L7563-L7572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7563-L7572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7563-L7572) · [Before (L8597-L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8597-L8615)

```diff
-       const {
-         t: Qf
-       } = (0, kf.B)(), Yf = null !== wf && !wf.roomForOne, Af = null !== (tf = null === wf || void 0 === wf ? void 0 : wf.craftAllTimes) && void 0 !== tf ? tf : 0, Sf = function(ff, tf) {
-         return ff.map((ff => {
-           let {
-             items: If,
-             amt: bf
-           } = ff, ef = 0;
-           const Lf = [];
-           for (const nf of If) {
-             const ff = tf(nf);
-             ef += ff, ff > 0 && Lf.push(nf)
-           }
-           return 0 === Lf.length && Lf.push(If[0]), {
-             shownItems: Lf,
-             need: bf,
- ... (3 more removed lines; see GitHub link above)
+       return (0, hx.jsx)("div", {
+         className: "BedwarsShopWallet",
+         children: Ex && cc(Object.keys(Ex)).map((xx => {
+           const rx = Ex[xx];
+           return rx.hidden ? null : (0, hx.jsx)(Tc, {
+             currency: xx,
+             info: rx,
+             fx: Hx.filter((Ex => Ex.currency === xx)),
+             onFxEnd: Kx
+           }, xx)
```

#### 365. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8617-L8641` → after: `L7574-L7601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7574-L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7574-L7601) · [Before (L8617-L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8617-L8641)

```diff
-       }(uf, (ff => {
-         var tf;
-         return null !== (tf = null === wf || void 0 === wf ? void 0 : wf.amounts[ff]) && void 0 !== tf ? tf : 0
-       }));
-       let Vf = "4rem",
-         jf = 4;
-       3 === uf.length || 4 === uf.length ? Vf = "3.75rem" : uf.length >= 5 && (Vf = "3rem"), 4 === uf.length ? jf = 2 : uf.length <= 6 && (jf = 3);
-       const Pf = `calc(${jf} * ${Vf} + ${jf-1} * 0.4rem + 1px)`,
-         yf = (0, ef.useRef)(null),
-         mf = (0, ef.useRef)(null);
-       (0, ef.useLayoutEffect)((() => {
-         yf.current.scrollTop = 0
-       }), [Df, zf]);
-       const hf = (0, ef.useRef)(Kf);
-       (0, ef.useEffect)((() => {
-         if (Kf === hf.current) return;
- ... (9 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function cc(xx) {
+       const Ex = xx => {
+         const Ex = oc.c.indexOf(xx);
+         return -1 === Ex ? oc.c.length : Ex
+       };
+       return [...xx].sort(((xx, Hx) => Ex(xx) - Ex(Hx)))
+     }
+ 
+     function Tc(xx) {
+       var Ex;
+       let {
+         currency: Hx,
+         info: rx,
+ ... (12 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8643` → after: `L7603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7603) · [Before (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8643)

```diff
-           transform: "translateX(-0.25rem)"
+           scale: "1.12"
```

#### 367. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8645` → after: `L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7605) · [Before (L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8645)

```diff
-           transform: "translateX(0.25rem)"
+           scale: "1"
```

#### 368. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8647` → after: `L7607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7607) · [Before (L8647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8647)

```diff
-           transform: "translateX(-0.15rem)"
+           scale: "1.12"
```

#### 369. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8649-L8671` → after: `L7609-L7747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7609-L7747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7609-L7747) · [Before (L8649-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8649-L8671)

```diff
-           transform: "translateX(0)"
-         }];
-         for (const bf of null !== (tf = null === (If = yf.current) || void 0 === If ? void 0 : If.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== tf ? tf : []) {
-           var tf, If;
-           bf.animate(ff, {
-             duration: 280,
-             easing: "ease-out"
-           })
-         }
-       }), [Kf]);
-       const vf = (ff, tf, If) => {
-           var bf;
-           if ((0, Rd.f)().has(Df)) return void(If && clearInterval(Nf.current));
-           const ef = null !== (bf = null === wf || void 0 === wf ? void 0 : wf.resultStackable) && void 0 !== bf && bf,
-             Lf = Vd(Xf.gameBridge.latest("inventory").player),
-             {
- ... (7 more removed lines; see GitHub link above)
+           scale: "1"
+         }], {
+           duration: 700
+         }))
+       }), [px]), (0, hx.jsxs)(WE.b, {
+         level: 2,
+         surface: "sunken",
+         as: "span",
+         ref: fx,
+         className: Bx()("BedwarsShopChip", {
+           BedwarsShopChipEmpty: 0 === Tx
+         }),
+         title: Hx,
+         children: [(0, hx.jsx)(Af, {
+           currency: rx,
+           className: "BedwarsShopChipIcon",
+ ... (123 more added lines; see GitHub link above)
```

#### 370. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8673-L8728` → after: `L7749-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7749-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7749-L7760) · [Before (L8673-L8728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8673-L8728)

```diff
-           if (nf > 0) {
-             const tf = [],
-               bf = new Set(uf.flatMap((ff => {
-                 let {
-                   items: tf
-                 } = ff;
-                 return tf
-               }))),
-               nf = function(ff, tf, If) {
-                 const bf = [];
-                 for (let ef = 0; ef < ff.length; ef++) {
-                   const Lf = ff[ef];
-                   if (!Lf || !If.has(Lf.name)) continue;
-                   const nf = tf[ef],
-                     Ef = (null === nf || void 0 === nf ? void 0 : nf.name) === Lf.name ? nf.amount : 0;
-                   Ef < Lf.amount && bf.push({
- ... (40 more removed lines; see GitHub link above)
+             const cx = Ex.querySelector(".BedwarsTileArtBox");
+             if (cx && vx && !Zc.includes(vx)) {
+               const xx = cx.getBoundingClientRect(),
+                 Ex = {
+                   id: Qx.current++,
+                   item: Bx,
+                   left: xx.left,
+                   top: xx.top,
+                   size: xx.width,
+                   drop: window.innerHeight - xx.top
+                 };
+               gx((xx => [...xx, Ex]))
```

#### 371. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8730` → after: `L7762-L7772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7762-L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7762-L7772) · [Before (L8730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8730)

```diff
-             Uf(of, ff && !ef ? Ef : null, tf), nd.c.play("wood1", .5).rate(1.75)
+             return !0
+           },
+           showTip: (xx, Ex) => {
+             if (null === xx || null === Ex) return void wx(null);
+             const Hx = Ex.getBoundingClientRect();
+             wx({
+               itemKey: xx,
+               left: Hx.left + Hx.width / 2,
+               top: Hx.top,
+               bottom: Hx.bottom
+             })
```

#### 372. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8733-L8742` → after: `L7775-L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7775-L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7775-L7787) · [Before (L8733-L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8733-L8742)

```diff
-         Nf = (0, ef.useRef)(null);
-       (0, ef.useEffect)((() => () => {
-         clearInterval(Nf.current)
-       }), []);
-       const Gf = (ff, tf) => {
-           vf(ff, !1, !1), clearInterval(Nf.current), tf && (Nf.current = setTimeout((() => {
-             Nf.current = setInterval((() => {
-               vf(ff, !1, !0)
-             }), tf.intervalMs)
-           }), tf.initialDelayMs))
+         Nx = (xx, Ex, Hx) => {
+           var Kx;
+           const rx = ex[Ex];
+           return (0, hx.jsx)(Wf, {
+             itemKey: Ex,
+             keyCode: null !== (Kx = jc[Hx]) && void 0 !== Kx ? Kx : null,
+             touch: Gx,
+             item: rx,
+             state: (0, Uf.A)(rx, Lx(rx)),
+             currency: Ox(rx),
+             waiting: Zx,
+             actions: zx
+           }, xx)
```

#### 373. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8744-L8745` → after: `L7789-L7795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7789-L7795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7789-L7795) · [Before (L8744-L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8744-L8745)

```diff
-         Zf = () => {
-           clearInterval(Nf.current)
+         Cx = Vx.editable,
+         sx = Cx && {
+           editing: null !== Ix,
+           disabled: Vx.saving,
+           toggle: () => {
+             null === Ix ? Vx.start() : Vx.finish(), cx(Cx.categoryKey)
+           }
```

#### 374. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8747-L8777` → after: `L7797-L7809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7797-L7809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7797-L7809) · [Before (L8747-L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8747-L8777)

```diff
-         xf = !Cf || Yf || Boolean(lf),
-         Mf = (0, ef.useRef)(null),
-         Wf = null !== (If = null === (bf = (0, Ht.e)()) || void 0 === bf ? void 0 : bf.hideButtonHints) && void 0 !== If && If,
-         qf = null !== (Lf = null === (Ef = (0, Rt.d)()) || void 0 === Ef ? void 0 : Ef.getBoundButton("inventorySecondary")) && void 0 !== Lf ? Lf : null,
-         gf = () => !xf && (vf(!1, !0, !1), !0);
-       (0, Yd.f)(rf, {
-         press: ff => "secondary" === ff ? gf() : !xf && (Gf(!1, hd()), !0),
-         release: Zf,
-         back: Tf,
-         hints: {
-           primary: "inventoryCraft",
-           secondary: "inventoryCraftAll",
-           back: "inventoryBackToRecipes"
-         }
-       }), (0, Yd.f)(Mf, {
-         press: gf,
- ... (15 more removed lines; see GitHub link above)
+         xE = nx ? ex[nx.itemKey] : void 0;
+       ! function(xx, Ex) {
+         const Hx = (0, Kx.useRef)(xx);
+         Hx.current = xx, (0, Kx.useEffect)((() => {
+           const xx = () => {
+             hc = Hx.current, Ex(null)
+           };
+           return window.addEventListener("pointerdown", xx, {
+             capture: !0
+           }), () => {
+             window.removeEventListener("pointerdown", xx, {
+               capture: !0
+             }), hc = !1
```

#### 375. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8779-L8801` → after: `L7811-L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7811-L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7811-L7817) · [Before (L8779-L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8779-L8801)

```diff
-         }
-         return () => {}
-       }), [af]);
-       const It = null === wf || void 0 === wf ? void 0 : wf.ingredientsCraftedFrom,
-         bt = (0, ef.useRef)(Jf);
-       (0, ef.useEffect)((() => {
-         bt.current = Jf
-       }), [Jf]);
-       const et = !(null === lf || void 0 === lf || !lf.hideIngredients);
-       (0, ef.useEffect)((() => {
-         var ff, tf;
-         if (!ft) return;
-         if (et) return tt(null), void(null === (tf = bt.current) || void 0 === tf || tf.call(bt, !1));
-         const If = ft[pf % ft.length];
-         null === (ff = bt.current) || void 0 === ff || ff.call(bt, !0, vd(If, Bf, null === It || void 0 === It ? void 0 : It[If]))
-       }), [ft, pf, Bf, It, et]);
- ... (7 more removed lines; see GitHub link above)
+         }), [Ex])
+       }(void 0 !== xE, wx);
+       const EE = {
+         "--bwRows": Math.min(Rx.maxRows, tx),
+         "--bwCols": Rx.columns,
+         "--bwRepeat": "250ms"
+       };
```

#### 376. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8803-L8812` → after: `L7819-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7819-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7819-L7828) · [Before (L8803-L8812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8803-L8812)

```diff
-         ref: yf,
-         className: "CraftableInfo SmallTextBold",
-         children: [(0, sf.jsx)("div", {
-           className: "CraftableHeader",
-           children: (0, sf.jsx)(df.d, {
-             text: Et
-           })
-         }), !et && (0, sf.jsx)("div", {
-           className: nf()("CraftableIngredients", {
-             Compact: uf.length >= 5
+         className: Bx()("BedwarsShopHost", {
+           BedwarsShopTouch: Gx,
+           BedwarsShopScrolls: Ax
+         }),
+         style: EE,
+         children: [(0, hx.jsxs)(WE.b, {
+           level: 3,
+           surface: "panel",
+           className: Bx()("BedwarsShop", {
+             BedwarsShopEditing: Ix
```

#### 377. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8814-L8825` → after: `L7830-L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7830-L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7830-L7853) · [Before (L8814-L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8814-L8825)

```diff
-           style: {
-             maxWidth: Pf
-           },
-           children: Sf.map(((ff, tf) => {
-             const If = ff.shownItems[pf % ff.shownItems.length];
-             return (0, sf.jsx)(Zd, {
-               idx: tf,
-               status: ff,
-               shownItem: If,
-               dim: Vf,
-               onHoverStart: () => {
-                 tt(ff.shownItems)
+           children: [(0, hx.jsx)("div", {
+             ref: ax,
+             className: "BedwarsShopClose"
+           }), (0, hx.jsxs)("header", {
+             ref: yx,
+             className: "BedwarsShopHead",
+             children: [(0, hx.jsx)(Hc, {
+               tabs: lx,
+               labels: Ux,
+               named: kx,
+               selectedCategoryKey: ox,
+               selectCategory: cx,
+               quickBuyDot: ux,
+               disabled: xx => {
+                 let {
+                   categoryKey: Ex,
+ ... (8 more added lines; see GitHub link above)
```

#### 378. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8827-L8828` → after: `L7855-L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7855-L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7855-L7862) · [Before (L8827-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8827-L8828)

```diff
-               onHoverEnd: () => {
-                 tt(null), null === Jf || void 0 === Jf || Jf(!1)
+               editKey: sx,
+               manageLobby: Sx
+             }), Ix && Cx && sx && (0, hx.jsx)(ef, {
+               count: Ix.length,
+               max: Cx.maxPins,
+               canReset: !Mf(Ix, Cx.defaults),
+               onReset: () => {
+                 Vx.setDraft([...Cx.defaults])
```

#### 379. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8830-L8854` → after: `L7864-L7876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7864-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7864-L7876) · [Before (L8830-L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8830-L8854)

```diff
-               onPadBack: Tf
-             }, tf)
-           }))
-         }), lf && (0, sf.jsx)("div", {
-           className: "CantCraftInfo CraftableLockReason",
-           children: (0, sf.jsx)(df.d, {
-             text: lf.reason
-           })
-         }), !lf && (!Cf || Yf) && (0, sf.jsxs)("div", {
-           className: "CantCraftInfo",
-           children: [!Cf && "Missing ingredients", (0, sf.jsx)("br", {}), Yf && "Inventory is full"]
-         }), !et && (0, sf.jsxs)(sf.Fragment, {
-           children: [(0, sf.jsxs)(yd, {
-             ref: rf,
-             className: "DoCraftButton",
-             onPointerDown: ff => {
- ... (9 more removed lines; see GitHub link above)
+               onDone: sx.toggle
+             }), !Ix && (0, hx.jsx)(fc, {
+               currencyAmounts: Px,
+               fx: Fx,
+               onFxEnd: xx => {
+                 Xx((Ex => Ex.filter((Ex => Ex.id !== xx))))
+               }
+             })]
+           }), (0, hx.jsxs)(WE.b, {
+             level: 2,
+             surface: "sunken",
+             className: "BedwarsShopMain",
+             children: [(0, hx.jsx)("div", {
```

#### 380. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8856-L8858` → after: `L7878-L7881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7878-L7881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7878-L7881) · [Before (L8856-L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8856-L8858)

```diff
-               className: "DoCraftItem",
-               onPointerEnter: () => {
-                 nt.current = !0, null === Jf || void 0 === Jf || Jf(!0, vd(Df, Bf))
+               className: "BedwarsShopWell",
+               "data-pad-initial-area": !0,
+               onScroll: () => {
+                 wx(null)
```

#### 381. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8860-L8865` → after: `L7883-L7913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7883-L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7883-L7913) · [Before (L8860-L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8860-L8865)

```diff
-               onPointerLeave: () => {
-                 nt.current = !1, null === Jf || void 0 === Jf || Jf(!1)
-               },
-               children: (0, sf.jsx)(Rf.c, {
-                 itemName: Df,
-                 amount: of
+               children: (0, hx.jsxs)("div", {
+                 className: "BedwarsShopWellInner",
+                 children: [Jx && (0, hx.jsx)("div", {
+                   className: "BedwarsShopRows",
+                   children: Yx()
+                 }), mx.length > 0 && (0, hx.jsx)("div", {
+                   className: "BedwarsShopBoard",
+                   style: {
+                     "--bwStats": mx.length
+                   },
+                   children: mx.map(((xx, Ex) => {
+                     let {
+                       stat: Hx,
+                       itemKey: Kx
+                     } = xx;
+                     return Nx(Hx, Kx, Ex)
+ ... (15 more added lines; see GitHub link above)
```

#### 382. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8868-L8881` → after: `L7918-L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7918-L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7918-L7934) · [Before (L8868-L8881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8868-L8881)

```diff
-           }), (0, sf.jsxs)(yd, {
-             ref: Mf,
-             className: "DoCraftAllButton",
-             onPointerDown: ff => {
-               vf((0, Hf.y)(ff), !0, !1)
-             },
-             disabled: xf,
-             children: [(0, sf.jsx)("span", {
-               className: "CraftAllLabel",
-               children: Qf("general:craftAll")
-             }), Af > 0 && (0, sf.jsxs)("span", {
-               className: "CraftAllCount",
-               children: ["x", jd(Af)]
-             })]
+           }), jx]
+         }), nx && xE && (0, hx.jsxs)(WE.b, {
+           level: 3,
+           surface: "page",
+           className: Bx()("BedwarsShopTip", {
+             BedwarsShopTipBelow: nx.top < 120
+           }),
+           style: {
+             "--bwTipX": `${nx.left}px`,
+             top: nx.top < 120 ? nx.bottom : nx.top
+           },
+           children: [(0, hx.jsx)("b", {
+             children: (0, hx.jsx)(UB.c, {
+               text: null !== (rx = xE.customTitle) && void 0 !== rx ? rx : nx.itemKey
+             })
+           }), (0, hx.jsx)(UB.c, {
+ ... (1 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8883` → after: `L7936-L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7936-L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7936-L7951) · [Before (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8883)

```diff
-         })]
+         }), qx.map((xx => (0, hx.jsx)("span", {
+           className: "BedwarsShopFlyer",
+           style: {
+             left: xx.left,
+             top: xx.top,
+             width: xx.size,
+             height: xx.size,
+             "--bwDrop": `${xx.drop}px`
+           },
+           onAnimationEnd: () => {
+             gx((Ex => Ex.filter((Ex => Ex.id !== xx.id))))
+           },
+           children: xx.item.image && (0, hx.jsx)(lB, {
+             item: xx.item
+           })
+         }, xx.id)))]
```

#### 384. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8889-L8890` → after: `L7957-L7960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L7957-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/138.js#L7957-L7960) · [Before (L8889-L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/138.js#L8889-L8890)

```diff
-         selectedIdx: tf,
-         hidden: If
+         currency: Ex,
+         info: Hx,
+         smaller: rx,
+         show: vx
```
