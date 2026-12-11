# Changed — Bundle Modifications Report (Part 034 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `34 / 118` (**276** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (830 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 227. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4590-L4602` → after: `L5079-L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5079-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5079-L5099) · [Before (L4590-L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L4590-L4602)

```diff
-       const Vr = null !== mr && void 0 !== mr && mr.state.hasHyperRank ? "hyper" : "free",
-         Zr = mr ? {
-           ...mr.state,
-           xp: Math.max(xr, mr.state.xp)
-         } : null;
-       return (0, Xr.jsx)(RV, {
-         config: or,
-         track: Vr,
-         xp: null !== (Wr = null === Zr || void 0 === Zr ? void 0 : Zr.xp) && void 0 !== Wr ? Wr : xr,
-         tileState: rr => Zr ? (0, WV.o)(or, Zr, {
-           tier: rr,
-           track: Vr
-         }) : "locked"
+       const {
+         t: Kx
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
+ ... (5 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4610` → after: `L5103-L5107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5103-L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5103-L5107) · [Before (L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L4610)

```diff
-     function UV() {
+     function Uo(xx) {
+       let {
+         entries: Ex,
+         view: Hx
+       } = xx;
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4612-L4614` → after: `L5109-L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5109-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5109-L5151) · [Before (L4612-L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L4612-L4614)

```diff
-         isUiHiddenByPostMatch: rr
-       } = (0, Kr.s)(["isUiHiddenByPostMatch"]), Wr = !0 === (0, NV.i)();
-       return rr && Wr && (0, BV.k)()
+         t: Kx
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
+           })]
+         }), (0, hx.jsx)(bo.d, {
+           lazyLoadedClassName: vx ? "SmpCardGrid" : "SmpList",
+           observerRoot: "SmpBody",
+ ... (27 more added lines; see GitHub link above)
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4616-L4670` → after: `L5153-L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5153-L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5153-L5193) · [Before (L4616-L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L4616-L4670)

```diff
-     var zV = or(40490);
-     const DV = {
-         FallDamage: "respawnPage:diedFallDamage",
-         VoidJump: "respawnPage:diedVoid",
-         Lava: "respawnPage:diedLava",
-         "Toxic Waste": "respawnPage:diedToxicWaste",
-         "Poison Potion": "respawnPage:diedPoisoned",
-         "Rotten Brain": "respawnPage:diedPoisoned"
-       },
-       pV = (0, xr.memo)((function() {
-         var rr, Wr;
-         const or = (0, Ar.e)(),
-           mr = (0, Nr.useNavigatePreserveSearch)(),
-           {
-             t: Vr
-           } = (0, Qr.v)(),
- ... (39 more removed lines; see GitHub link above)
+     const ko = [1, 10, 100],
+       Mo = [1, 10, 100, 999];
+ 
+     function Jo(xx) {
+       var Ex, Hx, rx, vx, cx, px, Px, Zx, jx, Yx;
+       const {
+         t: Sx
+       } = (0, fx.J)(), dx = Ao(), {
+         creator: Gx,
+         mode: ux
+       } = xx, [ax, Rx] = (0, Kx.useState)(null !== (Ex = null === Gx || void 0 === Gx ? void 0 : Gx.meta.item) && void 0 !== Ex ? Ex : null), [tx, Ax] = (0, Kx.useState)(1), [bx, nx] = (0, Kx.useState)(0), [wx, Dx] = (0, Kx.useState)(""), [Fx, Xx] = (0, Kx.useState)(0), qx = (0,  … [truncated]
+       (0, Kx.useEffect)((() => {
+         xx.searching || null === lx || lx === qx.current || (qx.current = lx, gx.current = !1, Rx(lx), nx(0), Ax("list" === ux ? Math.max(1, yx) : 1))
+       }), [lx, xx.searching]);
+       const Ux = !!Gx && !!ax && Gx.meta.item === ax,
+         kx = Ux ? Gx.meta.owned : null !== (vx = null === (cx = xx.inventory) || void 0 === cx || null === (px = cx.find((xx => xx.item === ax))) || void 0 === px ? void 0 : px.quantity) && void 0 !== vx ? vx : 0,
+ ... (25 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4672-L4682` → after: `L5195-L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5195-L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5195-L5241) · [Before (L4672-L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L4672-L4682)

```diff
-         (0, sr.c)("localPlayerAliveSet", Tr), (0, Rr.e)(Yx.y, (rr => {
-           "connected" === rr && !hr.current && br.current && kr.current <= 0 && (Ir.current = 0, jr())
-         })), (0, xr.useEffect)((() => {
-           const rr = Br.gameBridge.latest("localPlayerAlive");
-           rr === hr.current ? (console.log("Updating respawn component from initial mount"), ir()) : Tr(rr)
-         }), []), (0, xr.useEffect)((() => {
-           if (nr) return Kr.d.set({
-             deathScreenShown: !0
-           }), () => {
-             Kr.d.set({
-               deathScreenShown: !1
+       (0, Kx.useEffect)((() => {
+         Vx && Ux && !xx.searching && (Ix(!1), sx())
+       }), [Vx, Ux, xx.searching]);
+       const xE = !!ax && !Ux && (xx.searching || Vx),
+         EE = ax ? uo(xx.names, ax) : "",
+         HE = (0, Kx.useMemo)((() => Go(xx.catalogue, wx).slice(0, 8)), [xx.catalogue, wx]),
+         KE = ("list" === ux ? ko.filter((xx => xx < kx)) : Mo).map((xx => ({
+           value: xx,
+           label: String(xx)
+         })));
+       "list" === ux && kx > 0 && KE.push({
+         value: kx,
+         label: Sx("smpShop:all", {
+           count: kx
+         })
+       });
+ ... (31 more added lines; see GitHub link above)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4684-L4771` → after: `L5243-L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5243-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5243-L5256) · [Before (L4684-L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L4684-L4771)

```diff
-           }
-         }), [nr]), (0, xr.useEffect)((() => {
-           if (nr) {
-             Jr(!1);
-             const rr = setTimeout((() => {
-               Jr(!0)
-             }), 600);
-             return () => {
-               clearTimeout(rr)
-             }
-           }
-           return () => {}
-         }), [nr]);
-         (0, sr.c)("kill", (rr => {
-           let {
-             killer: Wr,
- ... (72 more removed lines; see GitHub link above)
+           })]
+         }), "list" === ux && (0, hx.jsx)("div", {
+           className: "SmpPicker",
+           role: "listbox",
+           children: null !== (Yx = xx.inventory) && void 0 !== Yx && Yx.length ? xx.inventory.map((xx => {
+             let {
+               item: Ex,
+               quantity: Hx
+             } = xx;
+             return (0, hx.jsx)("button", {
+               type: "button",
+               title: Ex,
+               className: Bx()("SmpPickerSlot", {
+                 SmpPickerSlotOn: Ex === ax
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4773-L4791` → after: `L5258-L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5258-L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5258-L5259) · [Before (L4773-L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L4773-L4791)

```diff
-               glyph: SW,
-               className: "AutoRespawnContinueGlyph"
-             })]
-           });
-         return (0, Xr.jsx)(vx.b, {
-           showing: nr,
-           globallyUniqueKey: "RespawnComponent",
-           alwaysMountChildren: !0,
-           children: (0, Xr.jsx)(Tx.c, {
-             show: nr || XW,
-             className: Zr()({
-               RespawnFramingPostMatch: XW,
-               RespawnBannerTail: XW && !mW,
-               RespawnOverGameResults: xW
-             }),
-             "data-holds-camera-keeper": "",
- ... (3 more removed lines; see GitHub link above)
+               onClick: () => {
+                 Ox(Ex)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4793-L4926` → after: `L5261-L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5261-L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5261-L5268) · [Before (L4793-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L4793-L4926)

```diff
-               togglePointerLock: !1,
-               closeOnPressBackground: !1,
-               className: "RespawnBackgroundScreen",
-               padLayerKind: br.current || dr ? null : "death",
-               padBackCloses: !1,
-               cameraKeeper: !0,
-               children: [(0, jx.is99NightsCrazyGamesBundle)() && (0, Xr.jsx)(Hx.b, {
-                 onClick: yx.h,
-                 children: Vr("homePage:backToGames")
-               }), (0, Xr.jsxs)("div", {
-                 className: "RespawnContainer",
-                 onClick: Yr,
-                 children: [(0, Xr.jsxs)("div", {
-                   className: "RespawnTop",
-                   children: [(0, Xr.jsx)("div", {
-                     ref: Hr,
- ... (118 more removed lines; see GitHub link above)
+               children: (0, hx.jsx)(NB, {
+                 item: Ex,
+                 amount: Hx
+               })
+             }, Ex)
+           })) : (0, hx.jsx)("span", {
+             className: "SmpMuted",
+             children: Sx("smpShop:nothingToList")
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4928-L4996` → after: `L5270-L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5270-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5270-L5282) · [Before (L4928-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L4928-L4996)

```diff
-         });
-         var NW
-       }));
- 
-     function KV(rr) {
-       let {
-         children: Wr
-       } = rr;
-       return (0, sr.h)("connectedGame", (rr => rr.replay)) ? null : (0, xr.createElement)(xr.Fragment, null, Wr)
-     }
-     var LV = or(37543),
-       lV = or(4485),
-       QV = or(40499),
-       FV = or(40505),
-       aV = or(3880),
-       CV = or(40511),
- ... (53 more removed lines; see GitHub link above)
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
+           }, Fx), HE.length > 0 && (0, hx.jsx)("div", {
+             className: "SmpPicker",
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4998-L5039` → after: `L5284-L5299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5284-L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5284-L5299) · [Before (L4998-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L4998-L5039)

```diff
-               const Wr = Vr.has(rr.key);
-               return (0, Xr.jsxs)(xr.Fragment, {
-                 children: [(0, Xr.jsx)("tr", {
-                   className: "PostMatchAdvancedSection",
-                   children: (0, Xr.jsx)("th", {
-                     colSpan: Rr.length + 1,
-                     children: (0, Xr.jsxs)("button", {
-                       type: "button",
-                       className: "PostMatchAdvancedSectionToggle SmallTextBold",
-                       "aria-expanded": !Wr,
-                       onClick: () => {
-                         const or = new Set(Vr);
-                         Wr ? or.delete(rr.key) : or.add(rr.key), dr(or)
-                       },
-                       children: [(0, Xr.jsx)(tr.e, {
-                         name: "angle-down",
- ... (26 more removed lines; see GitHub link above)
+               let {
+                 name: Ex
+               } = xx;
+               return (0, hx.jsx)("button", {
+                 type: "button",
+                 title: Ex,
+                 className: Bx()("SmpPickerSlot", {
+                   SmpPickerSlotOn: Ex === ax
+                 }),
+                 onClick: () => {
+                   Ox(Ex)
+                 },
+                 children: (0, hx.jsx)(NB, {
+                   item: Ex
+                 })
+               }, Ex)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5042-L5126` → after: `L5302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5302) · [Before (L5042-L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5042-L5126)

```diff
-         })
-       })
-     }
-     var wV = or(40518),
-       OV = or(37590);
-     const kV = (0, xr.lazy)((() => (0, lV.b)(Promise.all([or.e(287), or.e(286)]).then((() => or(53216))), (rr => rr.PostMatchWinners)))),
-       hV = {
-         victory: "postMatch:victory",
-         defeat: "postMatch:defeat",
-         draw: "postMatch:draw",
-         coop: "postMatch:gameOver",
-         over: "postMatch:matchOver"
-       },
-       cV = (0, xr.memo)((function() {
-         var rr;
-         const Wr = (0, Lr.n)("postMatchReport"),
- ... (69 more removed lines; see GitHub link above)
+         }), ax && (0, hx.jsxs)(hx.Fragment, {
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5128-L5135` → after: `L5304-L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5304-L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5304-L5326) · [Before (L5128-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5128-L5135)

```diff
-             className: "PostMatchHeader",
-             children: [(0, Xr.jsx)(tV, {
-               view: dr
-             }), Dr && (0, Xr.jsx)(xr.Suspense, {
-               fallback: null,
-               children: (0, Xr.jsx)(kV, {
-                 view: dr
-               })
+             className: "SmpPickedName",
+             children: [EE, xE && (0, hx.jsx)(Ko, {})]
+           }), (0, hx.jsxs)("div", {
+             className: "SmpFormGrid",
+             children: [(0, hx.jsxs)("div", {
+               className: "SmpField",
+               children: [(0, hx.jsxs)("span", {
+                 children: [Sx("smpShop:quantity"), "list" === ux && Ux && (0, hx.jsx)("small", {
+                   children: Sx("smpShop:youHave", {
+                     count: kx
+                   })
+                 })]
+               }), (0, hx.jsx)(ro, {
+                 value: tx,
+                 onChange: Ax,
+                 max: Mx,
+ ... (7 more added lines; see GitHub link above)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5137-L5142` → after: `L5328-L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5328-L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5328-L5330) · [Before (L5137-L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5137-L5142)

```diff
-               className: "PostMatchHeaderSide",
-               children: [(0, Xr.jsx)("div", {
-                 className: "PostMatchCountdown SmallTextBold",
-                 children: (0, Xr.jsx)(GV, {
-                   seconds: Rr
-                 })
+               className: "SmpField",
+               children: [(0, hx.jsx)("span", {
+                 children: Sx("smpShop:pricePerItem")
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5144-L5151` → after: `L5332-L5341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5332-L5341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5332-L5341) · [Before (L5144-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5144-L5151)

```diff
-                 enabled: nr,
-                 close: mr,
-                 advancedToggle: Br ? {
-                   open: Sr,
-                   toggle: () => {
-                     Er(!Sr)
-                   }
-                 } : null
+                 value: Math.max(1, bx),
+                 onChange: Lx,
+                 max: 9999999,
+                 step: vo,
+                 label: Sx("smpShop:pricePerItem")
+               }), (0, hx.jsx)(Ho, {
+                 options: rE,
+                 value: bx,
+                 onChange: Lx,
+                 ariaLabel: Sx("smpShop:pricePerItem")
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5154-L5159` → after: `L5344-L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5344-L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5344-L5354) · [Before (L5154-L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5154-L5159)

```diff
-           }), (0, Xr.jsxs)("div", {
-             className: "PostMatchBody",
-             children: [Sr && (0, Xr.jsx)(fV, {
-               view: dr
-             }), !Sr && Wr.columns.length > 0 && (0, Xr.jsx)(FV.i, {
-               view: dr
+           }), "list" === ux && (0, hx.jsxs)("div", {
+             className: "SmpTradeSummary",
+             children: [(0, hx.jsxs)("span", {
+               children: [Sx("smpShop:youGet"), " ", (0, hx.jsx)(CB, {
+                 amount: Math.max(0, Wx - ix),
+                 exact: !0
+               })]
+             }), (0, hx.jsx)("small", {
+               children: ix > 0 ? Sx("smpShop:listingFee", {
+                 fee: ix.toLocaleString("en-US")
+               }) : Sx("smpShop:listingRules")
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5162-L5176` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5373) · [Before (L5162-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5162-L5176)

```diff
-         })
-       })
-     }
- 
-     function GV(rr) {
-       let {
-         seconds: Wr
-       } = rr;
-       const {
-         t: or
-       } = (0, Qr.v)();
-       return (0, Xr.jsx)(Xr.Fragment, {
-         children: or("postMatch:nextGameIn", {
-           seconds: String(Wr)
-         })
+         })]
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5180` → after: `L5377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5377) · [Before (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5180)

```diff
-     function tV(rr) {
+     function eo() {
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5187-L5206` → after: `L5381-L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5381-L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5381-L5455) · [Before (L5187-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5187-L5206)

```diff
-       } = (0, Qr.v)(), {
-         Cn: xr,
-         result: Vr
-       } = or, Zr = or.winningGroup;
-       return (0, Xr.jsxs)("div", {
-         className: "PostMatchBanner",
-         children: [(0, Xr.jsx)("div", {
-           className: "PostMatchResult FullyFancyText",
-           children: mr(hV[Vr])
-         }), (0, Xr.jsxs)("div", {
-           className: "PostMatchSubline SmallTextBold",
-           children: [null !== xr.headline && (0, Xr.jsx)(gr.d, {
-             text: xr.headline
-           }), null === xr.headline && void 0 !== Zr && (0, Xr.jsxs)("span", {
-             children: [(0, Xr.jsx)(FV.l, {
-               Cn: xr,
- ... (4 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), Hx = Ao(), rx = null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, vx = ho(rx, "search"), Bx = ho(rx, "creator"), ox = po(rx, "enchantedCreator"), cx = po(rx, "listing"), px = ho(rx, "empty"), Px = wo(vx, cx.length > 0 || null … [truncated]
+         searched: Zx,
+         shown: jx,
+         loading: Yx
+       } = Px, [Sx, dx] = (0, Kx.useState)(!1), [Gx, ux] = function() {
+         const [xx, Ex] = (0, Vo.c)("smpMarketView", "list");
+         return ["grid" === xx ? "grid" : "list", Ex]
+       }(), ax = "grid" === Gx, Rx = (0, Kx.useMemo)((() => cx.filter((xx => {
+         let {
+           meta: Ex
+         } = xx;
+         return null !== Ex.seller && Ex.item === Zx
+       })).map((xx => {
+         let {
+           meta: Ex
+         } = xx;
+ ... (59 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5208-L5237` → after: `L5457-L5477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5457-L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5457-L5477) · [Before (L5208-L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5208-L5237)

```diff
-         })]
-       })
-     }
- 
-     function eV(rr) {
-       let {
-         view: Wr
-       } = rr;
-       const {
-         t: or
-       } = (0, Qr.v)(), {
-         local: mr
-       } = Wr, xr = Wr.rows.filter((rr => !0 !== rr.left)), Vr = xr.find((rr => rr.won)), Zr = xr.filter((rr => !rr.isLocal));
-       if (null !== mr && mr.won) {
-         var dr, Rr;
-         if (2 === xr.length) return (0, Xr.jsx)("span", {
- ... (14 more removed lines; see GitHub link above)
+         }),
+         listControls: (0, hx.jsx)(yo, {
+           view: Gx,
+           onChange: ux
+         }),
+         summary: jx && (cx.length > 0 ? Ex(1 === cx.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
+           count: cx.length,
+           price: iB(go(cx, "min"))
+         }) : Ex("smpShop:noOneSelling", {
+           item: uo(Px.names, jx)
+         })),
+         list: Yx ? (0, hx.jsx)(sB, {
+           grid: ax
+         }) : cx.length > 0 ? (0, hx.jsx)(Uo, {
+           entries: cx,
+           view: Gx
+ ... (5 more added lines; see GitHub link above)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5239` → after: `L5479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5479) · [Before (L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5239)

```diff
-       }) : null
+       })
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5244-L5246` → after: `L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5484) · [Before (L5244-L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5244-L5246)

```diff
-         enabled: Wr,
-         close: or,
-         advancedToggle: mr
+         entries: Ex
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5250-L5528` → after: `L5488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5488) · [Before (L5250-L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5250-L5528)

```diff
-       } = (0, Qr.v)(), Vr = (0, zV.b)(), Zr = (0, Lr.n)("usePlayAgainButton");
-       return (0, Xr.jsxs)("div", {
-         className: "PostMatchActions",
-         children: [null !== mr && (0, Xr.jsxs)(Hx.g, {
-           className: "PostMatchAction PostMatchAdvancedToggle",
-           onClick: mr.toggle,
-           analyticsClick: {
-             id: "post_match.advanced",
-             value: mr.open ? "close" : "open"
-           },
-           touchPressOn: "pointerup",
-           children: [(0, Xr.jsx)(tr.e, {
-             name: mr.open ? "arrow-left" : "list"
-           }), " ", xr(mr.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
-         }), (0, Xr.jsx)(Hx.e, {
-           className: "PostMatchAction",
- ... (263 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), rx = Ao(), [vx, Bx] = (0, Kx.useState)({});
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5530-L5532` → after: `L5490-L5491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5490-L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5490-L5491) · [Before (L5530-L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5530-L5532)

```diff
-         ref: Vr,
-         className: "Killfeed",
-         children: Wr.current.map((rr => {
+         className: "SmpList",
+         children: Ex.map((xx => {
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5535-L5549` → after: `L5494-L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5494-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5494-L5496) · [Before (L5535-L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5535-L5549)

```diff
-             kill: xr,
-             arrivedAt: Vr,
-             deadName: dr,
-             killerName: Rr,
-             withItem: Sr,
-             wasHeadshot: Er,
-             killstreak: Br,
-             killstreakLabel: Nr,
-             isLocal: Ur,
-             killerBackground: zr,
-             deadBackground: Dr,
-             killerColour: pr,
-             deadColour: Kr,
-             reactId: Lr,
-             isFriend: lr
+             key: fx,
+             item: cx,
+             meta: px
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5551` → after: `L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5498) · [Before (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5551)

```diff
-           const Qr = null !== (Wr = null === gr || void 0 === gr || null === (or = gr.mark) || void 0 === or ? void 0 : or.call(gr, xr, Vr)) && void 0 !== Wr ? Wr : null;
+           const Px = null !== (Ex = vx[fx]) && void 0 !== Ex ? Ex : 1;
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5553-L5590` → after: `L5500-L5533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5500-L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5500-L5533) · [Before (L5553-L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5553-L5590)

```diff
-             className: Zr()("IndividualKillWrapper SmallTextLight", null === Qr || void 0 === Qr ? void 0 : Qr.className, {
-               Local: Ur,
-               [gZ]: nr.has(Lr)
-             }),
-             style: {
-               "--killfeedBackground": `linear-gradient(90deg, ${zr} calc(100% - 10rem), ${Dr} 100%)`,
-               "--killfeedKillerColour": null !== pr && void 0 !== pr ? pr : void 0,
-               "--killfeedDeadColour": null !== Kr && void 0 !== Kr ? Kr : void 0
-             },
-             children: [Br >= 2 && null === Nr && (0, Xr.jsx)("div", {
-               className: "KillfeedKillstreak",
-               children: (0, ur.S)(Br)
-             }), (0, Xr.jsx)("div", {
-               className: "KillfeedKillerName",
-               children: Rr
-             }), lr.killer && (0, Xr.jsx)(jV.e, {}), null !== Nr && (0, Xr.jsx)("div", {
- ... (22 more removed lines; see GitHub link above)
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
+             }), (0, hx.jsx)(ro, {
+               value: Px,
+ ... (18 more added lines; see GitHub link above)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5599-L5639` → after: `L5568-L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5568-L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5568-L5571) · [Before (L5599-L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5599-L5639)

```diff
-       return {
-         source: null,
-         direction: null,
-         CSr: null,
-         timeout: void 0,
-         writtenAngle: null
-       }
-     }
- 
-     function BZ(rr) {
-       return SZ.find((Wr => null !== Wr.source && Wr.source === rr))
-     }
- 
-     function NZ(rr) {
-       clearTimeout(rr.timeout), rr.source = null, rr.direction = null, rr.writtenAngle = null, rr.CSr && (rr.CSr.style.rotate = "")
-     }
- ... (25 more removed lines; see GitHub link above)
+       var xx;
+       const {
+         t: Ex
+       } = (0, fx.J)(), Hx = Ao(), rx = null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, vx = po(rx, "sell"), ox = ho(rx, "empty"), [cx, Tx] = (0, Kx.useState)(null), [px, Px] = (0, Kx.useState)({}), Zx = vx.find((xx => {
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5641-L5642` → after: `L5573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5573) · [Before (L5641-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5641-L5642)

```diff
-           killer: or,
-           victim: mr
+           key: Ex
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5644-L5659` → after: `L5575-L5584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5575-L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5575-L5584) · [Before (L5644-L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5644-L5659)

```diff
-         const xr = (0, YV.d)(or.id, (() => or.local)) && BZ(mr.id);
-         xr && (NZ(xr), rr())
-       })), (0, xr.useEffect)((() => {
-         const rr = (0, nZ.f)("turnDamageIndicators", zZ);
-         return () => {
-           rr(), SZ.forEach(NZ)
-         }
-       }), []), (0, Xr.jsx)("div", {
-         className: "DirectionalDamage",
-         children: SZ.map(((rr, Wr) => (0, Xr.jsx)("div", {
-           ref: Wr => {
-             rr.CSr = Wr
-           },
-           className: Zr()("DamageIndicator", {
-             DamageIndicatorFullCircle: (0, gW.E)(rr.direction),
-             DamageIndicatorIdle: null === rr.source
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
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5661` → after: `L5586-L5627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5586-L5627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5586-L5627) · [Before (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5661)

```diff
-         }, Wr)))
+         })
+       }) : (0, hx.jsxs)("div", {
+         className: "SmpScreen SmpInstantSellTab",
+         children: [(0, hx.jsx)("div", {
+           className: "SmpInventoryGrid",
+           children: vx.map((xx => {
+             var Ex, Hx;
+             let {
+               key: Kx,
+               item: rx,
+               meta: vx
+             } = xx;
+             return (0, hx.jsx)(Lo, {
+               itemKey: Kx,
+               item: vx.item,
+               quantity: vx.quantity,
+ ... (26 more added lines; see GitHub link above)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5713-L5745` → after: `L5632-L5688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5632-L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5632-L5688) · [Before (L5713-L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5713-L5745)

```diff
-       var Wr;
-       clearTimeout(rr.timeout), null === (Wr = rr.fade) || void 0 === Wr || Wr.cancel(), rr.fade = null, rr.kind = null, rr.writtenAngle = null, rr.away = !1, rr.CSr && (rr.CSr.className = "SoundCue SoundCueIdle", rr.CSr.style.rotate = "")
-     }
- 
-     function OZ(rr, Wr) {
-       var or, mr, xr;
-       const Vr = performance.now();
-       if (Math.abs((0, DZ.y)(fZ, Wr)) < KZ || Vr - (null !== (or = LZ.get(rr)) && void 0 !== or ? or : -1 / 0) < 250) return;
-       LZ.set(rr, Vr), null === (mr = FZ) || void 0 === mr || mr();
-       const Zr = function(rr, Wr) {
-           const or = QZ.find((or => or.kind === rr && Math.abs((0, DZ.y)(or.direction, Wr)) < lZ));
-           if (or) return or;
-           return QZ.find((rr => null === rr.kind)) || QZ.reduce(((rr, Wr) => Wr.shownAt < rr.shownAt ? Wr : rr))
-         }(rr, Wr),
-         dr = Zr.CSr;
-       dr && (clearTimeout(Zr.timeout), null === (xr = Zr.fade) || void 0 === xr || xr.cancel(), Zr.kind = rr, Zr.direction = Wr, Zr.shownAt = Vr, dr.className = `SoundCue SoundCue-${rr}`, Zr.away = !1, kZ(Zr, fZ), AZ(Zr), Zr.fade = dr.animate([{
- ... (17 more removed lines; see GitHub link above)
+       var Ex, Hx, Kx, rx;
+       let {
+         entry: vx,
+         choice: Bx,
+         onChoose: ox
+       } = xx;
+       const {
+         t: cx
+       } = (0, fx.J)(), px = Ao(), {
+         key: Px,
+         item: Zx,
+         meta: jx
+       } = vx, Yx = Yo("dropdown" === (null === (Ex = Zx.userInput) || void 0 === Ex ? void 0 : Ex.type) ? Zx.userInput.dropdownOptions : []), Sx = null === Bx ? 0 : -(0, XB.c)(Zx, Bx);
+       return (0, hx.jsxs)(hx.Fragment, {
+         children: [(0, hx.jsx)(NB, {
+           item: jx.item,
+ ... (41 more added lines; see GitHub link above)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5749-L5750` → after: `L5696-L5717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5696-L5717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5696-L5717) · [Before (L5749-L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5749-L5750)

```diff
-       fZ = rr;
-       for (const Wr of QZ) null !== Wr.kind && kZ(Wr, rr)
+       let {
+         count: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, fx.J)(), Kx = (0, dx.c)().userContext.getPlayerRanks().includes(Wx.g.rank), rx = (0, No.f)(), vx = Kx ? io.l : io.f;
+       return (0, hx.jsxs)("h3", {
+         className: "SmpSectionTitle SmpListingsTitle",
+         children: [Hx(Ex > vx ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
+           count: Ex,
+           limit: vx
+         }), !Kx && rx && (0, hx.jsxs)("button", {
+           type: "button",
+           className: "SmpLink SmpHyperLimit",
+           onClick: () => {
+             (0, Co.u)("smpListings", "hyperLimit")
+ ... (6 more added lines; see GitHub link above)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5752-L5809` → after: `L5719-L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5719-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5719-L5721) · [Before (L5752-L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5752-L5809)

```diff
-     const cZ = (0, xr.memo)((function() {
-         const rr = (0, xr.useRef)(null);
-         return (0, xr.useEffect)((() => {
-           const Wr = rr.current,
-             or = () => {
-               const {
-                 anywhere: rr,
-                 boxes: or
-               } = (0, Cx.d)();
-               Wr.classList.toggle("SoundDirectionsHidden", rr), aZ = Wr.getBoundingClientRect(), CZ = or;
-               for (const Wr of QZ) AZ(Wr)
-             };
-           let mr = 0;
-           const xr = () => {
-             cancelAnimationFrame(mr), mr = requestAnimationFrame((() => {
-               mr = requestAnimationFrame(or)
- ... (42 more removed lines; see GitHub link above)
+ 
+     function xf() {
+       var xx;
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5811-L5896` → after: `L5723-L5738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5723-L5738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5723-L5738) · [Before (L5811-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5811-L5896)

```diff
-         clientEscMenuOptions: rr
-       } = (0, Kr.s)(["clientEscMenuOptions"]), Wr = rr.showTeamSymbols;
-       return (0, xr.useEffect)((() => {
-         (0, tZ.e)(Wr)
-       }), [Wr]), null
-     }));
-     var IZ = or(40535),
-       vZ = or(1443);
-     const MZ = {},
-       JZ = (0, xr.memo)((function() {
-         const rr = (0, xr.useRef)({}),
-           [, Wr] = (0, xr.useReducer)((rr => rr + 1), 0);
-         (0, Rr.e)("setDirectionArrow", (or => {
-           let {
-             id: mr,
-             position: xr,
- ... (70 more removed lines; see GitHub link above)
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
+               key: vx,
+               item: ox,
+               meta: fx
+             } = xx;
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5898-L5930` → after: `L5740-L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5740-L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5740-L5754) · [Before (L5898-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5898-L5930)

```diff
-               ref: rr => {
-                 or[mr] && (or[mr].CSr = rr)
-               },
-               className: "DirectionArrow",
-               style: {
-                 fontSize: xr.style.fontSize,
-                 opacity: xr.style.opacity
-               },
-               children: [(0, Xr.jsxs)("div", {
-                 className: "DirectionArrowChevron",
-                 ref: rr => {
-                   or[mr] && (or[mr].chevronElement = rr)
-                 },
-                 children: [(0, Xr.jsxs)("div", {
-                   className: "DirectionArrowShadowLayer",
-                   children: [(0, Xr.jsx)("div", {
- ... (17 more removed lines; see GitHub link above)
+               className: "SmpRow",
+               children: [(0, hx.jsx)(NB, {
+                 item: "sold" === fx.type ? "Gold Coin" : fx.item,
+                 amount: "sold" === fx.type ? 0 : fx.quantity,
+                 tier: null !== (Kx = null === (rx = ox.enchant) || void 0 === rx ? void 0 : rx.tier) && void 0 !== Kx ? Kx : null
+               }), (0, hx.jsxs)("div", {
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

#### 262. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5932-L5943` → after: `L5756-L5759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5756-L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5756-L5759) · [Before (L5932-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5932-L5943)

```diff
-               }), (0, Xr.jsx)("div", {
-                 className: "DirectionArrowMarker",
-                 style: {
-                   background: Vr,
-                   boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${Vr}`
-                 }
-               }), xr.text && (0, Xr.jsx)("div", {
-                 className: "DirectionArrowLabel SmallTextLight",
-                 style: {
-                   color: Vr,
-                   fontWeight: xr.style.fontWeight,
-                   fontStyle: xr.style.fontStyle
+               }), (0, hx.jsx)(Tx.m, {
+                 loading: Bx(vx, ox),
+                 onClick: () => {
+                   Hx.act(vx)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5945-L5951` → after: `L5761-L5806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5761-L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5761-L5806) · [Before (L5945-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5945-L5951)

```diff
-                 children: (0, Xr.jsx)(gr.d, {
-                   text: xr.text
-                 })
-               }), xr.shouldShowDistance && (0, Xr.jsx)("div", {
-                 className: "DirectionArrowDistance SmallTextLight",
-                 ref: rr => {
-                   or[mr] && (or[mr].distanceElement = rr)
+                 children: Ex("smpShop:collect")
+               })]
+             }, vx)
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
+ ... (30 more added lines; see GitHub link above)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5953-L5957` → after: `L5808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5808) · [Before (L5953-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5953-L5957)

```diff
-                 style: {
-                   color: Vr,
-                   fontWeight: xr.style.fontWeight,
-                   fontStyle: xr.style.fontStyle
-                 }
+                 children: Ex("smpShop:cancel")
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L5961-L6035` → after: `L5812-L5815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5812-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5812-L5815) · [Before (L5961-L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L5961-L6035)

```diff
-         })
-       })),
-       qZ = .5;
-     const HZ = (0, xr.memo)((function(rr) {
-         let {
-           isTouchScreen: Wr
-         } = rr;
-         return (0, Xr.jsxs)("div", {
-           className: "BottomRightElements",
-           "data-camera-keeper-host": "",
-           children: [(0, Xr.jsx)(sZ, {}), Wr && (0, Xr.jsx)(Xx, {})]
-         })
-       })),
-       uZ = {
-         readyForNext: 0,
-         running: 1
- ... (59 more removed lines; see GitHub link above)
+         }) : (0, hx.jsx)(xo, {
+           title: Ex("smpShop:noActiveListings"),
+           children: Ex("smpShop:noActiveListingsHint")
+         })]
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6051-L6052` → after: `L5821-L5822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5821-L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5821-L5822) · [Before (L6051-L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6051-L6052)

```diff
-         classes: Wr,
-         gone: or
+         done: Ex,
+         of: Hx
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6054` → after: `L5824-L5831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5824-L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5824-L5831) · [Before (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6054)

```diff
-       return Wr.length > 0 || or.length > 0
+       return (0, hx.jsx)("span", {
+         className: "SmpProgress",
+         children: (0, hx.jsx)("i", {
+           style: {
+             width: `${Math.min(100,Ex/Math.max(1,Hx)*100)}%`
+           }
+         })
+       })
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6059-L6060` → after: `L5837-L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5837-L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5837-L5839) · [Before (L6059-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6059-L6060)

```diff
-         classes: Wr,
-         gone: or
+         entry: rx,
+         choice: vx,
+         onChoose: Bx
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6062-L6068` → after: `L5841-L5904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5841-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5841-L5904) · [Before (L6062-L6068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6062-L6068)

```diff
-       const mr = document.documentElement;
-       mr.classList.remove(...Wr);
-       for (const xr of or) xr.style.display = "block";
-       return () => {
-         mr.classList.add(...Wr);
-         for (const rr of or) rr.style.display = ""
-       }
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
+ ... (48 more added lines; see GitHub link above)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6071` → after: `L5907-L5908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5907-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5907-L5908) · [Before (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6071)

```diff
-     function Wd(rr) {
+     function Kf() {
+       var xx;
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6073-L6117` → after: `L5910-L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5910-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5910-L5917) · [Before (L6073-L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6073-L6117)

```diff
-         isTouchScreen: Wr
-       } = (0, Kr.s)(["isTouchScreen"]);
-       (0, xr.useLayoutEffect)((() => {
-         if (!Wr) return;
-         const or = rr.current,
-           mr = document.querySelector(`.${oZ.r}`),
-           xr = rr => {
-             const Wr = () => {
-               const Wr = rr.querySelector(yZ.k),
-                 mr = PZ(rr);
-               Wr && function(rr, Wr) {
-                 (0, yZ.F)(rr, jZ(Wr), (() => rd(Wr)))
-               }(Wr, mr);
-               const xr = `${Math.floor(function(rr,Wr,or){const mr=document.documentElement,xr=mr.classList.contains((0,BW.H)("menu")),Vr=mr.style.getPropertyValue((0,BW.K)("menu"));if(!xr&&""===Vr)return rr.getBoundingClientRect().left;const Zr=Wr?(0,yZ.o)(Wr):()=>{},dr=rd(or);m … [truncated]
-               or.style.getPropertyValue("--InGameHeaderMaxWidth") !== xr && or.style.setProperty("--InGameHeaderMaxWidth", xr)
-             };
- ... (29 more removed lines; see GitHub link above)
+         t: Ex
+       } = (0, fx.J)(), Hx = Ao(), rx = null === (xx = Hx.shopInfo[Hx.categoryKey]) || void 0 === xx ? void 0 : xx.items, vx = ho(rx, "search"), Bx = ho(rx, "creator"), ox = po(rx, "order"), cx = ho(rx, "empty"), px = wo(vx, ox.length > 0 || null !== cx), [Px, Zx] = (0, Kx.useStat … [truncated]
+       return (0, hx.jsx)(qo, {
+         browser: px,
+         recentLabel: Ex("smpShop:recentOrders"),
+         action: (0, hx.jsx)(Tx.u, {
+           onClick: () => {
+             Zx((xx => !xx))
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6119-L6132` → after: `L5919-L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5919-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5919-L5930) · [Before (L6119-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6119-L6132)

```diff
-           Vr = () => mr.querySelector(".TopRightIconsContainer"),
-           Zr = Vr();
-         let dr;
-         if (Zr) dr = xr(Zr);
-         else {
-           const rr = new MutationObserver((() => {
-             const Wr = Vr();
-             Wr && (rr.disconnect(), dr = xr(Wr))
-           }));
-           rr.observe(mr, {
-             childList: !0,
-             subtree: !0
-           }), dr = () => {
-             rr.disconnect()
+           children: Ex("smpShop:createOrder")
+         }),
+         above: Px && (0, hx.jsx)(Jo, {
+           mode: "order",
+           creator: Bx,
+           catalogue: px.catalogue,
+           names: px.names,
+           searching: px.loading,
+           prices: [],
+           onPickItem: px.searchFor,
+           onClose: () => {
+             Zx(!1)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6134-L6150` → after: `L5932-L5961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5932-L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5932-L5961) · [Before (L6134-L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6134-L6150)

```diff
-         }
-         return () => {
-           dr(), or.style.removeProperty("--InGameHeaderMaxWidth")
-         }
-       }), [Wr, rr])
-     }
-     var od = or(3003),
-       md = or(5949),
-       xd = or(1793),
-       Vd = or(1928),
-       Zd = or(1933),
-       dd = or(1270),
-       Rd = or(2836),
-       gd = or(1613);
-     const Xd = 2e4,
-       nd = 6e5,
- ... (1 more removed lines; see GitHub link above)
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
+ ... (14 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6154-L6187` → after: `L5966-L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR5966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L5966-L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L5966-L6019) · [Before (L6154-L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6154-L6187)

```diff
-         gameEntrySource: rr,
-         loadingOverlayVisible: Wr
-       } = (0, Kr.s)(["gameEntrySource", "loadingOverlayVisible"]), or = (0, sr.h)("connectedGame", (rr => (0, Rd.i)(rr) ? rr.lobbyName : null)), mr = (0, sr.j)("localPlayerAlive"), Vr = (0, sr.h)("players", (rr => null !== rr.localId && void 0 !== rr.byId[rr.localId])), [Zr, dr]  … [truncated]
-       return !Wr && mr && Vr && null !== or && Zr !== or && dr(or), (0, xr.useEffect)((() => {
-         if (!(0, Rd.j)(rr) || null === Zr || Zr !== or || Sd.has(Zr)) return;
-         const Wr = setTimeout((() => {
-           Sd.add(Zr), async function(rr) {
-             const Wr = await dd.userContextManager.getCurrentUserContext();
-             let or;
-             try {
-               or = (await xd.e.getWorldOwnerFriendOffer(Wr)).owner
-             } catch (xr) {
-               return void console.warn("Couldn't ask who owns this world", xr)
-             }
-             if (!or || (0, Rd.p)(or.name, Date.now())) return;
-             const mr = or;
- ... (18 more removed lines; see GitHub link above)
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
+               key: Kx,
+               item: rx,
+ ... (38 more added lines; see GitHub link above)
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6189-L6193` → after: `L6021-L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6021-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6021-L6022) · [Before (L6189-L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6189-L6193)

```diff
-         }), Xd);
-         return () => {
-           clearTimeout(Wr)
-         }
-       }), [rr, Zr, or]), null
+         })
+       })
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6195-L6203` → after: `L6024-L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6024-L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6024-L6031) · [Before (L6195-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6195-L6203)

```diff
-     or(3742);
-     var Bd = or(79),
-       Nd = or(2568),
-       Ud = or(40541),
-       zd = or(4187),
-       Dd = or(2982),
-       pd = or(3740),
-       Kd = or(5996);
-     const Ld = "dailyDropInGameAnnounced";
+     const vf = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
+       Bf = {
+         sell: "coins",
+         market: "store",
+         collect: "backpack",
+         orders: "file-clipboard",
+         myOrders: "location-check"
+       };
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6205-L6207` → after: `L6033-L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6033-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6033-L6037) · [Before (L6205-L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6205-L6207)

```diff
-     function ld(rr) {
-       const Wr = bm.b.save_prompt_where_v1;
-       return rr.signIn && ("hud_chip" === Wr || "exit_sheet" === Wr) && (0, Nd.e)("signIn")
+     function of(xx, Ex) {
+       let Hx = !1;
+       const Kx = {};
+       for (const rx in xx) Ex(rx, xx[rx]) ? Kx[rx] = xx[rx] : Hx = !0;
+       return Hx ? Kx : xx
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6210-L6214` → after: `L6040-L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6040-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6040-L6041) · [Before (L6210-L6214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6210-L6214)

```diff
-     function Qd() {
-       const {
-         userContext: rr
-       } = (0, Dr.d)(), Wr = (0, xr.useRef)(rr);
-       Wr.current = rr;
+     function ff(xx) {
+       var Ex, Hx, rx, vx;
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6216-L6257` → after: `L6043-L6117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6043-L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6043-L6117) · [Before (L6216-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6216-L6257)

```diff
-         health: or,
-         shield: mr
-       } = (0, sr.j)("health");
-       Fd(or), Fd(mr), (0, Ud.b)((() => {
-         (0, Dd.Q)(Date.now())
-       })), (0, xr.useEffect)((() => {
-         let rr = 0;
-         const or = setInterval((() => {
-           const or = Date.now();
-           "inGame" === Kr.d.get("gameState") && Br.gameBridge.latest("localPlayerAlive") && !Kr.d.get("loadingOverlayVisible") && !document.hidden && (0, Dd.d)(1e3);
-           const mr = (0, Dd.y)();
-           mr >= 18e4 && (0, Dd.k)() && async function(rr) {
-               var Wr;
-               return {
-                 signIn: !rr.isLoggedIn() && (0, pd.d)().length > 0 && await (0, Nd.g)(),
-                 appDownload: null !== (0, Nd.l)(),
- ... (26 more removed lines; see GitHub link above)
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
+ ... (59 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6261-L6265` → after: `L6121-L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6121-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6121-L6233) · [Before (L6261-L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6261-L6265)

```diff
-       }), []), (0, xr.useEffect)((() => (0, Kd.e)()), []);
-       const [Vr, Zr] = (0, xr.useState)(Dd.M);
-       return (0, xr.useEffect)((() => (Zr((0, Dd.M)()), (0, Dd.T)((() => {
-         Zr((0, Dd.M)())
-       })))), []), !Vr || rr.isLoggedIn() ? null : (0, Xr.jsx)(Cd, {})
+       }), [Xx]), (0, Kx.useEffect)((() => {
+         Gx({})
+       }), [Zx]), (0, Kx.useEffect)((() => {
+         cx || tx(!1)
+       }), [cx]);
+       const qx = (0, Kx.useCallback)((function(xx, Ex) {
+           let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+           const {
+             items: Kx,
+             pending: rx,
+             canAfford: vx,
+             buy: Bx
+           } = Dx.current, ox = null === Kx || void 0 === Kx ? void 0 : Kx[xx];
+           if (!ox || xx in rx || !1 === ox.canBuy) return !1;
+           if (!vx(ox, (0, XB.c)(ox, Ex))) return !1;
+           Bx(xx, ox, Ex);
+ ... (97 more added lines; see GitHub link above)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6269-L6279` → after: `L6240-L6248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6240-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6240-L6248) · [Before (L6269-L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6269-L6279)

```diff
-       const Wr = (0, xr.useRef)(null),
-         or = !(0, YV.e)();
-       (0, xr.useEffect)((() => (0, YV.k)((() => {
-         Wr.current = null
-       }))), []), (0, xr.useEffect)((() => {
-         var mr;
-         or && null !== rr && !0 === (null === (mr = Wr.current) || void 0 === mr ? void 0 : mr.own) && rr < Wr.current.value && (0, Dd.Q)(Date.now()), Wr.current = null === rr ? null : {
-           value: rr,
-           own: or
-         }
-       }), [rr, or])
+       const Ex = [];
+       for (const Hx in xx) {
+         const Kx = xx[Hx].loadout;
+         Kx && Ex.push({
+           categoryKey: Hx,
+           config: Kx
+         })
+       }
+       return Ex.sort(((xx, Ex) => Zf(xx.config) - Zf(Ex.config)))
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6282-L6312` → after: `L6251-L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6251-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6251-L6252) · [Before (L6282-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6282-L6312)

```diff
-     function Cd() {
-       const {
-         t: rr
-       } = (0, Qr.v)(), {
-         openEverythingMenuName: Wr,
-         openInGameMenuName: or,
-         isTouchScreen: mr
-       } = (0, Kr.s)(["openEverythingMenuName", "openInGameMenuName", "isTouchScreen"]), xr = null !== Wr || null !== or;
-       if (xr && mr) return null;
-       const Vr = (0, Xr.jsxs)("div", {
-         className: xr ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
-         children: [(0, Xr.jsxs)(Hx.n, {
-           className: "SaveProgressChipSave",
-           onClick: () => {
-             (0, Dd.o)() && (0, Dd.V)("prompt.accept", "hud", "signIn"), (0, pd.j)("hud")
-           },
- ... (15 more removed lines; see GitHub link above)
+     function Zf(xx) {
+       return "gun" === xx.slot ? 0 : xx.tier
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6314-L6370` → after: `L6254-L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6254-L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6254-L6268) · [Before (L6314-L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6314-L6370)

```diff
-     var Ad = or(2433);
-     const fd = (0, xr.memo)((function(rr) {
-         let {
-           durationMs: Wr,
-           endsAtMs: or
-         } = rr;
-         const [, mr] = (0, xr.useReducer)((rr => rr + 1), 0), Vr = null === or ? Wr : Math.max(or - Date.now(), 0);
-         return (0, xr.useEffect)((() => {
-           if (null === or || Vr <= 0) return;
-           const rr = setTimeout(mr, Vr - 1e3 * (Math.ceil(Vr / 1e3) - 1));
-           return () => {
-             clearTimeout(rr)
-           }
-         })), (0, Xr.jsx)("div", {
-           className: "EffectInfoDuration SmallTextLight",
-           children: (0, ur.lb)(Vr)
- ... (41 more removed lines; see GitHub link above)
+ 
+     function jf(xx) {
+       const Ex = [];
+       for (const Hx of (0, OB.n)(xx)) xx[Hx].loadout ? Ex.includes(hf) || Ex.push(hf) : Ex.push(Hx);
+       return Ex
+     }
+ 
+     function Yf(xx, Ex) {
+       const Hx = [];
+       for (const Kx in xx) {
+         const rx = xx[Kx].loadout;
+         (null === rx || void 0 === rx ? void 0 : rx.kind) === Ex && Hx.push({
+           key: Kx,
+           item: xx[Kx],
+           meta: rx
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6372-L6374` → after: `L6270-L6276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6270-L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6270-L6276) · [Before (L6372-L6374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6372-L6374)

```diff
-       }));
-     var Od = or(2517),
-       kd = or(6273);
+       }
+       return Hx.sort(((xx, Ex) => {
+         const Hx = df(xx.meta) - df(Ex.meta);
+         return 0 !== Hx ? Hx : xx.meta.free !== Ex.meta.free ? xx.meta.free ? -1 : 1 : xx.key.localeCompare(Ex.key)
+       }))
+     }
+     const Sf = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6377-L6393` → after: `L6279-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6279-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6279-L6306) · [Before (L6377-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6377-L6393)

```diff
-       let {
-         className: Wr,
-         style: or,
-         vw: mr,
-         maxPx: xr,
-         children: Vr
-       } = rr;
-       console.assert("number" === typeof mr && "number" === typeof xr, "vw and maxPx passed to Text must be numbers");
-       const Zr = window.innerWidth * (mr / 100) > xr ? `${xr}px` : `${mr}vw`;
-       return (0, Xr.jsx)("div", {
-         className: Wr,
-         style: {
-           ...or,
-           fontSize: Zr
-         },
-         children: Vr
- ... (1 more removed lines; see GitHub link above)
+       return "gun" === xx.kind ? Sf.indexOf(xx.gunClass) : 0
+     }
+     const Gf = ["damage", "fireRate", "accuracy"];
+ 
+     function uf(xx, Ex) {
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
+ ... (12 more added lines; see GitHub link above)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6399-L6400` → after: `L6311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6311) · [Before (L6399-L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6399-L6400)

```diff
-         tasks: Wr,
-         lastDisplayedTasks: or
+         iconName: Ex
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6402-L6406` → after: `L6313-L6318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6313-L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6313-L6318) · [Before (L6402-L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6402-L6406)

```diff
-       return (0, Xr.jsx)(Xr.Fragment, {
-         children: Object.keys(Wr).map((rr => (0, Xr.jsx)(Gd, {
-           task: Wr[rr],
-           lastDisplayedAs: or[rr]
-         }, Wr[rr].text)))
+       return tx.gameBridge.lookup("isItemName", Ex) ? (0, hx.jsx)(VB.e, {
+         itemName: Ex,
+         amount: 1
+       }) : (0, hx.jsx)(ox.c, {
+         name: Ex,
+         className: "2x"
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6412-L6413` → after: `L6324-L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6324-L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6324-L6326) · [Before (L6412-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6412-L6413)

```diff
-         task: Wr,
-         lastDisplayedAs: or
+         currency: Ex,
+         className: Hx,
+         iconRef: Kx
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6415-L6457` → after: `L6328-L6336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6328-L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6328-L6336) · [Before (L6415-L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6415-L6457)

```diff
-       const [mr, Vr] = (0, xr.useState)(null !== or && void 0 !== or && or.progress ? or.progress / Wr.goal : 0), [Zr, dr] = (0, xr.useState)(!1), [Rr, gr] = (0, xr.useState)(Wr.claimed || !1);
-       return (0, xr.useEffect)((() => {
-         Vr(Wr.progress / Wr.goal)
-       }), [Wr.progress, Wr.goal]), Rr ? null : (0, Xr.jsxs)("div", {
-         className: "Task",
-         children: [(0, Xr.jsx)("div", {
-           className: "TaskDescDiv",
-           children: (0, Xr.jsx)(hd, {
-             className: "",
-             style: {},
-             vw: 1.5,
-             maxPx: 30,
-             children: Wr.text
-           })
-         }), Wr.progress < Wr.goal ? (0, Xr.jsxs)("div", {
-           className: "TaskProgress",
- ... (27 more removed lines; see GitHub link above)
+       return (0, hx.jsx)("span", {
+         ref: Kx,
+         className: Hx,
+         style: {
+           color: Ex.iconColour
+         },
+         children: (0, hx.jsx)(tf, {
+           iconName: Ex.icon
+         })
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6463-L6464` → after: `L6353-L6364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6353-L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6353-L6364) · [Before (L6463-L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6463-L6464)

```diff
-         task: Wr,
-         close: or
+         entry: Ex,
+         stats: Hx,
+         bars: Kx,
+         compared: rx,
+         buy: vx,
+         canAfford: cx,
+         currency: Tx
+       } = xx;
+       const {
+         t: px
+       } = (0, fx.J)(), {
+         meta: Px
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6479-L6500` → after: `L6367-L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6367-L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6367-L6373) · [Before (L6479-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6479-L6500)

```diff
-         className: "RewardBackground",
-         onClick: () => {
-           if ("animEnd" === Zr)
-             if (0 === Wr.rewards.length) or(), Br.gameBridge.send("completeTask", Wr.text);
-             else {
-               const rr = {
-                 ...sx.c.get("currencyAmounts")
-               };
-               for (const Wr in mr) rr[Wr] = {
-                 ...rr[Wr],
-                 amount: rr[Wr].amount + mr[Wr]
-               };
-               sx.c.apply({
-                 currencyAmounts: rr
-               }), dr("closed")
-             }
- ... (6 more removed lines; see GitHub link above)
+         className: Bx()("LoadoutCard", "LoadoutGunCard", {
+           LoadoutCardEquipped: Px.equipped,
+           LoadoutCardLocked: !Px.unlocked
+         }),
+         children: [!Px.unlocked && (0, hx.jsx)(ox.c, {
+           name: "lock",
+           className: "LoadoutCardLock"
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6502-L6512` → after: `L6375-L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6375-L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6375-L6402) · [Before (L6502-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6502-L6512)

```diff
-           className: "Rewards",
-           children: "closed" !== Zr ? Object.keys(mr).map((rr => {
-             const Wr = null === Rr || void 0 === Rr ? void 0 : Rr[rr];
-             return !Wr || Wr.hidden ? null : (0, Xr.jsxs)("div", {
-               className: "Reward",
-               children: [(0, Xr.jsx)(tr.e, {
-                 name: Wr.icon,
-                 className: "3x UiCurrencyIcon RewardIcon",
-                 style: {
-                   color: Wr.iconColour
-                 }
+           className: "LoadoutGunArt",
+           children: (0, hx.jsx)(VB.e, {
+             itemName: Px.gun,
+             amount: 0,
+             gunTransform: "none"
+           })
+         }), (0, hx.jsxs)("div", {
+           className: "LoadoutCardTitle",
+           children: [(0, hx.jsx)("b", {
+             children: Ex.key
+           }), (0, hx.jsxs)("small", {
+             children: [px(bf[Px.gunClass]), Hx && (0, hx.jsxs)(hx.Fragment, {
+               children: [" \xb7 ", px("loadoutShop:rounds", {
+                 count: Hx.clipSize
+               })]
+             })]
+ ... (12 more added lines; see GitHub link above)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6514-L6515` → after: `L6404-L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6404-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6404-L6413) · [Before (L6514-L6515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6514-L6515)

```diff
-                 className: "RewardAmountText",
-                 children: "animStart" === Zr ? 0 : mr[rr]
+                 className: "LoadoutBar",
+                 children: (0, hx.jsx)("i", {
+                   className: Bx()({
+                     LoadoutBarBetter: "better" === Ex,
+                     LoadoutBarWorse: "worse" === Ex
+                   }),
+                   style: {
+                     width: 100 * Kx[xx] + "%"
+                   }
+                 })
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6518-L6521` → after: `L6416-L6421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6416-L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6416-L6421) · [Before (L6518-L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6518-L6521)

```diff
-           })) : null
-         }), "animStart" === Zr ? (0, Xr.jsx)(ed, {}) : null, (0, Xr.jsx)("div", {
-           className: "ChestsLeft",
-           children: Wr.rewards.length
+           }))
+         }), (0, hx.jsx)(wf, {
+           entry: Ex,
+           buy: vx,
+           canAfford: cx,
+           currency: Tx
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6560-L6561` → after: `L6428-L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6428-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6428-L6434) · [Before (L6560-L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6560-L6561)

```diff
-         byId: mr,
-         localId: xr
+         entry: Ex,
+         buy: Hx,
+         canAfford: Kx,
+         currency: rx
+       } = xx;
+       const {
+         meta: vx
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6563` → after: `L6436-L6462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6436-L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6436-L6462) · [Before (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6563)

```diff
-       return null === xr ? null : null !== (Wr = null === (or = mr[xr]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : null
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
+         }), (0, hx.jsxs)("div", {
+           className: "LoadoutCardTitle",
+           children: [(0, hx.jsx)("b", {
+ ... (11 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6568-L6569` → after: `L6467-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6467-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6467-L6470) · [Before (L6568-L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6568-L6569)

```diff
-         lbStats: Wr,
-         storedState: or = {}
+         entry: Ex,
+         buy: Hx,
+         canAfford: Kx,
+         currency: rx
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6572-L6737` → after: `L6473-L6511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6473-L6511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6473-L6511) · [Before (L6572-L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6572-L6737)

```diff
-         userContext: mr
-       } = (0, Dr.d)(), Vr = (0, sr.h)("players", Jd), [Zr, dr] = (0, xr.useState)(or.selectedCat || (null === Wr || void 0 === Wr ? void 0 : Wr[0]) || null), [nr, Sr] = (0, xr.useState)(or.selectedTimeframe || "Today"), [Er, Nr] = (0, xr.useState)(null);
-       (0, xr.useEffect)((() => {
-         null === Zr && null !== Wr && Wr.length > 0 && dr(Wr[0])
-       }), [Wr, Zr]);
-       const [Ur, zr] = (0, xr.useState)(or.seeingTop || !1), [pr, Kr] = (0, xr.useState)(!1), Lr = (0, xr.useRef)(null), lr = (0, xr.useCallback)((() => {
-         null !== Zr && null !== nr && (Lr.current = {
-           category: Zr.value,
-           timeframe: nr,
-           seeTop: Ur
-         }, Br.gameBridge.send("requestLeaderboard", {
-           category: Zr.value,
-           timeframe: nr,
-           seeTop: Ur
-         }), Fr(!0), fr && wr(null))
-       }), [Zr, nr, or, Ur]);
- ... (150 more removed lines; see GitHub link above)
+         t: vx
+       } = (0, fx.J)(), {
+         meta: cx,
+         item: px
+       } = Ex, Px = () => {
+         Hx(Ex.key, px)
+       };
+       return (0, hx.jsxs)("div", {
+         className: "LoadoutCardFoot",
+         children: [cx.equipped && (0, hx.jsxs)("span", {
+           className: "LoadoutCardState LoadoutCardStateEquipped",
+           children: [(0, hx.jsx)(ox.c, {
+             name: "check"
+           }), vx("loadoutShop:equipped")]
+         }), cx.unlocked && !cx.equipped && (0, hx.jsxs)(hx.Fragment, {
+           children: [(0, hx.jsx)("span", {
+ ... (23 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6741-L6742` → after: `L6515-L6516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6515-L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6515-L6516) · [Before (L6741-L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6741-L6742)

```diff
-     var Hd = or(4111);
-     const ud = (0, xr.memo)((function(rr) {
+ 
+     function Df(xx) {
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6744-L6745` → after: `L6518-L6523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6518-L6523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6518-L6523) · [Before (L6744-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6744-L6745)

```diff
-         show: Wr,
-         onClose: or
+         shopInfo: Ex,
+         selectedCategoryKey: Hx,
+         selectCategory: rx,
+         buy: vx,
+         canAfford: Bx,
+         currencyAmounts: ox
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6747-L6762` → after: `L6525-L6532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6525-L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6525-L6532) · [Before (L6747-L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6747-L6762)

```diff
-       (0, Ar.e)();
-       const mr = (0, Lr.n)("_tasks"),
-         Vr = (0, Lr.n)("_availableLeaderboards"),
-         [Zr, dr] = (0, xr.useState)({});
-       mr && Object.keys(mr).length > 0 && 0 === Object.keys(Zr).length && dr(mr);
-       const [Rr] = (0, xr.useState)({
-         tasks: {},
-         leaderboard: {}
-       }), gr = {
-         tasks: {
-           Title: "Tasks",
-           getIsDefined: () => !!mr && Object.keys(mr).length > 0,
-           content: (0, Xr.jsx)(bd, {
-             tasks: mr,
-             lastDisplayedTasks: Zr
-           })
+       const {
+         t: cx
+       } = (0, fx.J)(), Tx = Pf(Ex), {
+         loadout: px,
+         items: Px
+       } = Ex[Hx], Zx = xx => Bx(xx, (0, XB.c)(xx, null)), jx = {
+         buy: (xx, Ex) => {
+           Zx(Ex) && vx(xx, Ex)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6764-L6771` → after: `L6534-L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6534-L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6534-L6535) · [Before (L6764-L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6764-L6771)

```diff
-         leaderboard: {
-           Title: "Leaderboard",
-           getIsDefined: () => (null === Vr || void 0 === Vr ? void 0 : Vr.length) > 0,
-           content: (0, Xr.jsx)(qd, {
-             lbStats: Vr,
-             storedState: Rr.leaderboard
-           })
-         }
+         affordable: Zx,
+         currencyAmounts: ox
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6773-L6815` → after: `L6537-L6566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6537-L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6537-L6566) · [Before (L6773-L6815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6773-L6815)

```diff
- 
-       function nr() {
-         for (const rr in gr)
-           if (gr[rr].getIsDefined()) return rr;
-         return null
-       }
-       const [Sr, Er] = (0, xr.useState)(nr());
- 
-       function Br() {
-         dr({
-           ...mr
-         }), or()
-       }(0, xr.useEffect)((() => {
-         Sr || Er(nr())
-       }), [nr()]), (0, kd.d)(!0, Sr && Wr), (0, xr.useEffect)((() => {
-         Wr && !Sr && (console.log("CLOSE"), Br())
- ... (27 more removed lines; see GitHub link above)
+       return (0, hx.jsx)("div", {
+         className: "LoadoutShopHost",
+         children: (0, hx.jsxs)("div", {
+           className: "LoadoutShop",
+           children: [(0, hx.jsxs)("header", {
+             className: "LoadoutHeader",
+             children: [(0, hx.jsx)("h2", {
+               children: cx("loadoutShop:title")
+             }), (0, hx.jsx)("p", {
+               children: cx("loadoutShop:subtitle")
+             })]
+           }), (0, hx.jsx)("nav", {
+             className: "LoadoutSlots",
+             "data-pad-tabs": "3",
+             children: Tx.map((xx => {
+               var vx, Bx;
+ ... (14 more added lines; see GitHub link above)
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6817-L6826` → after: `L6568-L6581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6568-L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6568-L6581) · [Before (L6817-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6817-L6826)

```diff
-               })]
-             }), (0, Xr.jsx)("div", {
-               className: "BottomScreenMenuWrapper",
-               children: HW.featureFlags.useDiscord && (0, Xr.jsx)("div", {
-                 className: "DiscordMenuDivDiv",
-                 children: (0, Xr.jsx)("div", {
-                   className: "DiscordMenuDiv",
-                   children: (0, Xr.jsx)(sd, {
-                     tasks: mr
-                   })
+               }, xx.categoryKey)
+             }))
+           }), (0, hx.jsxs)("main", {
+             className: "LoadoutPicker",
+             "data-pad-initial-area": !0,
+             children: ["gun" === (null === px || void 0 === px ? void 0 : px.slot) && (0, hx.jsx)(Vf, {
+               items: Px,
+               ...jx
+             }), "perk" === (null === px || void 0 === px ? void 0 : px.slot) && (0, hx.jsxs)(hx.Fragment, {
+               children: [(0, hx.jsx)("p", {
+                 className: "LoadoutPickerNote",
+                 children: cx("loadoutShop:tierPicker", {
+                   tier: px.tier,
+                   points: px.points
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6828` → after: `L6583-L6591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6583-L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6583-L6591) · [Before (L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6828)

```diff
-               })
+               }), (0, hx.jsx)("div", {
+                 className: "LoadoutPerkGrid",
+                 children: Yf(Px, "perk").map((xx => (0, hx.jsx)(nf, {
+                   entry: xx,
+                   buy: jx.buy,
+                   canAfford: Zx(xx.item),
+                   currency: Ff(ox, xx.item)
+                 }, xx.key)))
+               })]
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6830-L6831` → after: `L6593-L6594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6593-L6594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6593-L6594) · [Before (L6830-L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6830-L6831)

```diff
-           })
-         }) : null
+           })]
+         })
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6833` → after: `L6596-L6600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6596-L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6596-L6600) · [Before (L6833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6833)

```diff
-     }));
+     }
+ 
+     function Ff(xx, Ex) {
+       return Ex.currency ? null === xx || void 0 === xx ? void 0 : xx[Ex.currency] : void 0
+     }
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6837-L6839` → after: `L6604-L6605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6604-L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6604-L6605) · [Before (L6837-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6837-L6839)

```diff
-         selectedCat: Wr,
-         setCategory: or,
-         menuCategories: mr
+         points: Ex,
+         reached: Hx
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6841-L6872` → after: `L6607-L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6607-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6607-L6626) · [Before (L6841-L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6841-L6872)

```diff
-       return (0, Xr.jsx)("div", {
-         className: "MenuHeader",
-         children: Object.keys(mr).map((rr => mr[rr].getIsDefined() ? (0, Xr.jsx)("div", {
-           className: "MenuHeaderCategory " + (rr === Wr ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
-           onClick: () => {
-             or(rr)
-           },
-           children: mr[rr].Title
-         }, rr) : null))
-       })
-     }
- 
-     function Yd() {
-       const rr = (0, Lr.n)("currencyAmounts");
-       return (0, Xr.jsx)("div", {
-         className: "TopScreenCurrencies",
- ... (16 more removed lines; see GitHub link above)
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
+ ... (4 more added lines; see GitHub link above)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6878` → after: `L6632-L6635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6632-L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6632-L6635) · [Before (L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6878)

```diff
-         tasks: Wr
+         slot: Ex,
+         items: Hx,
+         selected: Kx,
+         onClick: rx
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6880-L6898` → after: `L6637-L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6637-L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6637-L6672) · [Before (L6880-L6898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6880-L6898)

```diff
-       return (0, Xr.jsxs)("a", {
-         className: "MenuDiscordButtonWrapper",
-         href: "https://discord.gg/playbloxd",
-         target: "_blank",
-         rel: "noreferrer",
-         onClick: () => {
-           lr.g.setItem("DiscordPressed", !0), Br.gameBridge.send("setServerCookie", {
-             key: "joinDiscord",
-             value: "true"
-           }), (0, Hd.c)("discord_visit"), "joinDiscord" in Wr && Er.l.Un("clientTaskProgress", {
-             taskId: "joinDiscord",
-             progress: 1
-           })
-         },
-         children: [(0, Xr.jsx)(tr.e, {
-           name: "discord",
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: vx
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
+ ... (20 more added lines; see GitHub link above)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6901-L6914` → after: `L6675-L6679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6675-L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6675-L6679) · [Before (L6901-L6914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6901-L6914)

```diff
-     var yd = or(37237),
-       Pd = or(6364),
-       jd = or(684),
-       rR = or(1363),
-       WR = or(5002),
-       oR = or(2684),
-       mR = or(2389),
-       xR = or(1392),
-       VR = or(40553),
-       ZR = or(40559),
-       dR = or(40566),
-       RR = or(40574),
-       gR = or(40582),
-       XR = or(4914);
+ 
+     function gf(xx) {
+       var Ex;
+       return null !== (Ex = xx.find((xx => xx.meta.equipped))) && void 0 !== Ex ? Ex : null
+     }
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6918-L6920` → after: `L6683-L6686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6683-L6686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6683-L6686) · [Before (L6918-L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6918-L6920)

```diff
-         playersHere: Wr,
-         exclude: or,
-         mw: mr
+         items: Ex,
+         buy: Hx,
+         affordable: Kx,
+         currencyAmounts: rx
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6924-L6936` → after: `L6690-L6704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6690-L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6690-L6704) · [Before (L6924-L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6924-L6936)

```diff
-       } = (0, Qr.v)(), Zr = (0, XR.m)(XR.i), [dr, Rr] = (0, xr.useState)([]), gr = [], nr = (rr, Wr) => {
-         const mr = [...or, ...gr.map((rr => rr.player.name))];
-         gr.length < 3 && !(0, ZR.k)(mr, rr.name) && gr.push({
-           player: rr,
-           status: Wr
-         })
-       };
-       for (const xr of Wr) nr((0, gR.e)(xr.name, xr.cosmetics, xr.ranks), Vr("worldSocial:inThisWorld"));
-       if ("loaded" === Zr.state.status)
-         for (const xr of Zr.state.recentPlayers) xr.preview.name && !xr.preview.isError && nr({
-           ...xr.preview,
-           location: {
-             status: "offline"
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
+             for (const Kx in xx) Ex[rx] = Math.max(Ex[rx], xx[Kx][rx]), Hx[rx] = Math.min(Hx[rx], xx[Kx][rx])
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6938-L6976` → after: `L6706-L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6706-L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6706-L6735) · [Before (L6938-L6976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6938-L6976)

```diff
-         }, Vr("worldSocial:playedWithYou"));
-       const Sr = rr => {
-         Rr((Wr => [...Wr, rr])), mr(rr).finally((() => {
-           Rr((Wr => Wr.filter((Wr => Wr !== rr))))
-         }))
-       };
-       return (0, Xr.jsx)(Xr.Fragment, {
-         children: gr.map(((rr, Wr) => {
-           let {
-             player: or,
-             status: mr
-           } = rr;
-           return (0, Xr.jsx)(gR.d, {
-             zIndex: gr.length - Wr,
-             player: or,
-             status: mr,
- ... (23 more removed lines; see GitHub link above)
+           const Kx = {};
+           for (const rx in xx) {
+             Kx[rx] = {};
+             for (const vx of Gf) Kx[rx][vx] = Math.max(.06, Rf(vx, xx[rx][vx], Ex[vx], Hx[vx]))
+           }
+           return Kx
+         }(cx),
+         px = ox ? cx[ox.meta.gun] : void 0,
+         [Px, Zx] = vx("loadoutShop:comparing", {
+           gun: "\x01"
+         }).split("\x01");
+       return (0, hx.jsxs)(hx.Fragment, {
+         children: [ox && (0, hx.jsxs)("p", {
+           className: "LoadoutPickerNote",
+           children: [Px, (0, hx.jsx)("b", {
+             className: "LoadoutGold",
+ ... (14 more added lines; see GitHub link above)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6979-L6985` → after: `L6738-L6743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6738-L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6738-L6743) · [Before (L6979-L6985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6979-L6985)

```diff
-     var SR = or(40593),
-       ER = or(2694),
-       BR = or(400),
-       NR = or(1787),
-       UR = or(3001),
-       zR = or(6345);
-     const DR = ["auto", "auto_existing"];
+     var If = Hx(2185);
+     const lf = (0, Kx.createContext)((() => {
+       console.warn("MenuCloseSlotContext used outside EverythingMenu")
+     }));
+     var yf = Hx(5873),
+       Uf = Hx(37505);
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6987-L6988` → after: `L6745-L6747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6745-L6747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6745-L6747) · [Before (L6987-L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6987-L6988)

```diff
-     function pR(rr) {
-       return DR.includes(rr)
+     function kf(xx, Ex, Hx) {
+       const Kx = xx.filter((xx => xx !== Ex));
+       return Kx.splice(Hx, 0, Ex), Kx
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6992-L6998` → after: `L6751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6751) · [Before (L6992-L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L6992-L6998)

```diff
-       const or = (0, BR.bb)(rr);
-       return null !== Wr && (0, BR.bb)(Wr) === or || (0, zR.d)().some((rr => (0, BR.bb)(rr.name) === or))
-     }
-     const LR = new Set;
- 
-     function lR(rr) {
-       return `worldSocialSeen:${rr}`
+       return xx.length === Ex.length && xx.every(((xx, Hx) => xx === Ex[Hx]))
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7002` → after: `L6756-L6821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6756-L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6756-L6821) · [Before (L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7002)

```diff
-       return !rr || LR.has(rr) || !0 === lr.g.getItem(lR(rr))
+       let {
+         count: Ex,
+         max: Hx,
+         canReset: rx,
+         onReset: vx,
+         onDone: cx
+       } = xx;
+       const {
+         t: Tx
+       } = (0, fx.J)(), [px, Px] = (0, Kx.useState)(!1);
+       return (0, Kx.useEffect)((() => {
+         if (!px) return;
+         const xx = window.setTimeout((() => {
+           Px(!1)
+         }), 3e3);
+         return () => {
+ ... (50 more added lines; see GitHub link above)
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7006` → after: `L6826-L6857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6826-L6857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6826-L6857) · [Before (L7006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7006)

```diff
-       rr && !LR.has(rr) && (LR.add(rr), lr.g.setItem(lR(rr), !0))
+       let {
+         item: Ex,
+         state: Hx,
+         currency: Kx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)();
+       if ("done" === Hx || "lost" === Hx) {
+         var vx;
+         const xx = null === (vx = Ex.bedwars) || void 0 === vx ? void 0 : vx.tiers,
+           Kx = void 0 !== xx && xx.owned >= xx.total;
+         return (0, hx.jsxs)("span", {
+           className: "BedwarsTilePrice",
+           children: [(0, hx.jsx)(ox.c, {
+             name: "done" === Hx ? "check" : "xmark"
+ ... (16 more added lines; see GitHub link above)
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7013-L7015` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6863) · [Before (L7013-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7013-L7015)

```diff
-         show: Wr,
-         onClose: or,
-         opener: mr
+         item: Hx
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7017-L7024` → after: `L6865-L6874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6865-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6865-L6874) · [Before (L7017-L7024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7017-L7024)

```diff
-       const {
-         lobbyName: Vr,
-         shownLobbyName: Zr
-       } = (0, sr.j)("connectedGame");
-       return (0, xr.useEffect)((() => {
-         Wr && (0, rx.reportAnalyticsClick)({
-           id: "world_social.open",
-           value: mr
+       return (0, hx.jsx)("span", {
+         className: "BedwarsTileArt",
+         children: (0, hx.jsxs)("span", {
+           className: "BedwarsTileArtBox",
+           children: [Hx.image && (0, hx.jsx)(lB, {
+             item: Hx
+           }), (null !== (Ex = Hx.amount) && void 0 !== Ex ? Ex : 0) > 1 && (0, hx.jsx)("b", {
+             className: "BedwarsTileAmount",
+             children: Hx.amount
+           })]
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7043` → after: `L6880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6880) · [Before (L7043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7043)

```diff
-       var Wr;
+       var Ex, Hx, rx, vx, cx;
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7045-L7047` → after: `L6882-L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6882-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6882-L6889) · [Before (L7045-L7047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7045-L7047)

```diff
-         lobbyName: or,
-         worldCode: mr,
-         onClose: Vr
+         itemKey: Tx,
+         keyCode: px,
+         touch: Px,
+         item: Zx,
+         state: jx,
+         currency: Yx,
+         waiting: Sx,
+         actions: dx
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7051-L7133` → after: `L6893-L6912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6893-L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6893-L6912) · [Before (L7051-L7133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7051-L7133)

```diff
-       } = (0, Qr.v)(), dr = (0, xr.useRef)(null), {
-         settings: Rr,
-         loading: gr,
-         answered: nr,
-         change: Sr,
-         retry: Er
-       } = (0, VR.f)(or), Br = (0, Vd.k)(), Nr = (0, sr.j)("players"), Ur = (0, sr.j)("hiddenPlayerNames"), [zr, pr] = (0, xr.useState)([]), [Kr, Lr] = (0, xr.useState)([]), [lr, Fr] = (0, xr.useState)(!1), ar = (0, aR.e)(), Cr = (0, xr.useMemo)((() => {
-         var rr, Wr;
-         const or = null === Nr.localId ? null : null !== (rr = null === (Wr = Nr.byId[Nr.localId]) || void 0 === Wr ? void 0 : Wr.name) && void 0 !== rr ? rr : null;
-         return Nr.ids.flatMap((rr => {
-           const Wr = Nr.byId[rr];
-           return null !== Wr && void 0 !== Wr && Wr.name && Wr.name !== or ? [{
-             name: Wr.name,
-             cosmetics: Wr.cosmetics,
-             ranks: Wr.ranks
-           }] : []
- ... (67 more removed lines; see GitHub link above)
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
+ ... (4 more added lines; see GitHub link above)
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7135` → after: `L6914-L6915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6914-L6915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6914-L6915) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7135)

```diff
-       return (0, Xr.jsxs)("div", {
+       (0, Kx.useEffect)((() => Dx), []);
+       return (0, hx.jsxs)("button", {
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7137-L7140` → after: `L6917-L6952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6917-L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6917-L6952) · [Before (L7137-L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7137-L7140)

```diff
-         className: "WorldSocialPopup AnimFadeInScaleUp",
-         tabIndex: -1,
-         onKeyDown: rr => {
-           rr.target === rr.currentTarget && " " === rr.key && rr.preventDefault()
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
+           };
+           const Ex = "mouse" !== xx.pointerType;
+           tx.current = window.setTimeout((() => {
+             (xx => {
+               const Ex = ux.current;
+ ... (20 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7142-L7153` → after: `L6954-L6997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6954-L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6954-L6997) · [Before (L7142-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7142-L7153)

```diff
-         role: "dialog",
-         "aria-modal": "true",
-         "aria-labelledby": "WorldSocialTitle",
-         children: [(0, Xr.jsxs)("div", {
-           className: "WorldSocialHeader",
-           children: [(0, Xr.jsx)("h2", {
-             id: "WorldSocialTitle",
-             className: "WorldSocialTitle SmallTextBold",
-             children: Zr("worldSocial:title")
-           }), (0, Xr.jsx)(Hx.k, {
-             className: "WorldSocialClose",
-             onClick: Vr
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
+           xx.preventDefault()
+         },
+         onClick: xx => {
+ ... (28 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7155-L7330` → after: `L6999-L7007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6999-L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L6999-L7007) · [Before (L7155-L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7155-L7330)

```diff
-         }), Mr && (0, Xr.jsx)("div", {
-           className: "WorldSocialLoading",
-           children: (0, Xr.jsx)(Md.d, {})
-         }), !Mr && (0, Xr.jsxs)(Xr.Fragment, {
-           children: [(0, Xr.jsx)(dR.c, {
-             worldCode: mr,
-             message: er,
-             discordInvite: (0, jx.isDiscordClient)()
-           }), null === Rr && !gr && (0, Xr.jsx)("button", {
-             type: "button",
-             className: "WorldSocialLoadFailed",
-             onClick: Er,
-             children: Zr("worldSocial:loadFailed")
-           }), Or && null !== kr && (0, Xr.jsx)(RR.d, {
-             visibility: kr,
-             onPick: rr => {
- ... (160 more removed lines; see GitHub link above)
+         }), (null === (vx = Zx.bedwars) || void 0 === vx ? void 0 : vx.tiers) && (0, hx.jsx)(mf.c, {
+           owned: Zx.bedwars.tiers.owned,
+           total: Zx.bedwars.tiers.total
+         }), (0, hx.jsx)(Of, {
+           item: Zx
+         }), (0, hx.jsxs)("span", {
+           className: "BedwarsTileName",
+           children: [wx && Gx(`bedwarsShop:${wx}`), !wx && (0, hx.jsx)(UB.c, {
+             text: null !== (cx = Zx.customTitle) && void 0 !== cx ? cx : Tx
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7332-L7342` → after: `L7009-L7017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7009-L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7009-L7017) · [Before (L7332-L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7332-L7342)

```diff
-         }), ar && (0, Xr.jsxs)(Hx.cb, {
-           className: "WorldSocialManageLobby SmallTextLight",
-           onClick: () => {
-             (0, CR.g)({
-               page: "players",
-               source: "invite_popup"
-             }), Vr()
-           },
-           children: [(0, Xr.jsx)(tr.e, {
-             name: "users-gear"
-           }), " ", Zr("lobbyManageEntry:manageLobby")]
+         }), wx && (0, hx.jsx)("span", {
+           className: "BedwarsTileText",
+           children: (0, hx.jsx)(UB.c, {
+             text: Zx.description
+           })
+         }), (0, hx.jsx)(Lf, {
+           item: Zx,
+           state: jx,
+           currency: Yx
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7349-L7414` → after: `L7023-L7036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7023-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7023-L7036) · [Before (L7349-L7414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7349-L7414)

```diff
-       let {
-         show: Wr,
-         onClose: or,
-         option: mr
-       } = rr;
-       const Vr = (0, sr.h)("connectedGame", (rr => (0, wR.c)(rr) ? rr.lobbyName : null));
-       return function(rr) {
-         const {
-           gameEntrySource: Wr,
-           loadingOverlayVisible: or
-         } = (0, Kr.s)(["gameEntrySource", "loadingOverlayVisible"]), {
-           userContext: mr
-         } = (0, Dr.d)(), Vr = (0, sr.j)("localPlayerAlive"), Zr = (0, sr.h)("players", (rr => null !== rr.localId && void 0 !== rr.byId[rr.localId])), dr = (0, Ur.k)(), Rr = (0, xr.useRef)(null), gr = (0, xr.useRef)(null), Xr = "worldCreation" === Wr, nr = mr.whamm, Sr = mr.getPe … [truncated]
-         (0, xr.useEffect)((() => {
-           var Wr;
-           null !== rr && (null === (Wr = gr.current) || void 0 === Wr ? void 0 : Wr.lobbyName) !== rr && null !== bR(rr, Xr, nr, Sr) && (gr.current = (0, VR.d)(rr))
- ... (50 more removed lines; see GitHub link above)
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
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7424-L7440` → after: `L7041-L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7041-L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7041-L7071) · [Before (L7424-L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7424-L7440)

```diff
-       kR.add(rr), lr.j.setItem(`worldSocialShown:${rr}`, !0)
-     }
- 
-     function bR(rr, Wr, or, mr) {
-       return hR(rr) ? null : function(rr) {
-         let {
-           justMade: Wr,
-           playerId: or,
-           lobbyName: mr,
-           personalWorld: xr
-         } = rr;
-         return Wr ? "auto" : !QR(or) && KR(mr, xr) ? "auto_existing" : null
-       }({
-         justMade: Wr,
-         playerId: or,
-         lobbyName: rr,
- ... (1 more removed lines; see GitHub link above)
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
+ ... (15 more added lines; see GitHub link above)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7446` → after: `L7077-L7085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7077-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7077-L7085) · [Before (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7446)

```diff
-         answer: Wr
+         shopInfo: Ex,
+         categoryKey: Hx,
+         editable: rx,
+         draft: vx,
+         setDraft: cx,
+         touch: Tx,
+         tileStateOf: px,
+         currencyOf: Px,
+         keyCodes: Zx
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7448-L7624` → after: `L7087-L7105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7087-L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7087-L7105) · [Before (L7448-L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7448-L7624)

```diff
-       return null !== Wr && "settings" in Wr && !Wr.settings.canManage
-     }
-     const tR = 500,
-       eR = 3e4;
- 
-     function IR(rr) {
-       return "inGame" === Kr.d.get("gameState") && Br.gameBridge.latest("connectedGame").lobbyName === rr
-     }
- 
-     function vR() {
-       return (0, Ao.e)() || Kr.d.get("loadingOverlayVisible") || (0, TW.p)()
-     }
-     var MR = or(39673),
-       JR = or(5513),
-       qR = or(2298),
-       HR = or(5505);
- ... (161 more removed lines; see GitHub link above)
+       const {
+         t: jx
+       } = (0, fx.J)(), Yx = rx.maxPins, [Sx, dx] = (0, Kx.useState)(null), Gx = null !== Sx && vx.includes(Sx) ? Sx : null, ux = function(xx) {
+         const [Ex, Hx] = (0, Kx.useState)(null), rx = (0, Kx.useRef)(null), vx = (0, Kx.useRef)(null), Bx = (0, Kx.useRef)(!1), ox = (0, Kx.useRef)(xx);
+         return ox.current = xx, (0, Kx.useEffect)((() => () => {
+           var xx;
+           null === (xx = vx.current) || void 0 === xx || xx.abort()
+         }), []), {
+           dragging: Ex,
+           ghostRef: rx,
+           onPointerDown: (xx, Ex) => {
+             var Kx;
+             if (Bx.current = !1, Ex.button > 0 || (0, JB.q)(Ex.nativeEvent)) return;
+             null === (Kx = vx.current) || void 0 === Kx || Kx.abort();
+             const fx = new AbortController;
+             vx.current = fx;
+ ... (3 more added lines; see GitHub link above)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7626-L7670` → after: `L7107-L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7107-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7107-L7127) · [Before (L7626-L7670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7626-L7670)

```diff
-               disabled: 2 === gr,
-               children: "Large"
-             })]
-           })]
-         })
-       })),
-       PR = (0, xr.memo)((function(rr) {
-         let {
-           show: Wr,
-           onOpen: or,
-           onClose: mr
-         } = rr;
-         const [Vr, Zr] = (0, xr.useState)(""), dr = () => {
-           mr(), Br.gameBridge.send("writeNameTag", Vr)
-         };
-         (0, Rr.e)("EditNameTag", (rr => {
- ... (29 more removed lines; see GitHub link above)
+               Tx = Ex.pointerId;
+             let px = !1;
+             window.addEventListener("pointermove", (Ex => {
+               if (Ex.pointerId !== Tx || !px && (0, QB.b)(cx, Ex)) return;
+               px || (px = !0, Hx({
+                 pin: xx,
+                 x: Ex.clientX,
+                 y: Ex.clientY
+               }));
+               const Kx = rx.current;
+               Kx && (Kx.style.left = `${Ex.clientX}px`, Kx.style.top = `${Ex.clientY}px`), ox.current(xx, Ex.clientX, Ex.clientY)
+             }), {
+               signal: fx.signal
+             });
+             const hx = xx => {
+               xx.pointerId === Tx && (fx.abort(), px && (Bx.current = !0, Hx(null)))
+ ... (5 more added lines; see GitHub link above)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7672-L7692` → after: `L7129-L7135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7129-L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7129-L7135) · [Before (L7672-L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7672-L7692)

```diff
-           }), (0, Xr.jsx)(Hx.e, {
-             onClick: dr,
-             className: "WriteOnNameTagCloseButton",
-             children: "Finish"
-           })]
-         })
-       }));
-     var jR = or(20773);
-     const rg = (0, xr.memo)((function(rr) {
-       let {
-         show: Wr,
-         onOpen: or,
-         onClose: mr
-       } = rr;
-       const [Vr, Zr] = (0, xr.useState)(""), [dr, gr] = (0, xr.useState)(0), [nr, Sr] = (0, xr.useState)(!1), [Er, Nr] = (0, xr.useState)(["", "", "", "", "", "", "", "", "", ""]), [Ur, zr] = (0, xr.useState)("Title"), [Dr, pr] = (0, xr.useState)(!0), [Kr, Lr] = (0, xr.useState)( … [truncated]
-       (0, Rr.e)("EditBook", (rr => {
- ... (5 more removed lines; see GitHub link above)
+           },
+           endsDrag: () => {
+             const xx = Bx.current;
+             return Bx.current = !1, xx
+           }
+         }
+       }(((xx, Ex, Hx) => {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7694-L7701` → after: `L7137-L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7137-L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7137-L7170) · [Before (L7694-L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7694-L7701)

```diff
-         HW.featureFlags.canSeePlayerWrittenText && (null !== Wr ? (Nr(Wr), Zr(null !== (Vr = Wr[0]) && void 0 !== Vr ? Vr : ""), zr(mr), gr(0), Sr(!1), pr(!xr), Lr(!1), or()) : Nr(["", "", "", "", "", "", "", "", "", ""]))
-       }));
-       const lr = (0, xr.useRef)(null),
-         Qr = (0, xr.useRef)(null);
-       YR(lr, Wr), (0, YW.o)(lr, {
-         kind: "book"
-       }), (0, YW.o)(Qr, {
-         kind: "jX"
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
+             className: Bx()({
+               BedwarsEditTilePinned: rx,
+               BedwarsEditTileOff: void 0 === Kx || !rx && vx.length >= Yx
+ ... (18 more added lines; see GitHub link above)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7703-L7711` → after: `L7172-L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7172-L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7172-L7207) · [Before (L7703-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7703-L7711)

```diff
-       const Fr = MR.J.book.uiFontSize,
-         ar = yR(Fr),
-         Cr = () => {
-           (Dr || Kr) && Br.gameBridge.send("writeBook", {
-             pages: [...Er],
-             title: Ur,
-             published: !Dr && Kr
-           })
-         },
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
+               })
+ ... (20 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7713` → after: `L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7209) · [Before (L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7713)

```diff
-           nr && (Er[dr] = Vr, Sr(!1)), Zr(Er[rr]), gr(rr)
+           null !== Gx && cx(kf(vx, Gx, Math.min(xx, vx.length - 1))), dx(null)
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7715-L7759` → after: `L7211-L7246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7211-L7246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7211-L7246) · [Before (L7715-L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7715-L7759)

```diff
-       return (0, Xr.jsxs)(Mx.c, {
-         className: "WriteOnBoardBg",
-         close: () => {
-           mr(), Er[dr] = Vr, Cr()
-         },
-         escDoesExit: !0,
-         show: Wr,
-         togglePointerLock: !1,
-         globallyUniqueKey: "WriteOnBookComp",
-         children: [(0, Xr.jsxs)("div", {
-           className: "WriteOnBookWrapper",
-           children: [(0, Xr.jsx)("textarea", {
-             className: "BookTitleTextArea SmallTextLight",
-             value: Ur,
-             ref: Qr,
-             style: {
- ... (29 more removed lines; see GitHub link above)
+       return (0, hx.jsxs)("div", {
+         className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
+         children: [tx.map(((xx, Ex) => {
+           var Hx, Kx;
+           let {
+             pin: rx,
+             itemKey: fx,
+             item: Yx
+           } = xx;
+           const Sx = Tx ? null : null !== (Hx = Zx[Ex]) && void 0 !== Hx ? Hx : null;
+           return (0, hx.jsx)(Nf, {
+             itemKey: fx,
+             item: Yx,
+             className: Bx()("BedwarsEditTileMovable", `BedwarsTile-${px(Yx)}`, {
+               BedwarsEditTileSelected: Gx === rx,
+               BedwarsEditTileDragging: (null === (Kx = ux.dragging) || void 0 === Kx ? void 0 : Kx.pin) === rx
+ ... (20 more added lines; see GitHub link above)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7761-L7765` → after: `L7248-L7249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7248-L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7248-L7249) · [Before (L7761-L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7761-L7765)

```diff
-               spellCheck: "false",
-               autoComplete: "off",
-               onChange: rr => {
-                 const Wr = rr.target.value;
-                 Zr((0, MR.q)(Wr, "book")), Sr(!0)
+               onClick: xx => {
+                 xx.stopPropagation(), dx(null), cx(vx.filter((xx => xx !== rx)))
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7767-L7775` → after: `L7251-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7251-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7251-L7261) · [Before (L7767-L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7767-L7775)

```diff
-               readOnly: !Dr
-             })
-           })]
-         }), (0, Xr.jsxs)("div", {
-           className: "BookNavigationWrapper",
-           children: [(0, Xr.jsx)(Hx.e, {
-             disabled: 0 === dr,
-             onClick: () => {
-               Ar(dr - 1)
+               children: (0, hx.jsx)(ox.c, {
+                 name: "xmark"
+               })
+             }),
+             bar: (0, hx.jsx)(Lf, {
+               item: Yx,
+               state: px(Yx),
+               currency: Px(Yx)
+             }),
+             onPointerDown: xx => {
+               ux.onPointerDown(rx, xx)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7786-L7792` → after: `L7264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7264) · [Before (L7786-L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7786-L7792)

```diff
-               Ar(dr + 1)
-             },
-             className: "BookNavButton",
-             children: ">"
-           }), (0, Xr.jsx)("div", {
-             style: {
-               width: "2rem"
+               ux.endsDrag() || (null === Gx || Gx === rx ? dx(Gx === rx ? null : rx) : nx(Ex))
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7794-L7800` → after: `L7266-L7320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7266-L7320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7266-L7320) · [Before (L7794-L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7794-L7800)

```diff
-           }), (0, Xr.jsx)(Hx.e, {
-             onClick: () => {
-               pr(!Dr), Lr(!0)
-             },
-             className: "BookNavButton",
-             children: Dr ? "Publish" : "Edit"
-           })]
+           }, rx)
+         })), Ax.map(((xx, Ex) => {
+           var Hx;
+           const Kx = ax[xx],
+             rx = Tx ? null : null !== (Hx = Zx[tx.length + Ex]) && void 0 !== Hx ? Hx : null;
+           return (0, hx.jsx)(Nf, {
+             itemKey: xx,
+             item: Kx,
+             className: Bx()("BedwarsEditTileLocked", `BedwarsTile-${px(Kx)}`),
+             "data-qb-slot": tx.length + Ex,
+             title: jx("bedwarsShop:luckyLocked"),
+             corner: (0, hx.jsxs)(hx.Fragment, {
+               children: [rx && (0, hx.jsx)(ur.c, {
+                 keyCode: rx,
+                 padHidesKey: !0
+               }), Kx.badge && (0, hx.jsx)("span", {
+ ... (39 more added lines; see GitHub link above)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7803-L7805` → after: `L7323-L7338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7323-L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7323-L7338) · [Before (L7803-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7803-L7805)

```diff
-     }));
-     var Wg = or(3978),
-       og = or(11200);
+     }
+     var sf = Hx(2467);
+     const xc = {
+         quickBuy: "thumbs-up",
+         blocks: "cubes",
+         combat: "sword",
+         utility: "gear",
+         upgrades: "arrow-up",
+         lucky: "clover",
+         luckyUpgrades: "angles-up"
+       },
+       Ec = new Map([
+         [sf.h, "shield-halved"],
+         [sf.k, "gavel"],
+         [sf.l, "hammer"]
+       ]);
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7809-L7810` → after: `L7342-L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7342-L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7342-L7350) · [Before (L7809-L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7809-L7810)

```diff
-         show: Wr,
-         buttons: or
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

#### 347. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7814-L7834` → after: `L7354-L7380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7354-L7380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7354-L7380) · [Before (L7814-L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7814-L7834)

```diff
-       } = (0, Qr.v)(), Vr = (0, xr.useRef)(null);
-       return (0, xr.useEffect)((() => {
-         var rr, or;
-         const mr = Wr ? (0, Wg.z)() : null;
-         if (!mr || !(0, Pr.k)()) return;
-         const xr = (0, Wg.i)().findIndex((rr => rr.id === mr));
-         (0, og.p)(null !== (rr = null === (or = Vr.current) || void 0 === or ? void 0 : or.children[xr]) && void 0 !== rr ? rr : null)
-       }), [Wr]), 0 === or.length ? null : (0, Xr.jsx)("div", {
-         ref: Vr,
-         className: "ClientGameInventoryButtons",
-         onPointerDown: rr => {
-           rr.stopPropagation()
-         },
-         onPointerUp: rr => {
-           rr.stopPropagation()
-         },
- ... (5 more removed lines; see GitHub link above)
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
+             surface: "raised",
+             as: "button",
+ ... (11 more added lines; see GitHub link above)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7836` → after: `L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7382) · [Before (L7836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7836)

```diff
-               (0, Wg.r)(rr)
+               vx(Px)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7838-L7854` → after: `L7384-L7424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7384-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7384-L7424) · [Before (L7838-L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7838-L7854)

```diff
-             ariaLabel: rr.iconOnly ? Wr : void 0,
-             title: rr.iconOnly ? Wr : void 0,
-             children: [rr.icon && (0, Xr.jsxs)("div", {
-               className: "ClientGameInventoryButtonIcon",
-               children: ["item" === rr.icon.kind && (0, Xr.jsx)(cr.b, {
-                 itemName: rr.icon.name,
-                 amount: 0
-               }), "image" === rr.icon.kind && (0, Xr.jsx)("img", {
-                 src: rr.icon.src,
-                 alt: "",
-                 draggable: !1
-               }), "icon" === rr.icon.kind && (0, Xr.jsx)(tr.e, {
-                 name: rr.icon.name
-               })]
-             }), !rr.iconOnly && Wr]
-           }, rr.id)
- ... (1 more removed lines; see GitHub link above)
+             children: [(0, hx.jsx)(ox.c, {
+               name: null === Zx ? null !== (fx = Ec.get(Px)) && void 0 !== fx ? fx : "list" : xc[Zx]
+             }), Kx && (0, hx.jsx)("span", {
+               className: "BedwarsShopTabName",
+               children: Yx
+             }), "quickBuy" === Zx && !jx && Tx && (0, hx.jsx)(cx.b, {
+               gold: !0,
+               top: "3px",
+               right: "3px"
+             })]
+           }, Px)
+         })), Px && (0, hx.jsx)(WE.b, {
+           level: 2,
+           surface: "raised",
+           as: "button",
+           type: "button",
+ ... (25 more added lines; see GitHub link above)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7868-L7872` → after: `L7430-L7482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7430-L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7430-L7482) · [Before (L7868-L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7868-L7872)

```diff
-       let {
-         draggedInfo: {
-           name: or,
-           attributes: mr,
-           amount: xr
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
+ ... (37 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7874` → after: `L7484-L7490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7484-L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7484-L7490) · [Before (L7874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7874)

```diff
-         toAddRef: Vr
+         finish: hx
+       }
+     }
+ 
+     function rc(xx) {
+       let {
+         scrollerRef: Ex
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7880-L7883` → after: `L7529-L7549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7529-L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7529-L7549) · [Before (L7880-L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7880-L7883)

```diff
-           itemName: or,
-           amount: xr,
-           enchantmentTier: null === mr || void 0 === mr || null === (Wr = mr.customAttributes) || void 0 === Wr ? void 0 : Wr.enchantmentTier,
-           bar: (0, Yr.j)(mr)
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
+                 Kx.scrollTop = fx + (xx.clientY - ox) * cx
+               },
+ ... (5 more added lines; see GitHub link above)
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7890-L7892` → after: `L7559-L7561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7559-L7561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7559-L7561) · [Before (L7890-L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7890-L7892)

```diff
-         className: Wr = "",
-         displayInfo: or,
-         domRef: mr
+         currencyAmounts: Ex,
+         fx: Hx,
+         onFxEnd: Kx
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7894-L7906` → after: `L7563-L7573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7563-L7573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7563-L7573) · [Before (L7894-L7906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7894-L7906)

```diff
-       return (0, Xr.jsxs)("div", {
-         className: `InvenHoveredItemInfo SmallTextBold ${Wr}`,
-         ref: mr,
-         children: [(0, Xr.jsx)(gr.d, {
-           text: (0, ur.Bb)(or.name, {
-             fontStyle: or.fontStyle
-           })
-         }), (0, Xr.jsx)("div", {
-           className: "InvenHoveredItemInfoDescription",
-           children: (0, Xr.jsx)(gr.d, {
-             text: or.desc
-           })
-         })]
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
+         }))
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7981-L7987` → after: `L7579-L7580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7579-L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7579-L7580) · [Before (L7981-L7987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7981-L7987)

```diff
-         const {
-           pos: Wr
-         } = Vr.current;
-         Br.gameBridge.send("openIronChest", {
-           pos: Wr,
-           tR: rr
-         })
+         const Ex = oc.c.indexOf(xx);
+         return -1 === Ex ? oc.c.length : Ex
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L7989-L8040` → after: `L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7582) · [Before (L7989-L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L7989-L8040)

```diff
-       return (0, Xr.jsx)(Mx.c, {
-         className: "IronChestPasskeyInputScreenOuter",
-         close: mr,
-         escDoesExit: !0,
-         show: Wr,
-         togglePointerLock: !1,
-         globallyUniqueKey: "IronChestPasskeyInputScreen",
-         children: (0, Xr.jsx)("div", {
-           className: "IronChestPasskeyInputScreen",
-           children: (0, Xr.jsx)(Bg, {
-             tR: Zr,
-             onPasskeyUpdated: dr,
-             confirmText: "ironChest:tryUnlock",
-             onConfirm: () => {
-               gr(Zr)
-             }
- ... (36 more removed lines; see GitHub link above)
+       return [...xx].sort(((xx, Hx) => Ex(xx) - Ex(Hx)))
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8045-L8046` → after: `L7588-L7591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7588-L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7588-L7591) · [Before (L8045-L8046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8045-L8046)

```diff
-         digit: Wr,
-         onPasskeyDigitUpdated: or
+         currency: Hx,
+         info: rx,
+         fx: vx,
+         onFxEnd: ox
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8048-L8072` → after: `L7593-L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7593-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7593-L7634) · [Before (L8048-L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8048-L8072)

```diff
-       return (0, Xr.jsx)("div", {
-         className: "IronChestPasskeyDigitInputWrapper",
-         children: (0, Xr.jsxs)("div", {
-           className: "IronChestPasskeyDigitInput",
-           children: [(0, Xr.jsx)(Hx.n, {
-             className: "IronChestPasskeyChangeDigitButton",
-             onClick: () => {
-               or(ur.c.mod(Wr + 1, 10))
-             },
-             children: (0, Xr.jsx)(tr.e, {
-               name: "angle-up"
-             })
-           }), (0, Xr.jsx)("div", {
-             className: "SmallTextBold IronChestPasskeyDigit",
-             children: Wr
-           }), (0, Xr.jsx)(Hx.n, {
- ... (9 more removed lines; see GitHub link above)
+       const fx = (0, Kx.useRef)(null),
+         cx = (0, Kx.useRef)(null);
+       (0, Bc.f)(Hx, cx);
+       const Tx = (0, Bc.i)(Hx, rx.amount),
+         px = null === (Ex = vx.findLast((xx => null === xx.amount))) || void 0 === Ex ? void 0 : Ex.id;
+       return (0, Kx.useEffect)((() => {
+         var xx;
+         void 0 !== px && (null === (xx = fx.current) || void 0 === xx || xx.animate([{
+           scale: "1"
+         }, {
+           scale: "1.12"
+         }, {
+           scale: "1"
+         }, {
+           scale: "1.12"
+         }, {
+ ... (26 more added lines; see GitHub link above)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8076-L8084` → after: `L7640-L7641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7640-L7641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7640-L7641) · [Before (L8076-L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8076-L8084)

```diff
-     function Ug(rr, Wr) {
-       return function(rr) {
-         return "number" === typeof rr && Number.isFinite(rr) && rr > 0
-       }(Wr) ? Math.floor((null !== rr && void 0 !== rr ? rr : 0) / Wr) : null
-     }
- 
-     function zg(rr, Wr, or) {
-       const mr = Ug(rr, Wr);
-       return null === mr ? 0 : mr === or ? 100 : (null !== rr && void 0 !== rr ? rr : 0) % Wr / Wr * 100
+     function Pc() {
+       return !hc
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8086-L8087` → after: `L7643-L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7643-L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7643-L7644) · [Before (L8086-L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8086-L8087)

```diff
-     var Dg = or(37396),
-       pg = or(40599);
+     const Zc = ["upgrades", "luckyUpgrades"],
+       jc = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8090-L8097` → after: `L7647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7647) · [Before (L8090-L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8090-L8097)

```diff
-       let {
-         specialItemInfo: Wr,
-         setHovered: or,
-         pointerDown: mr,
-         pointerUp: Vr,
-         enchantingTablePosition: Zr,
-         enchantingTableBlockName: dr
-       } = rr;
+       var Ex, Hx, rx;
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8100-L8162` → after: `L7660-L7762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7660-L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7660-L7762) · [Before (L8100-L8162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8100-L8162)

```diff
-       } = (0, Qr.v)(), [gr, nr] = (0, xr.useState)(null), [Sr, Er] = (0, xr.useState)(null), Nr = (0, Lr.n)("auraPerLevel"), Ur = Ug((0, sr.j)("aura"), Nr);
-       (0, xr.useEffect)((() => {
-         if (!Wr) return void nr(null);
-         let rr = !0;
-         return Br.gameBridge.query("enchantingOffer", {
-           slot: Wr.idx,
-           name: Wr.name,
-           blockName: dr
-         }).then((or => {
-           var mr, xr;
-           let {
-             perks: Vr,
-             options: Zr
-           } = or;
-           if (!rr) return;
-           const dr = {
- ... (47 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), {
+         isTouchScreen: Gx
+       } = (0, Dx.j)(["isTouchScreen"]), ux = !0 === (null === (Ex = (0, Jf.g)()) || void 0 === Ex ? void 0 : Ex.goldDot), ax = (0, Kx.useContext)(lf), Rx = (0, oK.o)(px.j) ? Uf.d : Uf.h, tx = (0, Uf.t)(vx, Rx), Ax = tx > Rx.maxRows, bx = (0, Kx.useRef)(null), Qx = (0, Kx.useRef)( … [truncated]
+         var Ex;
+         let {
+           categoryKey: Hx,
+           tab: Kx
+         } = xx;
+         return dx(null === Kx ? null !== (Ex = vx[Hx].customTitle) && void 0 !== Ex ? Ex : Hx : `bedwarsShop:${Kx}`)
+       })), kx = function(xx, Ex) {
+         const [Hx, rx] = (0, Kx.useState)(""), [vx, Bx] = (0, Kx.useState)("measureIcons"), ox = (0, Kx.useRef)(0);
+         return (0, Kx.useLayoutEffect)((() => {
+           const Ex = xx.current,
+             Hx = null === Ex || void 0 === Ex ? void 0 : Ex.querySelector(".BedwarsShopWallet");
+           if (!Ex || !Hx) return;
+           const Kx = new ResizeObserver((() => {
+ ... (87 more added lines; see GitHub link above)
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8164-L8216` → after: `L7764-L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7764-L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7764-L7817) · [Before (L8164-L8216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8164-L8216)

```diff
-           disabled: mr,
-           children: rr ? (0, Xr.jsxs)(Xr.Fragment, {
-             children: [(0, Xr.jsxs)("h1", {
-               className: "EnchantmentLevels",
-               children: [(0, Xr.jsxs)("span", {
-                 className: "EnchantmentLevelsCost",
-                 children: [Rr("enchantments:cost"), ": "]
-               }), " ", Rr("enchantments:levels", {
-                 level: rr.level
-               })]
-             }), (0, Xr.jsxs)("div", {
-               className: "EnchantmentPossibilities",
-               children: [(0, Xr.jsxs)("div", {
-                 className: "EnchantmentPossibilitiesRow",
-                 children: [(0, Xr.jsx)("span", {
-                   className: "EnchantmentPossibilitiesTitle",
- ... (37 more removed lines; see GitHub link above)
+           showTip: (xx, Ex) => {
+             if (null === xx || null === Ex) return void wx(null);
+             const Hx = Ex.getBoundingClientRect();
+             wx({
+               itemKey: xx,
+               left: Hx.left + Hx.width / 2,
+               top: Hx.top,
+               bottom: Hx.bottom
+             })
+           }
+         },
+         Nx = (xx, Ex, Hx) => {
+           var Kx;
+           const rx = ex[Ex];
+           return (0, hx.jsx)(Wf, {
+             itemKey: Ex,
+ ... (38 more added lines; see GitHub link above)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8218-L8225` → after: `L7819-L7835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7819-L7835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7819-L7835) · [Before (L8218-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8218-L8225)

```diff
-         className: "EnchantingTable",
-         children: [(0, Xr.jsx)("div", {
-           className: "InvenLeftSideHeader SmallTextBold",
-           children: dr
-         }), (0, Xr.jsxs)("div", {
-           className: "EnchantingTableBody",
-           children: [(0, Xr.jsxs)("div", {
-             className: "EnchantingTableLeft",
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
+           }),
+           children: [(0, hx.jsx)("div", {
+             ref: ax,
+             className: "BedwarsShopClose"
+           }), (0, hx.jsxs)("header", {
+             ref: yx,
+ ... (1 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8227-L8229` → after: `L7837-L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7837-L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7837-L7853) · [Before (L8227-L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8227-L8229)

```diff
-               idx: yr,
-               setHovered: rr => {
-                 null === or || void 0 === or || or(yr)(rr)
+               tabs: lx,
+               labels: Ux,
+               named: kx,
+               selectedCategoryKey: ox,
+               selectCategory: cx,
+               quickBuyDot: ux,
+               disabled: xx => {
+                 let {
+                   categoryKey: Ex,
+                   tab: Hx
+                 } = xx;
+                 return null !== Ix && ! function(xx, Ex) {
+                   return "quickBuy" === xx || Object.values(Ex).some((xx => {
+                     var Ex;
+                     return void 0 !== (null === (Ex = xx.bedwars) || void 0 === Ex ? void 0 : Ex.pin)
+                   }))
+ ... (1 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8231-L8255` → after: `L7855-L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7855-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7855-L7912) · [Before (L8231-L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8231-L8255)

```diff
-               pointerDown: mr,
-               pointerUp: Vr,
-               draggedInfo: null,
-               specialItemInfo: Wr,
-               variation: "Enchanting Table"
-             }), gr && gr.possibleEnchantments.length > 0 && (0, Xr.jsxs)("div", {
-               className: "PossibleEnchantments",
-               children: [(0, Xr.jsx)("h2", {
-                 children: "Possible Perks:"
-               }), gr.possibleEnchantments.map((rr => (0, Xr.jsxs)(xr.Fragment, {
-                 children: [(0, Xr.jsxs)("div", {
-                   className: "PossibleEnchantmentName",
-                   children: [(0, Xr.jsx)("div", {
-                     className: "PossibleEnchantmentIcon",
-                     children: (0, Xr.jsx)(cr.b, {
-                       itemName: `${rr} Enchantment`,
- ... (9 more removed lines; see GitHub link above)
+               editKey: sx,
+               manageLobby: Sx
+             }), Ix && Cx && sx && (0, hx.jsx)(ef, {
+               count: Ix.length,
+               max: Cx.maxPins,
+               canReset: !Mf(Ix, Cx.defaults),
+               onReset: () => {
+                 Vx.setDraft([...Cx.defaults])
+               },
+               onDone: sx.toggle
+             }), !Ix && (0, hx.jsx)(fc, {
+               currencyAmounts: Px,
+               fx: Fx,
+               onFxEnd: xx => {
+                 Xx((Ex => Ex.filter((Ex => Ex.id !== xx))))
+               }
+ ... (42 more added lines; see GitHub link above)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8257` → after: `L7914-L7916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7914-L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7914-L7916) · [Before (L8257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8257)

```diff
-               }, rr)))]
+               })
+             }), (0, hx.jsx)(rc, {
+               scrollerRef: bx
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8259-L8264` → after: `L7918-L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7918-L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7918-L7934) · [Before (L8259-L8264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8259-L8264)

```diff
-           }), (0, Xr.jsxs)("div", {
-             className: "EnchantmentOptions",
-             children: [gr && gr.isAlreadyEnchanted && (0, Xr.jsx)("div", {
-               className: "AlreadyEnchantedWarning",
-               children: Rr("enchantments:alreadyEnchanted")
-             }), zr]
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

#### 369. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8266` → after: `L7936-L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7936-L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7936-L7951) · [Before (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8266)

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

#### 370. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8274-L8278` → after: `L7957-L7960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7957-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7957-L7960) · [Before (L8274-L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8274-L8278)

```diff
-         specialItemInfo: or,
-         setSpecialItemInfo: mr,
-         setHovered: Vr,
-         pointerDown: Zr,
-         pointerUp: dr
+         currency: Ex,
+         info: Hx,
+         smaller: rx,
+         show: vx
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8280-L8297` → after: `L7962-L7964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7962-L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7962-L7964) · [Before (L8280-L8297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8280-L8297)

```diff
-       const {
-         t: Rr
-       } = (0, Qr.v)(), gr = (0, sr.h)("inventory", (rr => rr.freeSlots)), [nr, Sr] = (0, xr.useState)(null);
-       (0, xr.useEffect)((() => {
-         if (or) {
-           const rr = (0, Lg.e)(or.name, or.amount);
-           Sr({
-             salvageable: !!rr,
-             produces: rr
-           })
-         } else Sr(null)
-       }), [or, null === or || void 0 === or ? void 0 : or.name, null === or || void 0 === or ? void 0 : or.amount]);
-       const Er = !!or && !(null === nr || void 0 === nr || !nr.salvageable) && !(null !== (Wr = nr.produces) && void 0 !== Wr && Wr.some((rr => {
-         let {
-           amt: Wr
-         } = rr;
- ... (2 more removed lines; see GitHub link above)
+       const ox = (0, Kx.useRef)(null);
+       (0, Bc.f)(Ex, ox, vx);
+       const fx = (0, Bc.i)(Ex, Hx.amount);
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8299-L8304` → after: `L7966-L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7966-L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7966-L7970) · [Before (L8299-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8299-L8304)

```diff
-         className: "SalvagingTable",
-         children: [(0, Xr.jsx)("div", {
-           className: "InvenLeftSideHeader SmallTextBold",
-           children: Rr("item:salvagingTable")
-         }), (0, Xr.jsxs)("div", {
-           className: "SalvagingTableBody",
+         className: Bx()("ShopCurrencyDiv", {
+           SmallText: rx
+         }),
+         children: [(0, hx.jsxs)("div", {
+           className: "ShopCurrencyDetails",
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8306` → after: `L7972-L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7972-L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7972-L7976) · [Before (L8306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8306)

```diff
-             className: "SalvagingTableLeft",
+             ref: ox,
+             className: "ShopCurrencyAmtIcon",
+             style: {
+               color: Hx.iconColour
+             },
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8308-L8379` → after: `L7978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7978) · [Before (L8308-L8379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8308-L8379)

```diff
-               idx: yr,
-               setHovered: rr => {
-                 null === Vr || void 0 === Vr || Vr(yr)(rr)
-               },
-               pointerDown: Zr,
-               pointerUp: dr,
-               draggedInfo: null,
-               specialItemInfo: or,
-               variation: "Salvaging Table"
-             })
-           }), (0, Xr.jsx)("div", {
-             className: "SalvagingTableRight",
-             children: (0, Xr.jsx)(Hx.e, {
-               className: "SalvageButton",
-               onClick: Er ? () => {
-                 const {
- ... (56 more removed lines; see GitHub link above)
+               iconName: Hx.icon
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8381` → after: `L7980-L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7980-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7980-L7985) · [Before (L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8381)

```diff
-           })]
+           }), "\xa0", (0, vc.c)(fx, 6)]
+         }), void 0 !== Hx.subtext && Hx.subtext.length > 0 && (0, hx.jsx)("div", {
+           className: "ShopCurrencySubtext",
+           children: (0, hx.jsx)(UB.c, {
+             text: Hx.subtext
+           })
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8385-L8399` → after: `L7989-L8035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR7989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L7989-L8035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L7989-L8035) · [Before (L8385-L8399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8385-L8399)

```diff
-     var Qg = or(128),
-       Fg = or(11845),
-       ag = or(4998),
-       Cg = or(2016),
-       Ag = or(11212),
-       fg = or(2e3);
- 
-     function wg(rr, Wr, or) {
-       const mr = rr.trim().toLowerCase();
-       if ("" === mr) return 0;
-       let xr = null;
-       for (const Vr of Wr) {
-         const rr = Vr.toLowerCase().indexOf(mr);
-         if (0 === rr) return 0;
-         rr > 0 && (xr = 1)
+     class dc {
+       constructor(xx) {
+         this.info = xx
+       }
+       static fromShopInfo(xx) {
+         const Ex = {};
+         for (const Hx in xx) {
+           const Kx = !0 === xx[Hx].redDot && !0 !== xx[Hx].forceRemoveRedDot;
+           Ex[Hx] = {
+             redDot: Kx,
+             items: {}
+           };
+           for (const rx in xx[Hx].items) {
+             const Kx = xx[Hx].items[rx],
+               vx = !0 === Kx.redDot && !0 !== Kx.forceRemoveRedDot;
+             Ex[Hx].items[rx] = {
+ ... (31 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8417-L8418` → after: `L8039-L8040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8039-L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8039-L8040) · [Before (L8417-L8418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8417-L8418)

```diff
-     function kg(rr) {
-       return rr < 1e3 ? `${rr}` : rr < 1e4 ? Math.floor(rr / 100) / 10 + "k" : `${Math.floor(rr/1e3)}k`
+     function Gc(xx, Ex) {
+       return `${xx}\x1f${Ex}`
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8433-L8447` → after: `L8044-L8051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8044-L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8044-L8051) · [Before (L8433-L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8433-L8447)

```diff
-       var mr, xr;
-       const Vr = (0, ir.w)(Wr, rr);
-       let Zr = null === (mr = Wr[rr]) || void 0 === mr ? void 0 : mr.description;
-       if (or && (null === (xr = (0, hg.g)().get(rr)) || void 0 === xr || !xr.hideIngredients)) {
-         Zr ? (Zr = (0, ur.Bb)(Zr), Zr.push({
-           str: "\n"
-         })) : Zr = [], Zr.push({
-           str: "\n"
-         }), Zr.push({
-           str: "Can be crafted from:\n"
-         });
-         for (const rr of or) "string" === typeof rr && (Zr.push({
-           icon: rr,
-           style: {
-             fontSize: "1.5em"
+       const Kx = dc.fromShopInfo(xx);
+       for (const ox in xx) {
+         var rx;
+         if (Hx.doesCategoryExist(ox)) {
+           (null === (rx = Ex[ox]) || void 0 === rx ? void 0 : rx.redDot) === xx[ox].redDot && Kx.updateCategoryRedDot(ox, Hx.categoryHasRedDot(ox));
+           for (const rx in xx[ox].items) {
+             var vx, Bx;
+             Hx.doesItemExist(ox, rx) && ((null === (vx = Ex[ox]) || void 0 === vx || null === (Bx = vx.items[rx]) || void 0 === Bx ? void 0 : Bx.redDot) === xx[ox].items[rx].redDot && Kx.updateItemRedDot(ox, rx, Hx.itemHasRedDot(ox, rx)))
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8449-L8457` → after: `L8053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8053) · [Before (L8449-L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8449-L8457)

```diff
-         }), Zr.push({
-           str: " "
-         }), Zr.push(...(0, ur.Bb)((0, ir.w)(Wr, rr))), Zr.push({
-           str: "\n"
-         }))
-       }
-       return {
-         name: Vr,
-         desc: Zr
+         }
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8461-L8466` → after: `L8058-L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8058-L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8058-L8064) · [Before (L8461-L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8461-L8466)

```diff
-     function Ig(rr) {
-       let {
-         name: Wr,
-         Sg: or
-       } = rr;
-       return `${Wr}_${or}`
+     function ac(xx, Ex, Hx, Kx, rx) {
+       if (null !== Ex && !Kx) return Ex;
+       if (null === Hx || !xx[Hx] || rx && !Kx) {
+         const Ex = (0, Uf.o)(xx);
+         return Ex.length > 0 ? Ex[0] : null
+       }
+       return Hx
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8469-L8490` → after: `L8067-L8091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8067-L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8067-L8091) · [Before (L8469-L8490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8469-L8490)

```diff
-     function vg(rr) {
-       var Wr;
-       let {
-         onClick: or,
-         itemName: mr,
-         recipeId: Vr,
-         isSelected: dr,
-         haveIngredients: Rr,
-         craftable: nr,
-         setHovered: Sr,
-         padActions: Er,
-         marked: Br,
-         lock: Nr,
-         itemInfo: Ur
-       } = rr;
-       const zr = (0, xr.useRef)(null);
- ... (6 more removed lines; see GitHub link above)
+     function Rc(xx, Ex, Hx) {
+       if ((0, KK.F)(xx) || 0 === Object.keys(xx).length) return {
+         shopInfo: {},
+         redDotInfo: dc.fromShopInfo({}),
+         selectedCategoryKey: null
+       };
+       const {
+         shopInfo: Kx,
+         autoSelectCategory: rx
+       } = function(xx) {
+         const Ex = gx.siteUsedData[gx.siteUsed].adConfig.showRewardedAds,
+           Hx = {};
+         let Kx = null;
+         for (const rx in xx) {
+           const vx = xx[rx],
+             Bx = {};
+ ... (9 more added lines; see GitHub link above)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8492-L8527` → after: `L8093-L8102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8093-L8102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8093-L8102) · [Before (L8492-L8527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8492-L8527)

```diff
-       }), (0, Xr.jsxs)("div", {
-         ref: zr,
-         className: Zr()("InvenItem", {
-           CraftableItemNotEnoughIngredients: !Rr && !Nr,
-           CraftableItemMarked: Br,
-           CraftableItemLocked: void 0 !== Nr,
-           CraftableItemLockedFar: (null !== (Wr = null === Nr || void 0 === Nr ? void 0 : Nr.stepsAway) && void 0 !== Wr ? Wr : 1) > 1
-         }),
-         "data-recipe-key": Vr,
-         "data-pad-inventory-default": dr ? "" : void 0,
-         onClick: or,
-         style: {
-           cursor: dr ? null : "pointer"
-         },
-         onPointerEnter: rr => {
-           null === Sr || void 0 === Sr || Sr(!0, eg(mr, Ur)), !dr && (0, fg.q)(rr.nativeEvent) && (0, oW.h)() && or()
- ... (20 more removed lines; see GitHub link above)
+         return {
+           shopInfo: Hx,
+           autoSelectCategory: Kx
+         }
+       }(xx);
+       return {
+         shopInfo: Kx,
+         redDotInfo: uc(Kx, Ex.shopInfo, Ex.redDotInfo),
+         selectedCategoryKey: ac(Kx, rx, Ex.selectedCategoryKey, Hx, (0, Uf.q)(Kx) && !(0, Uf.q)(Ex.shopInfo))
+       }
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8530-L8564` → after: `L8105-L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8105-L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8105-L8139) · [Before (L8530-L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8530-L8564)

```diff
-     function Mg(rr) {
-       let {
-         idx: Wr,
-         status: or,
-         shownItem: mr,
-         dim: Vr,
-         onHoverStart: dr,
-         onHoverEnd: Rr,
-         onPadBack: gr
-       } = rr;
-       const nr = (0, xr.useRef)(null);
-       (0, Ag.h)(nr, {
-         press: () => !1,
-         back: gr,
-         hints: {
-           back: "inventoryBackToRecipes"
- ... (19 more removed lines; see GitHub link above)
+     function tc(xx, Ex, Hx, Kx, rx) {
+       const vx = {},
+         Bx = (xx, Ex, Bx, ox) => {
+           var fx, cx;
+           const Tx = Gc(xx, Ex),
+             px = null !== (fx = Hx[Tx]) && void 0 !== fx ? fx : Hx[Ex];
+           if (null !== (cx = ox.userInput) && void 0 !== cx && cx.type) switch (ox.userInput.type) {
+             case "dropdown": {
+               var hx;
+               const xx = !px || !ox.userInput.dropdownOptions.some((xx => (0, XB.f)(xx) === px)),
+                 Ex = ox.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Bx || void 0 === Bx || null === (hx = Bx.userInput) || void 0 === hx ? void 0 : hx.type) || JSON.stringify(Bx.userInput.dropdownOptions) !== JSON.stringify(ox.userInput.dropdownOpti … [truncated]
+                 Hx = ox.userInput,
+                 Kx = !(0, KK.F)(Hx.initialValue) && Hx.dropdownOptions.some((xx => (0, XB.f)(xx) === Hx.initialValue));
+               var Px;
+               if (xx || Ex)
+                 if (Kx) vx[Tx] = null !== (Px = ox.userInput.initialValue) && void 0 !== Px ? Px : null;
+ ... (19 more added lines; see GitHub link above)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8566-L8573` → after: `L8141-L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8141-L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8141-L8148) · [Before (L8566-L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8566-L8573)

```diff
-         }), (0, Xr.jsx)(cr.b, {
-           itemName: mr,
-           amount: 0
-         }), (0, Xr.jsxs)("div", {
-           className: "CupCount SmallTextBold",
-           children: [kg(or.have), "/", kg(or.need)]
-         })]
-       })
+         };
+       for (const fx in xx)
+         for (const Hx in xx[fx].items) {
+           var ox;
+           const Kx = xx[fx].items[Hx];
+           Bx(fx, Hx, null === (ox = Ex[fx]) || void 0 === ox ? void 0 : ox.items[Hx], Kx)
+         }
+       return vx
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8575-L8577` → after: `L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8150) · [Before (L8575-L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8575-L8577)

```diff
- 
-     function Jg(rr) {
-       var Wr, or, mr, Vr, dr;
+     const Ac = (0, Kx.memo)((function(xx) {
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8579-L8595` → after: `L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8152) · [Before (L8579-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8579-L8595)

```diff
-         show: Rr,
-         recipeItem: {
-           name: nr,
-           Sg: Sr,
-           requires: Er,
-           produces: Nr,
-           haveIngredients: Ur
-         },
-         detail: zr,
-         onCraft: Dr,
-         setHovered: pr,
-         craftButtonRef: Kr,
-         onPadBack: Lr,
-         showPadShortcut: lr,
-         refusedCount: Fr,
-         lock: ar,
- ... (1 more removed lines; see GitHub link above)
+         show: Ex
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8597-L8624` → after: `L8154-L8166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8154-L8166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8154-L8166) · [Before (L8597-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8597-L8624)

```diff
-       const {
-         t: Ar
-       } = (0, Qr.v)(), fr = null !== zr && !zr.roomForOne, wr = null !== (Wr = null === zr || void 0 === zr ? void 0 : zr.craftAllTimes) && void 0 !== Wr ? Wr : 0, Or = function(rr, Wr) {
-         return rr.map((rr => {
-           let {
-             items: or,
-             amt: mr
-           } = rr, xr = 0;
-           const Vr = [];
-           for (const Zr of or) {
-             const rr = Wr(Zr);
-             xr += rr, rr > 0 && Vr.push(Zr)
-           }
-           return 0 === Vr.length && Vr.push(or[0]), {
-             shownItems: Vr,
-             need: mr,
- ... (12 more removed lines; see GitHub link above)
+       const Hx = (0, RH.l)("players", wc),
+         rx = (0, RH.l)("players", Dc),
+         vx = (0, mB.d)(),
+         [ox, fx] = (0, Kx.useState)({
+           shopInfo: {},
+           userInputsPerItem: {},
+           redDotInfo: dc.fromShopInfo({}),
+           currencyAmounts: {},
+           selectedCategoryKey: null,
+           onBoughtInfo: null,
+           awaitingPurchase: !1
+         }),
+         px = (0, Kx.useRef)(""),
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8626-L8656` → after: `L8168-L8184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8168-L8184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8168-L8184) · [Before (L8626-L8656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8626-L8656)

```diff
-         tr = (0, xr.useRef)(null);
-       (0, xr.useLayoutEffect)((() => {
-         Gr.current.scrollTop = 0
-       }), [nr, Sr]);
-       const er = (0, xr.useRef)(Fr);
-       (0, xr.useEffect)((() => {
-         if (Fr === er.current) return;
-         er.current = Fr;
-         const rr = (0, cg.e)() ? [{
-           opacity: 1
-         }, {
-           opacity: .4
-         }, {
-           opacity: 1
-         }] : [{
-           transform: "translateX(0)"
- ... (15 more removed lines; see GitHub link above)
+         jx = (0, Kx.useRef)(0),
+         Yx = (0, Kx.useRef)(void 0),
+         Sx = (0, Kx.useRef)(null),
+         dx = (0, Kx.useRef)(ox),
+         Gx = (0, Kx.useRef)(null),
+         ax = (0, Kx.useRef)(!1),
+         Rx = ox.redDotInfo.anyCategoryHasRedDots(),
+         [Ax, bx] = (0, Kx.useState)(null),
+         Qx = (0, Kx.useRef)(!1);
+       let nx = !1,
+         wx = 0,
+         Fx = 0;
+       if (ox.currencyAmounts) {
+         for (const xx in ox.currencyAmounts) {
+           var Xx;
+           const Ex = ox.currencyAmounts[xx];
+ ... (1 more added lines; see GitHub link above)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8659` → after: `L8206-L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8206-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8206-L8212) · [Before (L8659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8659)

```diff
-       const Ir = (rr, Wr, or) => {
+       const qx = xx => {
+           fx((Ex => ({
+             ...Ex,
+             ...xx
+           })))
+         },
+         gx = xx => {
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8661-L8728` → after: `L8214-L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8214-L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8214-L8224) · [Before (L8661-L8728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8661-L8728)

```diff
-           if ((0, hg.g)().has(nr)) return void(or && clearInterval(vr.current));
-           const xr = null !== (mr = null === zr || void 0 === zr ? void 0 : zr.resultStackable) && void 0 !== mr && mr,
-             Vr = Og(Br.gameBridge.latest("inventory").player),
-             {
-               Eg: Zr,
-               EX: dr,
-               amountAddedToSlot: Rr
-             } = Br.gameBridge.send("craftRecipe", {
-               name: nr,
-               Sg: Sr,
-               times: Wr || rr && xr ? null : 1
-             });
-           if (Zr > 0) {
-             const Wr = [],
-               mr = new Set(Er.flatMap((rr => {
-                 let {
- ... (52 more removed lines; see GitHub link above)
+           clearTimeout(null === (Ex = ox.onBoughtInfo) || void 0 === Ex ? void 0 : Ex.timeout);
+           const Hx = setTimeout((() => {
+             qx({
+               onBoughtInfo: null
+             })
+           }), OB.c);
+           px.current = xx, qx({
+             onBoughtInfo: {
+               text: xx,
+               timeout: Hx,
+               categoryKey: Px.current
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8730-L8731` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8226) · [Before (L8730-L8731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8730-L8731)

```diff
-             Dr(Nr, rr && !xr ? dr : null, Wr), Vg.e.play("wood1", .5).rate(1.75)
-           }
+           })
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8733-L8742` → after: `L8228-L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8228-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8228-L8235) · [Before (L8733-L8742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8733-L8742)

```diff
-         vr = (0, xr.useRef)(null);
-       (0, xr.useEffect)((() => () => {
-         clearInterval(vr.current)
-       }), []);
-       const Mr = (rr, Wr) => {
-           Ir(rr, !1, !1), clearInterval(vr.current), Wr && (vr.current = setTimeout((() => {
-             vr.current = setInterval((() => {
-               Ir(rr, !1, !0)
-             }), Wr.intervalMs)
-           }), Wr.initialDelayMs))
+         Vx = xx => {
+           const Ex = Rc(xx, ox, !0);
+           return (0 === Object.keys(Ex.shopInfo).length || ax.current && !(0, Uf.q)(Ex.shopInfo)) && Dx.d.set({
+             openEverythingMenuName: null
+           }), {
+             ...Ex,
+             userInputsPerItem: tc(Ex.shopInfo, ox.shopInfo, ox.userInputsPerItem, Hx, rx)
+           }
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8745` → after: `L8238-L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8238-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8238-L8239) · [Before (L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8745)

```diff
-           clearInterval(vr.current)
+           var xx;
+           return null !== (xx = Gx.current) && void 0 !== xx ? xx : ox
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8747-L8777` → after: `L8241-L8305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8241-L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8241-L8305) · [Before (L8747-L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8747-L8777)

```diff
-         qr = !Ur || fr || Boolean(ar),
-         Hr = (0, xr.useRef)(null),
-         ur = null !== (or = null === (mr = (0, yW.c)()) || void 0 === mr ? void 0 : mr.hideButtonHints) && void 0 !== or && or,
-         Tr = null !== (Vr = null === (dr = (0, kW.f)()) || void 0 === dr ? void 0 : dr.getBoundButton("inventorySecondary")) && void 0 !== Vr ? Vr : null,
-         Yr = () => !qr && (Ir(!1, !0, !1), !0);
-       (0, Ag.h)(Kr, {
-         press: rr => "secondary" === rr ? Yr() : !qr && (Mr(!1, tg()), !0),
-         release: Jr,
-         back: Lr,
-         hints: {
-           primary: "inventoryCraft",
-           secondary: "inventoryCraftAll",
-           back: "inventoryBackToRecipes"
-         }
-       }), (0, Ag.h)(Hr, {
-         press: Yr,
- ... (15 more removed lines; see GitHub link above)
+         lx = xx => {
+           const Ex = Ix(),
+             Hx = Rc(xx, Ex, !1);
+           Gx.current = Hx, (0, Jf.c)(Hx.shopInfo, dx.current.currencyAmounts);
+           const Kx = Hx.redDotInfo.anyCategoryHasRedDots();
+           Kx !== Ex.redDotInfo.anyCategoryHasRedDots() && rK.l.ap("showShopIconRedDot", Kx, !0)
+         },
+         yx = () => {
+           const xx = Gx.current;
+           null !== xx && (Gx.current = null, fx((Ex => {
+             const Kx = tc(xx.shopInfo, Ex.shopInfo, Ex.userInputsPerItem, Hx, rx);
+             return {
+               ...Ex,
+               ...xx,
+               userInputsPerItem: Kx
+             }
+ ... (49 more added lines; see GitHub link above)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8779-L8785` → after: `L8307-L8361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8307-L8361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8307-L8361) · [Before (L8779-L8785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8779-L8785)

```diff
-         }
-         return () => {}
-       }), [Rr]);
-       const rW = null === zr || void 0 === zr ? void 0 : zr.ingredientsCraftedFrom,
-         WW = (0, xr.useRef)(pr);
-       (0, xr.useEffect)((() => {
-         WW.current = pr
+         },
+         kx = (xx, Ex) => {
+           if (null === Ex || !xx.shopInfo[Ex]) return xx;
+           let Hx = xx.redDotInfo;
+           return Hx.categoryHasRedDot(Ex) && (Hx.updateCategoryRedDot(Ex, !1), Hx = Hx.shallowCopy()), {
+             ...xx,
+             selectedCategoryKey: Ex,
+             redDotInfo: Hx
+           }
+         },
+         Mx = xx => {
+           yx(), fx((Ex => kx(Ex, xx)))
+         };
+       (0, XH.g)(eB.m, (() => {
+         yx(), fx((xx => {
+           const Ex = (0, eB.q)((0, Uf.o)(xx.shopInfo), xx.selectedCategoryKey, (Ex => (0, eB.i)(xx.shopInfo[Ex].items)));
+ ... (39 more added lines; see GitHub link above)
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8787-L8796` → after: `L8363-L8366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8363-L8366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8363-L8366) · [Before (L8787-L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8787-L8796)

```diff
-       const oW = !(null === ar || void 0 === ar || !ar.hideIngredients);
-       (0, xr.useEffect)((() => {
-         var rr, Wr;
-         if (!Pr) return;
-         if (oW) return jr(null), void(null === (Wr = WW.current) || void 0 === Wr || Wr.call(WW, !1));
-         const or = Pr[sr % Pr.length];
-         null === (rr = WW.current) || void 0 === rr || rr.call(WW, !0, eg(or, Cr, null === rW || void 0 === rW ? void 0 : rW[or]))
-       }), [Pr, sr, Cr, rW, oW]);
-       const mW = !!ar,
-         xW = (0, xr.useRef)(!1);
+       const Jx = (0, Kx.useRef)({
+         playerIds: Hx,
+         localPlayerId: rx
+       });
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8798-L8799` → after: `L8368-L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8368-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8368-L8377) · [Before (L8798-L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8798-L8799)

```diff
-         var rr;
-         mW && (clearInterval(vr.current), oW && xW.current && (xW.current = !1, null === (rr = WW.current) || void 0 === rr || rr.call(WW, !1)))
+         Jx.current.playerIds === Hx && Jx.current.localPlayerId === rx || (Jx.current = {
+           playerIds: Hx,
+           localPlayerId: rx
+         }, Ex ? fx((xx => {
+           const Ex = Vx(xx.shopInfo);
+           return {
+             ...xx,
+             ...Ex
+           }
+         })) : lx(Ix().shopInfo))
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8801-L8844` → after: `L8379-L8442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8379-L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8379-L8442) · [Before (L8801-L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8801-L8844)

```diff
-       const VW = (0, ir.w)(Cr, nr);
-       return (0, Xr.jsxs)("div", {
-         ref: Gr,
-         className: "CraftableInfo SmallTextBold",
-         children: [(0, Xr.jsx)("div", {
-           className: "CraftableHeader",
-           children: (0, Xr.jsx)(gr.d, {
-             text: VW
-           })
-         }), !oW && (0, Xr.jsx)("div", {
-           className: Zr()("CraftableIngredients", {
-             Compact: Er.length >= 5
-           }),
-           style: {
-             maxWidth: br
-           },
- ... (28 more removed lines; see GitHub link above)
+       const ex = ox.selectedCategoryKey,
+         mx = (0, No.f)(),
+         Lx = (xx, Ex) => (0, OB.f)(ox.currencyAmounts, xx, Ex),
+         Wx = (xx, Ex) => {
+           var Hx, Kx, rx;
+           const vx = Gc(ex, xx),
+             fx = ox.shopInfo[ex].items[xx],
+             px = mx ? fx : function(xx) {
+               var Ex, Hx, Kx, rx, vx;
+               const Bx = xx.ifHyperRankUnsold;
+               if (!Bx) return xx;
+               return {
+                 ...xx,
+                 canBuy: null !== (Ex = Bx.canBuy) && void 0 !== Ex ? Ex : xx.canBuy,
+                 buyButtonText: null !== (Hx = Bx.buyButtonText) && void 0 !== Hx ? Hx : xx.buyButtonText,
+                 customTitle: null !== (Kx = Bx.customTitle) && void 0 !== Kx ? Kx : xx.customTitle,
+ ... (48 more added lines; see GitHub link above)
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8846` → after: `L8444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8444) · [Before (L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8846)

```diff
-               Mr((0, ir.x)(rr), (0, fg.q)(rr.nativeEvent) ? tg() : Gg)
+               Yx && (Qx.current = (0, gB.w)(xx))
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8848-L8853` → after: `L8446-L8465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8446-L8465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8446-L8465) · [Before (L8848-L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8848-L8853)

```diff
-             onPointerUp: Jr,
-             onPointerLeave: Jr,
-             disabled: qr,
-             children: [lr && Tr && !qr && !ur && (0, Xr.jsx)(sW.b, {
-               className: "CraftShortcutGlyph",
-               glyph: Tr
+             onPointerEnter: xx => {
+               Yx && !(0, gB.w)(xx) && bx(vx)
+             },
+             onPointerLeave: xx => {
+               Yx && !(0, gB.w)(xx) && bx((xx => xx === vx ? null : xx))
+             },
+             style: {
+               zIndex: Object.keys(ox.shopInfo[ex].items).length - Ex
+             },
+             children: [ox.redDotInfo.itemHasRedDot(ex, xx) && (0, hx.jsx)(cx.b, {
+               top: "-6px",
+               right: "-6px"
+             }), px.badge && (0, hx.jsx)("div", {
+               className: "ShopBadgeContainer",
+               children: (0, hx.jsx)("div", {
+                 className: Bx()("ShopBadgeMain", px.badge.type),
+ ... (4 more added lines; see GitHub link above)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8855-L8865` → after: `L8467-L8530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8467-L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8467-L8530) · [Before (L8855-L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8855-L8865)

```diff
-               ref: tr,
-               className: "DoCraftItem",
-               onPointerEnter: () => {
-                 xW.current = !0, null === pr || void 0 === pr || pr(!0, eg(nr, Cr))
-               },
-               onPointerLeave: () => {
-                 xW.current = !1, null === pr || void 0 === pr || pr(!1)
-               },
-               children: (0, Xr.jsx)(cr.b, {
-                 itemName: nr,
-                 amount: Nr
+               className: "ShopItemLeft",
+               children: px.image && (0, hx.jsx)(lB, {
+                 item: px,
+                 size: {
+                   width: 5,
+                   height: 4.8
+                 }
+               })
+             }), (0, hx.jsxs)("div", {
+               className: "ShopItemRight",
+               children: [(0, hx.jsxs)("div", {
+                 className: "ShopItemHeader",
+                 children: [(0, hx.jsx)("div", {
+                   className: "ShopItemHeaderTitle",
+                   children: (0, hx.jsx)(UB.c, {
+                     text: Sx
+ ... (48 more added lines; see GitHub link above)
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8868-L8880` → after: `L8545-L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8545-L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8545-L8671) · [Before (L8868-L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8868-L8880)

```diff
-           }), (0, Xr.jsxs)(bg, {
-             ref: Hr,
-             className: "DoCraftAllButton",
-             onPointerDown: rr => {
-               Ir((0, ir.x)(rr), !0, !1)
-             },
-             disabled: qr,
-             children: [(0, Xr.jsx)("span", {
-               className: "CraftAllLabel",
-               children: Ar("general:craftAll")
-             }), wr > 0 && (0, Xr.jsxs)("span", {
-               className: "CraftAllCount",
-               children: ["x", kg(wr)]
+           }, vx)
+         },
+         ix = function(xx) {
+           for (const Ex in xx)
+             if (xx[Ex].smp) return !0;
+           return !1
+         }(ox.shopInfo),
+         zx = To(ox.shopInfo, ex),
+         Nx = function(xx, Ex) {
+           var Hx;
+           return !!Ex && !(null === (Hx = xx[Ex]) || void 0 === Hx || !Hx.loadout)
+         }(ox.shopInfo, ex),
+         Cx = () => {
+           (0, LB.f)({
+             page: (0, LB.d)(),
+             source: "shop"
+ ... (111 more added lines; see GitHub link above)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8885` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8676) · [Before (L8885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8885)

```diff
-     }
+     }));
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8889-L8890` → after: `L8680-L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8680-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8680-L8682) · [Before (L8889-L8890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8889-L8890)

```diff
-         selectedIdx: Wr,
-         hidden: or
+         item: Ex,
+         cost: Hx,
+         currencyAmounts: Kx
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8892-L8921` → after: `L8684-L8701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8684-L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8684-L8701) · [Before (L8892-L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8892-L8921)

```diff
-       const mr = (0, Pr.v)(),
-         Vr = (0, xr.useRef)(null);
-       return (0, xr.useLayoutEffect)((() => {
-         const rr = Vr.current,
-           mr = null === rr || void 0 === rr ? void 0 : rr.parentElement;
-         if (!mr || !rr) return;
-         const xr = mr.querySelector(".CraftableItems"),
-           Zr = () => {
-             var Vr, Zr;
-             if (or) return void(rr.style.opacity = "0");
-             const dr = null === xr || void 0 === xr ? void 0 : xr.children[Wr],
-               Rr = null === (Vr = null !== (Zr = null === dr || void 0 === dr ? void 0 : dr.querySelector(".InvenItem")) && void 0 !== Zr ? Zr : dr) || void 0 === Vr ? void 0 : Vr.getBoundingClientRect();
-             if (!Rr || 0 === Rr.width) return void(rr.style.opacity = "0");
-             const gr = mr.getBoundingClientRect();
-             rr.style.opacity = "1", rr.style.width = `${Rr.width}px`, rr.style.height = `${Rr.height}px`, rr.style.transform = `translate(${Rr.left-gr.left+mr.scrollLeft}px, ${Rr.top-gr.top+mr.scrollTop}px)`
-           };
- ... (14 more removed lines; see GitHub link above)
+       const rx = !isNaN(Hx) && 0 !== Hx && (0, OB.i)(Kx, Ex.currency);
+       let vx = null;
+       return Ex.buyButtonText ? vx = Ex.buyButtonText : rx ? (vx = Hx, Ex.sell && (vx = -1 * Hx), vx = vx.toString()) : 0 === Hx ? vx = "Free" : Ex.isRewardedAd && (vx = "Watch ad"), (0, KK.F)(vx) || " " === vx ? null : (0, hx.jsxs)("div", {
+         className: "BuyItemCostAndIcon",
+         children: [rx && (0, hx.jsx)("div", {
+           style: {
+             color: Kx[Ex.currency].iconColour
+           },
+           className: "BuyItemIcon",
+           children: (0, hx.jsx)(tf, {
+             iconName: Kx[Ex.currency].icon
+           })
+         }), (0, hx.jsx)("div", {
+           className: "BuyItemCost",
+           children: (0, hx.jsx)(UB.c, {
+             text: vx
+ ... (2 more added lines; see GitHub link above)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8952-L8957` → after: `L8707-L8710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8707-L8710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8707-L8710) · [Before (L8952-L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8952-L8957)

```diff
-         show: Vr,
-         onCraft: Zr,
-         dispatchSelectedCraftable: dr,
-         selectedCraftable: Rr,
-         craftingStation: gr,
-         setHovered: nr
+         item: Ex,
+         currInput: Hx,
+         updateInput: rx,
+         onSubmit: vx
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8961-L8996` → after: `L8714-L8755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8714-L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8714-L8755) · [Before (L8961-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L8961-L8996)

```diff
-       } = (0, Qr.v)(), [Er, Nr] = (0, xr.useState)(""), [Ur, zr] = (0, xr.useState)(0);
-       (0, xr.useEffect)((() => {
-         Vr || (Nr(""), zr((rr => rr + 1)))
-       }), [Vr]);
-       const [Dr, pr] = (0, xr.useState)(gr);
-       Dr !== gr && (pr(gr), "" !== Er && (Nr(""), zr((rr => rr + 1))));
-       const Kr = (0, xr.useRef)(null),
-         Lr = (0, xr.useRef)(null),
-         lr = (0, oW.k)(),
-         Fr = lr.showing && "recipe" === lr.kind,
-         [ar, Cr] = (0, xr.useState)(0),
-         Ar = null !== gr && void 0 !== gr ? gr : null,
-         fr = (0, xr.useRef)(null),
-         wr = rr => {
-           return !((Wr = fr.current) === (or = rr) || null !== Wr && null !== or && Wr.station === or.station && Tg(Wr.recipe, or.recipe)) && (fr.current = rr, Br.gameBridge.send("focusCrafting", rr), !0);
-           var Wr, or
- ... (20 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), ox = (0, Kx.useRef)(null);
+       if ((0, Kx.useEffect)((() => {
+           const xx = ox.current;
+           xx && xx.value !== Hx && document.activeElement !== xx && (xx.value = null !== Hx && void 0 !== Hx ? Hx : "")
+         }), [Hx]), !Ex.userInput) return null;
+       let cx = Ex.userInput;
+       if (Rx.featureFlags.sanitizeShopInput && "text" === Ex.userInput.type && (cx = {
+           type: "number",
+           placeholderText: "Numbers Only"
+         }), "text" === cx.type || "number" === cx.type) {
+         var Tx, px;
+         console.assert(void 0 !== Hx, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(Ex)}`);
+         const xx = "text" === cx.type && cx.wordCharsOnly;
+         return (0, hx.jsx)("div", {
+           className: "ShopItemUserInput ShopItemUserInputTextWrapper",
+           children: (0, hx.jsx)(Qx.b, {
+ ... (26 more added lines; see GitHub link above)
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9030-L9042` → after: `L8758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8758) · [Before (L9030-L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9030-L9042)

```diff
-         }
-         rr.sort(((rr, Wr) => rr.rank - Wr.rank)), er = rr.map((rr => {
-           let {
-             item: Wr
-           } = rr;
-           return Wr
-         }))
-       } else {
-         if (tr && tr.size > 0) {
-           const rr = Or.recipes.filter((rr => !rr.listed && tr.has(Ig(rr))));
-           er = er.concat(rr)
-         }
-         er = (0, hg.l)(er, cr, br, Gr), tr && (er = (0, hg.j)(er, tr, Ig))
+         })
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9044-L9103` → after: `L8760-L8770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8760-L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8760-L8770) · [Before (L9044-L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9044-L9103)

```diff
-       const vr = rr => er.find((Wr => Ig(Wr) === rr)),
-         Mr = `${gr}|${Er}`,
-         [Jr, qr] = (0, xr.useState)(null),
-         Hr = (null === Jr || void 0 === Jr ? void 0 : Jr.context) === Mr ? Jr.key : null,
-         ur = Rr ? Ig(Rr) : null,
-         Tr = null !== (or = null !== (mr = vr(ur)) && void 0 !== mr ? mr : vr(Hr)) && void 0 !== or ? or : er[0],
-         Yr = Tr ? Ig(Tr) : null,
-         yr = Tr ? {
-           name: Tr.name,
-           Sg: Tr.Sg
-         } : null;
-       Vr && wr({
-         station: Ar,
-         recipe: yr
-       }) && (Or = Br.gameBridge.latest("crafting")), Yr !== ur && Yr !== Hr && qr(Yr ? {
-         context: Mr,
- ... (44 more removed lines; see GitHub link above)
+       return "player" === cx.type ? (0, hx.jsx)(nc, {
+         userInput: cx,
+         currInput: Hx,
+         updateInput: rx
+       }) : "color" === cx.type ? (0, hx.jsx)("div", {
+         className: "ShopItemUserInput ShopItemUserInputColor",
+         children: (0, hx.jsx)("input", {
+           type: "color",
+           value: Hx,
+           onChange: xx => {
+             rx(xx.target.value)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9105-L9226` → after: `L8772-L8773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8772-L8773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8772-L8773) · [Before (L9105-L9226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9105-L9226)

```diff
-         },
-         ZW = () => {
-           var rr, Wr, or;
-           (0, og.p)(null !== (rr = null === (Wr = Kr.current) || void 0 === Wr || null === (or = Wr.querySelector(".CraftableItems")) || void 0 === or ? void 0 : or.children[jr]) && void 0 !== rr ? rr : null)
-         },
-         dW = er.map(Ig).join("|"),
-         RW = (0, xr.useRef)(dW);
-       return (0, xr.useEffect)((() => {
-         RW.current !== dW && (RW.current = dW, Fr && jr >= 0 && (0, oW.h)() && ZW())
-       })), (0, Xr.jsxs)("div", {
-         className: "Craftables",
-         children: [(0, Xr.jsx)("div", {
-           className: "InvenLeftSideHeader SmallTextBold",
-           children: Hg(gr, kr, Sr)
-         }), (0, Xr.jsxs)("div", {
-           className: "CraftablesBody",
- ... (106 more removed lines; see GitHub link above)
+         })
+       }) : null
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9230` → after: `L8777-L8806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8777-L8806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8777-L8806) · [Before (L9230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9230)

```diff
-       return null === rr ? "creativeInventory:all" : `creativeInventory:${rr}`
+       let {
+         userInput: Ex,
+         currInput: Hx,
+         updateInput: Kx
+       } = xx;
+       const rx = (0, RH.m)("players"),
+         vx = (0, RH.m)("hiddenPlayerNames"),
+         Bx = (0, XB.j)(rx.ids, rx.localId, Ex);
+       return (0, hx.jsx)("div", {
+         className: "ShopItemUserInput ShopItemUserInputDropdown",
+         children: (0, hx.jsx)(uH.d, {
+           revealOnOpen: !0,
+           options: Bx.map((xx => {
+             const {
+               name: Ex
+             } = rx.byId[xx];
+ ... (14 more added lines; see GitHub link above)
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9235` → after: `L8811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8811) · [Before (L9235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9235)

```diff
-         category: Wr
+         ids: Ex
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9237-L9242` → after: `L8813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8813) · [Before (L9237-L9242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9237-L9242)

```diff
-       return null === Wr ? (0, Xr.jsx)(tr.e, {
-         name: "layer-group"
-       }) : (0, Xr.jsx)(cr.b, {
-         itemName: WZ.creativeItemCategoryIcons[Wr],
-         amount: 0
-       })
+       return Ex
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9247-L9251` → after: `L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8818) · [Before (L9247-L9251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9247-L9251)

```diff
-         labelKey: Wr,
-         isSelected: or,
-         onSelect: mr,
-         setHovered: xr,
-         children: Vr
+         localId: Ex
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9253-L9270` → after: `L8820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8820) · [Before (L9253-L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9253-L9270)

```diff
-       return (0, Xr.jsx)("div", {
-         className: Zr()("CreativeCategoryTab", {
-           Selected: or
-         }),
-         onClick: mr,
-         onPointerEnter: rr => {
-           (0, ir.s)(rr) || xr(!0, {
-             name: {
-               translationKey: Wr
-             },
-             desc: ""
-           })
-         },
-         onPointerLeave: () => {
-           xr(!1)
-         },
- ... (2 more removed lines; see GitHub link above)
+       return Ex
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9275-L9277` → after: `L8833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8833) · [Before (L9275-L9277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9275-L9277)

```diff
-         categories: Wr,
-         selectedCategory: or,
-         onSelect: mr
+         show: Ex
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9279-L9319` → after: `L8835-L8848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8835-L8848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8835-L8848) · [Before (L9279-L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9279-L9319)

```diff
-       const {
-         t: Vr
-       } = (0, Qr.v)(), [dr, Rr] = (0, xr.useState)(!1), gr = (0, xr.useRef)(null), nr = (0, xr.useCallback)((() => {
-         Rr(!1)
-       }), []);
-       return (0, sg.e)(gr, nr), (0, Xr.jsxs)("div", {
-         className: "CreativeCategoryDropdown",
-         ref: gr,
-         children: [(0, Xr.jsxs)("div", {
-           className: "CreativeCategoryDropdownButton",
-           onClick: () => {
-             Rr(!dr)
-           },
-           children: [(0, Xr.jsx)("div", {
-             className: "CreativeCategoryIcon",
-             children: (0, Xr.jsx)(rX, {
- ... (25 more removed lines; see GitHub link above)
+       return Ex ? (0, hx.jsx)(Ic, {}) : null
+     }
+ 
+     function Ic() {
+       const xx = (0, mB.d)();
+       return (0, hx.jsxs)(hx.Fragment, {
+         children: [(0, hx.jsx)(Xc, {}), (0, hx.jsxs)(Kx.Suspense, {
+           fallback: (0, hx.jsx)("div", {
+             className: "CharacterCustomisationLoading",
+             children: (0, hx.jsx)(nx.d, {})
+           }),
+           children: [xx && (0, hx.jsx)(gc, {
+             leaderboard: (0, hx.jsx)(qc, {})
+           }), !xx && (0, hx.jsx)(qc, {})]
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9323` → after: `L8852-L8876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8852-L8876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8852-L8876) · [Before (L9323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9323)

```diff
-     const mX = (0, xr.memo)((function(rr) {
+     Hx(4386);
+     var lc = Hx(1884),
+       yc = Hx(3953),
+       Uc = Hx(4414),
+       kc = Hx(1774),
+       Mc = Hx(4508),
+       Jc = Hx(4416),
+       ec = Hx(4670),
+       mc = Hx(3079),
+       Lc = Hx(4813),
+       Oc = Hx(3075),
+       Wc = Hx(6649),
+       ic = Hx(891),
+       zc = Hx(2879);
+     const Nc = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];
+     var Cc = Hx(2982),
+ ... (9 more added lines; see GitHub link above)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9325-L9334` → after: `L8878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8878) · [Before (L9325-L9334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9325-L9334)

```diff
-         creativeScrollDiv: Wr,
-         playerInvenNumSlots: or,
-         getSetHoveringForIdx: mr,
-         getPointerDownForIdx: Vr,
-         getPointerUpForIdx: dr,
-         creativeSearchVal: gr,
-         setCreativeSearchVal: nr,
-         creativeCategory: Sr,
-         setCreativeCategory: Er,
-         show: Nr
+         wearer: Ex
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9338-L9368` → after: `L8901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8901) · [Before (L9338-L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9338-L9368)

```diff
-       } = (0, Qr.v)(), zr = (0, sr.j)("creativeVisibility"), {
-         userContext: pr
-       } = (0, Dr.d)(), lr = (0, Lr.n)("canUseDevCreativeItems"), Fr = pr.playerHasRank("developer") || !!lr, ar = (0, xr.useMemo)((() => VX("", zr, Fr)), [zr, Fr]);
-       (0, xr.useEffect)((() => {
-         const rr = (0, WZ.creativeItemIds)();
-         Br.gameBridge.send("prewarmCreativeIcons", ar.filter((Wr => !(0, WZ.showOnlyInCreativeCategory)(rr[Wr]))).slice(0, 63).map((Wr => String(rr[Wr]))))
-       }), [ar]);
-       const Cr = (0, xr.useMemo)((() => {
-           const rr = (0, WZ.creativeItemIds)(),
-             Wr = new Set(ar.map((Wr => (0, WZ.creativeCategoryOf)(rr[Wr]))));
-           return WZ.creativeItemCategories.filter((rr => Wr.has(rr)))
-         }), [ar]),
-         Ar = null !== Sr && Cr.includes(Sr) ? Sr : null,
-         fr = (0, xr.useMemo)((() => "" === gr ? ar : VX(gr, zr, Fr)), [ar, gr, zr, Fr]),
-         wr = (0, xr.useMemo)((() => {
-           const rr = (0, WZ.creativeItemIds)();
- ... (15 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), [Ex, Hx] = (0, Kx.useState)("starting"), rx = (0, Kx.useRef)(null), vx = (0, VH.b)(), Bx = (0, Kx.useRef)(null), cx = (0, Kx.useCallback)((() => {
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9370-L9376` → after: `L8903-L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8903-L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8903-L8907) · [Before (L9370-L9376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9370-L9376)

```diff
-         if (!rr) return;
-         const Wr = new ResizeObserver((rr => {
-           Ir(rr[0].contentRect.height)
-         }));
-         return Wr.observe(rr), () => {
-           Wr.disconnect()
-         }
+         null !== xx.error && xx.load();
+         const Ex = xx.play();
+         Bx.current = Ex, Ex.catch((xx => {
+           (0, KT.c)("Failed to play Super Rank video", xx), vx.current && Bx.current === Ex && Hx("failed")
+         }))
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9378-L9384` → after: `L8909-L8911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8909-L8911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8909-L8911) · [Before (L9378-L9384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9378-L9384)

```diff
-       const vr = (0, xr.useRef)(null),
-         Mr = (0, xr.useCallback)((function rr() {
-           "up" === vr.current ? Wr.current.scrollTop -= 10 : "down" === vr.current && (Wr.current.scrollTop += 10), vr.current && requestAnimationFrame(rr)
-         }), [Wr]),
-         Jr = (0, xr.useCallback)((function(rr) {
-           vr.current || (vr.current = rr, Mr())
-         }), [Mr]);
+       return (0, Kx.useEffect)((() => {
+         const xx = rx.current;
+         let Ex;
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9386-L9470` → after: `L8913-L8921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8913-L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8913-L8921) · [Before (L9386-L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9386-L9470)

```diff
-       function qr() {
-         vr.current = null
-       }
-       const Hr = (0, xr.useRef)({
-         creativeSearchVal: gr,
-         setCreativeSearchVal: nr
-       });
-       Hr.current = {
-         creativeSearchVal: gr,
-         setCreativeSearchVal: nr
-       };
-       const [ur] = (0, xr.useState)((() => new ig((rr => {
-         Hr.current.setCreativeSearchVal(rr)
-       }), 250, Pr.k))), Tr = rr => {
-         var or;
-         null === (or = Wr.current) || void 0 === or || or.classList.toggle("CreativeItemSlotsStale", rr)
- ... (69 more removed lines; see GitHub link above)
+         function Hx() {
+           clearTimeout(Ex), Ex = setTimeout(cx, 3e3)
+         }
+         return cx(), xx.addEventListener("ended", Hx), () => {
+           clearTimeout(Ex), xx.removeEventListener("ended", Hx)
+         }
+       }), [cx]), (0, hx.jsxs)("div", {
+         className: "StoreSuperRankVideo",
+         children: [(0, hx.jsx)("video", {
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9472-L9474` → after: `L8923-L8929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8923-L8929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8923-L8929) · [Before (L9472-L9474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9472-L9474)

```diff
-           style: {
-             "--rail-height": er > 0 ? `${er}px` : void 0,
-             "--tab-rows": Math.ceil(hr.length / 2)
+           src: `${HH.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
+           poster: cT,
+           muted: !0,
+           playsInline: !0,
+           controls: "playing" === Ex,
+           onPlaying: () => {
+             Hx("playing")
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9476-L9480` → after: `L8931-L8940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8931-L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8931-L8940) · [Before (L9476-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9476-L9480)

```diff
-           children: hr.map((rr => (0, Xr.jsx)(WX, {
-             labelKey: jg(rr),
-             isSelected: Ar === rr,
-             onSelect: () => {
-               kr(rr)
+           onError: () => {
+             Hx("failed")
+           }
+         }), ("failed" === Ex || "loading" === Ex) && (0, hx.jsx)("div", {
+           className: "StoreSuperRankPlay",
+           children: (0, hx.jsx)(Tx.f, {
+             ariaLabel: xx("general:play"),
+             loading: "loading" === Ex,
+             onClick: () => {
+               Hx("loading"), cx()
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9482-L9484` → after: `L8942-L8944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8942-L8944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8942-L8944) · [Before (L9482-L9484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9482-L9484)

```diff
-             setHovered: Or,
-             children: (0, Xr.jsx)(rX, {
-               category: rr
+             touchPressOn: "pointerup",
+             children: (0, hx.jsx)(ox.c, {
+               name: "play"
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9486-L9496` → after: `L8946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8946) · [Before (L9486-L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9486-L9496)

```diff
-           }, null !== rr && void 0 !== rr ? rr : "all")))
-         }), (0, Xr.jsxs)("div", {
-           className: "CreativeItemSlotsMain",
-           children: [(0, Xr.jsxs)("div", {
-             className: "CreativeItemSlotsSearchRow",
-             children: [Yr, !br && (0, Xr.jsx)(oX, {
-               categories: hr,
-               selectedCategory: Ar,
-               onSelect: kr
-             })]
-           }), yr]
+           })
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9552-L9553` → after: `L8953-L8958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8953-L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8953-L8958) · [Before (L9552-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9552-L9553)

```diff
-         numSlots: Wr,
-         renderSlot: or
+         tierId: Ex,
+         wearer: Hx,
+         onBack: Kx,
+         cta: rx,
+         recipient: vx,
+         afterCta: ox
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9557-L9581` → after: `L8962-L9027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR8962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L8962-L9027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L8962-L9027) · [Before (L9557-L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9557-L9581)

```diff
-       } = (0, Qr.v)(), Vr = (0, xr.useRef)(null);
-       var Zr;
-       return Zr = Vr, (0, xr.useLayoutEffect)((() => {
-         var rr;
-         const Wr = null === (rr = Zr.current) || void 0 === rr ? void 0 : rr.closest(".InvenBody");
-         if (!Wr) return;
-         const or = () => {
-           Wr.style.zoom = "";
-           const rr = parseFloat(getComputedStyle(document.documentElement).fontSize),
-             or = window.innerWidth - 2 * rr,
-             mr = Wr.getBoundingClientRect().width;
-           mr > or && (Wr.style.zoom = "" + or / mr)
-         };
-         return or(), window.addEventListener("resize", or), () => {
-           window.removeEventListener("resize", or), Wr.style.zoom = ""
-         }
- ... (9 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), px = "hyper" === (0, ix.l)(Ex).look;
+       return (0, hx.jsxs)("div", {
+         className: Bx()("StoreSuperRankDetail", {
+           StoreHyperRankDetail: px
+         }),
+         children: [(0, hx.jsxs)("div", {
+           className: "StoreDetailHeader",
+           children: [(0, hx.jsx)(Tx.c, {
+             className: "StoreDetailBackButton",
+             onClick: Kx,
+             padBack: !0,
+             showPress: !0,
+             children: cx("general:back")
+           }), (0, hx.jsx)("div", {
+             className: "StoreTileTitle StoreSuperRankTitle",
+             children: (0, hx.jsx)(ix.e, {
+ ... (50 more added lines; see GitHub link above)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9588-L9589` → after: `L9040-L9042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9040-L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9040-L9042) · [Before (L9588-L9589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9588-L9589)

```diff
-         OW: Wr,
-         initialPasskey: or
+         daysLeft: Ex,
+         totalDays: Hx,
+         urgent: Kx
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9593-L9596` → after: `L9046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9046) · [Before (L9593-L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9593-L9596)

```diff
-       } = (0, Qr.v)(), [Vr, Zr] = (0, xr.useState)(or), [dr, Rr] = (0, xr.useState)(or);
-       (0, xr.useEffect)((() => {
-         Zr(or), Rr(or)
-       }), [...Wr]);
+       } = (0, fx.J)(), vx = Hx > 0 ? Math.min(1, Math.max(.03, Ex / Hx)) : 1;
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9598-L9602` → after: `L9048-L9059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9048-L9059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9048-L9059) · [Before (L9598-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9598-L9602)

```diff
-         className: "IronChestPasskeyEditorWrapper",
-         children: [(0, Xr.jsx)("div", {
-           className: "SmallTextBold",
-           children: mr("ironChest:currentPasskey", {
-             currentPasskey: Vr.join("")
+         className: Bx()("StoreSuperRankMeterArea", {
+           StoreSuperRankMeterUrgent: Kx
+         }),
+         children: [(0, hx.jsx)("span", {
+           className: "StoreSuperRankDaysLeft",
+           children: jT(rx, Ex)
+         }), (0, hx.jsx)("div", {
+           className: "StoreSuperRankMeter",
+           children: (0, hx.jsx)("i", {
+             style: {
+               width: 100 * vx + "%"
+             }
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9625-L9643` → after: `L9068-L9081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9068-L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9068-L9081) · [Before (L9625-L9643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9625-L9643)

```diff
-         variation: Wr,
-         canCraft: or,
-         show: mr,
-         creativeMounted: xr,
-         specialItemRef: Vr,
-         draggedInfo: dr,
-         getSetHovering: Rr,
-         getPointerDownForIdx: gr,
-         getPointerUpForIdx: nr,
-         enchantingTablePosition: Sr,
-         enchantingTableBlockName: Er,
-         selectedCraftable: Br,
-         dispatchSelectedCraftable: Nr,
-         creativeScrollDiv: Ur,
-         creativeSearchVal: zr,
-         setCreativeSearchVal: pr,
- ... (3 more removed lines; see GitHub link above)
+         state: Hx,
+         urgent: rx,
+         daysLeft: vx,
+         totalDays: ox,
+         recipientHasSuperRank: cx,
+         busy: Tx,
+         highlight: px,
+         onOpen: Px,
+         onAct: Zx,
+         onNeedRecipient: jx,
+         wearer: Yx,
+         live: Sx,
+         portrait: dx,
+         half: Gx = !1
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9649-L9691` → after: `L9085-L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9085-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9085-L9169) · [Before (L9649-L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9649-L9691)

```diff
-       } = (0, Qr.v)(), Cr = (0, sr.h)("inventory", (rr => rr.chest)), Ar = (0, sr.h)("inventory", (rr => rr.player.length)), fr = (0, sr.h)("inventory", (rr => rr.creative));
-       if (0 === Ar) return null;
-       let wr, Or;
-       const kr = rr => {
-           const Wr = Ar + rr;
-           return (0, Xr.jsx)(WW, {
-             idx: Wr,
-             draggedInfo: dr,
-             specialItemInfo: Vr.current,
-             setHovered: Rr(Wr),
-             pointerDown: gr(Wr),
-             pointerUp: nr(Wr)
-           }, Wr)
-         },
-         hr = Cr ? (0, ZX.d)(Cr.type) : null;
-       if (hr) wr = Zr()("InvenLeftSideChestCustom", hr.className), Or = (0, Xr.jsx)("div", {
- ... (27 more removed lines; see GitHub link above)
+       } = (0, fx.J)(), ax = Date.now(), Rx = (0, ix.r)(ax), tx = "hyper" === Rx.look, Ax = tx ? void 0 : TT, bx = (0, ET.o)(Hx), Qx = (0, ix.s)(ax), {
+         days: nx
+       } = Qx.product, wx = ux("store:recipientHasSuperRank", {
+         giftDays: nx
+       }), Dx = null === (Ex = eE("subscribed" === Hx)) || void 0 === Ex ? void 0 : Ex.text, Fx = tx && !bx && "subscribed" !== Hx && "pending" !== Hx && (0, ZE.subscriptionsSold)(), [Xx, qx] = (0, Kx.useState)(!0), gx = (0, Kx.useContext)(PT);
+       return (0, hx.jsxs)(WE.b, {
+         level: 3,
+         size: "medium",
+         interactive: !0,
+         surface: "content",
+         className: Bx()("StoreTile StoreSuperRankTile", {
+           StoreTileGift: bx,
+           StoreSuperRankTileUrgent: "recharge" === Hx && rx,
+           StoreSuperRankTileWithChip: cx,
+           StoreSuperRankTileGiftReady: "gift" === Hx,
+           StoreHyperRankTile: tx,
+ ... (69 more added lines; see GitHub link above)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9694-L9739` → after: `L9172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9172) · [Before (L9694-L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9694-L9739)

```diff
-         })
-       } else if (!fr || Wr && or)
-         if (or && "Enchanting Table" === Wr) wr = `InvenLeftSide${(null!==Er&&void 0!==Er?Er:"").replace(/ /gi,"")}`, Or = (0, Xr.jsx)(Kg, {
-           specialItemInfo: Vr.current,
-           setHovered: Rr,
-           pointerDown: gr(yr),
-           pointerUp: nr(yr),
-           enchantingTablePosition: Sr,
-           enchantingTableBlockName: Er
-         });
-         else if (or && "Salvaging Table" === Wr) wr = "InvenLeftSideSalvagingTable", Or = (0, Xr.jsx)(lg, {
-         specialItemInfo: Vr.current,
-         setSpecialItemInfo: rr => {
-           Vr.current = rr
-         },
-         setHovered: Rr,
- ... (30 more removed lines; see GitHub link above)
+         })]
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9742-L9767` → after: `L9175-L9188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9175-L9188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9175-L9188) · [Before (L9742-L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9742-L9767)

```diff
-     var EX = or(691),
-       BX = or(22783),
-       NX = or(22788),
-       UX = or(22795);
-     const zX = {
-       Helmet: {
-         sprite: "empty_armor_slot_helmet",
-         image: or(22801)
-       },
-       Chestplate: {
-         sprite: "empty_armor_slot_chestplate",
-         image: NX
-       },
-       Gauntlets: {
-         sprite: "empty_armor_slot_gauntlets",
-         image: UX
- ... (10 more removed lines; see GitHub link above)
+     var dT = Hx(1880),
+       GT = Hx(1798),
+       uT = Hx(4709);
+ 
+     function aT() {
+       return (0, hx.jsx)("span", {
+         className: "NewBadge",
+         children: "NEW"
+       })
+     }
+     var RT = Hx(1790),
+       tT = Hx(1891),
+       AT = Hx(37555),
+       bT = Hx(4537);
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9770-L9774` → after: `L9191-L9216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9191-L9216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9191-L9216) · [Before (L9770-L9774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9770-L9774)

```diff
-       const {
-         sprite: Wr,
-         image: or
-       } = zX[rr];
-       return uR(Wr, JR.h.ITEM, or)
+       let {
+         character: Ex,
+         drawn: Hx,
+         onDrawn: rx
+       } = xx;
+       const vx = (0, Kx.useRef)(null);
+       if ((0, Kx.useContext)(PT)) return null;
+       const ox = (0, AT.c)(Ex);
+       return (0, hx.jsx)("div", {
+         className: Bx()("StoreCharacterLive", {
+           StoreCharacterLiveDrawn: Hx
+         }),
+         children: (0, hx.jsx)(Kx.Suspense, {
+           fallback: null,
+           children: (0, hx.jsx)(bT.d, {
+             ref: vx,
+ ... (10 more added lines; see GitHub link above)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9779-L9787` → after: `L9236-L9246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9236-L9246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9236-L9246) · [Before (L9779-L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9779-L9787)

```diff
-         draggedInfo: Wr,
-         specialItemInfo: or,
-         craftFlyAnims: mr,
-         getSetHovering: xr,
-         getPointerDownForIdx: Vr,
-         getPointerUpForIdx: Zr,
-         variation: dr,
-         canCraft: Rr,
-         isNewSlot: gr
+         tile: Hx,
+         seasonPass: rx,
+         canGoLive: vx,
+         live: cx,
+         busy: Tx,
+         highlight: px,
+         onLiveStart: Px,
+         onLiveEnd: Zx,
+         onOpen: jx,
+         onAct: Yx,
+         onNeedRecipient: Sx
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9789-L9791` → after: `L9248-L9272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9248-L9272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9248-L9272) · [Before (L9789-L9791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9789-L9791)

```diff
-       const nr = (0, sr.h)("inventory", (rr => rr.player.length));
-       return 0 === nr ? null : (0, Xr.jsxs)("div", {
-         className: "InvenBodyRight",
+       const {
+         t: dx
+       } = (0, fx.J)(), {
+         pack: Gx,
+         state: ux
+       } = Hx, ax = lc.c[Gx], Rx = (0, lc.d)(Gx), tx = (0, Cc.l)(Gx), Ax = Mc.h[tx], bx = qT.has(tx), {
+         tier: Qx
+       } = ax, nx = (0, DT.i)(Gx), wx = "legendary" === Qx || "mythic" === Qx || "ultra" === Qx, Dx = (0, Kx.useRef)(null);
+       (0, RT.b)(Dx, "epic" === Qx || wx || bx);
+       const [Fx, Xx] = (0, Kx.useState)(!1);
+       return !cx && Fx && Xx(!1), (0, hx.jsxs)(WE.b, {
+         level: 3,
+         size: "medium",
+         interactive: !0,
+         surface: "content",
+         ref: Dx,
+ ... (9 more added lines; see GitHub link above)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9793-L9808` → after: `L9274-L9326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9274-L9326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9274-L9326) · [Before (L9793-L9808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9793-L9808)

```diff
-           className: "ArmourItemSlots",
-           children: new Array(EX.c.length).fill(0).map(((rr, Sr) => {
-             const Er = nr - EX.c.length + Sr;
-             return (0, Xr.jsx)(WW, {
-               idx: Er,
-               draggedInfo: Wr,
-               specialItemInfo: or,
-               craftFlyHoldbackInfo: dW(mr, Er),
-               setHovered: xr(Er),
-               pointerDown: Vr(Er),
-               pointerUp: Zr(Er),
-               defaultIconB64: DX(EX.c[Sr]),
-               variation: Rr ? dr : void 0,
-               showNewDot: gr(Er)
-             }, Er)
-           }))
+           className: "StoreCharacterBackdrop",
+           children: Ax && (0, hx.jsx)(Ax, {
+             simple: !0
+           })
+         }), wx && (0, hx.jsx)("div", {
+           className: "StoreCharacterRays"
+         }), (0, hx.jsxs)(kx.LinkPreserveSearch, {
+           className: "StoreCharacterLink",
+           to: (0, dT.g)({
+             kind: "pack",
+             pack: Gx
+           }, Date.now()),
+           "data-store-item": Gx,
+           onClick: xx => {
+             (0, GT.b)(xx) && (xx.preventDefault(), jx())
+           },
+ ... (37 more added lines; see GitHub link above)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9810-L9824` → after: `L9328-L9355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9328-L9355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9328-L9355) · [Before (L9810-L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9810-L9824)

```diff
-           className: "GridItemSlots",
-           children: new Array(nr - 10 - EX.c.length).fill(0).map(((rr, Sr) => {
-             const Er = nr - EX.c.length - Sr - 1;
-             return (0, Xr.jsx)(WW, {
-               idx: Er,
-               draggedInfo: Wr,
-               specialItemInfo: or,
-               craftFlyHoldbackInfo: dW(mr, Er),
-               setHovered: xr(Er),
-               pointerDown: Vr(Er),
-               pointerUp: Zr(Er),
-               variation: Rr ? dr : void 0,
-               showNewDot: gr(Er)
-             }, Er)
-           }))
+           className: "StoreCharacterScrim"
+         }), bx && (0, hx.jsx)("span", {
+           className: "StoreCharacterNew",
+           children: (0, hx.jsx)(aT, {})
+         }), (0, hx.jsx)(wT.b, {
+           pack: Gx,
+           iconOnly: !0,
+           className: Bx()({
+             PackAnimatedBadgeBelowOwned: "owned" === ux
+           })
+         }), "owned" === ux && (0, hx.jsx)("span", {
+           className: "StoreCharacterOwned",
+           title: dx("general:owned"),
+           "aria-label": dx("general:owned"),
+           children: (0, hx.jsx)(ox.c, {
+             name: "check"
+ ... (12 more added lines; see GitHub link above)
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L9839-L10009` → after: `L9361-L9395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9361-L9395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9361-L9395) · [Before (L9839-L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L9839-L10009)

```diff
-       const {
-         e: Wr,
-         idx: or
-       } = rr, mr = (0, ir.k)(rr.readInventory(), or), xr = (0, ir.o)(Wr); - 1 === or ? function(rr, Wr) {
-         const {
-           draggedInfoRef: or,
-           removeItem: mr,
-           removeDraggedInfoRef: xr,
-           close: Vr
-         } = rr;
-         if (or.current) {
-           const rr = Wr && or.current.amount || 1;
-           mr(or.current.idx, rr, !0) && (or.current.amount -= rr, or.current.amount <= 0 && xr())
-         } else Wr && Vr()
-       }(rr, xr) : or === yr ? function(rr, Wr) {
-         const {
- ... (155 more removed lines; see GitHub link above)
+       let {
+         tiles: Ex,
+         busy: Hx,
+         highlightItem: rx,
+         onOpen: vx,
+         onAct: Bx,
+         onNeedRecipient: ox,
+         livePack: fx,
+         setLivePack: cx
+       } = xx;
+       const [Tx] = (0, Kx.useState)(zc.h), px = (0, FT.c)();
+       return (0, hx.jsx)("div", {
+         className: "StoreCharacterGrid",
+         children: Ex.map((xx => (0, hx.jsx)(gT, {
+           tile: xx,
+           seasonPass: px,
+ ... (19 more added lines; see GitHub link above)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10012-L10013` → after: `L9412-L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9412-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9412-L9422) · [Before (L10012-L10013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10012-L10013)

```diff
-     function AX(rr, Wr, or) {
-       return Math.round((Wr + rr) * or) / or - Wr
+     function JT(xx) {
+       let {
+         title: Ex
+       } = xx;
+       return (0, hx.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, hx.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: Ex
+         })
+       })
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10018-L10036` → after: `L9426-L9440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9426-L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9426-L9440) · [Before (L10018-L10036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10018-L10036)

```diff
-       const Wr = window.devicePixelRatio || 1,
-         or = fX.get(rr);
-       if (or && or.pixelRatio === Wr && or.width === window.innerWidth && or.height === window.innerHeight) return or;
-       let mr = 0,
-         xr = 0;
-       const Vr = rr.offsetParent;
-       if (Vr) {
-         const rr = Vr.getBoundingClientRect();
-         mr = rr.left + Vr.clientLeft, xr = rr.top + Vr.clientTop
-       }
-       const Zr = {
-         left: mr,
-         top: xr,
-         pixelRatio: Wr,
-         width: window.innerWidth,
-         height: window.innerHeight,
- ... (3 more removed lines; see GitHub link above)
+       let {
+         mountAtOnce: Ex,
+         children: Hx
+       } = xx;
+       const rx = (0, Kx.useRef)(null),
+         [vx, Bx] = (0, Kx.useState)(Ex),
+         ox = (0, MT.c)();
+       return (0, Kx.useLayoutEffect)((() => {
+         const xx = rx.current;
+         xx && xx.getBoundingClientRect().top < xx.parentElement.getBoundingClientRect().bottom && Bx(!0)
+       }), []), vx || ox ? (0, hx.jsx)(hx.Fragment, {
+         children: Hx
+       }) : (0, hx.jsx)("div", {
+         ref: rx
+       })
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10039-L10045` → after: `L9443-L9452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9443-L9452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9443-L9452) · [Before (L10039-L10045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10039-L10045)

```diff
-     function OX(rr, Wr, or) {
-       const {
-         left: mr,
-         top: xr,
-         pixelRatio: Vr
-       } = wX(rr);
-       return `translate(${AX(Wr,mr,Vr)}px, ${AX(or,xr,Vr)}px)`
+     function mT(xx) {
+       const [Ex, Hx] = (0, Kx.useState)(null), [rx, vx] = (0, Kx.useState)(xx.hidden);
+       return rx !== xx.hidden && (vx(xx.hidden), xx.hidden || Hx(null)), (0, hx.jsx)(PT.Provider, {
+         value: xx.hidden,
+         children: (0, hx.jsx)(LT, {
+           ...xx,
+           livePack: Ex,
+           setLivePack: Hx
+         })
+       })
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10050-L10056` → after: `L9475-L9605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9475-L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9475-L9605) · [Before (L10050-L10056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10050-L10056)

```diff
-         halfRem: Wr
-       } = wX(rr);
-       return OX(rr, Wr, Wr)
-     }
- 
-     function hX(rr, Wr) {
-       return !!Wr && Wr.name === rr.name
+         t: ux
+       } = (0, fx.J)(), ax = Ex.packs.filter((xx => void 0 === (0, lc.d)(xx.pack) && !(0, lc.j)(xx.pack))), Rx = Ex.packs.filter((xx => void 0 !== (0, lc.d)(xx.pack))), tx = Ex.packs.filter((xx => (0, lc.j)(xx.pack))), {
+         featured: Ax,
+         rest: bx
+       } = kT ? function(xx, Ex) {
+         const Hx = new Map(xx.map((xx => [xx.pack, xx]))),
+           Kx = xx => xx.flatMap((xx => {
+             const Ex = Hx.get(xx);
+             return Ex ? [Ex] : []
+           })),
+           rx = Kx(IT),
+           vx = Ex ? rx.slice(0, rx.length - rx.length % 2) : rx,
+           Bx = new Set([...IT, ...lT]),
+           ox = xx.filter((xx => !Bx.has(xx.pack)));
+         return {
+           featured: vx,
+ ... (115 more added lines; see GitHub link above)
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10059-L10060` → after: `L9608-L9629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9608-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9608-L9629) · [Before (L10059-L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10059-L10060)

```diff
-     function cX() {
-       return Br.gameBridge.latest("inventory")
+     function WT(xx) {
+       let {
+         giftName: Ex,
+         onChooseRecipient: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, fx.J)();
+       return Ex ? (0, hx.jsxs)("span", {
+         className: "StoreDetailRecipient",
+         title: Kx("store:giftFor", {
+           name: Ex
+         }),
+         children: [mc.e, " ", Kx("store:giftFor", {
+           name: Ex
+         })]
+ ... (6 more added lines; see GitHub link above)
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10063-L10067` → after: `L9632-L9636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9632-L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9632-L9636) · [Before (L10063-L10067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10063-L10067)

```diff
-     function bX(rr, Wr, or) {
-       return Br.gameBridge.send("removeInventoryItem", {
-         slot: rr,
-         amount: Wr,
-         drop: or
+     function iT(xx) {
+       return (0, zx.e)(Date.now()) ? (0, hx.jsx)(NT, {
+         ...xx
+       }) : (0, hx.jsx)(zT, {
+         ...xx
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10072` → after: `L9641-L9691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9641-L9691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9641-L9691) · [Before (L10072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10072)

```diff
-       return (0, ir.j)(rr, Br.gameBridge.latest("itemInfo"), Br.gameBridge.latest("stationItems").enchantable)
+       let {
+         state: Ex,
+         wearer: Hx,
+         mode: Kx,
+         giftName: rx,
+         busy: vx,
+         highlight: Bx,
+         purchaseError: ox,
+         onBack: cx,
+         onChooseRecipient: Tx,
+         onAct: px
+       } = xx;
+       const {
+         t: Px
+       } = (0, fx.J)(), Zx = eE("gift" !== Kx);
+       return (0, hx.jsx)(hT, {
+ ... (35 more added lines; see GitHub link above)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10077-L10082` → after: `L9696-L9706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9696-L9706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9696-L9706) · [Before (L10077-L10082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10077-L10082)

```diff
-         show: Wr,
-         close: or,
-         canCraft: mr,
-         variation: Vr,
-         inventoryItemsMoveable: Zr,
-         setCraftFlyAnims: dr
+         state: Ex,
+         daysLeft: Hx,
+         wearer: rx,
+         mode: vx,
+         giftName: Bx,
+         busy: ox,
+         highlight: cx,
+         purchaseError: Tx,
+         onBack: px,
+         onChooseRecipient: Px,
+         onAct: Zx
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10084-L10311` → after: `L9708-L9742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9708-L9742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9708-L9742) · [Before (L10084-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10084-L10311)

```diff
-       (0, sr.j)("itemInfo");
-       const [Rr, gr] = (0, xr.useState)(null), [Xr, nr] = (0, xr.useState)(null), [Sr, Er] = (0, xr.useState)(!1), Nr = (0, xr.useRef)(null), Ur = (0, xr.useRef)(null), zr = (0, xr.useRef)(null), Dr = (0, xr.useRef)(null), [pr, Kr] = (0, xr.useReducer)((rr => rr + 1), 0), Lr = (0 … [truncated]
-         Wr && Kr()
-       }), [Wr, Kr]), lr = (0, xr.useCallback)((() => {
-         Ur.current = null, hr.current = null, Lr()
-       }), [Lr]), Qr = (0, xr.useCallback)(((rr, Wr) => {
-         dr((or => or.map((or => "ingredient" === or.kind ? or : or.EX === rr ? {
-           ...or,
-           EX: Wr,
-           to: (0, ir.h)(Wr)
-         } : or.EX === Wr ? {
-           ...or,
-           EX: rr,
-           to: (0, ir.h)(rr)
-         } : or))))
-       }), [dr]), Fr = (0, xr.useCallback)(((rr, Wr) => {
- ... (212 more removed lines; see GitHub link above)
+       const {
+         t: jx
+       } = (0, fx.J)(), Yx = Date.now(), Sx = "gift" !== vx, dx = Sx && "subscribed" === Ex, Gx = Sx && !dx && "pending" !== Ex && (0, ZE.subscriptionsSold)(), [ux, ax] = (0, Kx.useState)(!0);
+       return (0, hx.jsx)(hT, {
+         tierId: Wx.g.id,
+         wearer: rx,
+         onBack: px,
+         recipient: !Sx && (0, hx.jsx)(WT, {
+           giftName: Bx,
+           onChooseRecipient: Px
+         }),
+         cta: (0, hx.jsxs)(hx.Fragment, {
+           children: ["recharge" === Ex && Hx > 0 && (0, hx.jsx)("span", {
+             className: "StoreTileNote StoreDetailNote",
+             children: jT(jx, Hx)
+           }), Gx && (0, hx.jsx)(LE.d, {
+ ... (19 more added lines; see GitHub link above)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10313-L10336` → after: `L9744-L9795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9744-L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9744-L9795) · [Before (L10313-L10336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10313-L10336)

```diff
-     class eX {
-       constructor(rr) {
-         this.snapshot = [], this.newSlots = new Set, this.update(rr, !1)
-       }
-       update(rr, Wr) {
-         const or = rr.map((rr => {
-           var Wr;
-           return rr ? {
-             name: rr.name,
-             amount: null !== (Wr = rr.amount) && void 0 !== Wr ? Wr : 1
-           } : null
-         }));
-         or.forEach(((rr, or) => {
-           const mr = this.snapshot[or],
-             xr = (null === rr || void 0 === rr ? void 0 : rr.name) !== (null === mr || void 0 === mr ? void 0 : mr.name);
-           (!rr || xr || rr.amount < mr.amount) && this.newSlots.delete(or), Wr && rr && (xr || rr.amount > mr.amount) && this.newSlots.add(or)
- ... (8 more removed lines; see GitHub link above)
+     var CT = Hx(4526);
+     var sT = Hx(4300);
+ 
+     function xp(xx) {
+       let {
+         state: Ex,
+         view: Hx,
+         claiming: rx,
+         onOpen: vx
+       } = xx;
+       const {
+         t: ox
+       } = (0, fx.J)(), px = (0, Kx.useRef)(null), Px = "ready" === Hx.kind;
+       return (0, RT.b)(px, Px), (0, hx.jsxs)(WE.b, {
+         level: 3,
+         ref: px,
+ ... (36 more added lines; see GitHub link above)
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10338-L10346` → after: `L9797-L9799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9797-L9799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9797-L9799) · [Before (L10338-L10346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10338-L10346)

```diff
-     const IX = (rr, Wr, or) => ({
-       button: Wr,
-       shiftKey: or,
-       pageX: rr.clientX,
-       pageY: rr.clientY,
-       clientX: rr.clientX,
-       clientY: rr.clientY,
-       pointerType: "mouse"
-     });
+     var Ep = Hx(3058),
+       Hp = Hx(2722);
+     const Kp = Math.PI / 180;
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10349-L10364` → after: `L9802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9802) · [Before (L10349-L10364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10349-L10364)

```diff
-       const [Wr, or] = (0, xr.useState)(rr);
-       return rr && !Wr && or(!0), (0, xr.useEffect)((() => {
-         if (Wr) return;
-         let rr = !0;
-         const mr = () => {
-             rr && (rr = !1, or(!0))
-           },
-           xr = "function" === typeof window.requestIdleCallback,
-           Vr = xr ? window.requestIdleCallback(mr, {
-             timeout: 2e3
-           }) : void 0,
-           Zr = setTimeout(mr, xr ? 2e3 : 1e3);
-         return () => {
-           rr = !1, clearTimeout(Zr), void 0 !== Vr && window.cancelIdleCallback(Vr)
-         }
-       }), [Wr]), Wr
+       return xx / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10376-L10378` → after: `L9806-L9824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9806-L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9806-L9824) · [Before (L10376-L10378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10376-L10378)

```diff
-       const or = (rr - 32) / uX.e,
-         mr = Math.floor(Math.min(Wr, 420, or));
-       return mr >= 200 ? mr : 0
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
+       const Kx = (xx / (2 * Math.PI / Hx) % Hx + Hx) % Hx;
+       let rx = null,
+         vx = 1 / 0;
+       for (let Bx = 0; Bx < Hx; Bx++) {
+         if (!Ex[Bx]) continue;
+         const xx = Math.abs(Bx - Kx),
+           ox = Math.min(xx, Hx - xx);
+         ox < vx && (rx = Bx, vx = ox)
+       }
+       return rx
+     }
+ 
+     function Bp(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
+       const Kx = vp(xx, Ex, Hx);
+ ... (3 more added lines; see GitHub link above)
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10382` → after: `L9829-L9842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9829-L9842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9829-L9842) · [Before (L10382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10382)

```diff
-       return rr.some((rr => rr >>> 16 > 0))
+       if (0 === xx.width || 0 === xx.height) return !0;
+       const Ex = document.createElement("canvas");
+       Ex.width = op, Ex.height = op;
+       const Hx = Ex.getContext("2d", {
+         willReadFrequently: !0
+       });
+       if (!Hx) return !0;
+       Hx.drawImage(xx, 0, 0, op, op);
+       const {
+         data: Kx
+       } = Hx.getImageData(0, 0, op, op);
+       for (let rx = 3; rx < Kx.length; rx += 4)
+         if (Kx[rx] > 0) return !1;
+       return !0
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10386-L10389` → after: `L9846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9846) · [Before (L10386-L10389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10386-L10389)

```diff
-       var Wr, or;
-       const mr = null === rr || void 0 === rr || null === (Wr = rr.attributes) || void 0 === Wr || null === (or = Wr.customAttributes) || void 0 === or ? void 0 : or.enchantmentTier,
-         xr = "string" === typeof mr ? /^Tier ([1-5])$/.exec(mr) : null;
-       return null === xr ? 0 : Number(xr[1])
+       xx.width = 0, xx.height = 0
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10391-L10399` → after: `L9848-L9887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9848-L9887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9848-L9887) · [Before (L10391-L10399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10391-L10399)

```diff
-     new URLSearchParams(window.location.search);
-     const jX = {
-       wear: {},
-       armour: null,
-       fps: null
-     };
-     var rn = or(11460);
-     const Wn = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${BW.b}`,
-       mn = ".EffectInfosWrapper, .ChatIcons";
+ 
+     function Tp() {
+       return "hidden" === document.visibilityState
+     }
+     async function pp(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
+       for (;;) {
+         await (Tp() ? new Promise((xx => {
+           const Ex = () => {
+             Tp() || (document.removeEventListener("visibilitychange", Ex), xx())
+           };
+           document.addEventListener("visibilitychange", Ex)
+         })) : Promise.resolve());
+         const Hx = Math.min(Ex(), 1e3);
+         if (Hx <= 0) return null;
+         const Kx = await xx.captureFrame(Hx);
+ ... (24 more added lines; see GitHub link above)
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10403` → after: `L9891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9891) · [Before (L10403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10403)

```diff
-         show: Wr
+         cosmetics: Ex
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10405-L10412` → after: `L9893-L9964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9893-L9964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9893-L9964) · [Before (L10405-L10412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10405-L10412)

```diff
-       const or = (0, xr.useRef)(null),
-         mr = function(rr, Wr) {
-           const [or, mr] = (0, xr.useState)(0), Vr = (0, xr.useCallback)((rr => {
-             (0, Bd.flushSync)((() => {
-               mr(rr)
-             }))
-           }), []);
-           return (0, xr.useLayoutEffect)((() => {
+       return (0, hx.jsx)("div", {
+         className: "DailyDropRevealHead",
+         children: (0, hx.jsx)(Pp.b, {
+           cosmetics: Ex
+         })
+       })
+     }
+ 
+     function jp(xx) {
+       let {
+         worn: Ex,
+         nH: Hx,
+         wH: rx,
+         prompting: vx,
+         className: cx
+       } = xx;
+ ... (56 more added lines; see GitHub link above)
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10414-L10959` → after: `L9966-L10003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9966-L10003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L9966-L10003) · [Before (L10414-L10959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10414-L10959)

```diff
-             const or = null === (Wr = rr.current) || void 0 === Wr ? void 0 : Wr.parentElement,
-               mr = null === or || void 0 === or ? void 0 : or.querySelector(".InvenBody"),
-               xr = null === or || void 0 === or ? void 0 : or.closest(".EntireInventoryWrapper");
-             if (!or || !(mr instanceof HTMLElement) || !(xr instanceof HTMLElement)) return;
-             const Zr = matchMedia(rn.e),
-               dr = () => {
-                 if (Zr.matches) return void Vr(0);
-                 const rr = or.getBoundingClientRect().left,
-                   Wr = mr.getBoundingClientRect(),
-                   dr = xr.getBoundingClientRect().left + (parseFloat(getComputedStyle(xr).paddingLeft) || 0),
-                   Rr = yX(rr - dr, Wr.height);
-                 if (0 === Rr) return void Vr(0);
-                 const gr = Wr.bottom - .854 * Rr;
-                 let Xr = dr;
-                 for (const or of document.querySelectorAll(Wn)) {
-                   const mr = or.getBoundingClientRect();
- ... (530 more removed lines; see GitHub link above)
+             null !== Ex && Ex.pointerId === xx.pointerId && (Gx.current = Ex.startTurn - (xx.clientX - Ex.startX) * Kp, Rx(), ax.current || null === (Hx = px.current) || void 0 === Hx || Hx.turnCamera(Gx.current))
+           },
+           onPointerUp: Ax,
+           onPointerCancel: Ax
+         } : {};
+       return (0, hx.jsxs)("div", {
+         className: Bx()("DailyDropRevealFigures", {
+           DailyDropRevealFiguresTurnable: bx
+         }, cx),
+         children: [(0, hx.jsxs)("div", {
+           className: "DailyDropRevealFigure",
+           children: [(0, hx.jsxs)(WE.b, {
+             level: 2,
+             surface: "card",
+             className: "DailyDropRevealFigureArt",
+             ...Qx,
+ ... (22 more added lines; see GitHub link above)
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10961-L10982` → after: `L10005-L10011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10005-L10011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10005-L10011) · [Before (L10961-L10982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10961-L10982)

```diff
-               children: [(0, Xr.jsx)("div", {
-                 className: "InventoryFiller"
-               }), (0, Xr.jsx)(mg, {
-                 show: or,
-                 buttons: Nr
-               }), (0, Xr.jsxs)("div", {
-                 className: "InvenBody",
-                 children: [(0, Xr.jsx)(SX, {
-                   variation: dr,
-                   canCraft: br,
-                   show: or,
-                   creativeMounted: ar,
-                   specialItemRef: Mr,
-                   draggedInfo: vr.current,
-                   getSetHovering: gW,
-                   getPointerDownForIdx: VW,
- ... (6 more removed lines; see GitHub link above)
+               children: (0, hx.jsx)(Kx.Suspense, {
+                 fallback: null,
+                 children: (0, hx.jsx)(bT.d, {
+                   ref: px,
+                   onReady: () => {
+                     var xx, Hx;
+                     null === (xx = px.current) || void 0 === xx || xx.resetCamera(), null === (Hx = px.current) || void 0 === Hx || Hx.setAllCosmetics(Ex)
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L10984-L11011` → after: `L10013-L10035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10013-L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10013-L10035) · [Before (L10984-L11011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L10984-L11011)

```diff
-                   creativeScrollDiv: wr,
-                   creativeSearchVal: CW,
-                   setCreativeSearchVal: AW,
-                   creativeCategory: fW,
-                   setCreativeCategory: wW,
-                   onCraft: function(rr, Wr) {
-                     let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-                     if (oW(), (rr || or.length > 0) && Ar((Wr => {
-                         const mr = [...Wr],
-                           xr = Wr.filter((rr => "ingredient" === rr.kind)).length;
-                         for (const rr of or.slice(0, Math.max(0, 24 - xr))) mr.push({
-                           id: ZW(),
-                           ...rr,
-                           to: rr.to
-                         });
-                         return rr && mr.push({
- ... (12 more removed lines; see GitHub link above)
+                   onDrawn: () => {
+                     requestAnimationFrame((() => {
+                       !async function() {
+                         const xx = px.current;
+                         if (!xx) return;
+                         const Ex = xx.getDevTools();
+                         try {
+                           Ex && await tx(xx, Ex)
+                         } catch (vx) {
+                           console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", vx)
+                         } finally {
+                           ax.current = !1
+                         }
+                         if (px.current !== xx) return;
+                         Sx.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, yH.x)("daily_drop.before_head", "no_front_still"), Zx("head")), null === ux.current && (Gx.current = Bp(Gx.current, Sx.current)), … [truncated]
+                         const Kx = new Promise((xx => {
+ ... (7 more added lines; see GitHub link above)
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11040-L11042` → after: `L10049-L10063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10049-L10063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10049-L10063) · [Before (L11040-L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11040-L11042)

```diff
-     }));
-     var gn = or(1718);
-     const Xn = (0, xr.memo)((function(rr) {
+     }
+     const Yp = {
+         closed: "opening",
+         opening: "revealed",
+         revealed: "shrinking",
+         shrinking: "equip",
+         equip: "equip",
+         remind: "remind"
+       },
+       Sp = {
+         opening: 900,
+         shrinking: 700
+       };
+ 
+     function dp(xx) {
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11044-L11045` → after: `L10065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10065) · [Before (L11044-L11045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11044-L11045)

```diff
-         show: Wr,
-         onOpen: or,
+         drop: Ex,
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11048-L11063` → after: `L10068-L10131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10068-L10131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10068-L10131) · [Before (L11048-L11063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11048-L11063)

```diff
-       const Vr = (0, xr.useRef)(0),
-         Zr = () => (0, gn.k)() && !(0, gn.v)() && Vr.current <= 2;
-       Wr = Zr() && Wr;
-       const dr = () => {
-         Vr.current++, mr()
-       };
-       (0, Rr.e)("ctrlCrouchWithoutFullscreen", (() => {
-         Zr() && or()
-       })), (0, Rr.e)("displaymodeFullscreenChange", (rr => {
-         Wr && rr && dr()
-       }));
-       const gr = "crazygames" === jx.siteUsed;
-       return (0, Xr.jsx)(Mx.c, {
-         close: dr,
-         escDoesExit: !0,
-         show: Wr,
+       const {
+         t: rx
+       } = (0, fx.J)(), {
+         userContext: vx
+       } = (0, dx.c)(), {
+         state: cx,
+         view: px
+       } = (0, yH.E)(), [Px, Zx] = (0, Kx.useState)("closed"), [jx] = (0, Kx.useState)((() => ({
+         ...vx.getPlayerCosmetics()
+       }))), [Yx] = (0, Kx.useState)((() => (0, yH.l)(Ex, jx))), [Sx, Gx] = (0, Kx.useState)(!1), [ux, ax] = (0, Kx.useState)(!1), [Rx] = (0, Kx.useState)((() => null === cx ? Promise.resolve(null) : eH(cx))), [tx, Ax] = (0, Kx.useState)(null), bx = (0, VH.b)(), {
+         gameState: Qx
+       } = (0, Dx.j)(["gameState"]);
+       async function nx() {
+         const xx = await Rx;
+         bx.current && (null === xx ? (Hx(), async function(xx) {
+           let Ex = null;
+ ... (48 more added lines; see GitHub link above)
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11065-L11086` → after: `L10133-L10159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10133-L10159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10133-L10159) · [Before (L11065-L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11065-L11086)

```diff
-         globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
-         children: (0, Xr.jsxs)("div", {
-           className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
-           children: [(0, Xr.jsx)("div", {
-             className: "CantCtrlCrouchHeader",
-             children: "Go fullscreen to crouch with ctrl"
-           }), gr && (0, Xr.jsx)("div", {
-             className: "CantCtrlCrouchInstructions SmallTextLight",
-             children: "Press the crazygames full screen button"
-           }), (0, Xr.jsx)("div", {
-             className: "CantCtrlCrouchSubtext SmallTextLight",
-             children: "(Otherwise I can't stop CTRL+W closing the window!)"
-           }), (0, Xr.jsxs)("div", {
-             className: "CantCtrlCrouchButtonsContainer",
-             children: [!gr && (0, Xr.jsx)(Hx.n, {
-               className: "CantCtrlCrouchButtonWrapper",
- ... (6 more removed lines; see GitHub link above)
+         closeOnPressBackground: !1,
+         children: (0, hx.jsxs)(WE.b, {
+           level: 3,
+           size: "large",
+           surface: "panel",
+           className: Bx()("DailyDropReveal", {
+             DailyDropRevealOpening: "opening" === Px,
+             DailyDropRevealShrinking: "shrinking" === Px,
+             DailyDropRevealFiguresShown: "shrinking" === Px || "equip" === Px || "remind" === Px
+           }),
+           children: [(0, hx.jsxs)("div", {
+             className: "DailyDropRevealStage",
+             children: [(0, hx.jsx)(jp, {
+               className: "DailyDropRevealStageFigures",
+               worn: jx,
+               nH: Yx.nH,
+ ... (11 more added lines; see GitHub link above)
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11088-L11089` → after: `L10161-L10179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10161-L10179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10161-L10179) · [Before (L11088-L11089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11088-L11089)

```diff
-             }), (0, Xr.jsx)(Hx.T, {
-               className: "CantCtrlCrouchButtonWrapper",
+             })]
+           }), gx && (0, hx.jsxs)(hx.Fragment, {
+             children: [(0, hx.jsxs)("div", {
+               className: "DailyDropRevealCaption",
+               children: [(0, hx.jsx)("div", {
+                 className: "DailyDropRevealTitle SmallTextBold",
+                 children: qx ? Fx : rx("dailyDrop:name")
+               }), "closed" === Px && (0, hx.jsx)("div", {
+                 className: "DailyDropRevealHint SmallTextLight",
+                 children: rx("dailyDrop:tapToOpen")
+               }), "revealed" === Px && (0, hx.jsx)("div", {
+                 className: "DailyDropRevealHint SmallTextLight",
+                 children: rx("dailyDrop:tapToContinue")
+               })]
+             }), (0, hx.jsx)("button", {
+               type: "button",
+ ... (3 more added lines; see GitHub link above)
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11091-L11096` → after: `L10181-L10182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10181-L10182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10181-L10182) · [Before (L11091-L11096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11091-L11096)

```diff
-                 dr()
-               },
-               children: (0, Xr.jsx)("div", {
-                 className: "CantCtrlCrouchButton",
-                 children: "Nevermind"
-               })
+                 Zx(Yp[Px])
+               }
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11098-L11121` → after: `L10184-L10197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10184-L10197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10184-L10197) · [Before (L11098-L11121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11098-L11121)

```diff
-           })]
-         })
-       })
-     }));
-     var nn = or(5061),
-       Sn = or(5080),
-       En = or(5928);
- 
-     function Bn(rr, Wr) {
-       return (0, xo.i)(!0, rr, Wr) ? () => {
-         !async function(rr) {
-           await ro.b.refresh();
-           const {
-             data: Wr,
-             failed: or
-           } = ro.b.getState();
- ... (8 more removed lines; see GitHub link above)
+           }), "equip" === Px && (0, hx.jsxs)("div", {
+             className: "DailyDropRevealEquip",
+             children: [(0, hx.jsx)("div", {
+               className: "DailyDropRevealKind SmallTextLight",
+               children: Fx
+             }), (0, hx.jsx)("div", {
+               className: "DailyDropRevealQuestion SmallTextBold",
+               children: rx("dailyDrop:equipQuestion")
+             }), (0, hx.jsxs)("div", {
+               className: "DailyDropRevealButtons",
+               children: [(0, hx.jsx)(Tx.f, {
+                 className: "DailyDropRevealButton",
+                 disabled: Sx,
+                 touchPressOn: "pointerup",
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11123-L11131` → after: `L10199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10199) · [Before (L11123-L11131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11123-L11131)

```diff
-                   Wr(), (0, go.e)(or, rr, null)
-                 }
-               });
-               return (0, Xr.jsx)(gd.j, {
-                 title: xr ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
-                 textOpts: {
-                   title: {
-                     playerName: rr
-                   }
+                   (0, yH.x)("daily_drop.not_now", Ex), nx()
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11133-L11255` → after: `L10201-L10206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10201-L10206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10201-L10206) · [Before (L11133-L11255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11133-L11255)

```diff
-                 secondary: xr ? or("ignore") : void 0,
-                 confirm: or("block"),
-                 cancel: {
-                   text: "socialBar:notNow",
-                   onClick: Wr
-                 },
-                 destructive: !0
-               })
-             },
-             disableExitButton: !0,
-             unlockPointerKey: "exclusionAfterReport"
-           })
-         }(rr)
-       } : null
-     }
-     or(5077);
- ... (107 more removed lines; see GitHub link above)
+                 children: rx("dailyDrop:notNow")
+               }), (0, hx.jsx)(Tx.f, {
+                 className: "DailyDropRevealButton",
+                 loading: Sx,
+                 padDefaultFocus: !0,
+                 touchPressOn: "pointerup",
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11257` → after: `L10208-L10216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10208-L10216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10208-L10216) · [Before (L11257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11257)

```diff
-                   window.open(Un.b, "_blank", "noreferrer")
+                   !async function() {
+                     (0, yH.x)("daily_drop.equip", Ex), Gx(!0), ax(!1);
+                     try {
+                       await (0, yH.i)(vx, Yx.nH, Yx.wH)
+                     } catch (xx) {
+                       return console.error("Failed to equip the Lucky Skin Block's piece", xx), Gx(!1), void ax(!0)
+                     }
+                     await nx()
+                   }()
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11259-L11263` → after: `L10218-L10229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10218-L10229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10218-L10229) · [Before (L11259-L11263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11259-L11263)

```diff
-                 padMouseOnly: !0
-               } : void 0,
-               cancel: {
-                 text: null === zr ? "general:cancel" : "general:ok",
-                 onClick: Zr
+                 children: rx("dailyDrop:equip")
+               })]
+             }), ux && (0, hx.jsx)("div", {
+               className: "DailyDropRevealError SmallTextBold",
+               children: rx("dailyDrop:equipFailed")
+             }), !(0, Dx.g)(Qx) && (0, hx.jsxs)(Hp.b, {
+               disabled: Sx,
+               onClick: () => {
+                 var xx;
+                 (0, yH.x)("daily_drop.customise", Ex), xx = Yx.nH, rK.l.ap(tB, xx), Dx.d.set({
+                   openEverythingMenuName: rH.l.CUSTOMISATION
+                 }), Hx()
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11265-L11282` → after: `L10231-L10233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10231-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10231-L10233) · [Before (L11265-L11282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11265-L11282)

```diff
-               padStartsOn: "cancel",
-               children: [null !== zr && (0, Xr.jsx)(zn.e, {
-                 children: dr(Dn[zr])
-               }), null === zr && (0, Xr.jsxs)("div", {
-                 className: "ReportKeyRow",
-                 children: [(0, Xr.jsx)("div", {
-                   className: "ReportKeyInner",
-                   children: null !== Ur && void 0 !== Ur ? Ur : dr("report:loadingReportKey")
-                 }), (0, Xr.jsx)(Hx.e, {
-                   className: "ReportKeyCopyButton",
-                   onClick: () => {
-                     navigator.clipboard.writeText(Ur).catch((rr => {
-                       console.error("Failed to copy report key:", rr)
-                     })), Er(Date.now())
-                   },
-                   disabled: Date.now() - Sr < 1e3 || !Ur,
- ... (2 more removed lines; see GitHub link above)
+               children: [rx("dailyDrop:customise"), " ", (0, hx.jsx)(ox.c, {
+                 name: "arrow-right",
+                 className: "DailyDropRevealCustomiseArrow"
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11284-L11437` → after: `L10235-L10240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10235-L10240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10235-L10240) · [Before (L11284-L11437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11284-L11437)

```diff
-             })
-           })
-         })
-       })),
-       Kn = {
-         "game:sandbox": {
-           "customLobbyBlock:classicLobbySpawn": {
-             blocks: ["Spawn Block (White)"],
-             tooltip: "customLobbyBlock:classicLobbySpawnDescription"
-           }
-         },
-         "game:bedwars": {
-           "customLobbyBlock:bedwarsBeds": {
-             blocks: ["Red Bed", "Blue Bed", "Lime Bed", "Yellow Bed", "Cyan Bed", "White Bed", "Pink Bed", "Gray Bed"],
-             tooltip: "customLobbyBlock:bedwarsBedsDescription"
-           },
- ... (138 more removed lines; see GitHub link above)
+             }), Xx && (0, hx.jsxs)("div", {
+               className: "DailyDropRevealProgress SmallTextLight",
+               children: [Xx, "waiting" === (null === px || void 0 === px ? void 0 : px.kind) && ` \xb7 ${rx("dailyDrop:nextInInline",{count:px.hours})}`]
+             })]
+           }), "remind" === Px && (0, hx.jsxs)("div", {
+             className: "DailyDropRevealEquip",
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11439-L11447` → after: `L10242-L10264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10242-L10264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10242-L10264) · [Before (L11439-L11447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11439-L11447)

```diff
-               className: "CustomLobbyBlockName",
-               children: (0, Xr.jsx)(gr.d, {
-                 text: Vr
-               })
-             }), Zr && (0, Xr.jsx)("div", {
-               className: "CustomLobbyBlockDescription",
-               children: (0, Xr.jsx)(gr.d, {
-                 text: Zr
-               })
+               className: "DailyDropRevealQuestion SmallTextBold",
+               children: rx("dailyDrop:remindTitle")
+             }), (0, hx.jsx)("div", {
+               className: "DailyDropRevealKind SmallTextLight",
+               children: rx("dailyDrop:remindSubtitle")
+             }), (0, hx.jsxs)("div", {
+               className: "DailyDropRevealButtons",
+               children: [(0, hx.jsx)(Tx.f, {
+                 className: "DailyDropRevealButton",
+                 padDefaultFocus: !0,
+                 touchPressOn: "pointerup",
+                 onClick: () => {
+                   wx(!1)
+                 },
+                 children: rx("dailyDrop:remindNo")
+               }), (0, hx.jsx)(Tx.m, {
+ ... (7 more added lines; see GitHub link above)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11449-L11460` → after: `L10266-L10269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10266-L10269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10266-L10269) · [Before (L11449-L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11449-L11460)

```diff
-           }),
-           children: (0, Xr.jsx)("div", {
-             className: "CustomLobbyBlockButton",
-             onClick: () => mr(or),
-             children: (0, Xr.jsx)(cr.b, {
-               itemName: or,
-               amount: 1
-             })
-           })
-         }, or)
-       }));
-     var Fn = or(3665);
+           })]
+         })
+       })
+     }
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11463-L11472` → after: `L10272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10272) · [Before (L11463-L11472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11463-L11472)

```diff
-       const rr = (0, sr.j)("itemInfo");
-       return (0, xr.useMemo)((() => function(rr) {
-         return {
-           getDefaultItemStat(Wr, or) {
-             var mr;
-             const xr = rr[Wr];
-             return "description" === or ? null === xr || void 0 === xr ? void 0 : xr.description : null !== (mr = null === xr || void 0 === xr ? void 0 : xr.displayName) && void 0 !== mr ? mr : Wr
-           }
-         }
-       }(rr)), [rr])
+       return (0, cE.e)(fE.F, null !== pv.appBridge.appHello && null === (0, ZE.appHelloStore)())
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11474-L11481` → after: `L10274-L10288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10274-L10288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10274-L10288) · [Before (L11474-L11481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11474-L11481)

```diff
-     const Cn = (0, xr.memo)((function(rr) {
-         var Wr, or, mr, Vr, dr, gr, nr, Sr, Er, Br, Nr, Ur, zr, Dr, pr, Kr, Lr, lr, Fr, ar, Cr, Ar, fr;
-         let {
-           togglePointerLock: wr,
-           show: Or,
-           onOpen: kr,
-           onClose: hr
-         } = rr;
+ 
+     function ap() {
+       const {
+         t: xx
+       } = (0, fx.J)();
+       return Gp() ? (0, hx.jsx)("div", {
+         className: "StoreAppUpdateLine SmallTextLight",
+         children: xx("dailyDrop:updateAppToBuy")
+       }) : null
+     }
+ 
+     function Rp(xx, Ex) {
+       const {
+         t: Hx
+       } = (0, fx.J)(), rx = function(xx, Ex) {
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11483-L11484` → after: `L10290-L10292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10290-L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10290-L10292) · [Before (L11483-L11484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11483-L11484)

```diff
-           t: br
-         } = (0, Qr.v)(), er = an(), Ir = (0, xr.useRef)(null), Mr = (0, xr.useRef)(Fn.b.MobHungerLevel.Hungry), Jr = (0, xr.useRef)(null), qr = (0, vr.d)(), Hr = (0, xr.useRef)(null), ur = (0, xr.useRef)(null), Tr = Ir.current;
+           state: Hx,
+           view: rx
+         } = (0, yH.E)(), [vx, Bx] = (0, Kx.useState)(!1), [ox, fx] = (0, Kx.useState)(!1), [cx, Tx] = (0, Kx.useState)(null), px = (0, Kx.useRef)(null), hx = (0, Kx.useRef)(!1), Px = Ex && "ready" === (null === rx || void 0 === rx ? void 0 : rx.kind);
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11486-L11504` → after: `L10294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10294) · [Before (L11486-L11504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11486-L11504)

```diff
-           if (!Or) return;
-           const rr = qX.j.openPet(Hr.current);
-           return ur.current = rr, () => {
-             rr.close(), ur.current = null
-           }
-         }), [Or]), (0, xr.useEffect)((() => {
-           Or && Tr && ur.current.show(function(rr) {
-             var Wr;
-             let {
-               mobType: or,
-               mobSettings: mr
-             } = rr;
-             return {
-               mobType: or,
-               variation: null !== (Wr = mr.variation) && void 0 !== Wr ? Wr : "default",
-               metaInfo: mr.metaInfo,
- ... (3 more removed lines; see GitHub link above)
+           xx ? Px && !hx.current && (hx.current = !0, (0, yH.x)("daily_drop.shown", "tile")) : hx.current = !1
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11506-L11516` → after: `L10296-L10333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10296-L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10296-L10333) · [Before (L11506-L11516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11506-L11516)

```diff
-           const rr = () => {
-             var rr;
-             const Wr = Fn.b.getMobHungerLevel(null === (rr = Ir.current) || void 0 === rr ? void 0 : rr.mobSettings.petInfo.lastFedAt);
-             if (Wr !== Mr.current && (Mr.current = Wr, qr()), Jr.current) {
-               var or;
-               const rr = Date.now(),
-                 Wr = Fn.b.getNextStateAt(null === (or = Ir.current) || void 0 === or ? void 0 : or.mobSettings.petInfo.lastFedAt);
-               let mr = Math.floor((Wr - rr) / 1e3),
-                 xr = "";
-               if (mr > 3600) {
-                 xr += Math.floor(mr / 60 / 60).toString().padStart(2, "0"), xr += ":", mr %= 3600
+           xx || (Sx(), fx(!1))
+         }), [xx]);
+         const Zx = xx && null === cx && !(0, yH.v)(rx);
+         (0, Kx.useEffect)((() => {
+           Zx && Dx.d.set({
+             openEverythingMenuName: rH.l.CUSTOMISATION
+           })
+         }), [Zx]);
+         const jx = (0, Kx.useRef)(!1),
+           Yx = (0, Kx.useRef)(xx);
+ 
+         function Sx() {
+           null !== px.current && (px.current = null, Tx(null))
+         }
+         return Yx.current = xx, {
+           state: Hx,
+ ... (22 more added lines; see GitHub link above)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11521-L11525` → after: `L10336-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10336-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10336-L10420) · [Before (L11521-L11525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11521-L11525)

```diff
-           };
-           rr();
-           const Wr = setInterval(rr, 250);
-           return () => {
-             clearInterval(Wr)
+           },
+           closeReveal: Sx
+         }
+       }(xx, Ex);
+       return {
+         shown: (0, yH.v)(rx.view) || null !== rx.reveal,
+         tile: rx.state && rx.view && (0, hx.jsx)(xp, {
+           state: rx.state,
+           view: rx.view,
+           claiming: rx.claiming,
+           onOpen: rx.open
+         }),
+         claimFailed: rx.claimFailed && (0, hx.jsx)("div", {
+           className: "StoreNotice StoreNoticeError",
+           children: Hx("dailyDrop:claimFailed")
+         }),
+ ... (69 more added lines; see GitHub link above)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11527-L11955` → after: `L10422-L10426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10422-L10426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10422-L10426) · [Before (L11527-L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11527-L11955)

```diff
-         }), [Tr, qr]), (0, Rr.e)("showPetUi", (rr => {
-           let {
-             mobType: Wr,
-             mobSettings: or
-           } = rr;
-           Ir.current = {
-             mobType: Wr,
-             mobSettings: or
-           }, Or || kr()
-         }));
-         const Yr = null === (Wr = Ir.current) || void 0 === Wr ? void 0 : Wr.mobSettings.health,
-           sr = null === (or = Ir.current) || void 0 === or ? void 0 : or.mobSettings.maxHealth,
-           yr = Fn.b.getFriendshipLevelInfo(null !== (mr = null === (Vr = Ir.current) || void 0 === Vr ? void 0 : Vr.mobSettings.petInfo.friendshipPoints) && void 0 !== mr ? mr : 0);
-         return (0, Xr.jsx)(Mx.c, {
-           className: "PetUIOuter",
-           close: hr,
- ... (413 more removed lines; see GitHub link above)
+         }), (0, hx.jsx)(bp.e, {
+           notice: cx,
+           className: "SmallTextBold NewPlayerDealNotice",
+           boxed: !0
+         })]
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11958-L11966` → after: `L10429-L10431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10429-L10431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10429-L10431) · [Before (L11958-L11966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11958-L11966)

```diff
-     var Gn = or(40653),
-       tn = or(40676);
- 
-     function en(rr) {
-       const Wr = rr.split("/"),
-         or = [];
-       for (let mr = 1; mr < Wr.length; mr++) or.push(Wr.slice(0, mr).join("/"));
-       return or
-     }
+     Hx(37583);
+     var Dp = Hx(3992),
+       Fp = Hx(4316);
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11975-L11990` → after: `L10435-L10436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10435-L10436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10435-L10436) · [Before (L11975-L11990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11975-L11990)

```diff
-         files: or,
-         activePath: mr,
-         canEdit: Vr,
-         directoryLinked: Zr,
-         pluginNames: dr,
-         activePluginName: Rr,
-         activePluginFile: gr,
-         onSelect: nr,
-         onSelectPlugin: Sr,
-         onCreate: Er,
-         onRename: Br,
-         onRenameFolder: Nr,
-         onDelete: Ur,
-         onToggleDirectorySync: zr,
-         schematics: Dr,
-         onManageSchematic: pr
+         wallet: Ex,
+         close: Hx
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L11994-L12129` → after: `L10440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10440) · [Before (L11994-L12129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L11994-L12129)

```diff
-       } = (0, Qr.v)(), Lr = null !== (Wr = (0, hn.c)(or)) && void 0 !== Wr ? Wr : MX.f, lr = Object.keys(or), [Fr, ar] = (0, xr.useState)((() => new Set)), Cr = function(rr, Wr, or) {
-         const mr = {
-           folders: new Map,
-           files: []
-         };
-         for (const Zr of rr) {
-           if (Zr === Wr) continue;
-           let rr = mr;
-           for (const Wr of en(Zr)) {
-             let or = rr.folders.get(Wr);
-             or || (or = {
-               folders: new Map,
-               files: []
-             }, rr.folders.set(Wr, or)), rr = or
-           }
-           rr.files.push(Zr)
- ... (120 more removed lines; see GitHub link above)
+       } = (0, fx.J)();
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12131` → after: `L10442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10442) · [Before (L12131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12131)

```diff
-         className: "CodeEditorFileTree",
+         className: "NewPlayerDealGiftNotice",
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12133` → after: `L10444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10444) · [Before (L12133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12133)

```diff
-           className: "FileTreeHeader",
+           className: "NewPlayerDealGiftNoticeRows",
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12135-L12228` → after: `L10446-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10446-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10446-L10452) · [Before (L12135-L12228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12135-L12228)

```diff
-             children: "Files"
-           }), Vr && !Ar && (0, Xr.jsx)(Hx.v, {
-             className: "FileTreeHeaderButton",
-             onClick: () => {
-               wr()
-             },
-             children: (0, Xr.jsx)(tr.e, {
-               name: "plus"
-             })
-           })]
-         }), (0, Xr.jsxs)("div", {
-           className: "FileTreeList",
-           children: [Cr.map((rr => {
-             const Wr = rr.path;
-             if ("folder" === rr.kind) return (0, Xr.jsx)(Hn, {
-               path: Wr,
- ... (78 more removed lines; see GitHub link above)
+             children: Kx("newPlayerDeal:giftable")
+           }), (0, hx.jsx)(Dp.c, {
+             amount: (0, HE.getGiftableBalance)(Ex)
+           }), (0, hx.jsx)("span", {
+             children: Kx("newPlayerDeal:ungiftable")
+           }), (0, hx.jsx)(Dp.c, {
+             amount: Ex.ungiftable
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12231-L12304` → after: `L10455-L10458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10455-L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10455-L10458) · [Before (L12231-L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12231-L12304)

```diff
-           className: "FileTreeFooter",
-           children: (0, Xr.jsx)(Hx.e, {
-             className: "FileTreeFooterButton",
-             onClick: zr,
-             children: Kr(Zr ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
-           })
-         })]
-       })
-     }));
- 
-     function Jn(rr) {
-       return rr > 0 ? {
-         className: "Indented",
-         style: {
-           "--tree-depth": rr
-         }
- ... (58 more removed lines; see GitHub link above)
+           className: "NewPlayerDealGiftNoticeWhy",
+           children: Kx("newPlayerDeal:ungiftableWhy")
+         }), (0, hx.jsx)(Tx.m, {
+           className: "NewPlayerDealGiftNoticeOk",
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12306-L12315` → after: `L10460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10460) · [Before (L12306-L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12306-L12315)

```diff
-           children: [(0, Xr.jsx)(tr.e, {
-             className: "FileTreeFolderCaret",
-             name: xr ? "caret-right" : "caret-down"
-           }), (0, Xr.jsx)(tr.e, {
-             className: "FileTreeFolderIcon",
-             name: xr ? "folder" : "folder-open"
-           }), or]
-         }), (0, Xr.jsx)(un, {
-           path: Wr,
-           actions: Sr
+           children: Kx("general:ok")
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12321-L12339` → after: `L10466-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10466-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10466-L10472) · [Before (L12321-L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12321-L12339)

```diff
-       let {
-         path: Wr,
-         actions: or
-       } = rr;
-       const mr = (0, xr.useRef)(null);
-       return 0 === or.length ? null : (0, Xr.jsxs)("div", {
-         ref: mr,
-         className: "FileTreeItemActions",
-         children: [(0, Xr.jsx)("button", {
-           type: "button",
-           className: "FileTreeActionMenuButton",
-           "aria-label": `Actions for ${Wr}`,
-           children: (0, Xr.jsx)(tr.e, {
-             name: "ellipsis"
-           })
-         }), (0, Xr.jsx)(oo.d, {
- ... (3 more removed lines; see GitHub link above)
+       EE.NotificationProvider.showCustomPopup({
+         body: Ex => (0, hx.jsx)(Xp, {
+           wallet: xx,
+           close: Ex
+         }),
+         middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
+         disableExitButton: !0
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12342-L12343` → after: `L10475-L10484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10475-L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10475-L10484) · [Before (L12342-L12343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12342-L12343)

```diff
- 
-     function Tn(rr) {
+     const gp = {
+         kind: "board"
+       },
+       Vp = {
+         display: "none"
+       };
+     let Ip = !1;
+     (0, kE.D)(XE.prefetchBillingOfferings);
+     const lp = (0, Kx.memo)((function(xx) {
+       var Ex;
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12345-L12354` → after: `L10486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10486) · [Before (L12345-L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12345-L12354)

```diff
-         path: Wr,
-         label: or = Wr,
-         depth: mr = 0,
-         isActive: xr,
-         canRename: Vr,
-         onSelect: dr,
-         onRename: Rr,
-         onDelete: gr,
-         canDelete: nr,
-         nested: Sr
+         show: rx
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12397-L12441` → after: `L10489-L10548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10489-L10548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10489-L10548) · [Before (L12397-L12441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12397-L12441)

```diff
-         collectImportedWorldCodePluginNames: mr
-       } = await Promise.all([or.e(327), or.e(328)]).then((() => or(53611)));
-       return (0, Gn.d)(mr(rr))
-     }
-     var sn = or(40681);
- 
-     function yn(rr, Wr) {
-       const or = Object.keys(rr),
-         mr = Object.keys(Wr);
-       if (or.length !== mr.length) return !1;
-       for (const xr of or)
-         if (!(xr in Wr) || rr[xr] !== Wr[xr]) return !1;
-       return !0
-     }
- 
-     function Pn(rr, Wr) {
- ... (29 more removed lines; see GitHub link above)
+         t: vx
+       } = (0, fx.J)(), {
+         userContext: ox
+       } = (0, dx.c)(), cx = (0, ZE.usePurchasesAllowed)(), Tx = ox !== Vx.NULL_USER_CONTEXT, px = (0, Lc.h)(ox, rx), [Px, Zx] = (0, ax.d)(), {
+         page: jx,
+         urlMode: Yx,
+         goTo: Sx
+       } = (0, Oc.f)(), Gx = function(xx) {
+         return "superRank" === xx.kind ? "superRank" : "pack" === xx.kind ? xx.pack : null
+       }(jx), {
+         openEverythingMenuName: ux,
+         gameState: Rx
+       } = (0, Dx.j)(["openEverythingMenuName", "gameState"]), tx = null !== ux, Ax = "landingPage" === Rx;
+       ! function(xx, Ex) {
+         const [rx] = (0, Kx.useState)(zc.h), [vx, Bx] = (0, Kx.useState)(!1);
+         rx && Ex && !vx && Bx(!0);
+ ... (44 more added lines; see GitHub link above)
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12443-L12487` → after: `L10550-L10566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10550-L10566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10550-L10566) · [Before (L12443-L12487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12443-L12487)

```diff
-     function rS(rr, Wr) {
-       const or = (0, hn.c)(Wr),
-         mr = MX.f in Wr && MX.h in Wr;
-       return rr.filter((rr => !(0, hn.h)(rr) || (!!mr || or !== rr)))
-     }
-     async function WS(rr, Wr, mr) {
-       const xr = rr.getLobbyFiles(),
-         Vr = (0, MR.m)(mr, (0, hn.q)(xr, Wr)),
-         Zr = await rr.ensureJoined(Wr),
-         dr = (0, kn.z)(Zr.docKey);
-       if (Zr.doc === Vr) return;
-       for (let or = 0; or < 100; or++) {
-         const or = rr.getCollabSnapshot();
-         if (or && (0, kn.z)(or.docKey) === dr && rr.getActivePath() === Wr) {
-           if (rr.replaceActiveDoc(dr, Vr)) return;
-           await (0, gW.L)(40)
- ... (29 more removed lines; see GitHub link above)
+       function sx() {
+         Qx((xx => xx + 1))
+       }(0, Kx.useEffect)((() => {
+         if (rx) {
+           if (Ip = !0, (0, kE.q)(), Nx && Nx.seq !== Cx.current) {
+             var xx;
+             Cx.current = Nx.seq, "loginResume" !== Nx.source && (0, kE.J)();
+             const Ex = (0, kE.e)(Nx);
+             Yx || Sx(Ex), lx(null !== (xx = Nx.highlight) && void 0 !== xx ? xx : null);
+             const Hx = "newPlayerDeal" === Nx.source || "loginResume" === Nx.source && void 0 !== Nx.highlight && (0, Ap.d)(ox).includes(Nx.highlight);
+             kx((xx => Hx ? xx + 1 : 0)), Xx(null), "gift" === Nx.mode && Nx.giftRecipientName ? px.choose(Nx.giftRecipientName, "prefilled") : px.clear(), "gift" !== Nx.mode || Nx.giftRecipientName || sx()
+           }
+         } else kx(0)
+       }), [rx, Nx]), (0, kE.L)(rx, Nx, (xx => {
+         (0, zE.reportAnalyticsClick)({
+           id: "store.open",
+ ... (1 more added lines; see GitHub link above)
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12489-L12527` → after: `L10568-L10577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10568-L10577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10568-L10577) · [Before (L12489-L12527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12489-L12527)

```diff
-       }(Rr, Xr, Xr.doc, Vr)
-     }
-     class oS {
-       constructor(rr) {
-         this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, t … [truncated]
-       }
-       async writeLobbyFiles(rr) {
-         const Wr = {
-             ...this.bridge.getLobbyFiles()
-           },
-           or = {
-             ...Wr
-           };
-         for (const {
-             path: Vr,
-             text: Zr
- ... (23 more removed lines; see GitHub link above)
+       }));
+       const xE = (0, Ap.T)(),
+         EE = null !== Ix && null === xE && null === (0, Ap.g)((0, Ap.c)(ox)) && (0, Ap.d)(ox).includes(Ix);
+       (0, Kx.useEffect)((() => {
+         if (!Ix) return;
+         const xx = setTimeout((() => {
+           lx(null)
+         }), EE ? 15e3 : 4e3);
+         return () => {
+           clearTimeout(xx)
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12529-L12594` → after: `L10579-L10592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10579-L10592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10579-L10592) · [Before (L12529-L12594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12529-L12594)

```diff
-         return !0
-       }
-       isLinked() {
-         return this.linked
-       }
-       async linkFolder() {
-         if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
-         const rr = await (0, sn.t)(this.bridge.getStorageKey());
-         return !!rr && (this.handle = rr, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(rr), !0)
-       }
-       async unlinkFolder() {
-         const rr = this.bridge.getStorageKey();
-         this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, sn.b)(rr), this.bridge.onUnlinked()
-       }
-       async tryRestoreHandle() {
-         const rr = this.bridge.getStorageKey(),
- ... (50 more removed lines; see GitHub link above)
+       }), [Ix, EE]), (0, Kx.useLayoutEffect)((() => {
+         if (!rx) return Ox.current = null, void(Wx.current = null);
+         var xx, Ex;
+         if (Gx) return Ox.current = Gx, void(null === (xx = Jx.current) || void 0 === xx || null === (Ex = xx.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === Ex || Ex.focus());
+         const Hx = Mx.current;
+         if (Hx && Ox.current) {
+           const xx = Wx.current;
+           null !== xx && (Hx.scrollTop = xx);
+           const Ex = Hx.querySelector(`[data-store-item="${Ox.current}"]`);
+           if (Ex) {
+             const Kx = Ex.getBoundingClientRect(),
+               rx = Hx.getBoundingClientRect();
+             Ex.focus({
+               preventScroll: null !== xx && Kx.bottom > rx.top && Kx.top < rx.bottom
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12597-L12600` → after: `L10595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10595) · [Before (L12597-L12600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12597-L12600)

```diff
-         } catch (Wr) {
-           console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", Wr), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-         } finally {
-           this.flushingDocText = !1, this.applying = !1, this.settleAfterApplying()
+           Ox.current = null
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L12602-L12615` → after: `L10597-L10605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR10597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L10597-L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/138.js#L10597-L10605) · [Before (L12602-L12615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/138.js#L12602-L12615)

```diff
-       }
-       settleAfterApplying() {
-         this.flushDocTextToDisk(), this.recheckDiskFiles()
-       }
-       async recheckDiskFiles() {
-         if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
-           this.recheckingDisk = !0;
-           try {
-             await this.onDiskFilesChanged(await (0, sn.x)(this.handle))
-           } catch (rr) {
-             console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", rr)
-           } finally {
-             this.recheckingDisk = !1
-           }
+       }), [Gx, rx]), (0, Kx.useEffect)((() => {
+         Xx(null)
+       }), [px.query, Gx]), (0, Kx.useEffect)((() => {
+         if (!qx) return;
+         const xx = setTimeout((() => {
+           gx(null)
+         }), 8e3);
+         return () => {
+           clearTimeout(xx)
```
