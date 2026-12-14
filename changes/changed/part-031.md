# Changed — Bundle Modifications Report (Part 031 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `31 / 98` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 27. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11301-L11328` → after: `L2331-L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L2331-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L2331-L2363) · [Before (L11301-L11328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11301-L11328)

```diff
-               m: function(xx, Hx) {
-                 (0, Bx.$Tr)(xx, Ex, Hx)
-               },
-               p: Bx.ZTd,
-               d: function(xx) {
-                 xx && (0, Bx.ogt)(Ex)
-               }
-             }
-           }
- 
-           function Xv(xx) {
-             var Ex, Hx, Kx, rx, vx, ox = xx[20] + "",
-               fx = xx[5](xx[21]) + "";
-             return {
-               c: function() {
-                 Ex = (0, Bx.bGB)("div"), Hx = (0, Bx.fLW)(ox), Kx = (0, Bx.DhX)(), rx = (0, Bx.bGB)("div"), vx = (0, Bx.fLW)(fx), (0, Bx.Ljt)(Ex, "class", "vc-table-col"), (0, Bx.Ljt)(rx, "class", "vc-table-col vc-table-col-2")
- ... (12 more removed lines; see GitHub link above)
+               Tp = () => {
+                 const op = KZ(pp);
+                 null !== op && (hZ = !0, Zp(), (0, Ep.reportAnalyticsClick)({
+                   id: "settings.unknown_tab_seen",
+                   value: gT(window.location.hostname, oT(op))
+                 }))
+               };
+             return gp = setTimeout((() => {
+               gp = null, Tp(), hZ || (op = new MutationObserver(Tp), op.observe(pp, {
+                 childList: !0,
+                 subtree: !0
+               }))
+             }), 2e3), Zp
+           }(sp.current)
+         }), [op]), (0, Zp.useEffect)((() => {
+           null !== Dp && (rp(Dp), rT.set(ip, Dp), zp.b.set({
+ ... (17 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11330-L11344` → after: `L2365-L2392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L2365-L2392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L2365-L2392) · [Before (L11330-L11344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11330-L11344)

```diff
-           function qv(xx) {
-             var Ex, Hx, Kx, rx, vx, ox, fx;
-             return {
-               c: function() {
-                 Ex = (0, Bx.bGB)("div"), Hx = (0, Bx.bGB)("textarea"), Kx = (0, Bx.DhX)(), rx = (0, Bx.bGB)("div"), vx = (0, Bx.bGB)("textarea"), (0, Bx.Ljt)(Hx, "class", "vc-table-input"), (0, Bx.Ljt)(Ex, "class", "vc-table-col"), (0, Bx.Ljt)(vx, "class", "vc-table-input"), (0,  … [truncated]
-               },
-               m: function(cx, Tx) {
-                 (0, Bx.$Tr)(cx, Ex, Tx), (0, Bx.R3I)(Ex, Hx), (0, Bx.BmG)(Hx, xx[2]), (0, Bx.$Tr)(cx, Kx, Tx), (0, Bx.$Tr)(cx, rx, Tx), (0, Bx.R3I)(rx, vx), (0, Bx.BmG)(vx, xx[3]), ox || (fx = [(0, Bx.oLt)(Hx, "input", xx[11]), (0, Bx.oLt)(vx, "input", xx[12])], ox = !0)
-               },
-               p: function(xx, Ex) {
-                 4 & Ex && (0, Bx.BmG)(Hx, xx[2]), 8 & Ex && (0, Bx.BmG)(vx, xx[3])
-               },
-               d: function(xx) {
-                 xx && (0, Bx.ogt)(Ex), xx && (0, Bx.ogt)(Kx), xx && (0, Bx.ogt)(rx), ox = !1, (0, Bx.j7q)(fx)
-               }
+         function np() {
+           To.b.close()
+         }
+         return (0, Zp.useEffect)((() => {
+           gp((() => Mp))
+         }), [Mp, gp]), (0, Rp.jsxs)("div", {
+           className: "LegacySettingsMenu Menu",
+           style: op ? {} : {
+             display: "none"
+           },
+           children: [(0, Rp.jsx)(ao, {
+             columnRef: sp,
+             shown: op,
+             items: Lp.map((pp => {
+               const op = uZ[pp].icon;
+               return {
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11346` → after: `L2394-L2727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R2394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L2394-L2727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L2394-L2727) · [Before (L11346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11346)

```diff
-           }
+           }), (0, Rp.jsxs)("div", {
+             ref: yp,
+             className: "MenuBody SettingsMenuRight",
+             children: ["account" === Up && (0, Rp.jsx)(dg, {
+               showing: op,
+               inGame: ip
+             }), "general" === Up && (0, Rp.jsx)(Jg, {
+               inGame: ip
+             }), "audio" === Up && (0, Rp.jsx)(Lg, {}), "notifications" === Up && (0, Rp.jsx)(wg, {}), "graphics" === Up && (0, Rp.jsx)(TZ, {
+               minChunkAddDist: null !== qp && void 0 !== qp ? qp : [2, 2],
+               getValue: fg.g,
+               onChange: fg.j,
+               setApplySettingsCallback: vp
+             }), "controls" === Up && (0, Rp.jsx)(FZ, {}), "crosshair" === Up && (0, Rp.jsx)(WZ, {
+               showing: op
+             }), "controller" === Up && Wp.featureFlags.useControllerSupport && (0, Rp.jsx)(bZ.b, {}), Wp.featureFlags.settings.canChangeTexturePack && "texturePack" === Up && (0, Rp.jsx)(GZ.c, {}), Wp.featureFlags.settings.canUseShaderPacks && "jb" === Up && (0, Rp.jsx)(Zp.Suspen … [truncated]
+ ... (318 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11348-L11382` → after: `L2729-L2795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L2729-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L2729-L2795) · [Before (L11348-L11382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11348-L11382)

```diff
-           function gv(xx) {
-             var Ex, Hx, Kx, rx, vx, ox;
-             return (Ex = new TE.Z({
-               props: {
-                 name: "delete"
-               }
-             })).$on("click", (function() {
-               return xx[14](xx[20])
-             })), Kx = new ZE({
-               props: {
-                 content: [xx[20], xx[21]].join("=")
-               }
-             }), (vx = new TE.Z({
-               props: {
-                 name: "edit"
-               }
- ... (19 more removed lines; see GitHub link above)
+       function So(pp, op) {
+         (0, Ep.reportAnalyticsClick)({
+           id: "store.purchase_done",
+           value: `${op?"gift":"self"}:${pp}`
+         }), op && (Bp.recordGift(op.name, pp), Ro(op))
+       }
+ 
+       function Ro(pp) {
+         (0, HT.i)({
+           name: pp.name,
+           cosmetics: pp.cosmetics
+         }), Cp(gz), kp((op => {
+           var gp;
+           return {
+             name: pp.name,
+             seq: (null !== (gp = null === op || void 0 === op ? void 0 : op.seq) && void 0 !== gp ? gp : 0) + 1
+ ... (51 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11384-L11385` → after: `L2797-L2889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L2797-L2889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L2797-L2889) · [Before (L11384-L11385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11384-L11385)

```diff
-               d: function(xx) {
-                 (0, Bx.vpE)(Ex, xx), xx && (0, Bx.ogt)(Hx), (0, Bx.vpE)(Kx, xx), xx && (0, Bx.ogt)(rx), (0, Bx.vpE)(vx, xx)
+               onNeedRecipient: () => {
+                 Yp.current ? Yp.current.focus() : (Cp(gz), fp())
+               },
+               highlight: Mp === pp
+             }),
+             giftNote: Zp && Tp(Zp),
+             recipientInput: (0, Rp.jsx)(ET.e, {
+               className: "CosmeticShopGiftRecipientInput",
+               placeholderText: Tp("socialBar:enterPlayerName"),
+               giftRecipient: Bp,
+               inputRef: Yp,
+               text: Bp.query
+             }),
+             onBuyForYourself: Bp.clear,
+             ownedPacks: oo,
+             startAsGift: "gift" === go,
+ ... (77 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11387` → after: `L2891-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L2891-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L2891-L3529) · [Before (L11387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11387)

```diff
-             }
+             } : null,
+             superRankTotalDays: (0, PT.t)(po),
+             busy: Vo,
+             highlightItem: Mp,
+             onOpen: function(pp) {
+               (0, Ep.reportAnalyticsClick)({
+                 id: "store.item_open",
+                 value: pp
+               }), Cp((0, sp.g)(pp))
+             },
+             onAct: Fo,
+             onNeedRecipient: fp,
+             dailyDropTile: qo && Co.tile,
+             rankWearer: vo,
+             portrait: io,
+             dealBanner: "self" === go && null !== Kp && (0, Rp.jsx)(pz.b, {
+ ... (623 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11389-L11413` → after: `L3531-L3991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R3531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L3531-L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L3531-L3991) · [Before (L11389-L11413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11389-L11413)

```diff
- 
-           function Vv(xx) {
-             var Ex, Hx, Kx, rx;
-             return (Ex = new TE.Z({
-               props: {
-                 name: "cancel"
-               }
-             })).$on("click", xx[9]), (Kx = new TE.Z({
-               props: {
-                 name: "done"
-               }
-             })).$on("click", (function() {
-               return xx[13](xx[20])
-             })), {
-               c: function() {
-                 (0, Bx.YCL)(Ex.$$.fragment), Hx = (0, Bx.DhX)(), (0, Bx.YCL)(Kx.$$.fragment)
- ... (9 more removed lines; see GitHub link above)
+         }
+         yp || sp((0, Kz.e)(pp, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
+       }), [Fp, Tp.placeholder]), (0, Zp.useLayoutEffect)((() => {
+         if (yp) return;
+         const pp = Ip.current;
+         return (0, Kz.h)(pp, (() => {
+           sp((0, Kz.e)(pp, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
+         }))
+       }), [yp, sp]), (0, Zp.useEffect)((() => {
+         const pp = Ip.current;
+ 
+         function op(op) {
+           Sp.current = !0, Math.abs(op.deltaY) <= Math.abs(op.deltaX) || pp.scrollWidth <= pp.clientWidth || (op.preventDefault(), pp.scrollLeft += op.deltaY)
+         }
+         return pp.addEventListener("wheel", op, {
+           passive: !1
+ ... (445 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11415-L11416` → after: `L3993-L3994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L3993-L3994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L3993-L3994) · [Before (L11415-L11416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11415-L11416)

```diff
-               o: function(xx) {
-                 (0, Bx.etI)(Ex.$$.fragment, xx), (0, Bx.etI)(Kx.$$.fragment, xx), rx = !1
+               onPointerUp: pp => {
+                 Bo.onPointerUp(pp), op.onPointerUp(pp)
```

#### 35. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11418-L11436` → after: `L3996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R3996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L3996) · [Before (L11418-L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11418-L11436)

```diff
-               d: function(xx) {
-                 (0, Bx.vpE)(Ex, xx), xx && (0, Bx.ogt)(Hx), (0, Bx.vpE)(Kx, xx)
-               }
-             }
-           }
- 
-           function Iv(xx) {
-             var Ex, Hx, Kx, rx, vx, ox, fx;
- 
-             function cx(xx, Ex) {
-               return xx[1] === xx[23] ? qv : Xv
-             }
-             var Tx = cx(xx),
-               px = Tx(xx),
-               hx = [Vv, gv],
-               Px = [];
- ... (3 more removed lines; see GitHub link above)
+               onClick: op.onClick
```

#### 36. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11438-L11460` → after: `L3998-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L3998-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L3998-L4037) · [Before (L11438-L11460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11438-L11460)

```diff
-             return rx = Zx(xx), vx = Px[rx] = hx[rx](xx), {
-               c: function() {
-                 Ex = (0, Bx.bGB)("div"), px.c(), Hx = (0, Bx.DhX)(), Kx = (0, Bx.bGB)("div"), vx.c(), ox = (0, Bx.DhX)(), (0, Bx.Ljt)(Kx, "class", "vc-table-col vc-table-col-1 vc-table-action"), (0, Bx.Ljt)(Ex, "class", "vc-table-row")
-               },
-               m: function(xx, vx) {
-                 (0, Bx.$Tr)(xx, Ex, vx), px.m(Ex, null), (0, Bx.R3I)(Ex, Hx), (0, Bx.R3I)(Ex, Kx), Px[rx].m(Kx, null), (0, Bx.R3I)(Ex, ox), fx = !0
-               },
-               p: function(xx, ox) {
-                 Tx === (Tx = cx(xx)) && px ? px.p(xx, ox) : (px.d(1), (px = Tx(xx)) && (px.c(), px.m(Ex, Hx)));
-                 var fx = rx;
-                 (rx = Zx(xx)) === fx ? Px[rx].p(xx, ox) : ((0, Bx.dvw)(), (0, Bx.etI)(Px[fx], 1, 1, (function() {
-                   Px[fx] = null
-                 })), (0, Bx.gbL)(), (vx = Px[rx]) ? vx.p(xx, ox) : (vx = Px[rx] = hx[rx](xx)).c(), (0, Bx.Ui)(vx, 1), vx.m(Kx, null))
-               },
-               i: function(xx) {
-                 fx || ((0, Bx.Ui)(vx), fx = !0)
- ... (7 more removed lines; see GitHub link above)
+           },
+           bo = iO && (0, Rp.jsx)("div", {
+             ...Io(Cp.D),
+             "data-pad-tab": !0,
+             "data-pad-selected": Vp === Cp.D ? "true" : void 0,
+             className: dp()("EverythingMenuTab EverythingMenuTabAchievements", {
+               EverythingMenuTabActive: Vp === Cp.D
+             }),
+             children: (0, Rp.jsx)(Zp.Suspense, {
+               fallback: null,
+               children: (0, Rp.jsx)(iO.Label, {})
+             })
+           }),
+           jo = null !== Vp;
+         (0, Zp.useEffect)((() => {
+           Vp === Cp.t.CUSTOMISATION ? (0, Ep.reportAnalyticsClick)({
+ ... (24 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11462-L11508` → after: `L4039-L4042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4039-L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L4039-L4042) · [Before (L11462-L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11462-L11508)

```diff
-           }
- 
-           function lv(xx) {
-             for (var Ex, Hx, Kx, rx, vx = xx[0], ox = [], fx = 0; fx < vx.length; fx += 1) ox[fx] = Iv(Dv(xx, vx, fx));
-             var cx = function(xx) {
-                 return (0, Bx.etI)(ox[xx], 1, 1, (function() {
-                   ox[xx] = null
-                 }))
-               },
-               Tx = null;
-             return vx.length || (Tx = Fv()), {
-               c: function() {
-                 Ex = (0, Bx.bGB)("div"), (Hx = (0, Bx.bGB)("div")).innerHTML = '<div class="vc-table-col">Key</div> \n    <div class="vc-table-col vc-table-col-2">Value</div> \n    <div class="vc-table-col vc-table-col-1 vc-table-action"></div>', Kx = (0, Bx.DhX)();
-                 for (var xx = 0; xx < ox.length; xx += 1) ox[xx].c();
-                 Tx && Tx.c(), (0, Bx.Ljt)(Hx, "class", "vc-table-row"), (0, Bx.Ljt)(Ex, "class", "vc-table")
-               },
- ... (31 more removed lines; see GitHub link above)
+           } : (0, bp.isDiscordClient)() ? {
+             text: pp("settingsMenu:exitGame"),
+             onClick: () => {
+               (0, jp.q)()
```

#### 38. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11510-L11679` → after: `L4044-L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4044-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L4044-L4109) · [Before (L11510-L11679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11510-L11679)

```diff
-           }
- 
-           function yv(xx, Hx, Kx) {
-             var rx, vx = this && this.__awaiter || function(xx, Ex, Hx, Kx) {
-                 return new(Hx || (Hx = Promise))((function(rx, vx) {
-                   function Bx(xx) {
-                     try {
-                       fx(Kx.next(xx))
-                     } catch (xx) {
-                       vx(xx)
-                     }
-                   }
- 
-                   function ox(xx) {
-                     try {
-                       fx(Kx.throw(xx))
- ... (154 more removed lines; see GitHub link above)
+           } : null), [op, pp]),
+           So = jo && !gp,
+           Ro = "inGame" !== op,
+           Fo = So && Ro,
+           Ao = Ro || Vp === Cp.D;
+         (0, Zp.useLayoutEffect)((() => {
+           if (Fo) return zp.b.set({
+             menuCoversPage: !0
+           }), () => {
+             zp.b.set({
+               menuCoversPage: !1
+             })
+           }
+         }), [Fo]);
+         const yo = (0, Zp.useRef)(null),
+           so = So && !(0, zo.g)(Vp) && "inGame" === op;
+ ... (50 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11681-L11805` → after: `L4111-L4156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4111-L4156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L4111-L4156) · [Before (L11681-L11805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11681-L11805)

```diff
-                       actived: rx === (0, gK.U2)(nv.activedName),
-                       onClick: function(Ex, Hx) {
-                         var Kx = (0, gK.U2)(nv.activedName);
-                         if (Hx.name === Kx) return !1;
-                         nv.activedName.set(Hx.name), xx.model.refresh()
-                       }
-                     })
-                   }
-                   this.onAddTopBarCallback(Hx)
-                 }
-               }, Hx
-             }(oE),
-             Jv = function() {
-               function Hx(xx) {
-                 var rx = this;
-                 if (this.version = "3.15.1", this.isInited = !1, this.option = {}, this.compInstance = void 0, this.pluginList = {}, this.log = void 0, this.system = void 0, this.network = void 0, Hx.instance && Hx.instance instanceof Hx) return console.debug("[vConsole] vConsole … [truncated]
- ... (109 more removed lines; see GitHub link above)
+                       children: (0, Rp.jsx)(Jp.c, {})
+                     })]
+                   }), (0, Rp.jsxs)("div", {
+                     className: "EverythingMenuTabListInner",
+                     ref: ao,
+                     "data-pad-tabs": "1",
+                     children: [(0, Rp.jsxs)("div", {
+                       ...Io(Cp.t.SETTINGS),
+                       "data-pad-tab": !0,
+                       "data-pad-selected": Vp === Cp.t.SETTINGS ? "true" : void 0,
+                       className: dp()("EverythingMenuTab EverythingMenuTabSettings", {
+                         EverythingMenuTabActive: Vp === Cp.t.SETTINGS
+                       }),
+                       children: [pp("general:settings"), wp("OpenSettings", "pause")]
+                     }), (0, Rp.jsxs)("div", {
+                       ...Io(Cp.t.CUSTOMISATION),
+ ... (30 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11807-L11818` → after: `L4158-L4199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4158-L4199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L4158-L4199) · [Before (L11807-L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11807-L11818)

```diff
-                     }
-                     Ex.compInstance.pluginList[xx.id].topbarList = Kx, Ex.compInstance.pluginList = Ex.compInstance.pluginList
-                   }
-                 })), xx.trigger("addTool", (function(Hx) {
-                   if (Hx) {
-                     for (var Kx = [], rx = 0; rx < Hx.length; rx++) {
-                       var vx = Hx[rx];
-                       Kx.push({
-                         name: vx.name || "Undefined",
-                         global: !!vx.global,
-                         data: vx.data,
-                         onClick: vx.onClick
+                     }), (0, Kp.m)(kp) && (0, Rp.jsxs)("div", {
+                       ...Io(Cp.t.COSMETIC_SHOP),
+                       "data-pad-tab": !0,
+                       "data-pad-selected": Vp === Cp.t.COSMETIC_SHOP ? "true" : void 0,
+                       className: dp()("EverythingMenuTab EverythingMenuTabCosmeticShop", {
+                         EverythingMenuTabActive: Vp === Cp.t.COSMETIC_SHOP
+                       }),
+                       children: [(0, Rp.jsx)("span", {
+                         className: "EverythingMenuTabCosmeticShopText",
+                         children: pp("store:title")
+                       }), "new" === Lp && (0, Rp.jsx)(tp.b, {}), Gp && (0, Rp.jsx)("span", {
+                         className: "EverythingMenuTabStoreDot"
+                       })]
+                     }), "inGame" === op && (0, Rp.jsxs)("div", {
+                       ...Io(Cp.t.LOBBY_LEADERBOARD),
+                       "data-pad-tab": !0,
+ ... (26 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L11820-L11892` → after: `L4201-L4321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4201-L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/246.js#L4201-L4321) · [Before (L11820-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/246.js#L11820-L11892)

```diff
-                     }
-                     Ex.compInstance.pluginList[xx.id].toolbarList = Kx, Ex.compInstance.pluginList = Ex.compInstance.pluginList
-                   }
-                 })), xx.isReady = !0, xx.trigger("ready")
-               }, rx._triggerPluginsEvent = function(xx) {
-                 for (var Ex in this.pluginList) this.pluginList[Ex].isReady && this.pluginList[Ex].trigger(xx)
-               }, rx._triggerPluginEvent = function(xx, Ex) {
-                 var Hx = this.pluginList[xx];
-                 Hx && Hx.isReady && Hx.trigger(Ex)
-               }, rx._reorderPluginList = function(xx) {
-                 var Hx = this;
-                 if (!Ex.kJ(this.option.pluginOrder)) return xx;
-                 for (var Kx = Object.keys(xx).sort((function(xx, Ex) {
-                     var Kx = Hx.option.pluginOrder.indexOf(xx),
-                       rx = Hx.option.pluginOrder.indexOf(Ex);
-                     return Kx === rx ? 0 : -1 === Kx ? 1 : -1 === rx ? -1 : Kx - rx
- ... (57 more removed lines; see GitHub link above)
+                     })
+                   }), (0, Rp.jsx)(JT, {
+                     show: Vp === Cp.t.LOBBY_LEADERBOARD
+                   }), Fp && (0, Rp.jsx)(zz, {
+                     show: Vp === Cp.t.COSMETIC_SHOP
+                   }), !Fp && (0, Rp.jsx)(Dz, {
+                     show: Vp === Cp.t.COSMETIC_SHOP
+                   }), (0, Rp.jsx)(kz, {
+                     show: Vp === Cp.t.SOCIAL
+                   }), (0, Rp.jsx)(IO, {
+                     show: Vp === Cp.t.SEASON_PASS
+                   }), iO && Vp === Cp.D && (0, Rp.jsx)(Zp.Suspense, {
+                     fallback: null,
+                     children: (0, Rp.jsx)(iO.Body, {})
+                   })]
+                 }), (0, Rp.jsx)(Zp.Suspense, {
+ ... (105 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/247.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/247.js#L4)

```diff
-   37206: (xx, Ex, Hx) => {
+   12488: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/247.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/247.js#L6)

```diff
-       encode: () => Vx
+       c: () => Tp,
+       g: () => zp
```

#### 3. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L8-L423` → after: `L9-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L9-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/247.js#L9-L1526) · [Before (L8-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/247.js#L8-L423)

```diff
-     var Kx = (xx => (xx[xx.Border = -1] = "Border", xx[xx.Data = 0] = "Data", xx[xx.Function = 1] = "Function", xx[xx.Position = 2] = "Position", xx[xx.Timing = 3] = "Timing", xx[xx.Alignment = 4] = "Alignment", xx))(Kx || {});
-     const rx = [1, 0],
-       vx = [2, 3],
-       Bx = [3, 2],
-       ox = {
-         L: [0, 1],
-         M: rx,
-         Q: vx,
-         H: Bx
-       },
-       fx = /^\d*$/,
-       cx = /^[A-Z0-9 $%*+./:-]*$/,
-       Tx = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       px = 1,
-       hx = 40,
-       Px = [
- ... (400 more removed lines; see GitHub link above)
+     var Zp = gp(12404);
+     const Tp = "Air",
+       zp = Object.freeze(new Zp.g(Tp, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+   },
+   30210: pp => {
+     pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
+   },
+   36643: pp => {
+     pp.exports = "data:model/gltf-binary;base64,Z2xURgIAAADsSwAAtDQAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM2fSx7InR5cGUiOiJWRUMzIiwiY29tcG9uZW50VHlw … [truncated]
+   },
+   36646: pp => {
+     pp.exports = "data:model/gltf-binary;base64,Z2xURgIAAABkWAAACBEAAEpTT057ImFzc2V0Ijp7ImdlbmVyYXRvciI6ImdsVEYtVHJhbnNmb3JtIHY0LjMuMCIsInZlcnNpb24iOiIyLjAifSwiZXh0cmFzIjp7ImJsb3hkQnVpbGRIYXNoIjoiZDk5YzM4OTQifSwiYWNjZXNzb3JzIjpbeyJ0eXBlIjoiU0NBTEFSIiwiY29tcG9uZW50VHlwZSI6NTEyNSwi … [truncated]
+   },
+   30219: pp => {
+     pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAD4klEQVR4nO3cP2vbQBjH8XtLImAInfJ69BYCnavhtu7JkrG0Htq0Y7cOHprF4GaonyaBppChUApdrsSxXdfoz8kn+bmzvsMPDInlR/d8bP07yWT20jTEJR7TQVwENfSSfay8dgBgAQAACwAAWAAAwAIAABYAALAAMAB4 … [truncated]
+   },
+ ... (1502 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [247, 248];
+ export const ids = [248];
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/248.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/248.js#L4)

```diff
-   37348: (xx, Ex, Hx) => {
+   37737: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       FORMER_BLOCK_IMAGE_NAMES: () => Zp,
+       textureAnimationData: () => Tp.u,
+       textureNameToIndex: () => Tp.w
+     });
+     const Zp = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((pp => [pp, `${pp}_block`])));
+     var Tp = gp(12357)
+   },
+   12488: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/248.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/248.js#L6)

```diff
-       e: () => fx
+       c: () => Tp,
+       g: () => zp
```

#### 4. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L8-L583` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/248.js#L18-L20) · [Before (L8-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/248.js#L8-L583)

```diff
-     var Kx = Hx(4953),
-       rx = Hx(1391),
-       vx = Hx(4991),
-       Bx = Hx(1772),
-       ox = Hx(1482);
- 
-     function fx(xx) {
-       let {
-         text: Ex,
-         shareLabel: Hx
-       } = xx;
-       const {
-         t: fx
-       } = (0, rx.J)(), [cx, Tx] = (0, vx.h)(), px = void 0 !== Hx && (0, vx.b)();
-       return (0, ox.jsxs)("div", {
-         className: "CopyTextRow",
- ... (560 more removed lines; see GitHub link above)
+     var Zp = gp(12404);
+     const Tp = "Air",
+       zp = Object.freeze(new Zp.g(Tp, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L8` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L4-L5) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L4-L8)

```diff
-   37212: function(xx) {
-     var Ex;
-     "undefined" !== typeof self && self, Ex = function() {
-       return function(xx) {
-         var Ex = {};
+   42114: (pp, op, gp) => {
+     var Zp = gp(42116);
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10-L17` → after: `L7-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L7-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L7-L121) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L10-L17)

```diff
-         function Hx(Kx) {
-           if (Ex[Kx]) return Ex[Kx].exports;
-           var rx = Ex[Kx] = {
-             i: Kx,
-             l: !1,
-             exports: {}
-           };
-           return xx[Kx].call(rx.exports, rx, rx.exports, Hx), rx.l = !0, rx.exports
+     function Tp(pp) {
+       for (var op, gp, Tp = 0, zp = pp.length, Op = 0; Op < pp.length;) {
+         for (op = pp[Op], gp = 0; Op < zp && pp[Op] === op;) ++Op, ++gp;
+         Tp += Zp.log2(gp) / 7 | 0, Tp += Zp.log2(op >>> 0) / 7 | 0, Tp += 2
+       }
+       return Tp
+     }
+     op.size = Tp, op.encode = function(pp, op) {
+       op || (op = new Uint8Array(Tp(pp)));
+       for (var gp, Zp, zp = 0, Op = op.length, Dp = 0; Dp < pp.length;) {
+         for (gp = pp[Dp], Zp = 0; Dp < pp.length && pp[Dp] === gp;) ++Dp, ++Zp;
+         for (; zp < Op && Zp >= 128;) op[zp++] = 128 + (127 & Zp), Zp >>>= 7;
+         if (zp >= Op) throw new Error("RLE buffer overflow");
+         for (op[zp++] = Zp, gp >>>= 0; zp < Op && gp >= 128;) op[zp++] = 128 + (127 & gp), gp >>>= 7;
+         if (zp >= Op) throw new Error("RLE buffer overflow");
+         op[zp++] = gp
+ ... (99 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L19-L7862` → after: `L123-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L123-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L123-L127) · [Before (L19-L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L19-L7862)

```diff
-         return Hx.m = xx, Hx.c = Ex, Hx.d = function(xx, Ex, Kx) {
-           Hx.o(xx, Ex) || Object.defineProperty(xx, Ex, {
-             configurable: !1,
-             enumerable: !0,
-             get: Kx
-           })
-         }, Hx.n = function(xx) {
-           var Ex = xx && xx.__esModule ? function() {
-             return xx.default
-           } : function() {
-             return xx
-           };
-           return Hx.d(Ex, "a", Ex), Ex
-         }, Hx.o = function(xx, Ex) {
-           return Object.prototype.hasOwnProperty.call(xx, Ex)
-         }, Hx.p = "", Hx(Hx.s = 3)
- ... (7828 more removed lines; see GitHub link above)
+       }, {
+         name: "dimensions",
+         type: {
+           type: "record",
+           fields: Ip
```

#### 4. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L7864-L8345` → after: `L129-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L129-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L129-L137) · [Before (L7864-L8345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L7864-L8345)

```diff
-       }, function(xx, Ex, Hx) {
-         Object.defineProperty(Ex, "__esModule", {
-           value: !0
-         }), Ex.VERSIONS = [{
-           infoBits: null,
-           versionNumber: 1,
-           alignmentPatternCenters: [],
-           errorCorrectionLevels: [{
-             ecCodewordsPerBlock: 7,
-             ecBlocks: [{
-               numBlocks: 1,
-               dataCodewordsPerBlock: 19
-             }]
-           }, {
-             ecCodewordsPerBlock: 10,
-             ecBlocks: [{
- ... (466 more removed lines; see GitHub link above)
+       }, {
+         name: "chunkData",
+         type: {
+           type: "array",
+           items: {
+             type: "record",
+             fields: [...Ip, {
+               name: "rle",
+               type: "bytes"
```

#### 5. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9451-L9496` → after: `L141-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L141-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L141-L157) · [Before (L9451-L9496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L9451-L9496)

```diff
-         Ex.extract = function(xx, Ex) {
-           for (var Hx, vx, Bx = function(xx, Ex, Hx, Kx) {
-               var vx = rx(xx, Ex, Hx, Kx);
-               return {
-                 a11: vx.a22 * vx.a33 - vx.a23 * vx.a32,
-                 a12: vx.a13 * vx.a32 - vx.a12 * vx.a33,
-                 a13: vx.a12 * vx.a23 - vx.a13 * vx.a22,
-                 a21: vx.a23 * vx.a31 - vx.a21 * vx.a33,
-                 a22: vx.a11 * vx.a33 - vx.a13 * vx.a31,
-                 a23: vx.a13 * vx.a21 - vx.a11 * vx.a23,
-                 a31: vx.a21 * vx.a32 - vx.a22 * vx.a31,
-                 a32: vx.a12 * vx.a31 - vx.a11 * vx.a32,
-                 a33: vx.a11 * vx.a22 - vx.a12 * vx.a21
-               }
-             }({
-               x: 3.5,
- ... (30 more removed lines; see GitHub link above)
+       }],
+       bp = Tp().Type.forSchema({
+         type: "record",
+         fields: lp
+       }),
+       jp = Tp().Type.forSchema({
+         type: "record",
+         fields: [...lp, {
+           name: "blockData",
+           type: {
+             type: "array",
+             items: {
+               type: "record",
+               fields: [...Ip, {
+                 name: "data",
+                 type: "bytes"
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9502-L9534` → after: `L160-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L160-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L160-L164) · [Before (L9502-L9534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L9502-L9534)

```diff
-         }
-       }, function(xx, Ex, Hx) {
-         Object.defineProperty(Ex, "__esModule", {
-           value: !0
-         });
-         var Kx = function(xx, Ex) {
-           return Math.sqrt(Math.pow(Ex.x - xx.x, 2) + Math.pow(Ex.y - xx.y, 2))
-         };
- 
-         function rx(xx) {
-           return xx.reduce((function(xx, Ex) {
-             return xx + Ex
-           }))
-         }
- 
-         function vx(xx, Ex, Hx, rx) {
- ... (17 more removed lines; see GitHub link above)
+         }, {
+           name: "pasteOffset",
+           type: {
+             type: "record",
+             fields: Ip
```

#### 7. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9536-L9538` → after: `L166-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L166-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L166-L256) · [Before (L9536-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L9536-L9538)

```diff
-           for (var ax = [], Rx = 0; Rx < rx; Rx++) cx[Rx] && cx[Rx + 1] ? ax.push(Kx(cx[Rx], cx[Rx + 1])) : ax.push(0);
-           return ax
-         }
+         }]
+       }),
+       qp = 2,
+       Cp = 6,
+       ip = 16,
+       Up = 4096,
+       rp = Dp.e.dl,
+       dp = -2147483648;
+     async function Vp(pp) {
+       const op = await (0, Bp.e)(),
+         gp = await vp(new Uint8Array(await pp.arrayBuffer()), (pp => op.get(pp)));
+       return {
+         surface: gp.surface,
+         topDown: Rp(gp.columnTops)
+       }
+     }
+ ... (75 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9540-L9550` → after: `L258-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L258-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L258-L262) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L9540-L9550)

```diff
-         function Bx(xx, Ex, Hx, Kx) {
-           var rx, Bx = Ex.y - xx.y,
-             ox = Ex.x - xx.x,
-             fx = vx(xx, Ex, Hx, Math.ceil(Kx / 2)),
-             cx = vx(xx, {
-               x: xx.x - ox,
-               y: xx.y - Bx
-             }, Hx, Math.ceil(Kx / 2)),
-             Tx = fx.shift() + cx.shift() - 1;
-           return (rx = cx.concat(Tx)).concat.apply(rx, fx)
-         }
+     function Sp(pp) {
+       if (0 === pp) return !0;
+       const op = ap.k[pp];
+       return void 0 === op || op.El || op.transTex || !1 === op.solid
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9552-L9560` → after: `L264-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L264-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L264-L272) · [Before (L9552-L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L9552-L9560)

```diff
-         function ox(xx, Ex) {
-           var Hx = rx(xx) / rx(Ex),
-             Kx = 0;
-           return Ex.forEach((function(Ex, rx) {
-             Kx += Math.pow(xx[rx] - Ex * Hx, 2)
-           })), {
-             averageSize: Hx,
-             error: Kx
-           }
+     function Rp(pp) {
+       let op = 1 / 0,
+         gp = -1 / 0,
+         Zp = 1 / 0,
+         Tp = -1 / 0;
+       for (const {
+           chunkX: qp,
+           chunkZ: Cp,
+           heights: ip
```

#### 10. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9562-L9590` → after: `L274-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L274-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L274-L295) · [Before (L9562-L9590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L9562-L9590)

```diff
- 
-         function fx(xx, Ex, Hx) {
-           try {
-             var Kx = Bx(xx, {
-                 x: -1,
-                 y: xx.y
-               }, Hx, Ex.length),
-               rx = Bx(xx, {
-                 x: xx.x,
-                 y: -1
-               }, Hx, Ex.length),
-               vx = Bx(xx, {
-                 x: Math.max(0, xx.x - xx.y) - 1,
-                 y: Math.max(0, xx.y - xx.x) - 1
-               }, Hx, Ex.length),
-               fx = Bx(xx, {
- ... (13 more removed lines; see GitHub link above)
+         of pp) ip.forEach(((pp, zp) => {
+         if (pp === dp) return;
+         const Op = qp * rp + zp % rp,
+           Dp = Cp * rp + Math.floor(zp / rp);
+         op = Math.min(op, Op), gp = Math.max(gp, Op), Zp = Math.min(Zp, Dp), Tp = Math.max(Tp, Dp)
+       }));
+       const zp = gp - op + 1,
+         Op = Tp - Zp + 1,
+         Dp = Math.max(1, Math.ceil(zp / Up), Math.ceil(Op / Up)),
+         ap = Math.ceil(zp / Dp),
+         Bp = Math.ceil(Op / Dp),
+         Ip = document.createElement("canvas");
+       Ip.width = ap, Ip.height = Bp;
+       const lp = Ip.getContext("2d");
+       if (!lp) throw new Error("Couldn't draw the schematic from above.");
+       const bp = lp.createImageData(ap, Bp),
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9593-L9825` → after: `L312-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L312-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/249.js#L312-L378) · [Before (L9593-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/249.js#L9593-L9825)

```diff
-         function cx(xx, Ex) {
-           for (var Hx = Math.round(Ex.x); xx.get(Hx, Math.round(Ex.y));) Hx--;
-           for (var Kx = Math.round(Ex.x); xx.get(Kx, Math.round(Ex.y));) Kx++;
-           for (var rx = (Hx + Kx) / 2, vx = Math.round(Ex.y); xx.get(Math.round(rx), vx);) vx--;
-           for (var Bx = Math.round(Ex.y); xx.get(Math.round(rx), Bx);) Bx++;
-           return {
-             x: rx,
-             y: (vx + Bx) / 2
-           }
-         }
- 
-         function Tx(xx, Ex, Hx, vx, ox) {
-           var cx, Tx, px;
-           try {
-             cx = function(xx, Ex, Hx, vx) {
-               var ox = (rx(Bx(xx, Hx, vx, 5)) / 7 + rx(Bx(xx, Ex, vx, 5)) / 7 + rx(Bx(Hx, xx, vx, 5)) / 7 + rx(Bx(Ex, xx, vx, 5)) / 7) / 4;
- ... (217 more removed lines; see GitHub link above)
+     function Fp() {
+       return new Promise((pp => {
+         setTimeout(pp, 0)
+       }))
+     }
+   },
+   42119: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Tp
+     });
+     var Zp = gp(42122);
+     async function Tp() {
+       const {
+         averageColors: pp
+       } = await gp.e(10).then((() => gp(38640)));
+       return new Zp.c(pp)
+ ... (51 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4-L6` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/250.js#L4-L71) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/250.js#L4-L6)

```diff
-   37223: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       PRESET_SOURCES: () => Kx
+   65699: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Op
+     });
+     var Zp = gp(65705),
+       Tp = gp(1620);
+     const zp = 1.5;
+ 
+     function Op(pp) {
+       let {
+         zoom: op,
+         zoomInLabel: gp,
+         zoomOutLabel: Op
+       } = pp;
+       return (0, Tp.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L9-L15` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/250.js#L74-L76) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/250.js#L9-L15)

```diff
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+         zoom: 1,
+         x: 0,
+         y: 0
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L17-L26` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/250.js#L78-L83) · [Before (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/250.js#L17-L26)

```diff
-       high: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       Tp = 12,
+       zp = {
+         x0: 0,
+         y0: 0,
+         x1: 1,
+         y1: 1
```

#### 4. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L28-L37` → after: `L85-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L85-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/250.js#L85-L623) · [Before (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/250.js#L28-L37)

```diff
-       ultra: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
-         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
-         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
-         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
-         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
+       Op = .45;
+ 
+     function Dp(pp, op, gp) {
+       return Math.min(gp, Math.max(op, pp))
+     }
+ 
+     function ap(pp, op, gp) {
+       const Zp = Math.min(1, gp * op / pp),
+         Tp = Math.min(1, pp / (gp * op));
+       return {
+         x0: (1 - Zp) / 2,
+         y0: (1 - Tp) / 2,
+         x1: (1 + Zp) / 2,
+         y1: (1 + Tp) / 2
+       }
+     }
+ ... (523 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4` → after: `L4-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/251.js#L4-L167) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/251.js#L4)

```diff
-   37225: (xx, Ex, Hx) => {
+   41300: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Ap
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(5456),
+       Dp = gp(20),
+       ap = gp(3103),
+       Bp = gp(5230),
+       Ip = gp(2662),
+       lp = gp(18),
+       bp = gp(2552),
+       jp = gp(41309),
+       qp = gp(4036),
+ ... (148 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L6-L7` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/251.js#L169) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/251.js#L6-L7)

```diff
-       harnessPackFiles: () => Bx,
-       harnessPresetPack: () => ox
+       CodeEditor: () => mZ
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L9` → after: `L171-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L171-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/251.js#L171-L1171) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/251.js#L9)

```diff
-     const Kx = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     var Zp = gp(64),
+       Tp = gp(20),
+       zp = gp(1946),
+       Op = gp(432),
+       Dp = gp(2611),
+       ap = gp(41652),
+       Bp = gp(2670),
+       Ip = gp(3415),
+       lp = gp(1446),
+       bp = gp(1607),
+       jp = gp(6654),
+       qp = gp(4239),
+       Cp = gp(1954),
+       ip = gp(106),
+       Up = gp(2573),
+       rp = gp(1962),
+ ... (985 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L11-L14` → after: `L1173-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1173-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/251.js#L1173-L1564) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/251.js#L11-L14)

```diff
-       return [{
-         path: "pack.wgsl",
-         source: (await xx).default
-       }]
+       const {
+         gsUrl: op,
+         gameNameWithVariation: gp,
+         lobbyName: Zp
+       } = Bo();
+       return await (0, lp.postBinaryWithMetricsCookiesAndCustomResponse)(`${op}/code/schematics`, Ip._c.schematics.toBuffer({
+         gameNameWithVariation: gp,
+         lobbyName: Zp,
+         request: JSON.stringify(pp)
+       }), {
+         retries: 0
+       }, lp.HttpPayloadType.json)
+     }
+     var bo = gp(762),
+       jo = gp(2279),
+       qo = gp(37602);
+ ... (376 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L17-L50` → after: `L1567-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1567-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/251.js#L1567-L1595) · [Before (L17-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/251.js#L17-L50)

```diff
-       water: () => rx(Promise.resolve().then((function() {
-         var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw xx.code = "MODULE_NOT_FOUND", xx
-       }))),
-       sway: () => rx(Promise.resolve().then((function() {
-         var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw xx.code = "MODULE_NOT_FOUND", xx
-       }))),
-       crack: () => rx(Promise.resolve().then((function() {
-         var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw xx.code = "MODULE_NOT_FOUND", xx
-       }))),
-       vivid: () => rx(Promise.resolve().then((function() {
-         var xx = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw xx.code = "MODULE_NOT_FOUND", xx
-       }))),
- ... (18 more removed lines; see GitHub link above)
+       left: [mo("chat")],
+       right: [mo("worldView"), mo("docs"), mo("ai")],
+       top: [],
+       bottom: []
+     };
+ 
+     function co(pp) {
+       return "left" === pp || "right" === pp
+     }
+ 
+     function Go(pp, op) {
+       return Xo.find((gp => pp[gp].some((pp => pp.ids.includes(op)))))
+     }
+ 
+     function wo(pp, op) {
+       return pp[Go(pp, op)].find((pp => pp.ids.includes(op)))
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L55-L58` → after: `L1667-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1667-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/251.js#L1667-L1728) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/251.js#L55-L58)

```diff
-       return "swizzle" === xx ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: Kx
-       }]) : vx[xx]()
+       let {
+         ids: op,
+         front: gp,
+         closers: Zp,
+         activate: Tp,
+         onPress: zp,
+         consumeClick: Op
+       } = pp;
+       const {
+         t: Dp
+       } = (0, vp.D)();
+       return (0, mp.jsx)("div", {
+         className: "PanelTabStrip",
+         role: "tablist",
+         "data-pad-tabs": "2",
+         children: op.map((pp => {
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L60-L62` → after: `L1730-L3148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L1730-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/251.js#L1730-L3148) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/251.js#L60-L62)

```diff
-     async function ox() {
-       const [{
-         checkShaderPackPreset: xx
+     const fo = [
+         ["worldView", "max(18rem, 40%)"],
+         ["docs", "40%"],
+         ["ai", "max(18rem, 36%)"],
+         ["chat", "max(16rem, 24%)"]
+       ],
+       Ko = ["ai", "docs"];
+ 
+     function No(pp) {
+       return pp.some((pp => Ko.includes(pp))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
+     }
+ 
+     function pg(pp) {
+       let {
+         id: op,
+         host: gp,
+ ... (1403 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L64-L67` → after: `L3150-L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR3150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L3150-L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/251.js#L3150-L6368) · [Before (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/251.js#L64-L67)

```diff
-         loadShaderPackPreset: Ex,
-         toStoredPreset: Kx
-       }] = await Promise.all([Hx.e(252).then((() => Hx(37228))), Hx.e(174).then((() => Hx(9069)))]);
-       return xx(new URLSearchParams(location.search)), Kx(await Ex("low"), null, "low")
+         value: "world",
+         label: Op("codeEditorWorld:title")
+       }];
+       Tp && ap.push({
+         value: "ai",
+         label: Op("codeEditorWorld:aiPane")
+       });
+       return (0, mp.jsx)("div", {
+         className: "CodeEditorPaneSwitch",
+         children: (0, mp.jsx)(OZ.d, {
+           options: ap,
+           value: Dp,
+           onChange: pp => {
+             "world" !== pp ? (Tp && zp(), gp("hidden")) : "hidden" === op ? Zp() : zp()
+           },
+           ariaLabel: Op("codeEditorWorld:panes"),
+ ... (3203 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L69` → after: `L6370-L6371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L6370-L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/251.js#L6370-L6371) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/251.js#L69)

```diff
-   }
+   },
+   41335: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/252.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/252.js#L4)

```diff
-   37228: (xx, Ex, Hx) => {
+   37615: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L6-L10` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/252.js#L6-L7) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/252.js#L6-L10)

```diff
-       RENDERER_STORAGE_KEY: () => fx,
-       checkShaderPackPreset: () => Zx,
-       parseHarnessParams: () => Tx,
-       parseShaderPack: () => Yx,
-       sceneWithWorldParams: () => Gx
+       getLatestPublishedUpdateLog: () => Dp,
+       updateLogsData: () => Op
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L12-L170` → after: `L9-L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L9-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/252.js#L9-L2891) · [Before (L12-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/252.js#L12-L170)

```diff
-     const Kx = 72e4,
-       rx = {
-         dawn: 675,
-         sunrise: 697.5,
-         day: 0,
-         midday: 195,
-         afternoon: 195,
-         evening: 390,
-         sunset: 412.5,
-         dusk: 390,
-         night: 435,
-         midnight: 555
-       };
- 
-     function vx(xx) {
-       if (null === xx) return null;
- ... (143 more removed lines; see GitHub link above)
+     var Zp = gp(185),
+       Tp = gp(432);
+     const zp = "\xa0\xa0\xa0\xa0",
+       Op = [{
+         author: ["Xander", "pegasys"],
+         date: new Date("2026-12-11T15:00:00Z"),
+         title: "Snowball Forts \u2744\ufe0f",
+         description: "Team Ice vs Team Snow! Freeze the other team with snowballs to push the line, build ice and snow walls and thaw your friends.\n\n\ud83c\udf81 Win 10 rounds before 4pm (UK time) on 26 December to earn the Christmas Trousers + Shoes\n\ud83c\udf84 They go with  … [truncated]
+         image: "snowball_forts_jolly_jim.jpg",
+         onClickImage: {
+           type: "playGame",
+           game: "snowballForts"
+         },
+         callToAction: {
+           color: "blue",
+           label: "Play now",
+ ... (2867 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L173-L175` → after: `L2894-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L2894-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/252.js#L2894-L2896) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/252.js#L173-L175)

```diff
-       if (null === xx) return null;
-       const Ex = Number(xx);
-       if (!Number.isInteger(Ex) || Ex <= 0) throw new Error(`Expected a positive integer, got "${xx}"`);
+       const op = Date.now();
+       let gp = null;
+       for (const Zp of Op) Zp.date.getTime() > op || pp && !pp(Zp) || (!gp || Zp.date.getTime() > gp.date.getTime()) && (gp = Zp);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/253.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/253.js#L2)

```diff
- export const ids = [253, 254];
+ export const ids = [253];
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L80` → after: `L4-L11892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/253.js#L4-L11892) · [Before (L4-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/253.js#L4-L80)

```diff
-   37246: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       reportJsMainStall: () => ox,
-       resetJsMainStallReport: () => fx
-     });
-     var Kx = Hx(37249),
-       rx = Hx(2225),
-       vx = Hx(37257);
-     let Bx = !1;
- 
-     function ox(xx, Ex, Hx, ox) {
-       Bx || (Bx = !0, (0, rx.reportClientError)("wasm_load", (0, vx.d)(xx, Ex, Hx, ox, (0, vx.e)()), "JS-mainStall", !0, Kx.CAPPED_COUNTS_VISIT_CAP))
-     }
- 
-     function fx() {
-       Bx = !1
- ... (61 more removed lines; see GitHub link above)
+   37619: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(pp, op, gp) {
+               pp.exports = gp(7588)
+             },
+             5036: function(pp, op, gp) {
+               gp(1719), gp(5677), gp(6394), gp(5334), gp(6969), gp(2021), gp(8328), gp(2129);
+               var Zp = gp(1287);
+               pp.exports = Zp.Promise
+             },
+             2582: function(pp, op, gp) {
+               gp(1646), gp(6394), gp(2004), gp(462), gp(8407), gp(2429), gp(1172), gp(8288), gp(1274), gp(8201), gp(6626), gp(3211), gp(9952), gp(15), gp(9831), gp(7521), gp(2972), gp(6956), gp(5222), gp(2257);
+               var Zp = gp(1287);
+ ... (11873 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/254.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/254.js#L2)

```diff
- export const ids = [254];
+ export const ids = [254, 255];
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/254.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/254.js#L4)

```diff
-   37249: (xx, Ex, Hx) => {
+   37623: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/254.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/254.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => vx,
-       reportCappedWasmFailure: () => fx,
-       reportUncappedWasmFailure: () => ox,
-       reportWasmCrash: () => rx,
-       reportWasmFailure: () => Bx
+       GemsBought: () => Qp
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L12` → after: `L8-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L8-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/254.js#L8-L52) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/254.js#L12)

```diff
-     var Kx = Hx(2225);
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(4674),
+       ap = gp(37630),
+       Bp = gp(6654),
+       Ip = gp(4208),
+       lp = gp(4888),
+       bp = gp(3176),
+       jp = gp(5898),
+       qp = gp(4652),
+       Cp = gp(4547),
+       ip = gp(4544),
+       Up = gp(4554),
+       rp = gp(1620);
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L15` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/254.js#L55-L61) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/254.js#L15)

```diff
-       (0, Kx.reportClientError)("wasm_load", xx.message, xx.code)
+       const op = pp.getBoundingClientRect();
+       if (0 === op.width || 0 === op.height) return !1;
+       for (const gp of document.elementsFromPoint(op.left + op.width / 2, op.top + op.height / 2))
+         if (null === gp.closest(".GemsBoughtScreen")) {
+           if (pp.contains(gp)) return !0;
+           if (!yp(gp)) return !1
+         } return !1
```

#### 6. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L17` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/254.js#L63) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/254.js#L17)

```diff
-     const vx = Kx.MAX_ERRORS_PER_VISIT - 4;
+     const Ap = .9;
```

#### 7. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L19-L21` → after: `L65-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L65-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/254.js#L65-L158) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/254.js#L19-L21)

```diff
-     function Bx(xx, Ex, Hx, rx) {
-       (0, Kx.reportClientError)(xx, Ex, Hx, !1, Kx.MAX_ERRORS_PER_VISIT, {
-         context: rx
+     function yp(pp) {
+       return !(pp instanceof HTMLImageElement || pp instanceof HTMLCanvasElement || pp instanceof HTMLVideoElement || pp instanceof HTMLIFrameElement || pp instanceof SVGElement) && [null, "::before", "::after"].every((op => function(pp) {
+         var op;
+         if ("none" !== pp.backgroundImage) return !1;
+         const gp = null === (op = /rgba?\(([^)]*)\)/.exec(pp.backgroundColor)) || void 0 === op ? void 0 : op[1].split(/[\s,/]+/).filter(Boolean)[3];
+         return "transparent" === pp.backgroundColor || void 0 !== gp && Number(gp) < Ap
+       }(getComputedStyle(pp, op))))
+     }
+ 
+     function sp(pp) {
+       let {
+         flight: op,
+         count: gp,
+         total: Tp,
+         endAfterMs: zp = Sp,
+         takeHeld: Op,
+ ... (78 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L25-L27` → after: `L236-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L236-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/254.js#L236-L456) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/254.js#L25-L27)

```diff
-     function ox(xx, Ex, Hx, rx) {
-       (0, Kx.reportClientError)(xx, Ex, Hx, !1, 1 / 0, {
-         context: rx
+     function Qp(pp) {
+       var op;
+       let {
+         bought: gp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, Op.D)(), [Cp, ip] = (0, Zp.useState)("load"), [Vp, vp] = (0, Zp.useState)(null), [Sp, Ap] = (0, Zp.useState)(!1), [yp] = (0, Zp.useState)(Dp.b), Qp = (0, Zp.useRef)(null), Ep = (0, Zp.useRef)(null), hp = (0, Zp.useRef)(Cp);
+       hp.current = Cp;
+       const tp = null !== (op = xp[gp.tier]) && void 0 !== op ? op : xp[0],
+         ep = bp.c[gp.tier],
+         fp = gp.bonus > 0 && null !== gp.bonusTrack,
+         [Kp, Np] = (0, Zp.useState)(yp);
+       (0, jp.f)(Kp ? "unseen" : null), (0, Zp.useEffect)((() => {
+         const pp = setTimeout((() => {
+           Np(!0)
+ ... (205 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L31-L34` → after: `L466-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L466-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/254.js#L466-L734) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/254.js#L31-L34)

```diff
-     function fx(xx, Ex, Hx, rx) {
-       (0, Kx.reportClientError)(xx, Ex, Hx, !1, vx, {
-         context: rx
-       })
+     function Tp(pp) {
+       return pp === (0, Zp.g)().iW ? (0, Zp.g)().dW : pp
+     }
+   },
+   37630: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       soundManager: () => sp,
+       soundVolumes: () => Fp
+     });
+     var Zp = gp(12324),
+       Tp = gp(937),
+       zp = gp(7501),
+       Op = gp(12316),
+       Dp = gp(37639),
+       ap = gp(37691),
+       Bp = gp(37643),
+ ... (253 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/255.js#L4-L14) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/255.js#L4)

```diff
-   37328: (xx, Ex, Hx) => {
+   37643: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Tp
+     });
+     var Zp = gp(3329);
+ 
+     function Tp(pp) {
+       return pp === (0, Zp.g)().iW ? (0, Zp.g)().dW : pp
+     }
+   },
+   37630: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L6-L7` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/255.js#L16-L17) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/255.js#L6-L7)

```diff
-       coreDevTools: () => rx,
-       devTools: () => vx
+       soundManager: () => sp,
+       soundVolumes: () => Fp
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L9` → after: `L19-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L19-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/255.js#L19-L46) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/255.js#L9)

```diff
-     var Kx = Hx(1520);
+     var Zp = gp(12324),
+       Tp = gp(937),
+       zp = gp(7501),
+       Op = gp(12316),
+       Dp = gp(37639),
+       ap = gp(37691),
+       Bp = gp(37643),
+       Ip = gp(455),
+       lp = gp.n(Ip),
+       bp = gp(3329),
+       jp = gp(37686),
+       qp = gp(20),
+       Cp = gp(18),
+       ip = gp(37648),
+       Up = gp(37651),
+       rp = gp(37653),
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L11-L23` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/255.js#L48-L59) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/255.js#L11-L23)

```diff
-       tools: Hx(37331).e,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       stop: () => Ap,
+       fade: () => Ap,
+       rate: () => Ap,
+       stopsAtOnce: () => !1,
+       isAlive: () => !1,
+       getDurationMs: () => 0,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => Ap,
+       setPannerAttr: () => Ap,
+       setPosition: () => Ap,
+       setMuffle: () => Ap
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L27-L50` → after: `L183-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L183-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/255.js#L183-L279) · [Before (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/255.js#L27-L50)

```diff
-         this.host = rx
-       }
-       setHost(xx) {
-         this.host = null !== xx && void 0 !== xx ? xx : rx
-       }
-       supports(xx) {
-         return this.host.tools.has(xx)
-       }
-       downloadScene(xx, Ex) {
-         return this.host.downloadScene(xx, Ex)
-       }
-       setAmbientLightIntensity(xx) {
-         return this.host.setAmbientLightIntensity(xx)
-       }
-       capturePhoto(xx, Ex, Hx) {
-         return this.host.capturePhoto(xx, Ex, Hx)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ip.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, qp.e.subscribe("appManagerUpdated|soundVolume", (pp => {
+           const op = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const gp of op) gp.setGlobalVolume(pp)
+         }))
+       }
+       play(pp, op) {
+         var gp;
+         let zp, Op = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (gp = (0, bp.g)()) || void 0 === gp ? void 0 : gp.dW,
+           Dp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jp.e,
+           ap = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jp.g,
+           Ip = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var qp;
+         (0, bp.g)() ? zp = !!Array.isArray(Op) || (0, Bp.e)(Op) !== (null === (qp = (0, bp.g)()) || void 0 === qp ? void 0 : qp.dW): zp = !1;
+         const Cp = (0, Zp.j)(pp),
+           Up = this.loadSound(zp ? this.spatialSounds : this.stereoSounds, pp);
+         if (!zp) {
+ ... (81 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L10` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L4) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L4-L10)

```diff
-   37331: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Kx
-     });
-     const Kx = new Set(["chunkBorders"])
-   },
-   37328: (xx, Ex, Hx) => {
+   41146: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L12-L13` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L6) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L12-L13)

```diff
-       coreDevTools: () => rx,
-       devTools: () => vx
+       GiftOpening: () => Do
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L15` → after: `L8-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L8-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L8-L663) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L15)

```diff
-     var Kx = Hx(1520);
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(18),
+       ap = gp(1981),
+       Bp = gp(38399),
+       Ip = gp(6654),
+       lp = gp(1954),
+       bp = gp(1875),
+       jp = gp(4208),
+       qp = gp(4764),
+       Cp = gp(4191),
+       ip = gp(1437),
+       Up = gp(5898),
+       rp = gp(1620);
+ ... (640 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L17-L19` → after: `L665-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L665-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L665-L671) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L17-L19)

```diff
-       tools: Hx(37331).e,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
+       classic: {
+         gravity: 1e3,
+         speed: [380, 760],
+         lifeMs: [1e3, 1500],
+         drag: .35,
+         bounce: !1,
+         flutter: !0
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L21-L22` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L673-L679) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L21-L22)

```diff
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
+       blocks: {
+         gravity: 1500,
+         speed: [320, 700],
+         lifeMs: [1100, 1500],
+         drag: .6,
+         bounce: !0,
+         flutter: !1
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L24-L25` → after: `L681-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L681-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L681-L687) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L24-L25)

```diff
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
+       sweater: {
+         gravity: 260,
+         speed: [200, 480],
+         lifeMs: [1600, 2200],
+         drag: .2,
+         bounce: !1,
+         flutter: !1
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L27-L28` → after: `L689-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L689-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L689-L695) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L27-L28)

```diff
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
+       festive: {
+         gravity: 900,
+         speed: [360, 700],
+         lifeMs: [1100, 1500],
+         drag: .35,
+         bounce: !1,
+         flutter: !1
```

#### 8. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L33` → after: `L1352-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1352-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L1352-L1355) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L33)

```diff
-         this.host = rx
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ip.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, qp.e.subscribe("appManagerUpdated|soundVolume", (pp => {
+           const op = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const gp of op) gp.setGlobalVolume(pp)
+         }))
```

#### 9. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L35-L36` → after: `L1357-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1357-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L1357-L1401) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L35-L36)

```diff
-       setHost(xx) {
-         this.host = null !== xx && void 0 !== xx ? xx : rx
+       play(pp, op) {
+         var gp;
+         let zp, Op = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (gp = (0, bp.g)()) || void 0 === gp ? void 0 : gp.dW,
+           Dp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jp.e,
+           ap = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jp.g,
+           Ip = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var qp;
+         (0, bp.g)() ? zp = !!Array.isArray(Op) || (0, Bp.e)(Op) !== (null === (qp = (0, bp.g)()) || void 0 === qp ? void 0 : qp.dW): zp = !1;
+         const Cp = (0, Zp.j)(pp),
+           Up = this.loadSound(zp ? this.spatialSounds : this.stereoSounds, pp);
+         if (!zp) {
+           const pp = Up.play(Ip);
+           return pp.setRelativeVolume(op), pp
+         }
+         const rp = (0, bp.g)(),
+           dp = Array.isArray(Op) ? Op : rp.iJ.kS(Op),
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L38-L39` → after: `L1403-L1406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1403-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L1403-L1406) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L38-L39)

```diff
-       supports(xx) {
-         return this.host.tools.has(xx)
+       preload(pp) {
+         const op = (0, Zp.n)(pp) ? [pp] : (0, Zp.w)(pp);
+         if (0 === op.length) throw new Error(`Invalid sound name ${pp} (no sound has it or starts with it)`);
+         for (const gp of op) this.loadSound(this.stereoSounds, gp)
```

#### 11. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L41-L42` → after: `L1408-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1408-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L1408-L1424) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L41-L42)

```diff
-       downloadScene(xx, Ex) {
-         return this.host.downloadScene(xx, Ex)
+       preloadAtIdle(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dp.d;
+         const gp = pp.filter((pp => !this.idlePreloads.has(pp)));
+         for (const Tp of gp) this.idlePreloads.add(Tp);
+         const Zp = this.idlePreloadGeneration;
+         (0, rp.c)(gp, {
+           ...op,
+           Qo: () => Zp !== this.idlePreloadGeneration,
+           fetchFile: pp => {
+             this.idlePreloads.delete(pp);
+             try {
+               return this.preload(pp), Promise.resolve()
+             } catch (op) {
+               return Promise.reject(op)
+             }
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L44-L45` → after: `L1426-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1426-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L1426-L1434) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L44-L45)

```diff
-       setAmbientLightIntensity(xx) {
-         return this.host.setAmbientLightIntensity(xx)
+       loadSound(pp, op) {
+         const gp = pp[op];
+         if (gp) return gp;
+         const Tp = this.makeSound(pp, op);
+         for (const Op of null !== (zp = (0, Zp.r)(op)) && void 0 !== zp ? zp : []) {
+           var zp;
+           pp[Op] || this.makeSound(pp, Op)
+         }
+         return Tp
```

#### 13. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L47-L48` → after: `L1436-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1436-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L1436-L1439) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L47-L48)

```diff
-       capturePhoto(xx, Ex, Hx) {
-         return this.host.capturePhoto(xx, Ex, Hx)
+       makeSound(pp, op) {
+         (0, dp.g)(op);
+         const gp = new yp(op, Cp.b.get("soundVolume"));
+         return pp[op] = gp, gp
```

#### 14. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L50-L51` → after: `L1441-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1441-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L1441-L1442) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L50-L51)

```diff
-       snapshotNextFrame() {
-         return this.host.snapshotNextFrame()
+       freeSoundsAfterGame() {
+         (0, Vp.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 15. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L53-L56` → after: `L1444-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L1444-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/256.js#L1444-L1448) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/256.js#L53-L56)

```diff
-     };
-     (0, Kx.P)((() => {
-       vx.setHost(rx)
-     }))
+       freeSounds() {
+         for (const pp of [this.stereoSounds, this.spatialSounds])
+           for (const [op, gp] of Object.entries(pp)) !Up.b.has((0, Zp.j)(op)) && gp.loaded() && (gp.unloadOnceIdle(), delete pp[op])
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [257];
+ export const ids = [255, 257];
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L4)

```diff
-   40274: (xx, Ex, Hx) => {
+   41174: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L6-L8)

```diff
-       isMoreOptionsInFooter: () => Wx,
-       isOnboardingShort: () => ix,
-       showOnboardingPopup: () => zx
+       openTeamRace: () => bo,
+       showTeamRaceResult: () => jo
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L10-L11` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L9-L10) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L10-L11)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
+     gp(4576), gp(38502), gp(38507);
+     var Zp = gp(1396),
```

#### 5. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L13-L32` → after: `L12-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L12-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L12-L41) · [Before (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L13-L32)

```diff
-       Bx = Hx(1391),
-       ox = Hx(1499),
-       fx = Hx(1662),
-       cx = Hx(2706),
-       Tx = Hx(1772),
-       px = Hx(1505),
-       hx = Hx(1124),
-       Px = Hx(6189),
-       Zx = Hx(1891),
-       jx = Hx(468),
-       Yx = Hx(1884),
-       Sx = Hx(3058),
-       dx = Hx(1331),
-       Gx = Hx(37602),
-       ux = Hx(3978),
-       ax = Hx(2764),
- ... (4 more removed lines; see GitHub link above)
+       zp = gp(64),
+       Op = gp(1521),
+       Dp = gp(1840),
+       ap = gp(37630),
+       Bp = gp(4130),
+       Ip = gp(1875),
+       lp = gp(3170),
+       bp = gp(1954),
+       jp = gp(1962),
+       qp = gp(4208),
+       Cp = gp(4782),
+       ip = gp(4904),
+       Up = gp(2073),
+       rp = gp(4861),
+       dp = gp(4976),
+       Vp = gp(4031),
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L36-L37` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L45) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L36-L37)

```diff
-         open: Ex,
-         onToggle: Hx
+         team: op
```

#### 7. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L41-L52` → after: `L49-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L49-L54) · [Before (L41-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L41-L52)

```diff
-       } = (0, Bx.J)();
-       return (0, Ax.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": Ex,
-         "aria-controls": Ex ? bx : void 0,
-         onClick: () => {
-           Ex || (0, Px.m)("more"), Hx()
-         },
-         children: [Kx("homePage:onboardingMoreOptions"), (0, Ax.jsx)(tx.c, {
-           name: Ex ? "caret-up" : "caret-down"
-         })]
+       } = (0, Op.D)();
+       return (0, yp.jsxs)("span", {
+         className: Tp()("TeamRaceTeamName", Jp(op)),
+         children: [(0, yp.jsx)(Ap.d, {
+           team: op
+         }), " ", sp(gp, op)]
```

#### 8. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L61-L69` → after: `L59-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L59-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L59-L79) · [Before (L61-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L61-L69)

```diff
-       return Yx.c.default.colourGroups[xx].colours.map(((xx, Ex) => {
-         let {
-           rbg: Hx,
-           order: Kx
-         } = xx;
-         return {
-           rbg: Hx,
-           order: Kx,
-           index: Ex
+       const [op, gp] = pp.teams, Zp = op.superGems + gp.superGems;
+       if (Zp <= 0 || op.superGems === gp.superGems) return [50, 50];
+       const Tp = op.superGems > gp.superGems,
+         [zp, Op] = Tp ? [op.superGems, gp.superGems] : [gp.superGems, op.superGems],
+         Dp = Op > 0 ? Math.min(Math.ceil(100 * zp / Zp), 99) : 100;
+       return Tp ? [Dp, 100 - Dp] : [100 - Dp, Dp]
+     }
+ 
+     function Mp(pp) {
+       let {
+         race: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, Op.D)(), [Zp, Dp] = op.teams, ap = kp(op), Bp = ap[0], [Ip, lp] = (0, zp.useState)(50);
+       return (0, zp.useEffect)((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L71` → after: `L81-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L81-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L81-L185) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L71)

```diff
-       })).sort(((xx, Ex) => xx.order - Ex.order))
+       }), [Bp]), (0, yp.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, yp.jsx)("div", {
+           className: "TeamRaceVersusTeams",
+           children: op.teams.map(((pp, Zp) => {
+             let {
+               team: Op
+             } = pp;
+             return (0, yp.jsxs)(zp.Fragment, {
+               children: [1 === Zp && (0, yp.jsx)("div", {
+                 className: "TeamRaceVs",
+                 children: gp("teamRace:vs")
+               }), (0, yp.jsxs)("div", {
+                 className: Tp()("TeamRaceCrest", Jp(Op), {
+                   TeamRaceCrestOwn: Op === op.own.team
+                 }),
+ ... (89 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L78-L80` → after: `L201-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L201-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L201-L340) · [Before (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L78-L80)

```diff
-       if (void 0 === Ex || "default" !== (null === (Hx = (0, Sx.m)(xx, Ex)) || void 0 === Hx ? void 0 : Hx.cosmeticPack)) return null;
-       const Kx = (0, Sx.i)(Ex);
-       return Kx && [Kx[0], Number(Kx[1])]
+       let {
+         prizes: gp,
+         piece: Zp,
+         className: zp,
+         onOpen: Dp
+       } = pp;
+       const {
+         t: ap
+       } = (0, Op.D)(), {
+         pack: Bp,
+         cut: lp
+       } = mp(gp, Zp), bp = null !== (op = null === Bp ? null : (0, rp.e)(Bp)) && void 0 !== op ? op : (0, Sp.j)(Xp), jp = Tp()("TeamRaceArt", zp, {
+         TeamRaceArtFeet: lp
+       }), qp = (0, yp.jsx)("img", {
+         src: bp,
+         alt: "",
+ ... (124 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L84` → after: `L344-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L344-L348) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L84)

```diff
-       return `${xx}_${Ex}_${Hx}`
+       return "boots" === gp ? function(pp, op) {
+         return null === op ? pp("teamRace:skinBoots") : (0, Vp.k)(op)
+       }(pp, op.restPack) : function(pp, op) {
+         return null === op ? pp("teamRace:fullSkin") : (0, Vp.k)(op)
+       }(pp, op.topPack)
```

#### 12. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L89-L92` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L354-L356) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L89-L92)

```diff
-         label: Ex,
-         colours: Hx,
-         picked: Kx,
-         onPick: rx
+         labelKey: op,
+         gems: gp,
+         options: Zp
```

#### 13. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L96` → after: `L360-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L360-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L360-L392) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L96)

```diff
-       } = (0, Bx.J)();
+       } = (0, Op.D)(), [zp, Dp = ""] = Tp(op, {
+         ...Zp,
+         gems: tp
+       }).split(tp).map((pp => pp.replace(/^ | $/g, "\xa0")));
+       return (0, yp.jsxs)(yp.Fragment, {
+         children: [zp, void 0 === gp ? (0, yp.jsx)(qp.e, {}) : (0, yp.jsx)(qp.b, {
+           amount: gp
+         }), Dp]
+       })
+     }
+ 
+     function fp(pp, op) {
+       return null !== op && op <= pp.topPlaces ? "top" : null !== op && op <= pp.prizePlaces ? "skin" : "rest"
+     }
+ 
+     function Kp(pp) {
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L98-L101` → after: `L394-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L394-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L394-L408) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L98-L101)

```diff
-         className: "OnboardingColours",
-         children: [(0, Ax.jsx)("div", {
-           className: "OnboardingColoursLabel",
-           children: Ex
+         className: "TeamRacePrizeShow",
+         children: [(0, yp.jsx)(Yp, {
+           prizes: Dp,
+           piece: "skin",
+           onOpen: () => {
+             Zp("skin")
+           },
+           children: (0, yp.jsxs)("div", {
+             className: "TeamRaceHeroLabel SmallTextBold",
+             children: [(0, yp.jsx)(Ap.d, {
+               team: gp
+             }), " ", zp("teamRace:ifTeamWins", {
+               team: ap
+             })]
+           })
```

#### 15. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L103-L106` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L410-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L410-L411) · [Before (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L103-L106)

```diff
-           className: "OnboardingSwatches",
-           role: "radiogroup",
-           "aria-label": Ex,
-           children: Hx.map(((xx, Ex) => {
+           className: "TeamRaceTiers",
+           children: lp.map((pp => {
```

#### 16. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L108-L109` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L413-L414) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L108-L109)

```diff
-               rbg: Hx,
-               index: Bx
+               piece: op,
+               title: gp
```

#### 17. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L111` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L416-L417) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L111)

```diff
-             return (0, Ax.jsx)("button", {
+             const Op = hp(zp, Dp, op);
+             return (0, yp.jsxs)("button", {
```

#### 18. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L113-L122` → after: `L419-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L419-L420) · [Before (L113-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L113-L122)

```diff
-               className: vx()("OnboardingSwatch", {
-                 OnboardingSwatchSelected: Bx === Kx
-               }),
-               style: {
-                 backgroundColor: `rgb(${Hx.join(",")})`
-               },
-               role: "radio",
-               "aria-checked": Bx === Kx,
-               "aria-label": ox("homePage:onboardingColour", {
-                 number: Ex + 1
+               className: Tp()("TeamRaceTier", `TeamRaceTier-${op}`, {
+                 TeamRaceTierOwn: Bp === op
```

#### 19. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L126` → after: `L425-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L425-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L425-L444) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L126)

```diff
-               }
+               },
+               children: [(0, yp.jsx)(Gp, {
+                 prizes: Dp,
+                 piece: op
+               }), (0, yp.jsxs)("div", {
+                 className: "TeamRaceTierText",
+                 children: [(0, yp.jsx)("span", {
+                   className: "TeamRaceTierRank SmallTextBold",
+                   children: gp
+                 }), (0, yp.jsx)("span", {
+                   className: "TeamRaceTierPrize",
+                   children: Op
+                 })]
+               }), (0, yp.jsx)(Ip.e, {
+                 className: "TeamRaceTierZoom",
+                 name: "magnifying-glass-plus"
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L135-L137` → after: `L453-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L453-L456) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L135-L137)

```diff
-         moreOptions: Ex,
-         onToggleMoreOptions: Hx,
-         moreOptionsBelowPresets: rx
+         race: op,
+         team: gp,
+         piece: Zp,
+         back: zp
```

#### 21. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L141-L190` → after: `L460-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L460-L462) · [Before (L141-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L141-L190)

```diff
-       } = (0, Bx.J)(), {
-         userContext: fx,
-         isUserContextUpdating: cx
-       } = (0, Rx.c)(), [, Tx] = (0, Kx.useReducer)((xx => xx + 1), 0), px = (0, Kx.useRef)({}), hx = (0, Kx.useRef)(null), Zx = (0, Kx.useRef)({}), Yx = (0, ax.b)(), Sx = {
-         ...fx.getPlayerCosmetics(),
-         ...hx.current
-       }, tx = (0, Kx.useRef)(null);
-       (0, Kx.useEffect)((() => {
-         var xx;
-         Ex && (null === (xx = tx.current) || void 0 === xx || xx.scrollIntoView({
-           block: "nearest"
-         }))
-       }), [Ex]);
-       const wx = (xx, Ex) => {
-           (0, Gx.d)(xx, Object.entries(Ex)), Yx.current ? Tx() : xx.publishUpdateIfCurrent()
-         },
- ... (34 more removed lines; see GitHub link above)
+       } = (0, Op.D)(), ap = op.prizes[gp], Bp = sp(Dp, gp), lp = wp(ap, Zp);
+       return (0, yp.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
```

#### 22. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L192-L269` → after: `L464-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L464-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L464-L494) · [Before (L192-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L192-L269)

```diff
-           className: "OnboardingPresets",
-           children: nx.map(((xx, Ex) => {
-             let [Hx, {
-               cosmetics: Kx
-             }] = xx;
-             const rx = function(xx, Ex) {
-               return Object.entries(Ex).every((Ex => {
-                 let [Hx, Kx] = Ex;
-                 return "skin" === Hx || ("eyes" === Hx ? (null === (rx = Xx("eyes", xx.eyes)) || void 0 === rx ? void 0 : rx[0]) === (null === (vx = Xx("eyes", Kx)) || void 0 === vx ? void 0 : vx[0]) : xx[Hx] === Kx);
-                 var rx, vx
-               }))
-             }(Sx, Kx);
-             return (0, Ax.jsx)("button", {
-               type: "button",
-               className: vx()("OnboardingPreset", {
-                 OnboardingPresetSelected: rx
- ... (62 more removed lines; see GitHub link above)
+           className: "PremiumCurrencyPurchaseTitle SmallTextBold",
+           children: hp(Dp, ap, Zp)
+         }), (0, yp.jsxs)("div", {
+           className: "TeamRacePrizeDetailStage",
+           children: [(0, yp.jsx)(vp.c, {
+             outfit: lp
+           }), Wp(ap, Zp) && (0, yp.jsx)("div", {
+             className: "TeamRaceArtComing SmallTextBold",
+             children: Dp("teamRace:artComingSoon")
+           })]
+         }), null === op.result && (0, yp.jsxs)("div", {
+           className: "TeamRacePrizeDetailWho SmallTextBold",
+           children: ["boots" === Zp ? Dp("teamRace:bootsGoTo", {
+             team: Bp
+           }) : Dp("teamRace:skinGoesTo", {
+             team: Bp,
+ ... (15 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L275-L277` → after: `L504-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L504-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L504-L520) · [Before (L275-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L275-L277)

```diff
-     var Ix = Hx(917),
-       lx = Hx(113),
-       yx = Hx(2693);
+ 
+     function po(pp, op) {
+       const [gp, Zp] = (0, zp.useState)(null);
+       return [null === gp ? null : (0, yp.jsx)(Np, {
+         race: pp,
+         team: gp.team,
+         piece: gp.piece,
+         back: () => {
+           Zp(null)
+         }
+       }), function(pp) {
+         Zp({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : op,
+           piece: pp
+         })
+       }]
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L281-L284` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L524) · [Before (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L281-L284)

```diff
-         disabled: Ex,
-         loading: Hx,
-         onPress: Kx,
-         withIcon: rx
+         race: op
```

#### 25. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L288-L296` → after: `L528-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L528-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L528-L546) · [Before (L288-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L288-L296)

```diff
-       } = (0, Bx.J)();
-       return (0, Ax.jsxs)(Tx.f, {
-         className: "OnboardingSignInButton",
-         disabled: Ex,
-         loading: Hx,
-         onClick: Kx,
-         children: [rx && (0, Ax.jsx)(tx.c, {
-           name: "user"
-         }), vx("appPrompts:signInAction")]
+       } = (0, Op.D)(), {
+         team: Zp,
+         place: Tp,
+         prizeCutoff: zp,
+         superGems: Dp
+       } = op.own, ap = sp(gp, Zp);
+       if (null !== op.result) return null;
+       if (Dp > 0 && "rest" !== fp(op, Tp) || null === zp) return null;
+       const Bp = Math.max(zp - Dp + 1, 1);
+       return (0, yp.jsx)("span", {
+         className: "TeamRaceStanding",
+         children: (0, yp.jsx)(ep, {
+           labelKey: "teamRace:gemsToTopPlayers",
+           gems: Bp,
+           options: {
+             team: ap,
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L303-L315` → after: `L565-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L565-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L565-L649) · [Before (L303-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L303-L315)

```diff
-       } = (0, Bx.J)();
-       return (0, Ax.jsxs)("div", {
-         className: "OnboardingSignIn",
-         children: [(0, Ax.jsx)(tx.c, {
-           className: "OnboardingSignInIcon",
-           name: "user"
-         }), (0, Ax.jsxs)("div", {
-           className: "OnboardingSignInText",
-           children: [(0, Ax.jsx)("span", {
-             children: Ex("appPrompts:signInTitle")
-           }), (0, Ax.jsx)("span", {
-             className: "OnboardingSignInOptional",
-             children: Ex("appPrompts:optional")
+       } = (0, Op.D)(), {
+         place: jp,
+         superGems: ip,
+         isOwn: Up,
+         player: rp
+       } = Zp, dp = fp(op, jp), Vp = null !== jp && jp <= Zo.length ? Zo[jp - 1] : null, vp = null === op.result, Sp = Ep(dp), Rp = op.prizes[gp], Fp = sp(bp, gp), Ap = Tp()("SeasonGiftingRow", {
+         SeasonGiftingRowOwn: Up,
+         SeasonGiftingOwnRow: null === rp
+       }), Jp = (0, yp.jsxs)(yp.Fragment, {
+         children: [(0, yp.jsx)("span", {
+           className: Tp()("SeasonGiftingRank", {
+             TeamRaceMedal: null !== Vp
+           }, null !== Vp && `TeamRaceMedal-${Vp}`),
+           children: null === jp ? "-" : jp.toLocaleString()
+         }), null === rp ? (0, yp.jsx)("span", {
+           className: "SeasonGiftingPlayer",
+ ... (69 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L332-L389` → after: `L669-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L669-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L669-L690) · [Before (L332-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L332-L389)

```diff
-       } = (0, Bx.J)(), {
-         userContext: Hx,
-         isUserContextUpdating: rx
-       } = (0, Rx.c)(), vx = rx ? null : Hx.getPlayerName(), ox = (0, Kx.useRef)(null), [fx, cx] = (0, Kx.useState)((() => null === vx ? (0, Mx.f)() : null)), [px, hx] = (0, Kx.useState)(null), [Zx, jx] = (0, Kx.useState)(!1), [Yx, Sx] = (0, Kx.useState)(!1), dx = (0, Kx.useRef)(" … [truncated]
-         ox.current && (ox.current.value = xx), cx(xx)
-       }, Fx = (0, Kx.useRef)(!1);
-       (0, Kx.useEffect)((() => {
-         var xx, Ex;
-         !Yx && Fx.current && (Fx.current = !1, null === (xx = ox.current) || void 0 === xx || xx.focus(), null === (Ex = ox.current) || void 0 === Ex || Ex.select())
-       }), [Yx]);
-       const Xx = (0, Kx.useRef)(null);
-       (0, Kx.useEffect)((() => {
-         var xx;
-         null !== px && (null === (xx = Xx.current) || void 0 === xx || xx.scrollIntoView({
-           block: "nearest"
-         }))
- ... (42 more removed lines; see GitHub link above)
+       } = (0, Op.D)(), {
+         team: Cp,
+         top: ip
+       } = gp, Up = pp => {
+         lp(Cp, Ip === pp ? null : pp)
+       }, rp = "loaded" === Dp, dp = rp && ip.some((pp => pp.isOwn)), Vp = rp && op.own.team === Cp && !dp && op.own.superGems > 0, vp = (0, zp.useRef)(null), Sp = (0, zp.useRef)(null), Rp = (0, zp.useRef)(!1);
+       return (0, zp.useEffect)((() => {
+         const pp = vp.current,
+           op = Sp.current;
+         if (Rp.current || null === pp || 0 === pp.clientHeight) return;
+         const gp = bp[Cp];
+         null !== gp ? (pp.scrollTop = gp, Rp.current = !0) : null !== op && (pp.scrollTop = op.offsetTop - pp.offsetTop - pp.clientHeight / 2, Rp.current = !0)
+       }), [dp, ap, rp, bp, Cp]), (0, yp.jsxs)("section", {
+         className: Tp()("SeasonGiftingCard SeasonGiftingLeaderboard TeamRaceList", Jp(Cp)),
+         children: [(0, yp.jsxs)("h2", {
+           className: "SeasonGiftingCardTitle",
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L391-L411` → after: `L692-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L692-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L692-L699) · [Before (L391-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L391-L411)

```diff
-           })) : gx()
-         };
-       (0, Kx.useEffect)((() => {
-         if (!Yx || null !== vx || !bx.current) return;
-         const xx = setTimeout((() => {
-           bx.current = !1, Sx(!1), Vx(nx, {
-             kind: "noAccount"
-           })
-         }), 2e4);
-         return () => {
-           clearTimeout(xx)
-         }
-       }), [Yx, vx]), (0, Kx.useEffect)((() => {
-         if (null === vx) return;
-         const xx = ux.current && "Ap" === dx.current && Hx.isLoggedIn();
-         ux.current = !1, Qx.current = null, "noAccount" === (null === px || void 0 === px ? void 0 : px.kind) && hx(null), xx && Dx(vx), bx.current && (bx.current = !1, Sx(!1), yx(xx ? vx : nx))
- ... (5 more removed lines; see GitHub link above)
+           })]
+         }), !rp && (0, yp.jsx)("div", {
+           className: "SeasonGiftingStatus",
+           children: "error" === Dp ? qp("teamRace:leaderboardError") : (0, yp.jsx)(jp.d, {})
+         }), rp && 0 === ip.length && !Vp && (0, yp.jsx)("p", {
+           className: "SeasonGiftingLeaderboardEmpty",
+           children: qp("teamRace:noScoreYet")
+         }), rp && ip.length > 0 && (0, yp.jsx)("ol", {
```

#### 29. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L413-L414` → after: `L701-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L701-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L701-L703) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L413-L414)

```diff
-           onFocus: xx => {
-             xx.target === ox.current && jx(!0)
+           className: "SeasonGiftingRows",
+           onScroll: pp => {
+             bp[Cp] = pp.currentTarget.scrollTop
```

#### 30. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L416-L457` → after: `L705-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L705-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L705-L731) · [Before (L416-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L416-L457)

```diff
-           children: [(0, Ax.jsx)("div", {
-             className: "OnboardingSubtitle",
-             children: Ex("general:name")
-           }), null === nx && (0, Ax.jsx)(mx.d, {}), null !== nx && (0, Ax.jsxs)("div", {
-             className: "OnboardingNameRow",
-             children: [(0, Ax.jsx)(Lx.b, {
-               className: "OnboardingNameInput",
-               ariaLabel: Ex("general:name"),
-               maxLength: Mx.g,
-               defaultValue: nx,
-               domRef: ox,
-               forcedText: Yx ? nx : null,
-               onEnter: () => {
-                 var xx;
-                 null === (xx = ox.current) || void 0 === xx || xx.blur()
-               },
- ... (26 more removed lines; see GitHub link above)
+           children: ip.map((pp => (0, yp.jsx)(To, {
+             race: op,
+             team: Cp,
+             row: {
+               place: pp.place,
+               superGems: pp.superGems,
+               isOwn: pp.isOwn,
+               player: pp.player
+             },
+             rowKey: pp.place,
+             open: Ip === pp.place,
+             toggle: Up,
+             openPrize: Bp,
+             rowRef: pp.isOwn ? Sp : void 0
+           }, pp.place)))
+         }), Vp && (0, yp.jsxs)("div", {
+ ... (11 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L459-L467` → after: `L733-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L733-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L733-L736) · [Before (L459-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L459-L467)

```diff
-               children: (0, Ax.jsx)(tx.c, {
-                 name: "dice"
-               })
-             })]
-           }), "suffixed" === (null === px || void 0 === px ? void 0 : px.kind) && (0, Ax.jsx)("div", {
-             className: "OnboardingNameNote",
-             children: Ex("homePage:onboardingNameSuffixed", {
-               taken: px.taken,
-               name: px.name
+               rowKey: go,
+               open: Ip === go,
+               toggle: Up,
+               openPrize: Bp
```

#### 32. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L469-L471` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L738-L739) · [Before (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L469-L471)

```diff
-           }), null !== Ux && (0, Ax.jsx)("div", {
-             className: "OnboardingNameNote OnboardingNameError",
-             children: Ux
+           }), (0, yp.jsx)(oo, {
+             race: op
```

#### 33. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L473-L478` → after: `L741-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L741-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L741-L791) · [Before (L473-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L473-L478)

```diff
-         }),
-         submit: () => {
-           if (!Yx && null !== nx) {
-             if (null === vx) {
-               if (lx(nx)) return;
-               return Fx.current = document.activeElement === ox.current, bx.current = !0, Sx(!0), void hx(null)
+         })]
+       })
+     }
+ 
+     function Oo(pp) {
+       let {
+         race: op,
+         lists: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Op.D)(), [Dp, ap] = (0, zp.useState)(op.own.team), [Bp, Ip] = po(op, op.own.team), [lp, bp] = (0, zp.useState)({
+         sun: null,
+         moon: null
+       }), jp = (pp, op) => {
+         bp((gp => ({
+ ... (35 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L480-L486` → after: `L793-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L793-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L793-L813) · [Before (L480-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L480-L486)

```diff
-             yx(nx)
-           }
-         },
-         busy: Yx,
-         ready: null !== nx,
-         hadFocus: Zx
-       }
+           }))
+         }), (0, yp.jsx)("div", {
+           className: "SeasonGifting TeamRaceLists",
+           children: op.teams.map(((pp, Zp) => (0, yp.jsx)("div", {
+             className: Tp()("TeamRaceListSlot", {
+               TeamRaceListShown: pp.team === Dp
+             }),
+             children: (0, yp.jsx)(zo, {
+               race: op,
+               teamState: pp,
+               share: Cp[Zp],
+               lists: gp,
+               shown: pp.team === Dp,
+               openPrize: Ip,
+               openKey: lp[pp.team],
+               setOpenKey: jp,
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L490` → after: `L819-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L819-L821) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L490)

```diff
-       return xx < 500
+       (0, zp.useEffect)((() => {
+         pp && ap.soundManager.play("exp_levelup", .6)
+       }), [pp])
```

#### 36. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L494` → after: `L825-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L825-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L825-L832) · [Before (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L494)

```diff
-       return xx < 320
+       let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       Dp.NotificationProvider.showCustomPopup({
+         body: pp,
+         middleScreenPopupClassName: Tp()("PremiumCurrencyPurchasePopup TeamRacePopup", {
+           TeamRacePopupWide: op
+         }),
+         unlockPointerKey: "teamRace"
+       })
```

#### 37. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L497-L508` → after: `L835-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L835-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L835-L926) · [Before (L497-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L497-L508)

```diff
-     function zx() {
-       const xx = {
-           finished: !1,
-           signIn: !1
-         },
-         Ex = {
-           press: null
-         };
-       return fx.NotificationProvider.showCustomPopup({
-         body: Hx => (0, Ax.jsx)(Nx, {
-           onFinish: Ex => {
-             xx.finished || ((0, Px.i)(), Ex && (0, Px.x)(), xx.finished = !0, xx.signIn = Ex, Hx())
+     function bo(pp, op) {
+       null !== pp.result ? ((0, Do.f)("result", pp.raceId, op), jo(pp, pp.result, !0)) : (0, Do.e)("intro", pp.raceId, op) ? qo(pp) : ((0, Do.f)("intro", pp.raceId, op), Io((op => (0, yp.jsx)(io, {
+         race: pp,
+         close: op
+       }))))
+     }
+ 
+     function jo(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       Io((Zp => (0, yp.jsx)(So, {
+         race: pp,
+         result: op,
+         close: Zp,
+         sting: gp
+       })))
+     }
+ ... (76 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L510-L518` → after: `L928-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L928-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L928-L946) · [Before (L510-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L510-L518)

```diff
-           doneRef: Ex
-         }),
-         middleScreenPopupClassName: "OnboardingPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         aboveTouchKeyboard: !0,
-         dismiss: () => {
-           var xx;
-           null === (xx = Ex.press) || void 0 === xx || xx.call(Ex)
+           children: Zp("teamRace:letsGo")
+         })]
+       })
+     }
+ 
+     function Uo(pp) {
+       let {
+         race: op,
+         close: gp,
+         from: Zp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, Op.D)();
+       return (0, yp.jsxs)(bp.Y, {
+         className: "TeamRaceLeaderboardLink",
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L520-L522` → after: `L948-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L948-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L948-L958) · [Before (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L520-L522)

```diff
-         onClose: () => {
-           xx.finished || (0, Px.f)(), xx.signIn && (0, cx.g)()
-         }
+         onClick: () => {
+           gp(),
+             function(pp) {
+               Io((() => (0, yp.jsx)(Co, {
+                 opened: pp
+               })), !0)
+             }(op)
+         },
+         children: [(0, yp.jsx)(Ip.e, {
+           name: "ranking-star"
+         }), " ", Tp("teamRace:leaderboard")]
```

#### 40. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L528-L529` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L964-L965) · [Before (L528-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L528-L529)

```diff
-         onFinish: Ex,
-         doneRef: Hx
+         race: op,
+         close: gp
```

#### 41. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L533-L599` → after: `L969-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L969-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L969-L1102) · [Before (L533-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L533-L599)

```diff
-       } = (0, Bx.J)(), [fx, cx] = (0, Kx.useState)(!1), Zx = (0, Kx.useRef)(!1), jx = Ox((() => {
-         Ex(Zx.current)
-       })), Yx = xx => {
-         Zx.current = xx, cx(xx), jx.submit()
-       };
-       (0, Kx.useEffect)((() => {
-         !jx.busy && fx && cx(!1)
-       }), [jx.busy, fx]);
-       const Sx = jx.busy ? fx ? "signIn" : "done" : null,
-         dx = xx => ({
-           loading: Sx === xx,
-           disabled: !jx.ready || null !== Sx && Sx !== xx
-         }),
-         Gx = jx.ready && !jx.busy ? () => {
-           Yx(!1)
-         } : null,
- ... (51 more removed lines; see GitHub link above)
+       } = (0, Op.D)(), {
+         team: zp,
+         superGems: Dp,
+         place: ap
+       } = op.own, Bp = sp(Zp, zp);
+       return (0, yp.jsxs)("div", {
+         className: Tp()("TeamRaceYou SmallTextBold", Jp(zp)),
+         children: [(0, yp.jsxs)("span", {
+           className: "TeamRaceYouScore",
+           children: [(0, yp.jsx)(Ap.d, {
+             team: zp
+           }), 0 === Dp && Zp("teamRace:yourTeam", {
+             team: Bp
+           }), Dp > 0 && (0, yp.jsxs)(yp.Fragment, {
+             children: [(0, yp.jsx)(ep, {
+               labelKey: "teamRace:yourScore",
+ ... (118 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L601-L609` → after: `L1104-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1104-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1104-L1165) · [Before (L601-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L601-L609)

```diff
-         children: [(0, Ax.jsx)(px.e, {
-           children: rx("homePage:onboardingTitle")
-         }), (0, Ax.jsxs)("div", {
-           className: "OnboardingBody",
-           ref: Dx,
-           children: [jx.field, (0, Ax.jsx)(Vx, {
-             moreOptions: bx,
-             onToggleMoreOptions: Xx,
-             moreOptionsBelowPresets: !Fx
+         children: [(0, yp.jsxs)("div", {
+           className: Tp()("PremiumCurrencyPurchaseTitle SmallTextBold TeamRaceOwnTeam TeamRaceResultTitle", Jp(ap)),
+           children: [ip && (0, yp.jsxs)(yp.Fragment, {
+             children: [(0, yp.jsx)(Ip.e, {
+               name: "trophy"
+             }), " ", Dp("teamRace:won", {
+               team: rp
+             })]
+           }), !ip && (0, yp.jsxs)(yp.Fragment, {
+             children: [(0, yp.jsx)(Ap.d, {
+               team: ap
+             }), " ", Dp("teamRace:otherTeamWon", {
+               team: sp(Dp, ap)
+             })]
+           })]
+         }), null !== lp && (0, yp.jsxs)(Yp, {
+ ... (46 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L615-L622` → after: `L1168-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1168-L1172) · [Before (L615-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L615-L622)

```diff
-           className: "OnboardingFooter",
-           children: [Fx && (0, Ax.jsx)(Qx, {
-             open: bx,
-             onToggle: Xx
-           }), ux && Fx && (0, Ax.jsx)(Ux, {
-             ...dx("signIn"),
-             onPress: tx,
-             withIcon: !0
+           className: "TeamRaceActions",
+           children: [(0, yp.jsx)(Uo, {
+             race: op,
+             close: Zp,
+             from: "result"
```

#### 44. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L624-L626` → after: `L1174-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1174-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1174-L1178) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L624-L626)

```diff
-             className: "OnboardingPrimaryButton",
-             padDefaultFocus: !0,
-             ...dx("done"),
+             className: "TeamRaceAction",
+             analyticsClick: null !== vp ? {
+               id: "team_race.wear_it",
+               value: null !== lp && void 0 !== lp ? lp : void 0
+             } : void 0,
```

#### 45. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L628` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1180) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L628)

```diff
-               Yx(!1)
+               Zp(), null !== vp && (0, Bp.d)("packGranted")
```

#### 46. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L630` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1182) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L630)

```diff
-             children: rx("homePage:onboardingDone")
+             children: Dp(null !== vp ? "teamRace:wearIt" : "general:ok")
```

#### 47. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L636` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1188) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L636)

```diff
-   37602: (xx, Ex, Hx) => {
+   38399: (pp, op, gp) => {
```

#### 48. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L638` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1190) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L638)

```diff
-       d: () => Bx
+       c: () => zp
```

#### 49. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L640-L670` → after: `L1192-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1192-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1192-L1209) · [Before (L640-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L640-L670)

```diff
-     var Kx = Hx(2437),
-       rx = Hx(1834);
-     const vx = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(xx, Ex) {
-         xx !== this.userContext && this.sendHeld(), this.userContext = xx;
-         for (const [Kx, rx] of Ex) this.pending.set(Kx, rx);
-         if (null !== this.timer) return;
-         const Hx = this.lastSentAt + 1100 - Date.now();
-         Hx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), Hx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (15 more removed lines; see GitHub link above)
+     const Zp = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Tp = {
+         ...Zp,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       zp = {
+         player: Zp,
+         store: Tp,
+         showcase: {
+           ...Tp,
+ ... (2 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L684` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1212) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L684)

```diff
-   37337: (xx, Ex, Hx) => {
+   37643: (pp, op, gp) => {
```

#### 51. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L686-L689` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1214) · [Before (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L686-L689)

```diff
-       e: () => dx,
-       i: () => cx,
-       l: () => jx,
-       m: () => Zx
+       e: () => Tp
```

#### 52. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L691-L701` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1216) · [Before (L691-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L691-L701)

```diff
-     var Kx = Hx(727),
-       rx = Hx(1460),
-       vx = Hx(1404),
-       Bx = Hx(1331),
-       ox = Hx(2177);
-     const fx = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
+     var Zp = gp(3329);
```

#### 53. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L704` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1219) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L704)

```diff
-       return fx[xx]
+       return pp === (0, Zp.g)().iW ? (0, Zp.g)().dW : pp
```

#### 54. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L706-L727` → after: `L1221-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1221-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1221-L1386) · [Before (L706-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L706-L727)

```diff
- 
-     function Tx(xx) {
-       return (0, ox.c)(xx) ? "outdated" : xx instanceof Kx.c ? 429 === xx.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function px(xx, Ex, Hx) {
-       return (0, Bx.postJsonWithMetricsCookiesAndJsonResponse)(`${vx.clientSideServerUrls.indexUrl}${Ex}`, Hx, {
-         retries: 3
-       }, xx.getMetricsCookies()).catch((xx => (console.error("Bad response from the server when trying to change name:", Ex, xx), {
-         outcome: "failed",
-         failure: Tx(xx)
-       })))
-     }
- 
-     function hx(xx) {
-       return "outcome" in xx && "failed" === xx.outcome
- ... (6 more removed lines; see GitHub link above)
+   },
+   37630: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       soundManager: () => sp,
+       soundVolumes: () => Fp
+     });
+     var Zp = gp(12324),
+       Tp = gp(937),
+       zp = gp(7501),
+       Op = gp(12316),
+       Dp = gp(37639),
+       ap = gp(37691),
+       Bp = gp(37643),
+       Ip = gp(455),
+       lp = gp.n(Ip),
+       bp = gp(3329),
+ ... (150 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L730-L762` → after: `L1389-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1389-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1389-L1481) · [Before (L730-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L730-L762)

```diff
-     async function Zx(xx) {
-       const Ex = await px(xx, "/index/name/random", {});
-       return hx(Ex) ? Ex : "err" in Ex ? Px(Ex.err) : (xx.setPlayerName(Ex.name), {
-         outcome: "changed",
-         name: Ex.name
-       })
-     }
-     async function jx(xx, Ex) {
-       const Hx = await px(xx, "/index/name/update", {
-         name: Ex
-       });
-       return hx(Hx) ? Hx : "err" in Hx ? Px(Hx.err) : Hx.nameExists ? {
-         outcome: "taken"
-       } : (xx.setPlayerName(Ex), {
-         outcome: "changed",
-         name: Ex
- ... (17 more removed lines; see GitHub link above)
+     const sp = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ip.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, qp.e.subscribe("appManagerUpdated|soundVolume", (pp => {
+           const op = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const gp of op) gp.setGlobalVolume(pp)
+         }))
+       }
+       play(pp, op) {
+         var gp;
+         let zp, Op = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (gp = (0, bp.g)()) || void 0 === gp ? void 0 : gp.dW,
+           Dp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jp.e,
+           ap = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jp.g,
+           Ip = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var qp;
+         (0, bp.g)() ? zp = !!Array.isArray(Op) || (0, Bp.e)(Op) !== (null === (qp = (0, bp.g)()) || void 0 === qp ? void 0 : qp.dW): zp = !1;
+         const Cp = (0, Zp.j)(pp),
+ ... (77 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L764-L765` → after: `L1483-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L1483-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/257.js#L1483-L1485) · [Before (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/257.js#L764-L765)

```diff
-       return {
-         outcome: "taken"
+       freeSounds() {
+         for (const pp of [this.stereoSounds, this.spatialSounds])
+           for (const [op, gp] of Object.entries(pp)) !Up.b.has((0, Zp.j)(op)) && gp.loaded() && (gp.unloadOnceIdle(), delete pp[op])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L4)

```diff
-   37380: (xx, Ex, Hx) => {
+   37694: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L6-L16` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L6) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L6-L16)

```diff
-       c: () => EE,
-       d: () => tE,
-       h: () => lE,
-       l: () => IE,
-       m: () => UE,
-       n: () => dE,
-       o: () => aE,
-       q: () => RE,
-       s: () => bE,
-       v: () => yE,
-       w: () => AE
+       encode: () => mp
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L18-L35` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L8-L34) · [Before (L18-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L18-L35)

```diff
-     var Kx = Hx(911),
-       rx = Hx(25),
-       vx = Hx(113),
-       Bx = Hx(1987),
-       ox = Hx(6368),
-       fx = Hx(5400),
-       cx = Hx(5408),
-       Tx = Hx(5526),
-       px = Hx(5517),
-       hx = Hx(42);
-     const {
-       windows: Px,
-       target: Zx,
-       stepDown: jx,
-       stepUp: Yx,
-       noGain: Sx,
- ... (2 more removed lines; see GitHub link above)
+     var Zp = (pp => (pp[pp.Border = -1] = "Border", pp[pp.Data = 0] = "Data", pp[pp.Function = 1] = "Function", pp[pp.Position = 2] = "Position", pp[pp.Timing = 3] = "Timing", pp[pp.Alignment = 4] = "Alignment", pp))(Zp || {});
+     const Tp = [1, 0],
+       zp = [2, 3],
+       Op = [3, 2],
+       Dp = {
+         L: [0, 1],
+         M: Tp,
+         Q: zp,
+         H: Op
+       },
+       ap = /^\d*$/,
+       Bp = /^[A-Z0-9 $%*+./:-]*$/,
+       Ip = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       lp = 1,
+       bp = 40,
+       jp = [
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L37-L213` → after: `L36-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L36-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L36-L51) · [Before (L37-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L37-L213)

```diff
-       constructor() {
-         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
-       }
-       frame(xx, Ex) {
-         const Hx = xx - this.lastMs;
-         this.lastMs = xx;
-         const Kx = function(xx) {
-           if (xx <= 0 || xx > 100) return -1;
-           if (xx <= Gx) return 0;
-           if (xx >= ux && xx <= ax) return 1;
-           return xx >= Rx && xx <= tx ? 2 : -1
-         }(Hx);
-         0 === Kx && 2 === this.runBand && Ex && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), Kx !== this.runBand && (this.runBand = Kx, this.runLength = 0), Kx < 0 || ++this.runLength < 3 || (0 === … [truncated]
-       }
-       hz() {
-         return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
- ... (161 more removed lines; see GitHub link above)
+       constructor(pp, op, gp, Zp) {
+         if (this.version = pp, this.ecc = op, pp < lp || pp > bp) throw new RangeError("Version value out of range");
+         if (Zp < -1 || Zp > 7) throw new RangeError("Mask value out of range");
+         this.size = 4 * pp + 17;
+         const Tp = Array.from({
+           length: this.size
+         }).fill(!1);
+         for (let Op = 0; Op < this.size; Op++) this.modules.push(Tp.slice()), this.types.push(Tp.map((() => 0)));
+         this.drawFunctionPatterns();
+         const zp = this.addEccAndInterleave(gp);
+         if (this.drawCodewords(zp), -1 === Zp) {
+           let pp = 1e9;
+           for (let op = 0; op < 8; op++) {
+             this.applyMask(op), this.drawFormatBits(op);
+             const gp = this.getPenaltyScore();
+             gp < pp && (Zp = op, pp = gp), this.applyMask(op)
```

#### 5. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L216-L237` → after: `L54-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L54-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L54-L93) · [Before (L216-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L216-L237)

```diff
-       }
-       watch(xx, Ex, Hx, Kx, rx, vx) {
-         const Bx = this.climbed;
-         null !== Bx && !Kx && !rx && ++Bx.heldWindows >= Yx.heldWindows && (this.climbed = null, this.record(vx, xx, "held"), this.hooks.held(this.step)), Kx ? (this.dropRun += Ex, this.dropRunFpsSum += xx * Ex, this.dropRunMasked ||= rx, rx || (this.dropRunClean += Ex, this.drop … [truncated]
-         const ox = null !== this.climbed ? Yx : jx;
-         if (this.dropRun >= (this.dropRunMasked ? ox.maskedWindows : ox.dropWindows)) {
-           const Ex = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
-             Hx = this.dropRunClean >= jx.dropWindows && Ex < this.noGainFps[this.step] * Sx.heavierShare;
-           this.resetDropRun();
-           const Kx = this.climbed;
-           return void(null !== Kx ? (this.failUp(this.step, Kx.from, xx, vx), this.climbed = Kx.below) : this.step < this.lowest && (Hx || this.waitOver(vx)) && (this.climbing = !1, this.phase = {
-             kind: "down",
-             from: this.step,
-             fromFps: Ex,
-             early: !this.waitOver(vx),
-             judged: 0,
- ... (6 more removed lines; see GitHub link above)
+         this.mask = Zp, this.applyMask(Zp), this.drawFormatBits(Zp)
+       }
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(pp, op) {
+         return pp >= 0 && pp < this.size && op >= 0 && op < this.size && this.modules[op][pp]
+       }
+       drawFunctionPatterns() {
+         for (let gp = 0; gp < this.size; gp++) this.setFunctionModule(6, gp, gp % 2 === 0, Zp.Timing), this.setFunctionModule(gp, 6, gp % 2 === 0, Zp.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const pp = this.getAlignmentPatternPositions(),
+           op = pp.length;
+         for (let gp = 0; gp < op; gp++)
+           for (let Zp = 0; Zp < op; Zp++) 0 === gp && 0 === Zp || 0 === gp && Zp === op - 1 || gp === op - 1 && 0 === Zp || this.drawAlignmentPattern(pp[gp], pp[Zp]);
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L272-L300` → after: `L96-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L96-L103) · [Before (L272-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L272-L300)

```diff
-       keepDown(xx, Ex, Hx, Kx, rx) {
-         this.watchAt(this.step), this.keptFps[this.step] = Kx;
-         const vx = this.lenientUpFps[xx];
-         vx > 0 && rx - this.lenientUpAtMs[xx] < Yx.lenientFailMs && Ex * Yx.recoverGain >= vx && this.failTrial(xx, rx), this.downBackoffMs[xx] = 0, this.noGainFps[xx] = 0, this.record(rx, Hx, "down_kept"), 0 === xx && null !== this.noGain && (this.noGain = null, this.hooks.noGai … [truncated]
-       }
-       noGainFrom(xx, Ex, Hx) {
-         var Kx, rx;
-         let {
-           from: vx,
-           fromFps: Bx,
-           early: ox
-         } = xx;
-         const fx = 0 === vx && this.storesNoGain,
-           cx = fx ? null !== (Kx = null === (rx = this.noGain) || void 0 === rx ? void 0 : rx.backoffMs) && void 0 !== Kx ? Kx : 0 : this.downBackoffMs[vx],
-           Tx = 0 === cx ? qx : ox ? cx : Math.min(2 * cx, gx),
-           px = Math.max(Bx, Ex);
- ... (13 more removed lines; see GitHub link above)
+       drawFinderPattern(pp, op) {
+         for (let gp = -4; gp <= 4; gp++)
+           for (let Tp = -4; Tp <= 4; Tp++) {
+             const zp = Math.max(Math.abs(Tp), Math.abs(gp)),
+               Op = pp + Tp,
+               Dp = op + gp;
+             Op >= 0 && Op < this.size && Dp >= 0 && Dp < this.size && this.setFunctionModule(Op, Dp, 2 !== zp && 4 !== zp, Zp.Position)
+           }
```

#### 7. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L302-L303` → after: `L105-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L105-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L105-L158) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L302-L303)

```diff
-       failUp(xx, Ex, Hx, Kx) {
-         this.failTrial(xx, Kx), this.watchAt(Ex), this.setStep(Ex, Hx, Kx, "up_failed")
+       drawAlignmentPattern(pp, op) {
+         for (let gp = -2; gp <= 2; gp++)
+           for (let Tp = -2; Tp <= 2; Tp++) this.setFunctionModule(pp + Tp, op + gp, 1 !== Math.max(Math.abs(Tp), Math.abs(gp)), Zp.Alignment)
+       }
+       setFunctionModule(pp, op, gp) {
+         let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zp.Function;
+         this.modules[op][pp] = gp, this.types[op][pp] = Tp
+       }
+       addEccAndInterleave(pp) {
+         const op = this.version,
+           gp = this.ecc;
+         if (pp.length !== Mp(op, gp)) throw new RangeError("Invalid argument");
+         const Zp = qp[gp[0]][op],
+           Tp = jp[gp[0]][op],
+           zp = Math.floor(kp(op) / 8),
+           Op = Zp - zp % Zp,
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L305-L308` → after: `L160-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L160-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L160-L193) · [Before (L305-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L305-L308)

```diff
-       failTrial(xx, Ex) {
-         this.climbing = !1, this.lenientUpFps[xx] = 0;
-         const Hx = Yx.failWaitsMs;
-         this.upUntilMs[xx] = Ex + Hx[Math.min(++this.upFailures[xx], Hx.length) - 1], this.hooks.upFailed(xx)
+       applyMask(pp) {
+         if (pp < 0 || pp > 7) throw new RangeError("Mask value out of range");
+         for (let op = 0; op < this.size; op++)
+           for (let gp = 0; gp < this.size; gp++) {
+             let Zp;
+             switch (pp) {
+               case 0:
+                 Zp = (gp + op) % 2 === 0;
+                 break;
+               case 1:
+                 Zp = op % 2 === 0;
+                 break;
+               case 2:
+                 Zp = gp % 3 === 0;
+                 break;
+               case 3:
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L310-L313` → after: `L195-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L195-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L195-L229) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L310-L313)

```diff
-       watchAt(xx) {
-         this.phase = {
-           kind: "watch"
-         }, this.climbed = xx === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
+       getPenaltyScore() {
+         let pp = 0;
+         for (let Zp = 0; Zp < this.size; Zp++) {
+           let op = !1,
+             gp = 0;
+           const Tp = [0, 0, 0, 0, 0, 0, 0];
+           for (let zp = 0; zp < this.size; zp++) this.modules[Zp][zp] === op ? (gp++, 5 === gp ? pp += 3 : gp > 5 && pp++) : (this.finderPenaltyAddHistory(gp, Tp), op || (pp += 40 * this.finderPenaltyCountPatterns(Tp)), op = this.modules[Zp][zp], gp = 1);
+           pp += 40 * this.finderPenaltyTerminateAndCount(op, gp, Tp)
+         }
+         for (let Zp = 0; Zp < this.size; Zp++) {
+           let op = !1,
+             gp = 0;
+           const Tp = [0, 0, 0, 0, 0, 0, 0];
+           for (let zp = 0; zp < this.size; zp++) this.modules[zp][Zp] === op ? (gp++, 5 === gp ? pp += 3 : gp > 5 && pp++) : (this.finderPenaltyAddHistory(gp, Tp), op || (pp += 40 * this.finderPenaltyCountPatterns(Tp)), op = this.modules[zp][Zp], gp = 1);
+           pp += 40 * this.finderPenaltyTerminateAndCount(op, gp, Tp)
+         }
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L315-L316` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L231-L234) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L315-L316)

```diff
-       resetDropRun() {
-         this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
+       finderPenaltyCountPatterns(pp) {
+         const op = pp[1],
+           gp = op > 0 && pp[2] === op && pp[3] === 3 * op && pp[4] === op && pp[5] === op;
+         return (gp && pp[0] >= 4 * op && pp[6] >= op ? 1 : 0) + (gp && pp[6] >= 4 * op && pp[0] >= op ? 1 : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L318-L320` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L236-L237) · [Before (L318-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L318-L320)

```diff
-       setStep(xx, Ex, Hx, Kx) {
-         const rx = xx !== this.step;
-         rx && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = xx, this.record(Hx, Ex, Kx), rx && (this.slowStartMs = -1, this.resized(Hx), this.hooks.changed(xx))
+       finderPenaltyTerminateAndCount(pp, op, gp) {
+         return pp && (this.finderPenaltyAddHistory(op, gp), op = 0), op += this.size, this.finderPenaltyAddHistory(op, gp), this.finderPenaltyCountPatterns(gp)
```

#### 12. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L322-L329` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L239-L240) · [Before (L322-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L322-L329)

```diff
-       record(xx, Ex, Hx) {
-         64 === this.log.length && this.log.shift(), this.log.push({
-           atMs: xx,
-           step: this.step,
-           fps: Math.round(10 * Ex) / 10,
-           targetFps: Math.round(10 * this.lastTargetFps) / 10,
-           why: Hx
-         })
+       finderPenaltyAddHistory(pp, op) {
+         0 === op[0] && (pp += this.size), op.pop(), op.unshift(pp)
```

#### 13. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L341-L342` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L244-L246) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L341-L342)

```diff
-     function mx() {
-       return (0, fx.F)(rx.d.get("clientEscMenuOptions").pixelScale) * (0, fx.A)()
+     function ip(pp, op, gp) {
+       if (op < 0 || op > 31 || pp >>> op !== 0) throw new RangeError("Value out of range");
+       for (let Zp = op - 1; Zp >= 0; Zp--) gp.push(pp >>> Zp & 1)
```

#### 14. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L345-L351` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L249-L250) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L345-L351)

```diff
-     function Lx() {
-       const xx = mx(),
-         Ex = (0, fx.o)(xx);
-       return (0, px.d)() ? function(xx, Ex) {
-         const Hx = cE(xx, Ex) + 1;
-         return xx.slice(Hx < xx.length ? Hx : 0)
-       }(Ex, xx) : null === (0, px.i)() ? Ex : Ex.slice(cE(Ex, xx))
+     function Up(pp, op) {
+       return 0 !== (pp >>> op & 1)
```

#### 15. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L353-L373` → after: `L252-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L252-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L252-L258) · [Before (L353-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L353-L373)

```diff
-     let Ox = null;
- 
-     function Wx() {
-       if (null === Ox) {
-         const xx = new URLSearchParams(window.location.search).get("stepProbe"),
-           {
-             keepShare: Ex,
-             weakKeepShare: Hx
-           } = cx.c.probe;
-         if (null === xx) Ox = {
-           share: (0, Tx.i)() ? Hx : 0,
-           byUrl: !1
-         };
-         else {
-           const Kx = Number(xx),
-             rx = 1 === Kx ? (0, lx.f)() ? Hx : Ex : Kx > .5 && Kx < 1 ? Kx : 0;
- ... (5 more removed lines; see GitHub link above)
+     class rp {
+       constructor(pp, op, gp) {
+         if (this.mode = pp, this.numChars = op, this.bitData = gp, op < 0) throw new RangeError("Invalid argument");
+         this.bitData = gp.slice()
+       }
+       getData() {
+         return this.bitData.slice()
```

#### 16. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L382-L383` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L265-L266) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L382-L383)

```diff
-     function zx() {
-       return Wx().byUrl ? Mx : kx
+     function Sp(pp, op) {
+       return pp[Math.floor((op + 7) / 17) + 1]
```

#### 17. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L386-L388` → after: `L269-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L269-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L269-L272) · [Before (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L386-L388)

```diff
-     function Nx() {
-       const xx = hx.j.getItem(zx());
-       return "object" !== typeof xx || null === xx || "string" !== typeof xx.gpu ? null : xx
+     function Rp(pp) {
+       const op = [];
+       for (const gp of pp) ip(gp, 8, op);
+       return new rp(vp, pp.length, op)
```

#### 18. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L392-L395` → after: `L276-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L276-L280) · [Before (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L392-L395)

```diff
-       return {
-         untilEpochMs: Date.now() + (xx.untilMs - performance.now()),
-         backoffMs: xx.backoffMs,
-         fps: xx.fps
+       if (!yp(pp)) throw new RangeError("String contains non-numeric characters");
+       const op = [];
+       for (let gp = 0; gp < pp.length;) {
+         const Zp = Math.min(pp.length - gp, 3);
+         ip(Number.parseInt(pp.substring(gp, gp + Zp), 10), 3 * Zp + 1, op), gp += Zp
```

#### 19. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L400-L403` → after: `L286-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L286-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L286-L291) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L400-L403)

```diff
-       return void 0 === xx || "number" !== typeof xx.fps ? null : {
-         untilMs: performance.now() + (xx.untilEpochMs - Date.now()),
-         backoffMs: xx.backoffMs,
-         fps: xx.fps
+       if (!sp(pp)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const op = [];
+       let gp;
+       for (gp = 0; gp + 2 <= pp.length; gp += 2) {
+         let Zp = 45 * Ip.indexOf(pp.charAt(gp));
+         Zp += Ip.indexOf(pp.charAt(gp + 1)), ip(Zp, 11, op)
```

#### 20. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L408-L413` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L296-L297) · [Before (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L408-L413)

```diff
-     function EE() {
-       if (null === xE) {
-         const xx = new URLSearchParams(window.location.search).get("msaa");
-         xE = rx.d.get("clientEscMenuOptions").antiAliasing && ("0" === xx || "1" !== xx && !(0, ox.e)("antiAliasing") && (0, lx.f)())
-       }
-       return xE
+     function yp(pp) {
+       return ap.test(pp)
```

#### 21. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L417-L418` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L301) · [Before (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L417-L418)

```diff
-       const Ex = "number" === typeof xx ? Date.now() - xx : -1;
-       return Ex >= 0 && Ex < Jx
+       return Bp.test(pp)
```

#### 22. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L422-L423` → after: `L304-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L304-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L304-L311) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L422-L423)

```diff
-     function rE() {
-       return KE ??= (0, vx.getDeviceDefaultPixelScale)(), vE(KE)
+     function Jp(pp, op) {
+       let gp = 0;
+       for (const Zp of pp) {
+         const pp = Sp(Zp.mode, op);
+         if (Zp.numChars >= 1 << pp) return Number.POSITIVE_INFINITY;
+         gp += 4 + pp + Zp.bitData.length
+       }
+       return gp
```

#### 23. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L427-L428` → after: `L315-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L315-L318) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L427-L428)

```diff
-       const Ex = rx.d.get("clientEscMenuOptions");
-       return Ex.pixelSmoothing && !(0, ox.e)("pixelScale") && Ex.pixelScale === xx
+       pp = encodeURI(pp);
+       const op = [];
+       for (let gp = 0; gp < pp.length; gp++) "%" !== pp.charAt(gp) ? op.push(pp.charCodeAt(gp)) : (op.push(Number.parseInt(pp.substring(gp + 1, gp + 3), 16)), gp += 2);
+       return op
```

#### 24. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L433-L445` → after: `L321-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L321-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L321-L326) · [Before (L433-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L433-L445)

```diff
-     function fE() {
-       if (null === BE || oE !== mx()) {
-         var xx;
-         oE = mx();
-         const Ex = Number(null !== (xx = new URLSearchParams(window.location.search).get(ex)) && void 0 !== xx ? xx : ""),
-           Hx = Lx();
-         if (Ex > 0 && Ex <= 1) BE = (0, fx.w)(Hx, Hx[0] / Ex);
-         else {
-           const xx = Nx(),
-             Ex = cE(Hx, mx()),
-             Kx = !(0, lx.l)() && HE(null === xx || void 0 === xx ? void 0 : xx.heldAt) && (null === xx || void 0 === xx ? void 0 : xx.heldTarget) === mx() ? null === xx || void 0 === xx ? void 0 : xx.heldN : void 0;
-           BE = "number" === typeof Kx ? Math.min(Ex, (0, fx.w)(Hx, Kx)) : Ex
-         }
+     function kp(pp) {
+       if (pp < lp || pp > bp) throw new RangeError("Version number out of range");
+       let op = (16 * pp + 128) * pp + 64;
+       if (pp >= 2) {
+         const gp = Math.floor(pp / 7) + 2;
+         op -= (25 * gp - 10) * gp - 55, pp >= 7 && (op -= 36)
```

#### 25. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L451-L456` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L332) · [Before (L451-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L451-L456)

```diff
-       return (0, fx.w)(xx, (0, fx.y)(Ex))
-     }
- 
-     function TE(xx, Ex, Hx) {
-       const Kx = xx.length - 1;
-       return !(0, vx.isMobile)() || ix() > 0 && ((0, lx.f)() || (0, Tx.i)()) ? Kx : Math.min(Kx, Math.max(Hx, cE(xx, Ex) + cx.c.pixels.mobileRungsBelowStart))
+       return Math.floor(kp(pp) / 8) - jp[op[0]][pp] * qp[op[0]][pp]
```

#### 26. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L460-L514` → after: `L336-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L336-L339) · [Before (L460-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L460-L514)

```diff
-       var Hx;
-       const Kx = Ex.indexOf(null !== (Hx = xx.failedUpN) && void 0 !== Hx ? Hx : -1);
-       return Kx >= 0 && HE(xx.failedUpAt) ? {
-         step: Kx,
-         untilMs: performance.now() + cx.c.stepUp.failWaitsMs[0]
-       } : null
-     }
-     let hE = null,
-       PE = !1,
-       ZE = "";
-     const jE = new Set;
- 
-     function YE() {
-       for (const xx of jE) xx()
-     }
- 
- ... (39 more removed lines; see GitHub link above)
+       const gp = op.map((pp => 0));
+       for (const Zp of pp) {
+         const pp = Zp ^ gp.shift();
+         gp.push(0), op.forEach(((op, Zp) => gp[Zp] ^= Xp(op, pp)))
```

#### 27. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L518-L531` → after: `L344-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L344-L348) · [Before (L518-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L518-L531)

```diff
-     function bE(xx, Ex, Hx) {
-       var rx;
-       if (null !== hE || PE || (0, lx.l)()) return;
-       const vx = (0, Ix.d)(xx, Ex, Hx);
-       null !== vx && ((0, lx.o)(vx.vendor), "" !== vx.renderer && (0, Kx.y)(vx.vendor, vx.renderer)), ZE = `${xx}:${(null===vx||void 0===vx?void 0:vx.renderer)||(null===vx||void 0===vx?void 0:vx.vendor)||""}`, (null === (rx = Nx()) || void 0 === rx ? void 0 : rx.gpu) !== ZE && (h … [truncated]
-         gpu: ZE
-       }), BE = null), wE(), document.addEventListener("visibilitychange", (() => {
-         if (document.hidden) try {
-           var xx;
-           null === (xx = hE) || void 0 === xx || xx.hidden()
-         } catch (Ex) {
-           yE(), console.error("The quality steps stopped", Ex)
-         }
-       }))
+     function Xp(pp, op) {
+       if (pp >>> 8 !== 0 || op >>> 8 !== 0) throw new RangeError("Byte out of range");
+       let gp = 0;
+       for (let Zp = 7; Zp >= 0; Zp--) gp = gp << 1 ^ 285 * (gp >>> 7), gp ^= (op >>> Zp & 1) * pp;
+       return gp
```

#### 28. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L536` → after: `L351-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L351-L359) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L536)

```diff
-     function wE() {
+     function mp(pp, op) {
+       const {
+         ecc: gp = "L",
+         boostEcc: ap = !1,
+         minVersion: Bp = 1,
+         maxVersion: Ip = 40,
+         maskPattern: jp = -1,
+         border: qp = 1
+       } = op || {}, Up = "string" === typeof pp ? "" === (rp = pp) ? [] : yp(rp) ? [Fp(rp)] : sp(rp) ? [Ap(rp)] : [Rp(Lp(rp))] : Array.isArray(pp) ? [Rp(pp)] : void 0;
```

#### 29. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L538-L570` → after: `L361-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L361-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L361-L375) · [Before (L538-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L538-L570)

```diff
-       const Ex = null !== (xx = Nx()) && void 0 !== xx ? xx : {
-           gpu: ZE
-         },
-         Hx = Lx();
-       QE = mx();
-       const Kx = fE();
-       nE = Hx[0] === (0, fx.o)(QE)[0] && null === (0, px.i)(), hE = new Vx({
-           changed: YE,
-           Ap: () => {
-             FE({
-               heldN: void 0
-             })
-           },
-           held: xx => {
-             var Ex;
-             const Hx = Lx()[xx],
- ... (17 more removed lines; see GitHub link above)
+       if (!Up) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof pp);
+       const dp = function(pp, op) {
+           let gp, Zp, Dp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+             ap = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
+             Bp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+             Ip = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+           if (!(lp <= Dp && Dp <= ap && ap <= bp) || Bp < -1 || Bp > 7) throw new RangeError("Invalid value");
+           for (gp = Dp;; gp++) {
+             const Tp = 8 * Mp(gp, op),
+               zp = Jp(pp, gp);
+             if (zp <= Tp) {
+               Zp = zp;
+               break
+             }
+             if (gp >= ap) throw new RangeError("Data too long")
```

#### 30. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L572-L677` → after: `L377-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L377-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L377-L381) · [Before (L572-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L572-L677)

```diff
-         }, {
-           lowest: TE(Hx, QE, Kx),
-           startStep: Kx,
-           noGain: nE ? sx(Ex.noGain) : null,
-           storesNoGain: nE,
-           upWait: pE(Ex, Hx),
-           probeShare: ix(),
-           fpsCap: (0, px.i)()
-         }),
-         function(xx) {
-           const Ex = {
-             get step() {
-               return xx.currentStep()
-             },
-             get n() {
-               var xx;
- ... (90 more removed lines; see GitHub link above)
+           for (const lp of [Tp, zp, Op]) Ip && Zp <= 8 * Mp(gp, lp) && (op = lp);
+           const jp = [];
+           for (const Tp of pp) {
+             ip(Tp.mode[0], 4, jp), ip(Tp.numChars, Sp(Tp.mode, gp), jp);
+             for (const pp of Tp.getData()) jp.push(pp)
```

#### 31. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L679-L682` → after: `L383-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L383-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/258.js#L383-L422) · [Before (L679-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/258.js#L679-L682)

```diff
-         }
-         Hx && (0, rx.D)(String(Hx.getParameter(Hx.VENDOR)), String(Hx.getParameter(Hx.RENDERER)))
-       } catch {}
-       return null
+           const qp = 8 * Mp(gp, op);
+           ip(0, Math.min(4, qp - jp.length), jp), ip(0, (8 - jp.length % 8) % 8, jp);
+           for (let Tp = 236; jp.length < qp; Tp ^= 253) ip(Tp, 8, jp);
+           const Up = Array.from({
+             length: Math.ceil(jp.length / 8)
+           }, (() => 0));
+           return jp.forEach(((pp, op) => Up[op >>> 3] |= pp << 7 - (7 & op))), new Cp(gp, op, Up, Bp)
+         }(Up, Dp[gp], Bp, Ip, jp, ap),
+         Vp = function(pp) {
+           let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+           if (!op) return pp;
+           const {
+             size: gp
+           } = pp, Tp = gp + 2 * op;
+           pp.size = Tp, pp.data.forEach((pp => {
+             for (let gp = 0; gp < op; gp++) pp.unshift(!1), pp.push(!1)
+ ... (24 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L2)

```diff
- export const ids = [259];
+ export const ids = [258, 259];
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L4)

```diff
-   37471: (xx, Ex, Hx) => {
+   37983: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L6)

```diff
-       b: () => vx
+       c: () => ap
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L8-L9` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L8-L12) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L8-L9)

```diff
-     var Kx = Hx(6418),
-       rx = Hx(6404);
+     var Zp = gp(5225),
+       Tp = gp(1521),
+       zp = gp(5257),
+       Op = gp(1954),
+       Dp = gp(1620);
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L13-L18` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L16-L17) · [Before (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L13-L18)

```diff
-         children: Ex,
-         showing: Hx,
-         globallyUniqueKey: vx,
-         alwaysMountChildren: Bx = !1,
-         doGameplayStartStopOnShow: ox = !0,
-         keepsMovement: fx = !1
+         text: op,
+         shareLabel: gp
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L20-L184` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L19-L21) · [Before (L20-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L20-L184)

```diff
-       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
-     }
-   },
-   37679: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       B: () => bx,
-       c: () => dx,
-       f: () => Sx,
-       g: () => jx,
-       h: () => Yx,
-       j: () => fx,
-       m: () => cx,
-       o: () => Tx,
-       q: () => px,
-       t: () => Gx,
-       u: () => ux,
- ... (149 more removed lines; see GitHub link above)
+       const {
+         t: ap
+       } = (0, Tp.D)(), [Bp, Ip] = (0, zp.g)(), lp = void 0 !== gp && (0, zp.b)();
```

#### 7. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L186-L187` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L23) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L186-L187)

```diff
-         className: "DamageFeedback",
-         ref: Ex.bindElement,
+         className: "CopyTextRow",
```

#### 8. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L189-L194` → after: `L25-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L25-L40) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L189-L194)

```diff
-           className: "DamageFeedbackLow",
-           children: (0, rx.jsx)("div", {
-             className: "DamageFeedbackShade"
-           })
-         }), (0, rx.jsx)("div", {
-           className: "DamageFeedbackArcs"
+           className: "CopyTextRowText",
+           children: op
+         }), (0, Dp.jsx)(Op.d, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             lp ? (0, zp.f)(op, {
+               useShareSheet: !0,
+               onOutcome: pp => {
+                 "copied" === pp && Ip()
+               }
+             }) : ((0, Zp.h)(op).catch((pp => {
+               console.error("Failed to copy text:", pp)
+             })), Ip())
+           },
+           disabled: Bp,
+           children: Bp ? ap("general:copied") : lp ? gp : ap("general:copy")
```

#### 9. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L197` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L43) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L197)

```diff
-     }))
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L199` → after: `L45-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L45-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L45-L164) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L199)

```diff
-   64495: (xx, Ex, Hx) => {
+   38603: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       DevPhoneTestOverlay: () => ip
+     });
+     var Zp = gp(64),
+       Tp = gp(37694),
+       zp = gp(886),
+       Op = gp(397),
+       Dp = gp(37983),
+       ap = gp(5898),
+       Bp = gp(1662),
+       Ip = gp(5916),
+       lp = gp(5923),
+       bp = gp(1620);
+     const jp = "DevPhoneTest";
+ 
+ ... (104 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L201` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L166) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L201)

```diff
-       e: () => fx
+       encode: () => mp
```

#### 12. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L203-L207` → after: `L168-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L168-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L168-L194) · [Before (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L203-L207)

```diff
-     var Kx = Hx(4042),
-       rx = Hx(30);
-     const vx = "DamageFeedbackArcsShown",
-       Bx = .45,
-       ox = .2;
+     var Zp = (pp => (pp[pp.Border = -1] = "Border", pp[pp.Data = 0] = "Data", pp[pp.Function = 1] = "Function", pp[pp.Position = 2] = "Position", pp[pp.Timing = 3] = "Timing", pp[pp.Alignment = 4] = "Alignment", pp))(Zp || {});
+     const Tp = [1, 0],
+       zp = [2, 3],
+       Op = [3, 2],
+       Dp = {
+         L: [0, 1],
+         M: Tp,
+         Q: zp,
+         H: Op
+       },
+       ap = /^\d*$/,
+       Bp = /^[A-Z0-9 $%*+./:-]*$/,
+       Ip = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       lp = 1,
+       bp = 40,
+       jp = [
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L209-L454` → after: `L196-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L196-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/259.js#L196-L582) · [Before (L209-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/259.js#L209-L454)

```diff
-       constructor(xx, Ex) {
-         let {
-           arcs: Hx = !0,
-           edgeGlow: Kx = !0,
-           lowHealthShade: vx = !0,
-           enabled: Bx = !0
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.api = xx, this.localPlayerId = Ex, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, this.maxHealth = null, this.jx = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = xx => {
-           var Ex, Hx;
-           this.clearHits(), this.root = xx, this.lowLayer = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.querySelector(".DamageFeedbackLow")) && void 0 !== Ex ? Ex : null, this.arcLayer = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.querySelector(".Damag … [truncated]
-         }, this.parts = {
-           arcs: Hx,
-           edgeGlow: Kx,
- ... (230 more removed lines; see GitHub link above)
+       constructor(pp, op, gp, Zp) {
+         if (this.version = pp, this.ecc = op, pp < lp || pp > bp) throw new RangeError("Version value out of range");
+         if (Zp < -1 || Zp > 7) throw new RangeError("Mask value out of range");
+         this.size = 4 * pp + 17;
+         const Tp = Array.from({
+           length: this.size
+         }).fill(!1);
+         for (let Op = 0; Op < this.size; Op++) this.modules.push(Tp.slice()), this.types.push(Tp.map((() => 0)));
+         this.drawFunctionPatterns();
+         const zp = this.addEccAndInterleave(gp);
+         if (this.drawCodewords(zp), -1 === Zp) {
+           let pp = 1e9;
+           for (let op = 0; op < 8; op++) {
+             this.applyMask(op), this.drawFormatBits(op);
+             const gp = this.getPenaltyScore();
+             gp < pp && (Zp = op, pp = gp), this.applyMask(op)
+ ... (371 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L226` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/260.js#L4-L9825) · [Before (L4-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/260.js#L4-L226)

```diff
-   37493: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       MAX_BLOCK_ID: () => Kx,
-       armourReductionOf: () => Mx,
-       clipSizeOf: () => kx,
-       creativeAltNames: () => BE,
-       creativeCategoryOf: () => Cx,
-       creativeItemCategories: () => ox,
-       creativeItemCategoryIcons: () => fx,
-       creativeItemIds: () => Nx,
-       descriptionOf: () => lx,
-       displayNameOf: () => Ix,
-       dropsNothing: () => mx,
-       enchantmentPerksOf: () => ix,
-       gunTypeOf: () => ex,
-       harvestsNullLevelOf: () => Lx,
- ... (207 more removed lines; see GitHub link above)
+   37703: function(pp) {
+     var op;
+     "undefined" !== typeof self && self, op = function() {
+       return function(pp) {
+         var op = {};
+ 
+         function gp(Zp) {
+           if (op[Zp]) return op[Zp].exports;
+           var Tp = op[Zp] = {
+             i: Zp,
+             l: !1,
+             exports: {}
+           };
+           return pp[Zp].call(Tp.exports, Tp, Tp.exports, gp), Tp.l = !0, Tp.exports
+         }
+         return gp.m = pp, gp.c = op, gp.d = function(pp, op, Zp) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L232` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/261.js#L4-L6) · [Before (L4-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/261.js#L4-L232)

```diff
-   39781: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => tx,
-       c: () => Ax,
-       e: () => Qx
-     });
-     var Kx = Hx(39773),
-       rx = Hx(5938),
-       vx = Hx(39790),
-       Bx = Hx(5947);
-     const ox = new(Hx(39793).c)(new URL(Hx.p + Hx.u(44), Hx.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var fx = Hx(1107),
-       cx = Hx(113);
- ... (213 more removed lines; see GitHub link above)
+   37712: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       PRESET_SOURCES: () => Zp
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L235-L243` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/261.js#L9-L15) · [Before (L235-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/261.js#L235-L243)

```diff
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       rx = {
-         ...Kx,
-         radius: 33,
-         target: [0, 3.9, 0]
+       low: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
+         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L245-L524` → after: `L17-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L17-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/261.js#L17-L26) · [Before (L245-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/261.js#L245-L524)

```diff
-       vx = {
-         player: Kx,
-         store: rx,
-         showcase: {
-           ...rx,
-           target: [0, 1.9, 0]
-         }
-       }
-   },
-   37564: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx,
-       f: () => cx
-     });
-     var Kx = Hx(1891),
-       rx = Hx(37567);
- ... (264 more removed lines; see GitHub link above)
+       high: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "High Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// High: shade under cover, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOWS                          // Real shadows, not shade under\n                        … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L526-L594` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/261.js#L28-L37) · [Before (L526-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/261.js#L526-L594)

```diff
-       stallMs: 2e4
-     };
-     class rx {
-       constructor(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx;
-         this.url = xx, this.options = Ex, this.timing = Hx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
-       }
-       ready() {
-         if (null === this.fetched) {
-           const xx = new AbortController;
-           this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Ex => (this.fetchAbort === xx && (this.fetchAbort = null), Ex)))
-         }
-         return this.fetched
-       }
-       cancel() {
- ... (53 more removed lines; see GitHub link above)
+       ultra: {
+         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
+         "common.wgsl": "// Helpers the light, ice and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\ … [truncated]
+         "foam.wgsl": "// Shore foam: a band along the water's edge that laps in and out, with a\n// grain of bubbles, where water.wgsl finds a shore behind the water (with\n// SCENE_DEPTH).\n\n#ifdef SCENE_DEPTH\n// Foam on a top texel, by how far its centre is from the block sid … [truncated]
+         "ice.wgsl": "// Ice: a wide sheen from the sun and, with ICE_GLINTS, a few texels that\n// glint now and then. It's lit and graded like the rest of the pack, with its\n// own tint and face light. It's paler where it's brightest, by day and night.\n\n// The sheen, added be … [truncated]
+         "light.wgsl": "// Light and colour for terrain and models, which ice and water build on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's i … [truncated]
+         "pack.json": '{ "apiVersion": 5, "name": "Ultra Preset", "author": "Bloxd" }\n',
+         "pack.wgsl": "// Ultra: real shadows, glinting water and ice, shore foam and 3D clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SHADOWS                             // Real shadows, not shade under\n                            … [truncated]
+         "water.wgsl": "// Water: teal, deepening to blue, with shore foam (both with SCENE_DEPTH).\n// Its sky, glints, crest glow, whitecaps and drift foam are based on Natural\n// Pack's water (CubeShaders by NotCubeYT). We work out waves, glints and\n// foam at the centre of e … [truncated]
+         "waves.wgsl": "// Water's moving surface, based on Natural Pack's water (CubeShaders by\n// NotCubeYT). There are swells streaming with a fixed wind, a slow drift\n// layer, chop and glitter (SPARKLES).\n\n// One travelling sine wave: height, and slope along world x and z … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/262.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/262.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e)

#### 1. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/262.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/262.js#L4-L6)

```diff
-   40418: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx
+   37720: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       harnessPackFiles: () => Op,
+       harnessPresetPack: () => Dp
```

#### 2. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L8-L26` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/262.js#L9-L14) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/262.js#L8-L26)

```diff
-     var Kx = Hx(76),
-       rx = Hx(5231);
- 
-     function vx(xx, Ex, Hx) {
-       const vx = (0, Kx.useRef)(null),
-         {
-           width: Bx,
-           height: ox
-         } = (0, rx.d)(xx);
-       (0, Kx.useEffect)((() => {
-         const Hx = Ex(xx.current);
-         return vx.current = Hx, () => {
-           Hx.close(), vx.current = null
-         }
-       }), [xx, Ex]), (0, Kx.useEffect)((() => {
-         Bx <= 0 || ox <= 0 || vx.current.resize(Bx, ox)
- ... (3 more removed lines; see GitHub link above)
+     const Zp = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function Tp(pp) {
+       return [{
+         path: "pack.wgsl",
+         source: (await pp).default
+       }]
```

#### 3. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L28-L78` → after: `L16-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L16-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/262.js#L16-L50) · [Before (L28-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/262.js#L28-L78)

```diff
-   },
-   40395: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => hx,
-       c: () => px,
-       g: () => fx
-     });
-     var Kx = Hx(40402),
-       rx = Hx(40397);
- 
-     function vx(xx, Ex) {
-       let [Hx, Kx, rx] = xx;
-       return [0, .5, 1].map((xx => ({
-         timeFraction: xx,
-         rotation: {
-           kr: "catmull-rom-spline",
- ... (35 more removed lines; see GitHub link above)
+     const zp = {
+       water: () => Tp(Promise.resolve().then((function() {
+         var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw pp.code = "MODULE_NOT_FOUND", pp
+       }))),
+       sway: () => Tp(Promise.resolve().then((function() {
+         var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw pp.code = "MODULE_NOT_FOUND", pp
+       }))),
+       crack: () => Tp(Promise.resolve().then((function() {
+         var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw pp.code = "MODULE_NOT_FOUND", pp
+       }))),
+       vivid: () => Tp(Promise.resolve().then((function() {
+         var pp = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw pp.code = "MODULE_NOT_FOUND", pp
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L80-L121` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/262.js#L52) · [Before (L80-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/262.js#L80-L121)

```diff
-     }
-     const ox = Bx([0, 0, 0], [0, 0, 0], .07),
-       fx = (0, rx.d)((0, Kx.f)(ox), "mobIdle"),
-       cx = Bx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Tx = Bx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       px = (0, rx.d)((0, Kx.f)(cx), "gunReady"),
-       hx = (0, rx.d)((0, Kx.f)(Tx), "gunAimed")
-   },
-   37567: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx
-     });
-     const Kx = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
- ... (26 more removed lines; see GitHub link above)
+     };
```

#### 5. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L124-L125` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/262.js#L55-L58) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/262.js#L124-L125)

```diff
-       var Ex;
-       return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
+       return "swizzle" === pp ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: Zp
+       }]) : zp[pp]()
```

#### 6. `bundles/bloxd.io/chunks/js/262.js` (Changed code · before: `L127-L141` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771eR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-516cc3b8ee8a2db2f71b8f2732e4d1e18ec4b7aa7a0bb883b3742cced0b7771e) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/262.js#L60-L67) · [Before (L127-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/262.js#L127-L141)

```diff
-   },
-   37564: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx,
-       f: () => cx
-     });
-     var Kx = Hx(1891),
-       rx = Hx(37567);
- 
-     function vx(xx) {
-       var Ex;
-       return {
-         ...rx.c.store,
-         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
-       }
+     async function Dp() {
+       const [{
+         checkShaderPackPreset: pp
+       }, {
+         loadShaderPackPreset: op,
+         toStoredPreset: Zp
+       }] = await Promise.all([gp.e(263).then((() => gp(37722))), gp.e(175).then((() => gp(9309)))]);
+       return pp(new URLSearchParams(location.search)), Zp(await op("low"), null, "low")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/263.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/263.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2)

#### 1. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L4)

```diff
-   66742: (xx, Ex, Hx) => {
+   37722: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L6)

```diff
-       MobPreview: () => px
+       RENDERER_STORAGE_KEY: () => ap,
+       checkShaderPackPreset: () => qp,
+       parseHarnessParams: () => Ip,
+       parseShaderPack: () => ip,
+       sceneWithWorldParams: () => dp
```

#### 3. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L8-L14` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L12-L24) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L8-L14)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(40418),
-       ox = Hx(37555),
-       fx = Hx(40395),
-       cx = Hx(1482);
+     const Zp = 72e4,
+       Tp = {
+         dawn: 675,
+         sunrise: 697.5,
+         day: 0,
+         midday: 195,
+         afternoon: 195,
+         evening: 390,
+         sunset: 412.5,
+         dusk: 390,
+         night: 435,
+         midnight: 555
+       };
```

#### 4. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L17-L80` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L27-L33) · [Before (L17-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L17-L80)

```diff
-       return ox.k.openMob(xx)
-     }
-     const px = (0, Kx.memo)((function(xx) {
-       let {
-         mobType: Ex,
-         variation: Hx = null,
-         animation: rx = fx.g,
-         className: ox
-       } = xx;
-       const px = (0, Kx.useRef)(null),
-         hx = (0, Kx.useMemo)((() => ({
-           mobType: Ex,
-           variation: Hx,
-           animation: rx
-         })), [Ex, Hx, rx]);
-       return (0, Bx.c)(px, Tx, hx), (0, cx.jsx)("div", {
- ... (48 more removed lines; see GitHub link above)
+       if (null === pp) return null;
+       const op = pp.trim().toLowerCase();
+       if (Object.hasOwn(Tp, op)) return Tp[op];
+       const gp = Number(op);
+       if ("" === op || !Number.isFinite(gp)) throw new Error(`Expected skyTime= as seconds from the start of day or one of ${Object.keys(Tp).join(", ")}, got "${pp}"`);
+       const zp = Zp / 1e3;
+       return (gp % zp + zp) % zp
```

#### 5. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L83-L113` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L36-L43) · [Before (L83-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L83-L113)

```diff
-     function Bx(xx, Ex, Hx) {
-       return {
-         Vr: 3200,
-         loop: !0,
-         lr: {
-           Root: {
-             timeline: [0, .5, 1].map((xx => ({
-               timeFraction: xx,
-               position: {
-                 kr: "catmull-rom-spline",
-                 point: [0, .5 === xx ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((xx => ({
- ... (15 more removed lines; see GitHub link above)
+     function Op(pp) {
+       const op = pp.get("skyTimePerFrame");
+       if (null === op) return null;
+       const gp = Number(op);
+       if ("" === op || !Number.isFinite(gp) || gp <= 0) throw new Error(`Expected skyTimePerFrame= in seconds, above 0, got "${op}"`);
+       if (!pp.has("skyTime")) throw new Error("skyTimePerFrame= needs skyTime=, the time it starts from");
+       if (pp.has("sunDegreesPerFrame")) throw new Error("skyTimePerFrame= and sunDegreesPerFrame= both move the sky: use one");
+       return gp
```

#### 6. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L115-L152` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L45-L46) · [Before (L115-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L115-L152)

```diff
-     const ox = Bx([0, 0, 0], [0, 0, 0], .07),
-       fx = (0, rx.d)((0, Kx.f)(ox), "mobIdle"),
-       cx = Bx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Tx = Bx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       px = (0, rx.d)((0, Kx.f)(cx), "gunReady"),
-       hx = (0, rx.d)((0, Kx.f)(Tx), "gunAimed")
-   },
-   37567: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx
-     });
-     const Kx = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
- ... (22 more removed lines; see GitHub link above)
+     var Dp = gp(5576);
+     const ap = "bloxdRenderer";
```

#### 7. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L155-L159` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L49) · [Before (L155-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L155-L159)

```diff
-       var Ex;
-       return {
-         ...rx.c.store,
-         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
-       }
+       return "babylon" !== pp
```

#### 8. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L162-L196` → after: `L52-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L52-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L52-L70) · [Before (L162-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L162-L196)

```diff
-     function Bx(xx, Ex) {
-       xx instanceof Promise ? xx.then(Ex).catch((xx => {
-         console.error("Couldn't open the preview", xx)
-       })) : Ex(xx)
-     }
-     class ox {
-       constructor(xx) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
-           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
-         }))
-       }
-       show(xx) {
-         var Ex;
-         this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
-       }
-       resize(xx, Ex) {
- ... (19 more removed lines; see GitHub link above)
+     function Ip(pp) {
+       var op, gp, Zp, Tp, Dp, Ip;
+       const qp = new URLSearchParams(pp);
+       if (qp.has("layers")) throw new Error("layers= is not supported: this build has no render-layer mask");
+       const Cp = qp.get("renderer"),
+         Up = null !== Cp && void 0 !== Cp ? Cp : "babylon";
+       if ("babylon" !== Up && "lite" !== Up) throw new Error(`Unknown renderer "${Up}" - use babylon or lite`);
+       const rp = null !== (op = qp.get("backend")) && void 0 !== op ? op : Bp(Up) ? "webgpu" : "webgl";
+       if ("webgl" !== rp && "webgpu" !== rp) throw new Error(`Unknown backend "${rp}" - use webgl or webgpu`);
+       if (Bp(Up) && "webgpu" !== rp) throw new Error(`renderer=${Up} is WebGPU only: drop backend=${rp} or use backend=webgpu`);
+       if ("babylon" === Up && "webgl" !== rp) throw new Error(`Babylon draws only on WebGL: drop backend=${rp}, or use renderer=lite for WebGPU`);
+       const dp = {};
+       for (const [zp, Op] of qp)
+         if (zp.startsWith("ls.")) {
+           if (zp.slice(3) === ap) throw new Error(`ls.${ap} is not allowed: use renderer=babylon|lite`);
+           try {
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L198-L320` → after: `L72-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L72-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L72-L92) · [Before (L198-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L198-L320)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var xx, Ex;
-         return null !== (xx = null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
-       }
-       setCosmetic(xx, Ex) {
-         var Hx;
-         this.cosmetics.set(xx, Ex), null === (Hx = this.opened) || void 0 === Hx || Hx.setCosmetic(xx, Ex)
-       }
-       setNametag(xx) {
-         var Ex;
-         null === (Ex = this.opened) || void 0 === Ex || Ex.setNametag(xx)
- ... (107 more removed lines; see GitHub link above)
+         } return {
+         ip: null !== (gp = qp.get("ip")) && void 0 !== gp ? gp : "smoke",
+         backend: rp,
+         renderer: Up,
+         width: Vp(qp.get("w")),
+         height: Vp(qp.get("h")),
+         fW: Rp(qp.get("aa")),
+         freeRun: null !== (Zp = Rp(qp.get("freeRun"))) && void 0 !== Zp && Zp,
+         rigOverlay: null !== (Tp = Rp(qp.get("rigOverlay"))) && void 0 !== Tp && Tp,
+         meshWorkers: null !== (Dp = Vp(qp.get("meshWorkers"))) && void 0 !== Dp ? Dp : 1,
+         worldSeed: qp.get("worldSeed"),
+         worldCenter: vp(qp.get("worldCenter")),
+         worldDistance: Sp(qp.get("worldDistance")),
+         storageOverrides: dp,
+         jb: ip(qp),
+         packSeconds: bp(qp, "packSeconds", Up),
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L325` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L97-L100) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L325)

```diff
-       return Kx.f.openMobLineup(xx)
+       if (null === pp) return null;
+       const op = Number(pp);
+       if ("" === pp || !Number.isFinite(op) || op <= 0 || op > 90) throw new Error(`Expected sunDegreesPerFrame= in degrees, above 0 and at most 90, got "${pp}"`);
+       return op
```

#### 11. `bundles/bloxd.io/chunks/js/263.js` (Changed code · before: `L327` → after: `L102-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-f994cb626bd514ceec29004cdee4f6ab0147180cac98aa3edd6a654b7cf586a2) · [After (L102-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/263.js#L102-L195) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/263.js#L327)

```diff
-     Kx.f.setDefaultHost((() => new vx))
+ 
+     function bp(pp, op, gp) {
+       const Zp = pp.get(op);
+       if (null === Zp) return null;
+       if ("lite" !== gp) throw new Error(`${op}= needs renderer=lite: shader packs run on Lite only`);
+       const Tp = Number(Zp);
+       if ("" === Zp || !Number.isFinite(Tp) || Tp < 0) throw new Error(`Expected ${op}= in seconds, 0 or more, got "${Zp}"`);
+       return Tp
+     }
+ 
+     function jp(pp, op) {
+       const gp = bp(pp, "packSecondsPerFrame", op);
+       if (null !== gp && !pp.has("packSeconds")) throw new Error("packSecondsPerFrame= needs packSeconds=, the time it starts from");
+       return gp
+     }
+ 
+ ... (78 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/264.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/264.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6)

#### 1. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [264];
+ export const ids = [264, 265];
```

#### 2. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L4)

```diff
-   53371: (xx, Ex, Hx) => {
+   37739: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L6)

```diff
-       CharacterPreview: () => Sx
+       reportJsMainStall: () => Dp,
+       resetJsMainStallReport: () => ap
```

#### 4. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L8-L17` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L9-L12) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L8-L17)

```diff
-     var Kx = Hx(76),
-       rx = Hx(5231),
-       vx = Hx(759),
-       Bx = Hx(4293),
-       ox = Hx(37567),
-       fx = Hx(37555),
-       cx = Hx(5194),
-       Tx = Hx(4631),
-       px = Hx(1524),
-       hx = Hx(1482);
+     var Zp = gp(37741),
+       Tp = gp(2397),
+       zp = gp(37750);
+     let Op = !1;
```

#### 5. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L19-L34` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L14-L15) · [Before (L19-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L19-L34)

```diff
-     function Px(xx, Ex, Hx) {
-       let {
-         framing: Kx,
-         owner: rx
-       } = Hx;
-       try {
-         (0, px.logClientErrorFromEveryPage)(Ex, {
-           site: "characterPreview",
-           step: xx,
-           framing: Kx,
-           owner: rx,
-           client: fx.k.client()
-         })
-       } catch (vx) {
-         console.warn("Failed to log the character preview's failure", vx)
-       }
+     function Dp(pp, op, gp, Dp) {
+       Op || (Op = !0, (0, Tp.reportClientError)("wasm_load", (0, zp.b)(pp, op, gp, Dp, (0, zp.e)()), "JS-mainStall", !0, Zp.CAPPED_COUNTS_VISIT_CAP))
```

#### 6. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L36-L245` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L17-L20) · [Before (L36-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L36-L245)

```diff
-     let Zx = null;
-     const jx = [],
-       Yx = .6 * Math.PI,
-       Sx = (0, Kx.memo)((0, Kx.forwardRef)((function(xx, Ex) {
-         let {
-           onReady: Hx,
-           onDrawn: px,
-           onSetupFailed: Sx,
-           owner: dx = "other",
-           framing: Gx = "player",
-           forcedCosmetics: ux,
-           JB: ax,
-           emotePlaySeq: Rx,
-           turntableFromYaw: tx = null,
-           nametag: Ax
-         } = xx;
- ... (194 more removed lines; see GitHub link above)
+ 
+     function ap() {
+       Op = !1
+     }
```

#### 7. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L247` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L22) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L247)

```diff
-   37567: (xx, Ex, Hx) => {
+   37750: (pp, op, gp) => {
```

#### 8. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L249` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L24-L25) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L249)

```diff
-       c: () => vx
+       b: () => Op,
+       e: () => zp
```

#### 9. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L251-L269` → after: `L27-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L27-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L27-L38) · [Before (L251-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L251-L269)

```diff
-     const Kx = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       rx = {
-         ...Kx,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       vx = {
-         player: Kx,
-         store: rx,
-         showcase: {
-           ...rx,
- ... (3 more removed lines; see GitHub link above)
+     var Zp = gp(976),
+       Tp = gp(37755);
+ 
+     function zp() {
+       var pp;
+       return null !== (pp = (0, Zp.y)()) && void 0 !== pp ? pp : "unknown"
+     }
+ 
+     function Op(pp, op, gp, Zp, zp) {
+       const Op = null === op ? "untimed" : `${Math.round(op)} ms`;
+       return `frames stalled, ${gp}, gpu ${(0,Tp.e)(zp)}, blocking ${Op}, drawn ${Math.round(pp)} ms apart, timers ${Zp.timers}, timer gap ${Math.round(Zp.longestGapMs)} ms`
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L271-L274` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L40-L46) · [Before (L271-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L271-L274)

```diff
-   37564: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx,
-       f: () => cx
+   37741: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       CAPPED_COUNTS_VISIT_CAP: () => zp,
+       reportCappedWasmFailure: () => ap,
+       reportUncappedWasmFailure: () => Dp,
+       reportWasmCrash: () => Tp,
+       reportWasmFailure: () => Op
```

#### 11. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L276-L277` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L48) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L276-L277)

```diff
-     var Kx = Hx(1891),
-       rx = Hx(37567);
+     var Zp = gp(2397);
```

#### 12. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L280-L284` → after: `L51-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L51-L58) · [Before (L280-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L280-L284)

```diff
-       var Ex;
-       return {
-         ...rx.c.store,
-         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
-       }
+       (0, Zp.reportClientError)("wasm_load", pp.message, pp.code)
+     }
+     const zp = Zp.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function Op(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, Zp.MAX_ERRORS_PER_VISIT, {
+         context: Tp
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L287-L290` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L61-L64) · [Before (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L287-L290)

```diff
-     function Bx(xx, Ex) {
-       xx instanceof Promise ? xx.then(Ex).catch((xx => {
-         console.error("Couldn't open the preview", xx)
-       })) : Ex(xx)
+     function Dp(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, 1 / 0, {
+         context: Tp
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L292-L411` → after: `L66-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L66-L70) · [Before (L292-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L292-L411)

```diff
-     class ox {
-       constructor(xx) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
-           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
-         }))
-       }
-       show(xx) {
-         var Ex;
-         this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
-       }
-       resize(xx, Ex) {
-         var Hx;
-         this.size = {
-           width: xx,
-           height: Ex
-         }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
- ... (104 more removed lines; see GitHub link above)
+ 
+     function ap(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, zp, {
+         context: Tp
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L414` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L73-L76) · [Before (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L414)

```diff
-   37555: (xx, Ex, Hx) => {
+   37755: (pp, op, gp) => {
+     function Zp(pp) {
+       return String(pp).replace(/\d/g, (pp => String.fromCharCode(97 + Number(pp))))
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/264.js` (Changed code · before: `L416-L452` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ec8022d3c08d93fa304729ee6ade2d1dd502f0713eb414e0053a62dcc9dba7a6) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/264.js#L78-L79) · [Before (L416-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/264.js#L416-L452)

```diff
-       c: () => Kx.c,
-       g: () => Bx,
-       k: () => Kx.f
-     });
-     var Kx = Hx(37564);
-     class rx {
-       constructor(xx) {
-         this.load = xx, this.loaded = null, this.loading = null
-       }
-       run(xx) {
-         return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
-           throw this.loading = null, xx
-         })), this.loading.then(xx))
-       }
-     }
-     class vx {
- ... (21 more removed lines; see GitHub link above)
+       e: () => Zp
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/265.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/265.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89)

#### 1. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/265.js#L4)

```diff
-   40294: (xx, Ex, Hx) => {
+   37741: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/265.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/265.js#L6)

```diff
-       GiftOpening: () => BE
+       CAPPED_COUNTS_VISIT_CAP: () => zp,
+       reportCappedWasmFailure: () => ap,
+       reportUncappedWasmFailure: () => Dp,
+       reportWasmCrash: () => Tp,
+       reportWasmFailure: () => Op
```

#### 3. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L8-L27` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/265.js#L12) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/265.js#L8-L27)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(1391),
-       ox = Hx(25),
-       fx = Hx(1811),
-       cx = Hx(37567),
-       Tx = Hx(6412),
-       px = Hx(1772),
-       hx = Hx(1700),
-       Px = Hx(3992),
-       Zx = Hx(4537),
-       jx = Hx(3978),
-       Yx = Hx(1326),
-       Sx = Hx(5572),
-       dx = Hx(1482);
- ... (4 more removed lines; see GitHub link above)
+     var Zp = gp(2397);
```

#### 4. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L30-L93` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/265.js#L15) · [Before (L30-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/265.js#L30-L93)

```diff
-       let {
-         wrap: Ex,
-         className: Hx,
-         rootRef: Kx,
-         bodyRef: rx,
-         lidRef: Bx,
-         seamRef: ox
-       } = xx;
-       const fx = Gx[Ex];
-       return (0, dx.jsxs)("div", {
-         className: vx()("GiftBox", `GiftBoxWrap_${Ex}`, Hx),
-         ref: Kx,
-         children: [(0, dx.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, dx.jsxs)("div", {
-           className: "GiftBoxBody",
- ... (48 more removed lines; see GitHub link above)
+       (0, Zp.reportClientError)("wasm_load", pp.message, pp.code)
```

#### 5. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L95-L97` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/265.js#L17) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/265.js#L95-L97)

```diff
-     var ax = Hx(6232),
-       Rx = Hx(4683),
-       tx = Hx(3801);
+     const zp = Zp.MAX_ERRORS_PER_VISIT - 4;
```

#### 6. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L99-L108` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/265.js#L19-L21) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/265.js#L99-L108)

```diff
-     function Ax(xx, Ex) {
-       const [Hx] = Ex.cosmeticPacks;
-       return void 0 !== Hx ? (0, tx.h)(Hx) : Ex.superDays > 0 ? xx("paymentHistory:superRankDays", {
-         count: Ex.superDays
-       }) : Ex.hyperDays > 0 ? xx("paymentHistory:hyperRankDays", {
-         count: Ex.hyperDays
-       }) : void 0 !== Ex.seasonPassLevel ? xx("paymentHistory:seasonPassLevel", {
-         level: Ex.seasonPassLevel
-       }) : xx("paymentHistory:premiumCurrency", {
-         count: Ex.premiumCurrency
+     function Op(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, Zp.MAX_ERRORS_PER_VISIT, {
+         context: Tp
```

#### 7. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L112-L119` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/265.js#L25-L27) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/265.js#L112-L119)

```diff
-     function bx(xx) {
-       var Ex, Hx;
-       const {
-         t: Kx
-       } = (0, Bx.J)(), rx = (0, Rx.h)(null !== (Ex = xx.message) && void 0 !== Ex ? Ex : "");
-       return null === rx ? null : Kx(rx.key, {
-         name: xx.recipientName,
-         tier: null !== (Hx = xx.tierLabel) && void 0 !== Hx ? Hx : ""
+     function Dp(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, 1 / 0, {
+         context: Tp
```

#### 8. `bundles/bloxd.io/chunks/js/265.js` (Changed code · before: `L123-L144` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2513b1cc1d9db41c2cc9f242978109d517153cb59e523448e2c9587cf0c7bc89) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/265.js#L31-L33) · [Before (L123-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/265.js#L123-L144)

```diff
-     function Qx(xx) {
-       let {
-         gift: Ex,
-         shown: Hx
-       } = xx;
-       const {
-         t: Kx
-       } = (0, Bx.J)(), rx = bx(Ex);
-       return (0, dx.jsxs)("div", {
-         className: vx()("GiftOpeningCard", {
-           GiftOpeningCardShown: Hx
-         }),
-         children: [(0, dx.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: Ax(Kx, Ex.items)
-         }), null !== rx && (0, dx.jsx)("div", {
- ... (6 more removed lines; see GitHub link above)
+     function ap(pp, op, gp, Tp) {
+       (0, Zp.reportClientError)(pp, op, gp, !1, zp, {
+         context: Tp
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/266.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/266.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e)

#### 1. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L2)

```diff
- export const ids = [266];
+ export const ids = [266, 279];
```

#### 2. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L4-L6)

```diff
-   40288: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       default: () => KE
+   38416: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Ip
```

#### 3. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L8-L12` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L8-L13) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L8-L12)

```diff
-     var Kx = Hx(76);
-     const rx = "newPlayerDeal",
-       vx = 36e5,
-       Bx = [4, 12, 20, 20, 30];
-     const ox = 12 * vx;
+     var Zp = gp(1036),
+       Tp = gp(2287),
+       zp = gp(2707),
+       Op = gp(1521),
+       Dp = gp(4719),
+       ap = gp(1620);
```

#### 4. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L14-L15` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L15-L16) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L14-L15)

```diff
-     function fx(xx) {
-       return xx - ox
+     function Bp() {
+       return (0, Dp.b)(Zp.H, null !== Tp.appBridge.appHello && null === (0, zp.appHelloStore)())
```

#### 5. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L18-L20` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L19-L26) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L18-L20)

```diff
-     function cx(xx, Ex, Hx) {
-       const Kx = fx(Hx);
-       return Ex >= Kx && Ex < Hx && (null === xx.lastShownAt || xx.lastShownAt < Kx)
+     function Ip() {
+       const {
+         t: pp
+       } = (0, Op.D)();
+       return Bp() ? (0, ap.jsx)("div", {
+         className: "StoreAppUpdateLine SmallTextLight",
+         children: pp("dailyDrop:updateAppToBuy")
+       }) : null
```

#### 6. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L23-L128` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L54-L55) · [Before (L23-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L23-L128)

```diff
-     function Tx(xx, Ex) {
-       const {
-         arrival: Hx,
-         now: Kx,
-         endsAt: rx,
-         playedOnDevice: ox
-       } = Ex;
-       return !(Kx >= rx || !ox) && (!(!cx(xx, Kx, rx) && 0 !== xx.shownCount && null !== xx.lastShownAt) || "open" === Hx && Kx - xx.lastShownAt >= (fx = xx.shownCount, Bx[Math.min(Math.max(fx, 1), Bx.length) - 1] * vx));
-       var fx
-     }
-     var px = Hx(452),
-       hx = Hx(1811),
-       Px = Hx(25),
-       Zx = Hx(2513),
-       jx = Hx(4419),
-       Yx = Hx(4428),
- ... (90 more removed lines; see GitHub link above)
+     function vp(pp) {
+       qp.e.Zl(Vp, pp), jp.b.openPage(Ip.t.CUSTOMISATION)
```

#### 7. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L133-L134` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L61) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L133-L134)

```diff
-         arm: Ex,
-         children: Hx
+         show: jp
```

#### 8. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L136-L138` → after: `L63-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L63-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L63-L114) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L136-L138)

```diff
-       return (0, Kx.useEffect)((() => {
-         (0, Dx.L)(!0)
-       }), []), (0, Dx.X)(Ex, "popup"), Hx
+       const {
+         t: qp
+       } = (0, Up.D)(), {
+         userContext: vp
+       } = (0, Op.d)(), Sp = (0, Dp.usePurchasesAllowed)(), Rp = (0, Zp.useRef)(null);
+       var Fp, Ap;
+       vp !== Bp.NULL_USER_CONTEXT && (null === (op = Rp.current) || void 0 === op ? void 0 : op.whamm) !== vp.whamm && (Rp.current = {
+         whamm: vp.whamm,
+         mountKey: (null !== (Fp = null === (Ap = Rp.current) || void 0 === Ap ? void 0 : Ap.mountKey) && void 0 !== Fp ? Fp : -1) + 1
+       });
+       const [yp, sp] = (0, Zp.useState)("characters"), [Jp, Lp] = (0, Zp.useState)({
+         tab: "characters",
+         seq: 0
+       }), kp = pp => {
+         Lp((op => ({
+           tab: pp,
+ ... (36 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L142-L155` → after: `L139-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L139-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L139-L183) · [Before (L142-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L142-L155)

```diff
-       let Ex = null;
-       const Hx = {
-         current: 1 / 0
-       };
-       let Kx = () => {};
-       ux.NotificationProvider.showCustomPopup({
-         body: rx => (Kx = rx, (0, Ux.jsx)(Mx, {
-           arm: xx.arm,
-           children: (0, Ux.jsx)(kx, {
-             shownView: xx,
-             close: xx => {
-               Ex ??= xx, rx()
-             },
-             shownAt: Hx
+       let {
+         state: op,
+         view: gp,
+         claiming: Tp,
+         onOpen: zp
+       } = pp;
+       const {
+         t: Dp
+       } = (0, Zp.D)(), ap = (0, Op.useRef)(null), Bp = "ready" === gp.kind;
+       return (0, qp.e)(ap, Bp), (0, ip.jsxs)(lp.b, {
+         level: 3,
+         ref: ap,
+         className: Ip()("DailyDropTile", {
+           DailyDropTileReady: Bp
+         }),
+         children: [Bp && (0, ip.jsx)(jp.e, {
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L157-L166` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L185-L186) · [Before (L157-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L157-L166)

```diff
-         })),
-         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
-         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
-         dismiss: () => {
-           (0, lx.f)(Hx.current, performance.now()) || Kx()
-         },
-         unlockPointerKey: "NewPlayerDealPopup"
-       }).getResult().then((Hx => {
-         (0, Dx.L)(!1), !1 !== Ex && "notificationTornDown" !== Hx && (0, Dx.H)("new_player_deal.close", (0, lx.b)(xx.arm, "popup"))
-       }))
+         })]
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L168-L171` → after: `L188-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L188-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L188-L198) · [Before (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L168-L171)

```diff
-     const ex = 2500,
-       mx = 6e4;
-     const Lx = 500,
-       Ox = 6e4;
+     var rp = gp(3257),
+       dp = gp(38190),
+       Vp = gp(1437),
+       vp = gp(2958),
+       Sp = gp(18),
+       Rp = gp(6654),
+       Fp = gp(2913),
+       Ap = gp(1875),
+       yp = gp(4764);
+     const sp = 24,
+       Jp = Math.PI / 180;
```

#### 12. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L174-L180` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L201) · [Before (L174-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L174-L180)

```diff
-       const Ex = Date.now() + Ox;
-       return new Promise((Hx => {
-         const Kx = () => {
-           xx() ? (0, bx.g)() || ux.NotificationProvider.hasPopup() || (0, Ax.m)() || (0, Dx.t)() || null !== Px.d.get("openEverythingMenuName") ? Date.now() > Ex ? Hx(!1) : setTimeout(Kx, Lx) : Hx(!0) : Hx(!1)
-         };
-         Kx()
-       }))
+       return pp / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sp) * 2 * Math.PI
```

#### 13. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L187-L188` → after: `L205-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L205-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L205-L215) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L187-L188)

```diff
-       var Hx;
-       return (null === (Hx = Nx) || void 0 === Hx ? void 0 : Hx.accountId) === Ex && Nx.shownCount === xx.shownCount
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sp;
+       const Zp = (pp / (2 * Math.PI / gp) % gp + gp) % gp;
+       let Tp = null,
+         zp = 1 / 0;
+       for (let Op = 0; Op < gp; Op++) {
+         if (!op[Op]) continue;
+         const pp = Math.abs(Op - Zp),
+           Dp = Math.min(pp, gp - pp);
+         Dp < zp && (Tp = Op, zp = Dp)
+       }
+       return Tp
```

#### 14. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L191-L221` → after: `L218-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L218-L223) · [Before (L191-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L191-L221)

```diff
-     function sx(xx, Ex, Hx) {
-       return !!Cx(Ex, Hx) && (Nx = null, (0, Dx.z)(Hx), Jx(xx), !0)
-     }
-     async function xE(xx, Ex, Hx, Kx) {
-       if (zx) return !1;
-       let rx;
-       zx = !0;
-       try {
-         rx = await async function(xx) {
-           const {
-             newPlayerDeal: Ex,
-             counted: Hx
-           } = await (0, Gx.postJsonWithMetricsCookiesAndJsonResponse)(`${dx.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: xx
-           }, {
-             retries: 1
- ... (15 more removed lines; see GitHub link above)
+     function Mp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sp;
+       const Zp = kp(pp, op, gp);
+       if (null === Zp) return pp;
+       const Tp = Lp(Zp, gp) - pp;
+       return pp + Tp - 2 * Math.PI * Math.round(Tp / (2 * Math.PI))
```

#### 15. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L223` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L225-L227) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L223)

```diff
-     let EE = null;
+     const np = 32,
+       Xp = 1e3,
+       mp = 3e3;
```

#### 16. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L225-L226` → after: `L229-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L229-L237) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L225-L226)

```diff
-     function HE(xx, Ex, Hx, rx, vx) {
-       var Bx;
+     function Wp(pp) {
+       if (0 === pp.width || 0 === pp.height) return !0;
+       const op = document.createElement("canvas");
+       op.width = np, op.height = np;
+       const gp = op.getContext("2d", {
+         willReadFrequently: !0
+       });
+       if (!gp) return !0;
+       gp.drawImage(pp, 0, 0, np, np);
```

#### 17. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L228-L301` → after: `L239-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L239-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L239-L247) · [Before (L228-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L228-L301)

```diff
-         gameState: ox
-       } = (0, Px.j)(["gameState"]), hx = "landingPage" === ox, {
-         pointing: Zx
-       } = (0, tx.j)(), jx = (0, Kx.useRef)(Zx);
-       jx.current = Zx;
-       const Yx = (0, Kx.useRef)(xx);
-       Yx.current = xx;
-       const dx = (0, Kx.useRef)(Ex);
-       dx.current = Ex;
-       const Gx = (0, Kx.useRef)(Hx);
-       Gx.current = Hx;
-       const [ux, Ax] = (0, Kx.useState)(null), bx = (0, Kx.useRef)(0), Qx = (0, Kx.useRef)(0), nx = (0, Kx.useRef)(!1), wx = (0, Kx.useCallback)((xx => {
-         "open" === function(xx) {
-           const Ex = xx ? (0, Rx.getVisitSessionId)() : (0, Rx.peekVisitSessionId)(),
-             Hx = null !== Ex && Ex === EE ? "return" : "open";
-           return EE = Ex, Hx
- ... (58 more removed lines; see GitHub link above)
+         data: Zp
+       } = gp.getImageData(0, 0, np, np);
+       for (let Tp = 3; Tp < Zp.length; Tp += 4)
+         if (Zp[Tp] > 0) return !1;
+       return !0
+     }
+ 
+     function cp(pp) {
+       pp.width = 0, pp.height = 0
```

#### 18. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L305-L413` → after: `L251-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L251-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L251-L290) · [Before (L305-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L305-L413)

```diff
-       const {
-         userContext: xx
-       } = (0, nx.c)(), Ex = (0, Zx.usePurchasesAllowed)(), [Hx, vx] = (0, Kx.useState)(Fx.n);
-       (0, Kx.useEffect)((() => (vx((0, Fx.n)()), (0, Fx.p)(vx))), []);
-       const Bx = (0, Dx.c)(xx);
-       ! function(xx, Ex, Hx) {
-         const [vx, Bx] = (0, Kx.useState)(0);
-         (0, Kx.useEffect)((() => {
-           if (!Ex || null === xx) return;
-           if (null !== Hx) return void(0, Dx.J)(xx, (0, Fx.g)());
-           if (null !== (0, Dx.g)(xx)) return;
-           let Kx, vx = !1;
-           return (0, Yx.getBillingClient)().getOfferings(rx).then((Ex => {
-             let {
-               offering: Hx
-             } = Ex;
- ... (93 more removed lines; see GitHub link above)
+       return "hidden" === document.visibilityState
+     }
+     async function wp(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => Xp;
+       for (;;) {
+         await (Gp() ? new Promise((pp => {
+           const op = () => {
+             Gp() || (document.removeEventListener("visibilitychange", op), pp())
+           };
+           document.addEventListener("visibilitychange", op)
+         })) : Promise.resolve());
+         const gp = Math.min(op(), Xp);
+         if (gp <= 0) return null;
+         const Zp = await pp.captureFrame(gp);
+         if (null !== Zp || !Gp()) return null !== Zp && Wp(Zp) ? (cp(Zp), null) : Zp
+       }
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L417-L419` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L294) · [Before (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L417-L419)

```diff
-         endsAt: Ex,
-         className: Hx,
-         children: Kx
+         cosmetics: op
```

#### 20. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L421-L429` → after: `L296-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L296-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L296-L300) · [Before (L421-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L421-L429)

```diff
-       return (0, Zx.jsxs)(ox.b, {
-         level: 2,
-         as: "span",
-         className: vx()("NewPlayerDealClock", Hx),
-         children: [(0, Zx.jsx)(Tx.c, {
-           name: "hourglass"
-         }), (0, Zx.jsx)(cx.g, {
-           toTime: Ex
-         }), Kx]
+       return (0, ip.jsx)("div", {
+         className: "DailyDropRevealHead",
+         children: (0, ip.jsx)(Yp.d, {
+           cosmetics: op
+         })
```

#### 21. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L435-L440` → after: `L306-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L306-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L306-L310) · [Before (L435-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L435-L440)

```diff
-         offered: Ex,
-         needsLogin: Hx,
-         busy: Kx,
-         highlight: rx,
-         lit: cx,
-         onBuy: Tx
+         worn: op,
+         bZ: gp,
+         jZ: Tp,
+         prompting: Dp,
+         className: ap
```

#### 22. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L444-L454` → after: `L314-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L314-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L314-L377) · [Before (L444-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L444-L454)

```diff
-       } = (0, Bx.J)(), {
-         pack: Yx
-       } = Ex, Sx = (0, hx.f)(Ex.package), dx = jx("newPlayerDeal:split", {
-         usual: Yx.usualGems.toLocaleString(),
-         bonus: (Yx.gems - Yx.usualGems).toLocaleString()
-       });
-       return (0, Zx.jsxs)(ox.b, {
-         level: 2,
-         className: vx()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: rx
-         }),
+       } = (0, Zp.D)(), bp = (0, Op.useRef)(null), [jp, qp] = (0, Op.useState)(null), [Cp, Up] = (0, Op.useState)(!1), rp = (0, Op.useRef)([]), dp = (0, Op.useRef)(null), Vp = (0, Op.useRef)(0), vp = (0, Op.useRef)(null), Sp = (0, Op.useRef)(!0), Rp = (0, Op.useCallback)((() => {
+         const pp = dp.current,
+           op = rp.current,
+           gp = kp(Vp.current, op),
+           Zp = null === gp ? null : op[gp],
+           Tp = null === pp || void 0 === pp ? void 0 : pp.getContext("2d");
+         pp && Zp && Tp && (pp.width === Zp.width && pp.height === Zp.height || (pp.width = Zp.width, pp.height = Zp.height), Tp.clearRect(0, 0, pp.width, pp.height), Tp.drawImage(Zp, 0, 0))
+       }), []);
+       async function Fp(pp, op) {
+         const gp = performance.now(),
+           Zp = () => bp.current === pp;
+         let Tp = 0;
+         for (const zp of function() {
+             let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sp;
+             const op = [],
+               gp = new Set;
+ ... (48 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L456-L477` → after: `L379-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L379-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L379-L393) · [Before (L456-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L456-L477)

```diff
-           className: "NewPlayerDealPackArt",
-           children: [cx && (0, Zx.jsxs)("span", {
-             className: "NewPlayerDealPackLight",
-             "aria-hidden": !0,
-             children: [(0, Zx.jsx)("span", {
-               className: "NewPlayerDealPackRays"
-             }), (0, Zx.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, Zx.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, Zx.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             })]
-           }), (0, Zx.jsx)("img", {
-             src: Px.b[Ex.tier],
-             alt: "",
- ... (6 more removed lines; see GitHub link above)
+           className: "DailyDropRevealFigure",
+           children: [(0, ip.jsxs)(lp.b, {
+             level: 2,
+             surface: "card",
+             className: "DailyDropRevealFigureArt",
+             ...mp,
+             children: ["stills" === jp && (0, ip.jsx)("canvas", {
+               ref: dp,
+               className: "DailyDropRevealBeforeStill"
+             }), "head" === jp && (0, ip.jsx)(Qp, {
+               cosmetics: op
+             }), null === jp && (0, ip.jsx)(Hp.d, {})]
+           }), (0, ip.jsx)("span", {
+             className: "DailyDropRevealFigureLabel SmallTextBold",
+             children: Bp("dailyDrop:before")
```

#### 24. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L480-L484` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L399-L400) · [Before (L480-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L480-L484)

```diff
-           className: "NewPlayerDealPackText",
-           children: [(0, Zx.jsx)(px.c, {
-             className: "NewPlayerDealPackAmount",
-             amount: Yx.gems
-           }), cx && (0, Zx.jsx)(ox.b, {
+           className: "DailyDropRevealFigure DailyDropRevealAfter",
+           children: [(0, ip.jsxs)(lp.b, {
```

#### 25. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L486-L491` → after: `L402-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L402-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L402-L448) · [Before (L486-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L486-L491)

```diff
-             as: "span",
-             className: "NewPlayerDealSplit",
-             children: dx
-           }), !cx && (0, Zx.jsx)("span", {
-             className: "NewPlayerDealSplit",
-             children: dx
+             surface: "card",
+             className: "DailyDropRevealFigureArt",
+             children: [(0, ip.jsx)("div", {
+               className: Ip()("DailyDropRevealLive", {
+                 DailyDropRevealLiveDrawn: Cp
+               }),
+               children: (0, ip.jsx)(Op.Suspense, {
+                 fallback: null,
+                 children: (0, ip.jsx)(yp.b, {
+                   ref: bp,
+                   onReady: () => {
+                     var pp, gp;
+                     null === (pp = bp.current) || void 0 === pp || pp.resetCamera(), null === (gp = bp.current) || void 0 === gp || gp.setAllCosmetics(op)
+                   },
+                   onDrawn: () => {
+                     requestAnimationFrame((() => {
+ ... (31 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L510-L516` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L470-L471) · [Before (L510-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L510-L516)

```diff
-         view: Ex,
-         needsLogin: Hx,
-         busy: rx,
-         highlight: fx,
-         lit: cx = !1,
-         limitBelow: Tx = !0,
-         onBuy: px
+         drop: op,
+         onClose: gp
```

#### 27. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L520-L536` → after: `L475-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L475-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L475-L646) · [Before (L520-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L520-L536)

```diff
-       } = (0, Bx.J)();
-       return (0, Zx.jsxs)("div", {
-         className: vx()("NewPlayerDealPacks", Ex.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [Ex.packs.map(((xx, Ex) => (0, Zx.jsxs)(Kx.Fragment, {
-           children: [Ex > 0 && (0, Zx.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, Zx.jsx)("i", {})
-           }), (0, Zx.jsx)(Yx, {
-             offered: xx,
-             needsLogin: Hx,
-             busy: rx,
-             highlight: fx === xx.pack.packageId,
-             lit: cx,
-             onBuy: () => {
-               px(xx)
- ... (1 more removed lines; see GitHub link above)
+       } = (0, Zp.D)(), {
+         userContext: Dp
+       } = (0, Vp.d)(), {
+         state: ap,
+         view: Bp
+       } = (0, zp.t)(), [jp, qp] = (0, Op.useState)("closed"), [Up] = (0, Op.useState)((() => ({
+         ...Dp.getPlayerCosmetics()
+       }))), [yp] = (0, Op.useState)((() => (0, zp.g)(op, Up))), [sp, Jp] = (0, Op.useState)(!1), [Lp, kp] = (0, Op.useState)(!1), [Mp] = (0, Op.useState)((() => null === ap ? Promise.resolve(null) : (0, hp.g)(ap))), [np, Xp] = (0, Op.useState)(null), mp = (0, vp.d)(), {
+         gameState: Wp
+       } = (0, Sp.m)(["gameState"]);
+       async function cp() {
+         const pp = await Mp;
+         mp.current && (null === pp ? (gp(), (0, hp.k)(ap)) : ((0, tp.f)(), Xp(pp), qp("remind")))
+       }
+ 
+       function Gp(pp) {
+ ... (156 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L538-L546` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L648) · [Before (L538-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L538-L546)

```diff
-         }, xx.pack.packageId))), Tx && (0, Zx.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, Zx.jsx)(ox.b, {
-             level: 2,
-             as: "span",
-             className: "NewPlayerDealLimit",
-             children: hx("newPlayerDeal:limit")
-           })
-         })]
+         })
```

#### 29. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L550` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L745) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L550)

```diff
-   37590: (xx, Ex, Hx) => {
+   38017: (pp, op, gp) => {
```

#### 30. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L552-L553` → after: `L747-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L747-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L747-L750) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L552-L553)

```diff
-       d: () => Rx,
-       g: () => Ax
+       c: () => qp,
+       g: () => jp,
+       h: () => Up,
+       k: () => rp
```

#### 31. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L555-L579` → after: `L752-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L752-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L752-L763) · [Before (L555-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L555-L579)

```diff
-     Hx(37583);
-     var Kx = Hx(4414),
-       rx = Hx(1811),
-       vx = Hx(4404),
-       Bx = Hx(4459),
-       ox = Hx(4486),
-       fx = Hx(4428),
-       cx = Hx(1391),
-       Tx = Hx(1662),
-       px = Hx(1326),
-       hx = Hx(1772),
-       Px = Hx(1700),
-       Zx = Hx(3992),
-       jx = Hx(4353),
-       Yx = Hx(4311),
-       Sx = Hx(4316),
- ... (9 more removed lines; see GitHub link above)
+     var Zp = gp(18),
+       Tp = gp(3113),
+       zp = gp(3123),
+       Op = gp(2167),
+       Dp = gp(3136),
+       ap = gp(33),
+       Bp = gp(1446),
+       Ip = gp(4467);
+     const lp = "dailyDropReminderAsked_";
+     async function bp() {
+       const pp = await Bp.userContextManager.getCurrentUserContext();
+       return lp + pp.whamm
```

#### 32. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L583-L586` → after: `L767-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L767-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L767-L790) · [Before (L583-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L583-L586)

```diff
-       Tx.NotificationProvider.showCustomPopup({
-         body: Ex => (0, Gx.jsx)(tx, {
-           gems: xx,
-           close: Ex
+       return async function(pp) {
+         if (pp.remindersOn || (0, Zp.f)(Zp.b.get("gameState"))) return null;
+         const op = await bp();
+         if (null !== ap.j.getItem(op)) return null;
+         const [gp, Op] = await Promise.all([(0, zp.f)().catch((pp => (console.error("Couldn't tell whether this device can take push notifications:", pp), null))), Cp()]);
+         if (null === gp && !Op) return null;
+         if (null !== gp && ((0, Tp.e)() || (0, zp.h)())) return null;
+         return {
+           askedKey: op,
+           requester: gp
+         }
+       }(pp).catch((pp => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", pp), null)))
+     }
+ 
+     function qp(pp, op) {
+       ap.j.setItem(pp.askedKey, !0), (0, zp.l)(), (0, Ip.n)("daily_drop.remind", op ? "yes" : "no"), op && ip(pp.requester)
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L588-L589` → after: `L792-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L792-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L792-L861) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L588-L589)

```diff
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
+         gp = null === pp ? Promise.resolve() : pp(),
+         [Zp, Tp] = await Promise.allSettled([op, gp]);
+       "rejected" === Zp.status && console.error("Failed to turn on Lucky Skin Block reminders:", Zp.reason), "rejected" === Tp.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Tp.reason), "rejected" !== Zp.status && "rejected" !== Tp … [truncated]
+         translationKey: "dailyDrop:remindFailed"
+       })
+     }
+ 
+     function Up() {
+       bp().then((pp => {
+         ap.j.setItem(pp, !0)
+       }), (pp => {
+         console.error("Failed to keep the Lucky Skin Block reminders choice:", pp)
+       }))
+     }
+     async function rp(pp) {
+       let op = null;
+ ... (54 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L595-L596` → after: `L871-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L871-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L871-L874) · [Before (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L595-L596)

```diff
-         gems: Ex,
-         close: Hx
+         files: op,
+         onChange: gp,
+         limits: Tp,
+         disabled: jp
```

#### 35. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L600` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L878) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L600)

```diff
-       } = (0, cx.J)();
+       } = (0, Op.D)(), Up = (0, Zp.useRef)(null), [rp, dp] = (0, Zp.useState)(null), Vp = (0, Ip.s)(Tp);
```

#### 36. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L602` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L880) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L602)

```diff
-         className: "NewPlayerDealAdded",
+         className: "PlayerFeedbackAttachments",
```

#### 37. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L604-L610` → after: `L882-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L882-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L882-L917) · [Before (L604-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L604-L610)

```diff
-           className: "NewPlayerDealAddedHead",
-           children: [(0, Gx.jsx)(Px.c, {
-             name: "circle-check"
-           }), (0, Gx.jsx)(Zx.c, {
-             amount: Ex
-           }), (0, Gx.jsx)("span", {
-             children: Kx("newPlayerDeal:added")
+           className: "PlayerFeedbackAttachRow",
+           children: [(0, lp.jsxs)("div", {
+             className: "PlayerFeedbackHint",
+             children: [(0, Ip.D)(Tp) && qp("feedback:attachHintClips", Vp), !(0, Ip.D)(Tp) && qp("feedback:attachHintImages", Vp)]
+           }), (0, lp.jsx)("input", {
+             ref: Up,
+             type: "file",
+             accept: Tp.contentTypes.join(","),
+             multiple: !0,
+             hidden: !0,
+             onChange: pp => {
+               var Zp;
+               const zp = Array.from(null !== (Zp = pp.target.files) && void 0 !== Zp ? Zp : []);
+               pp.target.value = "";
+               const Op = function(pp, op, gp) {
+                 const Zp = [...pp];
+ ... (20 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L612-L615` → after: `L919-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L919-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L919-L953) · [Before (L612-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L612-L615)

```diff
-         }), (0, Gx.jsx)(hx.m, {
-           className: "NewPlayerDealAddedOk",
-           onClick: Hx,
-           children: Kx("general:ok")
+         }), op.length > 0 && (0, lp.jsx)("ul", {
+           className: "PlayerFeedbackFiles",
+           "data-replay-redact": !0,
+           children: op.map(((pp, Zp) => {
+             return (0, lp.jsxs)(ap.b, {
+               level: 2,
+               surface: "card",
+               as: "li",
+               className: "PlayerFeedbackFile",
+               children: [(0, lp.jsx)("span", {
+                 className: "PlayerFeedbackFileName",
+                 children: pp.name
+               }), (0, lp.jsx)("span", {
+                 className: "PlayerFeedbackFileSize",
+                 children: (Tp = pp.size, Tp >= Ip.b ? `${(Tp/Ip.b).toFixed(1)} MB` : `${Math.max(1,Math.round(Tp/bp))} KB`)
+               }), (0, lp.jsx)("button", {
+ ... (19 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L637-L670` → after: `L1185-L11252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR1185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L1185-L11252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L1185-L11252) · [Before (L637-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L637-L670)

```diff
-         buyPack: function(Ex, vx) {
-           (0, Yx.H)("new_player_deal.buy", (0, dx.b)(Ex.arm, xx, vx.pack.packageId)), null === Px ? Tx(function(xx) {
-             return {
-               sku: xx.pack.packageId,
-               tier: xx.tier,
-               amount: xx.pack.gems,
-               bonusPercent: 0,
-               package: xx.package
-             }
-           }(vx), null, "newPlayerDeal", {
-             followPending: !1
-           }).then((xx => {
-             ! function(xx, Ex, Hx) {
-               const rx = (0, Yx.c)(Ex);
-               switch (xx.kind) {
-                 case "completed":
- ... (18 more removed lines; see GitHub link above)
+         buyPack: Up
+       } = (0, Bp.e)("banner");
+       (0, Dp.X)(op.arm, "banner");
+       const rp = (0, Zp.useRef)(null);
+       return (0, Zp.useEffect)((() => {
+         var pp;
+         lp > 0 && (null === (pp = rp.current) || void 0 === pp || pp.scrollIntoView({
+           block: "nearest"
+         }), bp())
+       }), [lp]), (0, Ip.jsxs)(Op.b, {
+         level: 3,
+         size: "medium",
+         ref: rp,
+         className: "NewPlayerDealBanner",
+         children: [(0, Ip.jsxs)("div", {
+           className: "NewPlayerDealBannerHead",
+ ... (10052 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/266.js` (Changed code · before: `L673` → after: `L11255-L11262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08eR11255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-de4a039ca929bd68d41cf04880852d2c4d4e8897212c05d5348d7f63a90bf08e) · [After (L11255-L11262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/266.js#L11255-L11262) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/266.js#L673)

```diff
-   37583: () => {}
+   38192: () => {},
+   38161: () => {},
+   38435: () => {},
+   37898: () => {},
+   37967: () => {},
+   37973: () => {},
+   38338: () => {},
+   38071: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/267.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/267.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8)

#### 1. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/267.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/267.js#L4-L6)

```diff
-   37593: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Kx
+   37887: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       coreDevTools: () => Tp,
+       devTools: () => zp
```

#### 2. `bundles/bloxd.io/chunks/js/267.js` (Changed code · before: `L8` → after: `L9-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c73fcbb719b3ad375b5d81b4310e653ee8e3d9930ef0cb305068859be2767a8) · [After (L9-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/267.js#L9-L50) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/267.js#L8)

```diff
-     const Kx = 10
+     var Zp = gp(1678);
+     const Tp = {
+       tools: gp(37892).d,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
+       }
+     };
+ ... (26 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/268.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/268.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658)

#### 1. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/268.js#L4)

```diff
-   40207: (xx, Ex, Hx) => {
+   37892: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/268.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/268.js#L6-L8)

```diff
-       b: () => Yx,
-       e: () => Px,
-       h: () => jx
+       d: () => Zp
```

#### 3. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L10-L129` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/268.js#L8) · [Before (L10-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/268.js#L10-L129)

```diff
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(4199),
-       Bx = Hx(40217),
-       ox = Hx(40228),
-       fx = Hx(1391),
-       cx = Hx(40215),
-       Tx = Hx(40225),
-       px = Hx(1482);
- 
-     function hx(xx) {
-       let {
-         achievementKey: Ex,
-         unlockedAt: Hx
-       } = xx;
-       const {
- ... (104 more removed lines; see GitHub link above)
+     const Zp = new Set(["chunkBorders"])
```

#### 4. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L131` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/268.js#L10) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/268.js#L131)

```diff
-   40198: (xx, Ex, Hx) => {
+   37887: (pp, op, gp) => {
```

#### 5. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L133-L134` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/268.js#L12-L13) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/268.js#L133-L134)

```diff
-       ProfileCardAchievements: () => hx,
-       default: () => px
+       coreDevTools: () => Tp,
+       devTools: () => zp
```

#### 6. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L136-L216` → after: `L15-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/268.js#L15-L28) · [Before (L136-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/268.js#L136-L216)

```diff
-     Hx(40204);
-     var Kx = Hx(40244),
-       rx = Hx(1391),
-       vx = Hx(1700),
-       Bx = Hx(40207),
-       ox = Hx(40225),
-       fx = Hx(40234),
-       cx = Hx(40241),
-       Tx = Hx(1482);
- 
-     function px(xx) {
-       let {
-         player: Ex
-       } = xx;
-       const Hx = (0, fx.h)((0, fx.b)(Ex));
-       return "loaded" === Hx.status && null !== Hx.response.achView && (0, cx.t)(Hx.response.achView, !1) ? (0, Tx.jsx)(hx, {
- ... (65 more removed lines; see GitHub link above)
+     var Zp = gp(1678);
+     const Tp = {
+       tools: gp(37892).d,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 7. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L218-L224` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/268.js#L30-L33) · [Before (L218-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/268.js#L218-L224)

```diff
-       if (0 === Hx.length && 0 === Bx.length) return null;
-       const fx = new Set(Bx);
-       return {
-         keys: Hx,
-         xp: ox,
-         inGames: Bx.length,
-         inGameScope: 1 === fx.size ? [...fx][0] : null
+     };
+     const zp = new class {
+       constructor() {
+         this.host = Tp
```

#### 8. `bundles/bloxd.io/chunks/js/268.js` (Changed code · before: `L226-L245` → after: `L35-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-749f77532e590af67527f635bae55df191be06ac91aab58669d25cf0279b2658) · [After (L35-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/268.js#L35-L56) · [Before (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/268.js#L226-L245)

```diff
-     }
- 
-     function cx(xx) {
-       return xx.achSets.filter((xx => xx.achScope !== rx.eb && xx.achUnlocked > 0)).sort(((xx, Ex) => Ex.achUnlocked - xx.achUnlocked || Ex.achUnlocked / Ex.achTotal - xx.achUnlocked / xx.achTotal))
-     }
-     const Tx = 4;
- 
-     function px(xx) {
-       return xx > Tx + 1 ? Tx : xx
-     }
- 
-     function hx(xx) {
-       return xx.achRecent.filter((Ex => null === Ex.achKey || !xx.achShowcase.includes(Ex.achKey)))
-     }
-   },
-   37593: (xx, Ex, Hx) => {
- ... (4 more removed lines; see GitHub link above)
+       setHost(pp) {
+         this.host = null !== pp && void 0 !== pp ? pp : Tp
+       }
+       supports(pp) {
+         return this.host.tools.has(pp)
+       }
+       downloadScene(pp, op) {
+         return this.host.downloadScene(pp, op)
+       }
+       setAmbientLightIntensity(pp) {
+         return this.host.setAmbientLightIntensity(pp)
+       }
+       capturePhoto(pp, op, gp) {
+         return this.host.capturePhoto(pp, op, gp)
+       }
+       snapshotNextFrame() {
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 1. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [267, 269];
+ export const ids = [269];
```

#### 2. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L4-L7)

```diff
-   42562: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Zx,
-       e: () => hx
+   41120: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       isMoreOptionsInFooter: () => tp,
+       isOnboardingShort: () => ep,
+       showOnboardingPopup: () => fp
```

#### 3. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L9-L10` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L10-L11) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L9-L10)

```diff
-     Hx(42570);
-     var Kx = Hx(1311),
+     var Zp = gp(64),
+       Tp = gp(1396),
```

#### 4. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L12-L67` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L13-L32) · [Before (L12-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L12-L67)

```diff
-       vx = Hx(1391),
-       Bx = Hx(1475),
-       ox = Hx(40215),
-       fx = Hx(42558),
-       cx = Hx(40225),
-       Tx = Hx(42579),
-       px = Hx(1482);
- 
-     function hx() {
-       const {
-         t: xx
-       } = (0, vx.J)();
-       return (0, px.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: xx("achievements:unverifiedHint"),
-         children: xx("achievements:unverified")
- ... (40 more removed lines; see GitHub link above)
+       Op = gp(1521),
+       Dp = gp(1639),
+       ap = gp(1840),
+       Bp = gp(2893),
+       Ip = gp(1954),
+       lp = gp(1655),
+       bp = gp(1205),
+       jp = gp(6435),
+       qp = gp(2073),
+       Cp = gp(441),
+       ip = gp(2067),
+       Up = gp(3257),
+       rp = gp(1446),
+       dp = gp(38470),
+       Vp = gp(4191),
+       vp = gp(2958),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L71` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L36-L37) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L71)

```diff
-         snapshot: Ex
+         open: op,
+         onToggle: gp
```

#### 6. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L75-L82` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L41-L51) · [Before (L75-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L75-L82)

```diff
-       } = (0, vx.J)();
-       return 0 === (0, Tx.e)(Ex).length ? null : (0, px.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, px.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: Hx("achievements:creatorGames")
-         }), (0, px.jsx)(Px, {
-           snapshot: Ex
+       } = (0, Op.D)();
+       return (0, Fp.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": op,
+         "aria-controls": op ? Ap : void 0,
+         onClick: () => {
+           op || (0, jp.k)("more"), gp()
+         },
+         children: [Zp("homePage:onboardingMoreOptions"), (0, Fp.jsx)(Rp.e, {
+           name: op ? "caret-up" : "caret-down"
```

#### 7. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L88-L126` → after: `L61-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L61-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L61-L71) · [Before (L88-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L88-L126)

```diff
-       let {
-         view: Ex
-       } = xx;
-       const {
-         t: Hx,
-         selectedLanguage: Kx
-       } = (0, vx.J)(), Tx = null === Ex.unlockedAt;
-       return (0, px.jsxs)(Bx.b, {
-         level: 2,
-         surface: Tx ? "panel" : "card",
-         className: rx()("AchievementRow", {
-           Locked: Tx
-         }),
-         children: [(0, px.jsx)(ox.e, {
-           className: "AchievementRowIcon",
-           scope: Ex.scope,
- ... (23 more removed lines; see GitHub link above)
+       return ip.d.default.colourGroups[pp].colours.map(((pp, op) => {
+         let {
+           rbg: gp,
+           order: Zp
+         } = pp;
+         return {
+           rbg: gp,
+           order: Zp,
+           index: op
+         }
+       })).sort(((pp, op) => pp.order - op.order))
```

#### 8. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L128-L137` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L73-L74) · [Before (L128-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L128-L137)

```diff
-   },
-   42529: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => fx,
-       f: () => ox
-     });
-     var Kx = Hx(4202),
-       rx = Hx(1391),
-       vx = Hx(40225),
-       Bx = Hx(1482);
+     const Lp = Jp("eyes"),
+       kp = Jp("skin");
```

#### 9. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L139-L140` → after: `L76-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L76-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L76-L84) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L139-L140)

```diff
-     function ox(xx) {
-       return `AchievementDifficulty-${xx}`
+     function Mp(pp, op) {
+       var gp;
+       if (void 0 === op || "default" !== (null === (gp = (0, Up.j)(pp, op)) || void 0 === gp ? void 0 : gp.cosmeticPack)) return null;
+       const Zp = (0, Up.g)(op);
+       return Zp && [Zp[0], Number(Zp[1])]
+     }
+ 
+     function np(pp, op, gp) {
+       return `${pp}_${op}_${gp}`
```

#### 10. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L145-L146` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L89-L92) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L145-L146)

```diff
-         difficulty: Ex,
-         labelShown: Hx = !0
+         label: op,
+         colours: gp,
+         picked: Zp,
+         onPick: Tp
```

#### 11. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L150-L161` → after: `L96-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L96-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L96-L128) · [Before (L150-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L150-L161)

```diff
-       } = (0, rx.J)(), cx = Kx.d.indexOf(Ex) + 1;
-       return (0, Bx.jsxs)("span", {
-         className: `AchievementDifficultyPips ${ox(Ex)}`,
-         children: [(0, Bx.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: Kx.d.map(((xx, Ex) => (0, Bx.jsx)("span", {
-             className: Ex < cx ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, xx)))
-         }), (0, Bx.jsx)("span", {
-           className: Hx ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, vx.i)(fx, Ex)
+       } = (0, Op.D)();
+       return (0, Fp.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, Fp.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: op
+         }), (0, Fp.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": op,
+           children: gp.map(((pp, op) => {
+             let {
+               rbg: gp,
+               index: Op
+             } = pp;
+             return (0, Fp.jsx)("button", {
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L209-L210` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L135-L137) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L209-L210)

```diff
-         src: Ex,
-         silhouette: Hx
+         moreOptions: op,
+         onToggleMoreOptions: gp,
+         moreOptionsBelowPresets: Tp
```

#### 13. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L212-L218` → after: `L139-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L139-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L139-L241) · [Before (L212-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L212-L218)

```diff
-       const [rx] = (0, Kx.useState)((() => jx++)), [vx, Bx] = (0, Kx.useState)(!1);
-       if (vx) return null;
-       const ox = `AchievementArtOutline${rx}${Hx?"Silhouette":""}`;
-       return (0, px.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, px.jsxs)("filter", {
+       const {
+         t: Dp
+       } = (0, Op.D)(), {
+         userContext: ap,
+         isUserContextUpdating: Bp
+       } = (0, Sp.d)(), [, Ip] = (0, Zp.useReducer)((pp => pp + 1), 0), lp = (0, Zp.useRef)({}), bp = (0, Zp.useRef)(null), qp = (0, Zp.useRef)({}), ip = (0, vp.d)(), Up = {
+         ...ap.getPlayerCosmetics(),
+         ...bp.current
+       }, Rp = (0, Zp.useRef)(null);
+       (0, Zp.useEffect)((() => {
+         var pp;
+         op && (null === (pp = Rp.current) || void 0 === pp || pp.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [op]);
+       const Jp = (pp, op) => {
+ ... (87 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L220-L226` → after: `L243-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L243-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L243-L247) · [Before (L220-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L220-L226)

```diff
-           colorInterpolationFilters: "sRGB",
-           children: [(0, px.jsx)("feComponentTransfer", {
-             in: Hx ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
-             children: (0, px.jsx)("feFuncA", {
-               type: "table",
-               tableValues: "0 1 1 1"
+           className: "OnboardingMore",
+           children: [(0, Fp.jsx)("div", {
+             className: "OnboardingMorePreview",
+             children: (0, Fp.jsx)(Vp.d, {
+               cosmetics: Up
```

#### 15. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L228-L247` → after: `L249-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L249-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L249-L269) · [Before (L228-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L228-L247)

```diff
-           }), (0, px.jsx)("feMorphology", {
-             in: "SourceAlpha",
-             operator: "dilate",
-             radius: 8,
-             result: "outline"
-           }), Hx ? (0, px.jsxs)(px.Fragment, {
-             children: [(0, px.jsx)("feComposite", {
-               in: "outline",
-               in2: "art",
-               operator: "out",
-               result: "ring"
-             }), (0, px.jsx)("feComponentTransfer", {
-               in: "art",
-               children: (0, px.jsx)("feFuncA", {
-                 type: "linear",
-                 slope: .55
- ... (4 more removed lines; see GitHub link above)
+           }), (0, Fp.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, Fp.jsx)(Xp, {
+               label: Dp("homePage:onboardingEyeColour"),
+               colours: Lp,
+               picked: null === cp || void 0 === cp ? void 0 : cp[1],
+               onPick: pp => {
+                 var op;
+                 (0, jp.k)("eyes"), lp.current.eyes = pp, mp({
+                   eyes: np("eyes", null !== (op = null === cp || void 0 === cp ? void 0 : cp[0]) && void 0 !== op ? op : "0", pp)
+                 })
+               }
+             }), (0, Fp.jsx)(Xp, {
+               label: Dp("homePage:onboardingSkinColour"),
+               colours: kp,
+               picked: null === Gp || void 0 === Gp ? void 0 : Gp[1],
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L265` → after: `L275-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L275-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L275-L279) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L265)

```diff
-     const Sx = (0, Kx.memo)((function(xx) {
+     var Wp = gp(988),
+       cp = gp(106),
+       Gp = gp(2879);
+ 
+     function wp(pp) {
```

#### 17. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L267-L272` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L281-L284) · [Before (L267-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L267-L272)

```diff
-         scope: Ex,
-         id: Hx,
-         locked: Kx,
-         hidden: rx = !1,
-         lockBadge: fx = !0,
-         className: cx
+         disabled: op,
+         loading: gp,
+         onPress: Zp,
+         withIcon: Tp
```

#### 18. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L274-L299` → after: `L286-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L286-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L286-L296) · [Before (L274-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L274-L299)

```diff
-       const hx = Px(rx ? null : Ex),
-         Zx = hx && Object.hasOwn(hx, Hx) ? hx[Hx] : null,
-         jx = rx ? null : function(xx, Ex) {
-           var Hx, Kx;
-           return null !== (Hx = null === (Kx = Bx.c.getDefinition((0, ox.f)(xx, Ex))) || void 0 === Kx ? void 0 : Kx.category) && void 0 !== Hx ? Hx : null
-         }(Ex, Hx);
-       return (0, px.jsxs)("span", {
-         className: vx()("AchievementIcon", jx && `AchievementTile-${jx}`, cx, {
-           AchievementIconLocked: Kx
-         }),
-         "aria-hidden": "true",
-         children: [(0, px.jsxs)("span", {
-           className: "AchievementIconFace",
-           children: [rx && (0, px.jsx)("span", {
-             className: "AchievementIconSecretMark",
-             children: "?"
- ... (10 more removed lines; see GitHub link above)
+       const {
+         t: zp
+       } = (0, Op.D)();
+       return (0, Fp.jsxs)(Ip.d, {
+         className: "OnboardingSignInButton",
+         disabled: op,
+         loading: gp,
+         onClick: Zp,
+         children: [Tp && (0, Fp.jsx)(Rp.e, {
+           name: "user"
+         }), zp("appPrompts:signInAction")]
```

#### 19. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L301-L310` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L298) · [Before (L301-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L301-L310)

```diff
-     }))
-   },
-   42558: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => ox
-     });
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(1391),
-       Bx = Hx(1482);
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L319-L324` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L302-L303) · [Before (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L319-L324)

```diff
-         t: ox,
-         selectedLanguage: fx
-       } = (0, vx.J)(), cx = ox("achievements:progress", {
-         value: Ex.toLocaleString(fx.code),
-         target: Hx.toLocaleString(fx.code)
-       });
+         t: op
+       } = (0, Op.D)();
```

#### 21. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L326-L344` → after: `L305-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L305-L319) · [Before (L326-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L326-L344)

```diff
-         className: rx()("AchievementProgress", {
-           Compact: Kx
-         }),
-         children: [(0, Bx.jsx)("div", {
-           className: "AchievementProgressBar",
-           role: "progressbar",
-           "aria-valuemin": 0,
-           "aria-valuemax": Hx,
-           "aria-valuenow": Ex,
-           "aria-valuetext": cx,
-           children: (0, Bx.jsx)("div", {
-             className: "AchievementProgressBarFill",
-             style: {
-               width: `${Math.min(100,100*Ex/Hx)}%`
-             }
-           })
- ... (3 more removed lines; see GitHub link above)
+         className: "OnboardingSignIn",
+         children: [(0, Fp.jsx)(Rp.e, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, Fp.jsxs)("div", {
+           className: "OnboardingSignInText",
+           children: [(0, Fp.jsx)("span", {
+             children: op("appPrompts:signInTitle")
+           }), (0, Fp.jsx)("span", {
+             className: "OnboardingSignInOptional",
+             children: op("appPrompts:optional")
+           })]
+         }), (0, Fp.jsx)(wp, {
+           ...pp,
+           withIcon: !1
```

#### 22. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L348-L358` → after: `L323-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L323-L327) · [Before (L348-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L348-L358)

```diff
-   },
-   53402: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       default: () => Ux
-     });
-     var Kx = Hx(76),
-       rx = Hx(452),
-       vx = Hx(25),
-       Bx = Hx(42469),
-       ox = Hx(2011),
-       fx = Hx(42471);
+     var Hp = gp(1597),
+       Yp = gp(18),
+       xp = gp(37906),
+       Qp = gp(1962),
+       Ep = gp(2279);
```
