# Changed — Bundle Modifications Report (Part 029 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `29 / 102` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 028](part-028.md) · [Part 030 →](part-030.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 23. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1317-L1338` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L249-L257) · [Before (L1317-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L1317-L1338)

```diff
-     function Iw(ww) {
-       let {
-         portraitPhone: Pw,
-         hidden: Uw,
-         moved: Fw
-       } = ww;
-       const Dw = [...Zw.F].reverse(),
-         uw = Dw.filter((ww => Uw.has(ww) && !Fw.has(ww)));
-       return (0, gw.jsx)("div", {
-         className: ew()("TopRightIcons TouchInGame", {
-           Column: Pw
-         }),
-         children: Dw.map((ww => {
-           const Pw = uw.indexOf(ww);
-           return (0, gw.jsx)(rw, {
-             id: ww,
- ... (6 more removed lines; see GitHub link above)
+     function zO(OO, DO, MO) {
+       return {
+         manifest: OO.manifest,
+         files: (0, TO.v)(OO.files),
+         validation: DO,
+         ...MO && {
+           listing: MO
+         }
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1342-L1393` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L261-L264) · [Before (L1342-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L1342-L1393)

```diff
-       let {
-         portraitPhone: Pw,
-         row: Uw,
-         hidden: Dw,
-         moved: uw
-       } = ww;
-       const {
-         rowIcons: jw,
-         pinnedIcons: pw,
-         trayState: ow
-       } = Uw, Lw = Pw ? (0, xw.G)(jw) : [], Kw = jw.filter((ww => "settings" === ww)), tw = jw.filter((ww => "settings" !== ww && !Lw.includes(ww))).reverse(), Qw = Lw.length > 0 && "gone" === ow, Ew = [...Kw, ...Qw ? ["tray"] : [], ...tw].filter((ww => "tray" === ww || Dw.has(ww … [truncated]
-         const Pw = Ew.indexOf(ww);
-         return Pw < 0 ? void 0 : Pw
-       }, Ww = (ww, Pw) => (0, gw.jsx)(rw, {
-         id: ww,
-         hidden: Dw,
- ... (36 more removed lines; see GitHub link above)
+       return Object.keys(OO.files).map((DO => ({
+         path: DO,
+         source: OO.files[DO]
+       })))
```

#### 25. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1397-L1411` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L269-L270) · [Before (L1397-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L1397-L1411)

```diff
-       let {
-         icon: Pw
-       } = ww;
-       return (0, gw.jsx)("div", {
-         className: "TopRightIcon",
-         children: (0, gw.jsx)("div", {
-           className: "UiItemIcon SmallTextBold",
-           children: (0, gw.jsx)("div", {
-             className: "ScaleOnHover",
-             children: (0, gw.jsx)(hw.b, {
-               name: Pw
-             })
-           })
-         })
-       })
+       const DO = PO.then(OO);
+       return PO = DO.catch((() => {})), DO
```

#### 26. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1414-L1525` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L273-L277) · [Before (L1414-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L1414-L1525)

```diff
-     function bw() {
-       return (0, gw.jsx)("div", {
-         className: "SocialBarContainer",
-         children: (0, gw.jsx)("div", {
-           className: "SocialBarOuter",
-           children: (0, gw.jsx)("div", {
-             className: "SocialBar",
-             children: (0, gw.jsx)("div", {
-               className: "CondensedSocialBarInner",
-               children: (0, gw.jsx)("div", {
-                 className: "CondensedSectionsContainer",
-                 children: (0, gw.jsxs)("div", {
-                   className: "CondensedSections",
-                   children: [(0, gw.jsxs)("div", {
-                     className: "CondensedSection CondensedSectionFriendRequests",
-                     children: [(0, gw.jsx)("div", {
- ... (96 more removed lines; see GitHub link above)
+     function XO(OO, DO) {
+       return xO((async () => {
+         const MO = await UO(OO, DO);
+         return MO && void 0 === OO.preset && await HO.f.removeItem(LO), MO
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1529-L1532` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L281-L284) · [Before (L1529-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L1529-L1532)

```diff
-       return ww && {
-         ...ww,
-         trayState: (0, xw.H)(Pw, (0, xw.G)(ww.rowIcons)).state
-       }
+       return xO((async () => {
+         const MO = await (0, aO.f)(!0);
+         return !(null !== MO && void 0 === MO.preset && !await HO.f.setItem(LO, MO)) && (null === OO ? (await sO(), !0) : UO(OO, DO))
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1558-L1915` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L288-L292) · [Before (L1558-L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L1558-L1915)

```diff
-       let {
-         presence: Pw,
-         portraitPhone: Uw,
-         hidden: Fw,
-         actionButtons: Dw,
-         joystickFixed: uw,
-         keysAbove: pw,
-         auraBar: ow,
-         moved: Lw,
-         legacyRow: Kw
-       } = ww;
-       const {
-         t: tw
-       } = (0, jw.F)(), {
-         faces: Qw,
-         items: Zw
- ... (342 more removed lines; see GitHub link above)
+       return xO((async () => {
+         var DO;
+         const MO = null !== (DO = await HO.f.getItem(LO)) && void 0 !== DO ? DO : null;
+         return null !== MO && await UO(MO, OO) ? (await HO.f.removeItem(LO), MO) : null
+       }))
```

#### 29. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1917-L1920` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L294) · [Before (L1917-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L1917-L1920)

```diff
-     const LP = .05,
-       KP = 2 * LP;
- 
-     function tP(ww) {
+     async function CO() {
```

#### 30. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L1922-L2107` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L296) · [Before (L1922-L2107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L1922-L2107)

```diff
-       let {
-         selected: Uw,
-         layout: Fw,
-         actionButtons: Dw,
-         keyNames: uw,
-         overlaps: pw,
-         scaleCaps: ow,
-         joystickFixed: Lw,
-         onScale: tw,
-         onHidden: Qw,
-         onReset: Ww,
-         locked: Aw,
-         lockable: lw,
-         onLocked: dw,
-         extra: Hw
-       } = ww;
- ... (170 more removed lines; see GitHub link above)
+       return null !== (OO = await HO.f.getItem(LO)) && void 0 !== OO ? OO : null
```

#### 31. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2111-L2115` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L300-L302) · [Before (L2111-L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2111-L2115)

```diff
-       return (0, Gw.H)(uw.d.get("notchSize"), window.innerWidth, window.innerHeight)
-     }
- 
-     function MP(ww) {
-       return (0, Gw.v)(qP(), (0, Gw.K)(ww))
+       return xO((async () => {
+         await HO.f.removeItem(LO)
+       }))
```

#### 32. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2119-L2128` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L306) · [Before (L2119-L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2119-L2128)

```diff
-       const Fw = ww.documentElement.style,
-         Dw = (0, Gw.G)(Pw),
-         uw = Fw.getPropertyValue(Dw);
-       try {
-         return Uw((ww => {
-           Fw.setProperty(Dw, String(ww))
-         }))
-       } finally {
-         "" === uw ? Fw.removeProperty(Dw) : Fw.setProperty(Dw, uw)
-       }
+       return xO((async () => JSON.stringify(await (0, aO.f)()) === JSON.stringify(OO) && (null === DO ? (await sO(), !0) : UO(DO, MO))))
```

#### 33. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2130-L2209` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L308-L310) · [Before (L2130-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2130-L2209)

```diff
- 
-     function fP(ww, Pw) {
-       const [Uw, Fw] = mP(ww, "hotbar", (Pw => {
-         const Uw = Uw => {
-           var Fw, Dw;
-           return Pw(Uw), null !== (Fw = null === (Dw = ww.querySelector(".HotBarGameItemsContainer")) || void 0 === Dw ? void 0 : Dw.getBoundingClientRect().width) && void 0 !== Fw ? Fw : 0
-         };
-         return [Uw(1), Uw(Zw.i)]
-       }));
-       return Uw <= 0 ? Zw.i : Math.min(Zw.i, Math.max(1, Math.floor(Fw / Uw / Pw + 1e-6) * Pw))
-     }
-     const BP = 3,
-       zP = .5,
-       YP = ww => ww.right - ww.left;
-     const SP = (ww, Pw) => Math.abs((0, iw.b)(ww).x - (0, iw.b)(Pw).x) + Math.abs((0, iw.b)(ww).y - (0, iw.b)(Pw).y) + Math.abs(YP(ww) - YP(Pw));
- 
- ... (64 more removed lines; see GitHub link above)
+     async function UO(OO, DO) {
+       const MO = await HO.f.setItem(aO.c, OO);
+       return MO && NO(OO, DO), MO
```

#### 34. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2211-L2218` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L312-L313) · [Before (L2211-L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2211-L2218)

```diff
- 
-     function kP(ww, Pw, Uw, Fw) {
-       let [Dw, uw, jw] = ww;
-       const pw = {};
-       YP(Uw) > 0 && Math.abs(YP(Pw) - YP(Uw)) > zP && (pw.scale = Math.max(Zw.k, Math.min(Zw.i, jw * YP(Pw) / YP(Uw))));
-       const ow = (0, iw.b)(Pw).x - (0, iw.b)(Uw).x,
-         Lw = (0, iw.b)(Pw).y - (0, iw.b)(Uw).y;
-       return (Math.abs(ow) > zP || Math.abs(Lw) > zP) && (pw.dx = Dw + ow / Fw.width, pw.dy = uw + Lw / Fw.height), void 0 === pw.scale && void 0 === pw.dx ? null : pw
+     async function sO() {
+       await HO.f.removeItem(aO.c), (0, uO.i)(null)
```

#### 35. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2228` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L317) · [Before (L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2228)

```diff
-       return RP > 0
+       return xO(sO)
```

#### 36. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2238-L2439` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L321-L324) · [Before (L2238-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2238-L2439)

```diff
-       let {
-         preview: Pw,
-         stageRef: Uw,
-         ringRef: Dw,
-         centreLineRef: uw,
-         snapCentre: jw,
-         ready: pw,
-         measure: ow,
-         k: Lw,
-         viewport: Kw,
-         boxes: tw,
-         pieces: ew,
-         selected: Qw,
-         insets: hw,
-         layout: gw,
-         canMove: Ww,
- ... (186 more removed lines; see GitHub link above)
+       return xO((async () => {
+         const DO = await (0, aO.f)(!0);
+         return !(null === DO || !OO(DO)) && (await sO(), !0)
+       }))
```

#### 37. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2449` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L328) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2449)

```diff
-       return Object.keys(ww).filter((ww => ww !== Pw)).map((Pw => ww[Pw]))
+       return "active" === eO(OO, DO).kind
```

#### 38. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2452-L2496` → after: `L331-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L331-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L331-L360) · [Before (L2452-L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2452-L2496)

```diff
-     function UU(ww) {
-       return ww.map((ww => {
-         let {
-           id: Pw,
-           box: Uw
-         } = ww;
-         return `${Pw}:${Uw.left},${Uw.top},${Uw.right},${Uw.bottom}`
-       })).join(";")
-     }
- 
-     function FU(ww) {
-       const Pw = [],
-         Uw = Pw => (0, Zw.S)(Pw) && !ww.documentElement.classList.contains((0, Gw.B)(Pw));
-       for (const pw of ww.querySelectorAll(`[${Ew.f}]`)) {
-         if (pw.matches(".TouchInventoryKey.Hidden")) continue;
-         const ww = Uw(pw.getAttribute(Ew.f)) ? pw.querySelector(".ScaleOnHover") : null,
- ... (29 more removed lines; see GitHub link above)
+     function eO(OO, DO) {
+       var MO;
+       if (null === OO) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if ((0, IO.g)(OO)) return {
+         kind: "active"
+       };
+       if (yO(OO)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (MO = OO.validation) || void 0 === MO ? void 0 : MO.ok) && (OO.validation.failedInGame || !OO.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+ ... (14 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2533` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L365) · [Before (L2533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2533)

```diff
-       return "above" === uU(ww)
+       return !(0, SO.k)(OO.manifest.apiVersion)
```

#### 40. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2537-L2538` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L369) · [Before (L2537-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2537-L2538)

```diff
-       const Pw = ww.querySelector(".TouchInventoryKey.ShopKey");
-       return null !== Pw && "1" === getComputedStyle(Pw).getPropertyValue("--touch-shop-above").trim()
+       return gO ??= OO.eW((0, QO.shaderPackTextures)()), gO
```

#### 41. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2680-L3113` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L374) · [Before (L2680-L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L2680-L3113)

```diff
-       const {
-         layout: Uw,
-         orientation: Dw,
-         selected: uw,
-         onSelect: pw,
-         onMove: ow,
-         canMove: Lw,
-         actionButtons: Kw,
-         joystickFixed: tw,
-         presence: Qw,
-         keyNames: Ww,
-         maxHeight: nw,
-         fill: sw = !1,
-         apiRef: aw
-       } = ww, {
-         t: Aw
- ... (418 more removed lines; see GitHub link above)
+       return (null === (MO = OO.validation) || void 0 === MO ? void 0 : MO.headerVersion) !== iO(DO)
```

#### 42. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L3144-L3479` → after: `L378-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L378-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L378-L381) · [Before (L3144-L3479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L3144-L3479)

```diff
-       let {
-         colour: Pw,
-         previewApi: Uw
-       } = ww;
-       const {
-         t: uw
-       } = (0, jw.F)(), [pw, ow] = (0, Fw.useState)(null), Lw = (0, Fw.useRef)(null), Kw = (0, Fw.useRef)(), tw = (0, Fw.useRef)(!1), ew = (0, Fw.useCallback)((() => {
-         clearTimeout(Kw.current), null !== Lw.current && ((0, Zw.Z)(Lw.current), Lw.current = null)
-       }), []);
-       return (0, Fw.useEffect)((() => ew), [ew]), (0, gw.jsx)(aU.e, {
-         label: uw("hudLayout:keyColour"),
-         value: null !== pw && void 0 !== pw ? pw : Pw,
-         swatches: AU.map((ww => ({
-           colour: ww.colour,
-           label: uw(`hudLayout:keyColour_${ww.name}`)
-         }))),
- ... (320 more removed lines; see GitHub link above)
+       return xO((async () => {
+         const DO = await (0, aO.f)(!0);
+         (null !== OO || null !== DO && null !== (0, IO.j)(DO)) && NO(DO, OO)
+       }))
```

#### 43. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L3492-L3770` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L385-L387) · [Before (L3492-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L3492-L3770)

```diff
-       let {
-         legacyRow: ww = null
-       } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         t: Pw
-       } = (0, jw.F)(), Uw = (0, Zw.mb)(), {
-         clientEscMenuOptions: Lw
-       } = (0, uw.p)(["clientEscMenuOptions"]), tw = (0, kU.m)(), ew = Uw.hudLayouts[tw], [Qw, hw] = (0, Fw.useState)(null), {
-         rowIconsOpen: Ww,
-         onRowIconsOpen: nw,
-         select: sw
-       } = function(ww, Pw) {
-         const [Uw, Dw] = (0, Fw.useState)((() => Zw.F.some((Pw => void 0 !== ww.hudElements[Pw] || ww.hudLocked.includes(Pw))))), uw = (0, Fw.useCallback)((ww => {
-           Pw(ww), (0, Zw.S)(ww) && Dw(!0)
-         }), [Pw]);
-         return {
- ... (263 more removed lines; see GitHub link above)
+       return xO((async () => {
+         (0, uO.i)(null)
+       }))
```

#### 44. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L3774-L3799` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L390-L391) · [Before (L3774-L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L3774-L3799)

```diff
-     function VU(ww) {
-       let {
-         Editor: Pw = TU
-       } = ww;
-       const {
-         t: Uw
-       } = (0, jw.F)(), [Dw, uw] = (0, Fw.useState)(!1), pw = (0, Fw.useRef)(null);
-       return (0, Fw.useEffect)((() => {
-         var ww;
-         Dw && (null === (ww = pw.current) || void 0 === ww || ww.scrollIntoView({
-           block: "start",
-           behavior: "smooth"
-         }))
-       }), [Dw]), (0, gw.jsxs)("div", {
-         className: "HudLayoutSection",
-         children: [(0, gw.jsx)(Lw.e, {
- ... (10 more removed lines; see GitHub link above)
+     function NO(OO, DO) {
+       null !== OO && jO(OO, DO) && !(0, kO.shaderPackPresetTestStopsForcing)(OO) ? (0, uO.i)(null !== (0, IO.j)(OO) ? "builtIn" : "active") : (0, uO.i)(null)
```

#### 45. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L3801-L4109` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/196.js#L393) · [Before (L3801-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/196.js#L3801-L4109)

```diff
-   },
-   12024: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => gw,
-       g: () => Zw,
-       k: () => Kw,
-       o: () => Ww,
-       r: () => nw,
-       v: () => ew
-     });
-     var Fw = Uw(2274),
-       Dw = Uw(2368);
-     const uw = ww => ww >= 56320 && ww <= 57343,
-       jw = ww => ww >= 55296 && ww <= 56319,
-       pw = (ww, Pw) => Pw >= 2 && uw(ww.charCodeAt(Pw - 1)) && jw(ww.charCodeAt(Pw - 2)) ? Pw - 2 : Math.max(0, Pw - 1),
-       ow = (ww, Pw) => {
- ... (293 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L4-L9)

```diff
-   12391: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Lw,
-       f: () => ow,
-       h: () => Qw,
-       l: () => Kw
+   10060: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       loadPageShaderPackCompiler: () => ED
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L11-L58` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L8-L28) · [Before (L11-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L11-L58)

```diff
-     var Fw = Uw(12354),
-       Dw = Uw(4447);
-     const uw = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
-       jw = ".HotBarContainer.Touch .TouchInventoryKeys";
- ... (32 more removed lines; see GitHub link above)
+     var TO = {};
+     MO.r(TO), MO.d(TO, {
+       zB: () => SO,
+       UW: () => HO,
+       default: () => FO,
+       pB: () => IO,
+       jB: () => uO,
+       initSync: () => mO,
+       FD: () => kO,
+       jW: () => aO,
+       lB: () => QO,
+       qB: () => LO,
+       fR: () => gO,
+       nB: () => zO,
+       eW: () => EO,
+       Tm: () => PO
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L60-L87` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L30-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L30-L44) · [Before (L60-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L60-L87)

```diff
-     }
- 
-     function Kw(ww, Pw) {
-       return ww.classList.contains((0, Dw.B)(Pw))
-     }
- 
-     function tw(ww, Pw) {
-       return ["hotbar", "inventory", Pw].some((Pw => ww.classList.contains((0, Dw.B)(Pw)) || "" !== ww.style.getPropertyValue((0, Dw.G)(Pw))))
-     }
- 
-     function ew(ww) {
-       return Math.abs(ww) < 1 ? 0 : Math.round(ww)
-     }
- 
-     function Qw(ww) {
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ww) {
- ... (12 more removed lines; see GitHub link above)
+       __destroy_into_raw() {
+         const OO = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, XO.unregister(this), OO
+       }
+       free() {
+         const OO = this.__destroy_into_raw();
+         cO.w7im(OO, 0)
+       }
+       get Rm() {
+         let OO, DO;
+         try {
+           const MO = cO.jsTl(this.__wbg_ptr);
+           return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
+         } finally {
+           cO.qWBt(OO, DO, 1)
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L89-L115` → after: `L46-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L46-L66) · [Before (L89-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L89-L115)

```diff
-       }(ww);
-       const Uw = ww.querySelector(jw),
-         Dw = ww.defaultView;
-       if (!Uw || !Dw || null === Pw || Uw.classList.contains("InventoryOpen") || Uw.closest(".TouchInventoryOpen") || Uw.querySelector("[data-pressing]")) return;
-       const pw = (0, Fw.E)(Dw.innerWidth, Dw.innerHeight, Pw),
-         ow = uw.map((Pw => {
-           var Fw;
-           const Dw = Uw.querySelector(Pw.key),
-             uw = Dw ? Lw(Dw) : null;
-           return {
-             vars: Pw,
-             was: null !== (Fw = null === uw || void 0 === uw ? void 0 : uw.move) && void 0 !== Fw ? Fw : {
-               x: 0,
-               y: 0
-             },
-             box: uw && uw.width > 0 && uw.height > 0 ? uw : null,
- ... (11 more removed lines; see GitHub link above)
+       }
+       get features() {
+         const OO = cO.RTTA(this.__wbg_ptr);
+         var DO = wO(OO[0], OO[1]);
+         return cO.qWBt(OO[0], 4 * OO[1], 4), DO
+       }
+       get hooks() {
+         const OO = cO.MfVJ(this.__wbg_ptr);
+         var DO = CO(OO[0], OO[1]).slice();
+         return cO.qWBt(OO[0], 1 * OO[1], 1), DO
+       }
+       mapValidationMessage(OO, DO, MO, TO, SO) {
+         let HO, IO;
+         try {
+           const aO = cO.tfVf(this.__wbg_ptr, OO, DO, MO, pO(TO), pO(SO));
+           var uO = aO[0],
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L117-L129` → after: `L68-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L68-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L68-L80) · [Before (L117-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L117-L129)

```diff
-         of ow) {
-         let ww = {
-           x: 0,
-           y: 0
-         };
-         if (Kw && !Lw) continue;
-         const Pw = null !== Zw && void 0 !== Zw ? Zw : Kw ? Lw : null;
-         if (Pw) {
-           const Uw = (0, Fw.I)(Pw, pw);
-           ww = {
-             x: ew(Uw.x),
-             y: ew(Uw.y)
-           }
+       }
+       get moduleCodes() {
+         const OO = cO.iyKA(this.__wbg_ptr);
+         var DO = wO(OO[0], OO[1]);
+         return cO.qWBt(OO[0], 4 * OO[1], 4), DO
+       }
+       get Wm() {
+         let OO, DO;
+         try {
+           const MO = cO.QQWl(this.__wbg_ptr);
+           return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
+         } finally {
+           cO.qWBt(OO, DO, 1)
```

#### 6. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L133-L182` → after: `L83-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L83-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L83-L110) · [Before (L133-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L133-L182)

```diff
-     }
-     const hw = new WeakMap
-   },
-   12379: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       A: () => sw,
-       E: () => Zw,
-       G: () => hw,
-       J: () => Kw,
-       N: () => Ew,
-       R: () => dw,
-       S: () => Hw,
-       U: () => tw,
-       e: () => Dw,
-       h: () => uw,
-       i: () => gw,
- ... (34 more removed lines; see GitHub link above)
+       get reads() {
+         const OO = cO.IZcN(this.__wbg_ptr);
+         var DO = wO(OO[0], OO[1]);
+         return cO.qWBt(OO[0], 4 * OO[1], 4), DO
+       }
+       get validationModuleCodes() {
+         const OO = cO.CXYk(this.__wbg_ptr);
+         var DO = wO(OO[0], OO[1]);
+         return cO.qWBt(OO[0], 4 * OO[1], 4), DO
+       }
+       get validationModuleKeys() {
+         const OO = cO.Rk4f(this.__wbg_ptr);
+         var DO = CO(OO[0], OO[1]).slice();
+         return cO.qWBt(OO[0], 1 * OO[1], 1), DO
+       }
+       get variantFlags() {
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L187-L195` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L114-L131) · [Before (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L187-L195)

```diff
-     function tw(ww) {
-       let {
-         start: Pw,
-         end: Uw,
-         width: Fw,
-         zoneRight: uw
-       } = ww;
-       const jw = Math.max(0, Math.floor(Uw - Pw - Fw));
-       return null === uw ? 0 : Math.min(jw, Math.max(0, Math.ceil(uw + Dw - Pw)))
+     function HO(OO, DO, MO, TO, HO, IO, uO) {
+       const kO = WO(OO, cO.jF4z),
+         aO = JO,
+         QO = WO(DO, cO.jF4z),
+         LO = JO,
+         gO = WO(MO, cO.jF4z),
+         zO = JO,
+         EO = YO(TO, cO.jF4z),
+         PO = JO,
+         xO = WO(HO, cO.jF4z),
+         XO = JO,
+         pO = WO(IO, cO.jF4z),
+         wO = JO,
+         CO = WO(uO, cO.jF4z),
+         ZO = JO,
+         KO = cO.z4i6(kO, aO, QO, LO, gO, zO, EO, PO, xO, XO, pO, wO, CO, ZO);
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L198-L204` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L134-L137) · [Before (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L198-L204)

```diff
-     function ew(ww) {
-       var Pw;
-       const Uw = ww.querySelector(".JoystickZone"),
-         Fw = null === Uw || void 0 === Uw ? void 0 : Uw.getBoundingClientRect();
-       if (!Uw || !Fw || 0 === Fw.width) return null;
-       const Dw = null === (Pw = Uw.parentElement) || void 0 === Pw ? void 0 : Pw.getBoundingClientRect();
-       return Dw && Dw.width > 0 ? Math.min(Fw.right, Dw.left + Dw.width * Qw) : Fw.right
+     function IO() {
+       const OO = cO.Wxwf();
+       var DO = wO(OO[0], OO[1]);
+       return cO.qWBt(OO[0], 4 * OO[1], 4), DO
```

#### 9. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L208-L209` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L140-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L140-L143) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L208-L209)

```diff
-     function hw(ww) {
-       return Array.from(ww.children).filter((ww => !ww.classList.contains("HotBarRow")))
+     function uO() {
+       const OO = cO.yU97();
+       var DO = wO(OO[0], OO[1]);
+       return cO.qWBt(OO[0], 4 * OO[1], 4), DO
```

#### 10. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L212-L220` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L146-L147) · [Before (L212-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L212-L220)

```diff
-     function Ew(ww, Pw, Uw, Fw) {
-       let Dw = ww;
-       for (let uw = 0; uw < Pw.length; uw++) {
-         const ww = Uw(Dw),
-           uw = Pw.filter((Pw => Pw.left < ww.right && Pw.right > ww.left && Pw.top < ww.bottom && Pw.bottom > ww.top));
-         if (0 === uw.length) break;
-         Dw = Fw(Math.min(...uw.map((ww => ww.top))))
-       }
-       return Dw
+     function kO() {
+       cO.mCiO()
```

#### 11. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L223-L234` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L150-L173) · [Before (L223-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L223-L234)

```diff
-     function Zw(ww) {
-       return function(ww) {
-         const Pw = [],
-           Uw = (ww, Fw) => {
-             const Dw = ww.getBoundingClientRect();
-             if (Dw.width > 0 && Dw.height > 0) Pw.push(ww);
-             else if (Fw < 2)
-               for (const Pw of Array.from(ww.children)) Uw(Pw, Fw + 1)
-           };
-         for (const Fw of ww) Uw(Fw, 0);
-         return Pw
-       }(hw(ww).flatMap((ww => ww.classList.contains("AuraBarWrapper") ? [] : ww.classList.contains("BottomScreenStatBarList") ? Array.from(ww.children) : [ww]))).filter((ww => !ww.matches(gw)))
+     function aO(OO, DO, MO, TO, SO) {
+       let HO, IO;
+       try {
+         const aO = WO(OO, cO.jF4z),
+           QO = JO,
+           LO = YO(DO, cO.jF4z),
+           gO = JO,
+           zO = WO(MO, cO.jF4z),
+           EO = JO,
+           PO = YO(TO, cO.jF4z),
+           xO = JO,
+           XO = function(OO, DO) {
+             const MO = DO(1 * OO.length, 1) >>> 0;
+             return jO().set(OO, MO / 1), JO = OO.length, MO
+           }(SO, cO.jF4z),
+           pO = JO,
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L239-L248` → after: `L176-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L176-L182) · [Before (L239-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L239-L248)

```diff
-     function nw(ww, Pw, Uw) {
-       const Fw = (ww.top + ww.bottom) / 2;
-       let Dw = ww.bottom;
-       for (let jw = 0; jw <= Pw.length; jw++) {
-         const Uw = Dw - (ww.bottom - ww.top),
-           uw = Pw.filter((Pw => Pw.left < ww.right && Pw.right > ww.left && Pw.top < Dw + Ww && Pw.bottom > Uw));
-         if (0 === uw.length) break;
-         const jw = uw.reduce(((ww, Pw) => Pw.top < ww.top ? Pw : ww));
-         if (jw.top < Fw && jw.bottom < ww.bottom) return 0;
-         Dw = jw.top - Ww
+     function QO() {
+       let OO, DO;
+       try {
+         const MO = cO.RznY();
+         return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
+       } finally {
+         cO.qWBt(OO, DO, 1)
```

#### 13. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L255-L268` → after: `L187-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L187-L195) · [Before (L255-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L255-L268)

```diff
-       const Pw = ww.querySelector(".BottomMiddleElements"),
-         Uw = Pw ? Array.from(Pw.querySelectorAll(gw)) : [];
-       if (0 === Uw.length || ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const Dw = Array.from(ww.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Fw.h).filter((ww => null !== ww));
-       for (const Fw of Uw) {
-         const ww = Fw.getBoundingClientRect(),
-           Pw = parseFloat(Fw.style.getPropertyValue("--over-keys-lift")) || 0,
-           Uw = ww.width > 0 ? nw({
-             left: ww.left,
-             top: ww.top + Pw,
-             right: ww.right,
-             bottom: ww.bottom + Pw
-           }, Dw, 0) : 0;
-         Uw !== Pw && (0 === Uw ? Fw.style.removeProperty("--over-keys-lift") : Fw.style.setProperty("--over-keys-lift", `${Uw}px`))
+       let DO, MO;
+       try {
+         const HO = cO.Ae04(OO);
+         var TO = HO[0],
+           SO = HO[1];
+         if (HO[3]) throw TO = 0, SO = 0, fO(HO[2]);
+         return DO = TO, MO = SO, UO(TO, SO)
+       } finally {
+         cO.qWBt(DO, MO, 1)
```

#### 14. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L272-L298` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L199-L200) · [Before (L272-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L272-L298)

```diff
-     function aw(ww, Pw) {
-       var Uw;
-       const Fw = null === (Uw = ww.querySelector(":scope > .AuraBarWrapper")) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect();
-       return (Fw && Fw.height > 0 ? Fw.top : Pw) - uw
-     }
-     const Aw = ".BottomScreenMessage, [data-passing-over-row]";
- 
-     function lw(ww, Pw, Uw, Fw, Dw) {
-       const uw = ww => ww.map((ww => ww.getBoundingClientRect())),
-         jw = Kw({
-           ...Uw,
-           obstacles: uw(Uw.obstacles.filter((ww => !ww.matches(Aw))))
-         }),
-         pw = Pw.ownerDocument.defaultView,
-         ow = `${null===pw||void 0===pw?void 0:pw.innerWidth}x${null===pw||void 0===pw?void 0:pw.innerHeight}:${Fw}:${Math.round(Uw.rowTop)}`,
-         Lw = ww.get(Pw),
- ... (11 more removed lines; see GitHub link above)
+     function gO() {
+       return cO.a1b1() >>> 0
```

#### 15. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L301-L303` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L203-L210) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L301-L303)

```diff
-     function dw(ww, Pw, Uw, Fw) {
-       var Dw;
-       return (null === Pw || void 0 === Pw ? void 0 : Pw.shift) !== Uw.shift && ww.style.setProperty(Fw.shift, `${Uw.shift}px`), (null === Pw || void 0 === Pw ? void 0 : Pw.rise) !== Uw.rise && Hw(ww, Fw.riseClass, Fw.rise, Uw.rise), (null !== (Dw = null === Pw || void 0 === Pw ? … [truncated]
+     function zO() {
+       let OO, DO;
+       try {
+         const MO = cO.SWcP();
+         return OO = MO[0], DO = MO[1], UO(MO[0], MO[1])
+       } finally {
+         cO.qWBt(OO, DO, 1)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L306-L307` → after: `L213-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L213-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L213-L227) · [Before (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L306-L307)

```diff
-     function Hw(ww, Pw, Uw, Fw) {
-       ww.classList.toggle(Pw, null !== Fw), null === Fw ? ww.style.removeProperty(Uw) : ww.style.setProperty(Uw, `${Fw}px`)
+     function EO(OO, DO) {
+       let MO, TO;
+       try {
+         const IO = WO(OO, cO.jF4z),
+           uO = JO,
+           kO = YO(DO, cO.jF4z),
+           aO = JO,
+           QO = cO.ntpZ(IO, uO, kO, aO);
+         var SO = QO[0],
+           HO = QO[1];
+         if (QO[3]) throw SO = 0, HO = 0, fO(QO[2]);
+         return MO = SO, TO = HO, UO(SO, HO)
+       } finally {
+         cO.qWBt(MO, TO, 1)
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L324` → after: `L231-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L231-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L231-L240) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L324)

```diff
-       ew(ww) && ew(ww)
+       let DO, MO;
+       try {
+         const HO = cO.oKvC(pO(OO));
+         var TO = HO[0],
+           SO = HO[1];
+         if (HO[3]) throw TO = 0, SO = 0, fO(HO[2]);
+         return DO = TO, MO = SO, UO(TO, SO)
+       } finally {
+         cO.qWBt(DO, MO, 1)
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L327-L348` → after: `L243-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L243-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L243-L301) · [Before (L327-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L327-L348)

```diff
-     function ew(ww) {
-       var Pw, Uw, tw;
-       const ew = ww.documentElement,
-         Qw = ew.classList;
-       if (!Qw.contains("TouchHotbar") || !Qw.contains("TouchHotbarKeysAbove") || Fw.p.some((ww => Qw.contains(ww))) || !1 !== (null === (Pw = ww.defaultView) || void 0 === Pw || null === (Uw = Pw.matchMedia) || void 0 === Uw ? void 0 : Uw.call(Pw, uw.g).matches)) return !1;
-       const hw = ww.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
-         Ew = null === hw || void 0 === hw ? void 0 : hw.closest(".BottomMiddleElements"),
-         Zw = null === hw || void 0 === hw ? void 0 : hw.parentElement,
-         gw = null === Zw || void 0 === Zw ? void 0 : Zw.querySelector(".HotBarGameItemsContainer");
-       if (!hw || !Ew || !Zw || !gw || Ew.classList.contains("TouchInventoryOpen") || hw.querySelector("[data-pressing]")) return !1;
-       const Ww = function(ww, Pw) {
-           const Uw = ww.getBoundingClientRect();
-           if (0 === Uw.width) return null;
-           const Fw = [Uw, ...Array.from(ww.children).filter((ww => {
-             const Uw = (0, jw.f)(ww);
-             return null !== Uw && !(0, jw.l)(Pw, Uw)
- ... (6 more removed lines; see GitHub link above)
+     function xO() {
+       return {
+         __proto__: null,
+         g2CP: {
+           __proto__: null,
+           InOx: function(OO, DO) {
+             return pO(Error(UO(OO, DO)))
+           },
+           HjEF: function(OO) {
+             return null === eO(OO)
+           },
+           N132: function(OO) {
+             return "string" === typeof eO(OO)
+           },
+           pFiG: function(OO, DO) {
+             const MO = eO(DO),
+ ... (43 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L391-L410` → after: `L306-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L306-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L306-L310) · [Before (L391-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L391-L410)

```diff
-   },
-   12400: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => qw,
-       e: () => Yw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(25),
-       uw = Uw(12354),
-       jw = Uw(4447),
-       pw = Uw(12383),
-       ow = Uw(6312),
-       Lw = Uw(1448),
-       Kw = Uw(12379),
-       tw = Uw(12391);
-     const ew = 6;
- ... (4 more removed lines; see GitHub link above)
+     Symbol.dispose && (SO.prototype[Symbol.dispose] = SO.prototype.free);
+     const XO = "undefined" === typeof FinalizationRegistry ? {
+       register: () => {},
+       unregister: () => {}
+     } : new FinalizationRegistry((OO => cO.w7im(OO, 1)));
```

#### 20. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L413-L441` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L313-L315) · [Before (L413-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L413-L441)

```diff
-       var Pw, Uw, Fw, Dw;
-       const uw = ww.querySelector(".BottomMiddleElements"),
-         jw = null === uw || void 0 === uw || null === (Pw = uw.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === Pw ? void 0 : Pw.getBoundingClientRect();
-       if (!uw || !jw || 0 === jw.width || uw.classList.contains("TouchInventoryOpen")) return;
-       const ow = null === (Uw = uw.querySelector(":scope > .AuraBarWrapper")) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect(),
-         Lw = parseFloat(null !== (Fw = null === (Dw = ww.defaultView) || void 0 === Dw ? void 0 : Dw.getComputedStyle(ww.documentElement).fontSize) && void 0 !== Fw ? Fw : "") || 16,
-         tw = [...(0, Kw.E)(uw), ...Array.from(uw.querySelectorAll(Kw.i)), ...Array.from(uw.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((ww => ww.classList.contains("TouchInventoryKey") ? (0, pw.h)(ww) : ww.getBoundingClientRect())).filter((ww => null !== w … [truncated]
-         ew = ow && ow.height > 0 ? null : function(ww) {
-           let {
-             slotsLeft: Pw,
-             slotsRight: Uw,
-             slotsTop: Fw,
-             reach: Dw,
-             minRoom: uw,
-             boxes: jw
-           } = ww, pw = Uw + hw;
- ... (13 more removed lines; see GitHub link above)
+       iO === yO.length && yO.push(yO.length + 1);
+       const DO = iO;
+       return iO = yO[DO], yO[DO] = OO, DO
```

#### 21. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L445-L499` → after: `L318-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L318-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L318-L323) · [Before (L445-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L445-L499)

```diff
-     function nw(ww) {
-       var Pw, Uw, Fw, Dw;
-       let uw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pw => (0, Kw.J)({
-         ...ww,
-         ...Pw
-       });
-       if (ww.shopMoved) return {
-         overSlots: !0,
-         shift: (0, Kw.U)({
-           start: ww.slotsLeft,
-           end: ww.slotsRight,
-           width: ww.width,
-           zoneRight: ww.zoneRight
-         }),
-         rise: null
-       };
- ... (39 more removed lines; see GitHub link above)
+     function wO(OO, DO) {
+       OO >>>= 0;
+       const MO = KO(),
+         TO = [];
+       for (let SO = OO; SO < OO + 4 * DO; SO += 4) TO.push(fO(MO.getUint32(SO, !0)));
+       return TO
```

#### 22. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L503` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L327) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L503)

```diff
-       return null === Pw ? null : Math.min(Pw, Math.max(0, Math.floor(ww.rowTop - ww.height)))
+       return OO >>>= 0, jO().subarray(OO / 1, OO / 1 + DO)
```

#### 23. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L506-L514` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L331-L332) · [Before (L506-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L506-L514)

```diff
-     function aw(ww, Pw, Uw, Fw) {
-       var Dw;
-       const uw = Pw.right - Math.max(ww.width, lw);
-       return Aw(ww, Pw, Uw, Fw, null !== (Dw = ww.keyFaces) && void 0 !== Dw ? Dw : [], Kw.h, (Uw => ({
-         left: uw,
-         top: Uw - Math.max(ww.height, lw),
-         right: Pw.right,
-         bottom: Uw
-       })))
+     function KO() {
+       return null !== ZO && ZO.buffer === cO.memory.buffer || (ZO = new DataView(cO.memory.buffer)), ZO
```

#### 24. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L517-L526` → after: `L335-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L335-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L335-L342) · [Before (L517-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L517-L526)

```diff
-     function Aw(ww, Pw, Uw, Fw, Dw, uw, jw) {
-       return (0, Kw.N)(Uw, Dw, (Uw => jw(null === Uw ? Pw.besideBottom : ww.rowTop - Uw)), (Uw => {
-         var Dw;
-         const jw = Uw - uw;
-         return null !== (Dw = Fw({
-           ...Pw,
-           besideBottom: jw,
-           judge: !0
-         })) && void 0 !== Dw ? Dw : Math.ceil(ww.rowTop - jw)
-       }))
+     function UO(OO, DO) {
+       return function(OO, DO) {
+         dO += DO, dO >= lO && (NO = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), NO.decode(), dO = DO);
+         return NO.decode(jO().subarray(OO, OO + DO))
+       }(OO >>> 0, DO)
```

#### 25. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L528-L530` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L344-L346) · [Before (L528-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L528-L530)

```diff
-     const lw = 36,
-       dw = new WeakMap,
-       Hw = new WeakMap;
+     let sO = null;
+     let AO = null;
+     let RO = null;
```

#### 26. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L532-L536` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L348-L349) · [Before (L532-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L532-L536)

```diff
-     function qw(ww) {
-       let {
-         inGame: Pw = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       Mw(ww) && Mw(ww), (0, Qw.e)(ww), (0, Ww.d)(ww), Pw && (0, tw.h)(ww), (0, Kw.A)(ww), gw(ww)
+     function jO() {
+       return null !== RO && 0 !== RO.byteLength || (RO = new Uint8Array(cO.memory.buffer)), RO
```

#### 27. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L540-L599` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L353) · [Before (L540-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L540-L599)

```diff
-       var Pw, Uw;
-       const Fw = ww.documentElement.classList,
-         Dw = (0, tw.l)(ww.documentElement, "shop"),
-         uw = ww.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         jw = null === uw || void 0 === uw ? void 0 : uw.parentElement,
-         pw = null === uw || void 0 === uw ? void 0 : uw.closest(".BottomMiddleElements"),
-         ow = null === pw || void 0 === pw ? void 0 : pw.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
-       if (!uw || !jw || !pw || !ow || pw.classList.contains("TouchInventoryOpen")) return !1;
-       const Qw = dw.get(pw);
-       if (function(ww, Pw) {
-           var Uw;
-           return !(!ww.contains("TouchHotbar") || !ww.contains("TouchHotbarBagOnly")) && (Kw.p.some((Pw => ww.contains(Pw))) || ww.contains("HudMove-shop") && !0 === (null === Pw || void 0 === Pw || null === (Uw = Pw.matchMedia) || void 0 === Uw ? void 0 : Uw.call(Pw, Lw.g).match … [truncated]
-         }(Fw, ww.defaultView)) return mw(pw, Qw, {
-         shift: 0,
-         rise: null,
-         overSlots: !1
- ... (44 more removed lines; see GitHub link above)
+       return yO[OO]
```

#### 28. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L602-L609` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L359-L361) · [Before (L602-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L602-L609)

```diff
-     function mw(ww, Pw, Uw) {
-       var Fw;
-       dw.set(ww, Uw), (null === Pw || void 0 === Pw ? void 0 : Pw.overSlots) !== Uw.overSlots && ww.classList.toggle("ShopOverSlots", Uw.overSlots);
-       return (0, Kw.R)(ww, Pw, Uw, {
-         shift: "--touch-shop-above-shift",
-         riseClass: "ShopAboveUp",
-         rise: "--touch-shop-above-rise"
-       }) || (null !== (Fw = null === Pw || void 0 === Pw ? void 0 : Pw.overSlots) && void 0 !== Fw && Fw) !== Uw.overSlots
+     function YO(OO, DO) {
+       const MO = DO(4 * OO.length, 4) >>> 0;
+       return (null !== AO && 0 !== AO.byteLength || (AO = new Uint32Array(cO.memory.buffer)), AO).set(OO, MO / 4), JO = OO.length, MO
```

#### 29. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L612-L616` → after: `L364-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L364-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L364-L368) · [Before (L612-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L612-L616)

```diff
-     function fw(ww) {
-       return Array.from(ww.querySelectorAll(Bw)).flatMap((ww => {
-         const Pw = ww.firstElementChild ? (0, pw.d)(ww) : null;
-         return Pw && Pw.right > Pw.left && Pw.bottom > Pw.top ? [Pw] : []
-       }))
+     function WO(OO, DO) {
+       const MO = DO(4 * OO.length, 4) >>> 0,
+         TO = KO();
+       for (let SO = 0; SO < OO.length; SO++) TO.setUint32(MO + 4 * SO, pO(OO[SO]), !0);
+       return JO = OO.length, MO
```

#### 30. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L621-L683` → after: `L372-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L372-L375) · [Before (L621-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L621-L683)

```diff
-       return Array.from(ww.querySelectorAll(Bw)).flatMap((ww => {
-         const Pw = ww.getBoundingClientRect();
-         return Pw.width > 0 && Pw.height > 0 ? [(0, uw.i)(Pw)] : []
-       }))
-     }
- 
-     function Yw(ww, Pw, Uw) {
-       (0, Fw.useLayoutEffect)((() => {
-         var Pw;
-         const Fw = null === (Pw = ww.current) || void 0 === Pw ? void 0 : Pw.closest(".BottomMiddleElements");
-         if (!Fw || Uw) return;
-         const uw = new ResizeObserver((() => {
-           hw(!1)
-         }));
-         let pw = "";
-         const Lw = new MutationObserver((ww => {
- ... (47 more removed lines; see GitHub link above)
+       const DO = eO(OO);
+       return function(OO) {
+         OO < 1028 || (yO[OO] = iO, iO = OO)
+       }(OO), DO
```

#### 31. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L685-L689` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L377-L379) · [Before (L685-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L685-L689)

```diff
-   },
-   12408: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Zw,
-       e: () => Ew
+     let NO = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
```

#### 32. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L691-L782` → after: `L381-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L381-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L381-L389) · [Before (L691-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L691-L782)

```diff
-     var Fw = Uw(12354),
-       Dw = Uw(12379),
-       uw = Uw(12391),
-       jw = Uw(1448),
-       pw = Uw(6878);
-     const ow = 36;
- 
-     function Lw(ww, Pw, Uw, uw) {
-       var jw, pw;
-       let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Dw.e;
-       if (!Pw) return {
-         x: 0,
-         y: 0
-       };
-       const Lw = {
-         left: Pw.left - ow,
- ... (76 more removed lines; see GitHub link above)
+     NO.decode();
+     const lO = 2146435072;
+     let dO = 0;
+     const qO = new TextEncoder;
+     "encodeInto" in qO || (qO.encodeInto = function(OO, DO) {
+       const MO = qO.encode(OO);
+       return DO.set(MO), {
+         read: OO.length,
+         written: MO.length
```

#### 33. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L909-L914` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L392) · [Before (L909-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L909-L914)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1182),
-       uw = Uw(1448),
-       jw = Uw(1938),
-       pw = Uw(4447),
-       ow = Uw(12379);
+     let hO, rO, cO, JO = 0;
```

#### 34. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L917-L962` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L395) · [Before (L917-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L917-L962)

```diff
-       return parseFloat(getComputedStyle(ww.documentElement).getPropertyValue(Pw))
-     }
- 
-     function Kw(ww) {
-       var Pw, Uw;
-       if (Lw(ww, "--touch-hotbar-ends-spare") >= 0) return "ends";
-       const Fw = ww.defaultView;
-       return (!0 === (null === Fw || void 0 === Fw || null === (Pw = Fw.matchMedia) || void 0 === Pw ? void 0 : Pw.call(Fw, uw.c).matches) || !0 === (null === Fw || void 0 === Fw || null === (Uw = Fw.matchMedia) || void 0 === Uw ? void 0 : Uw.call(Fw, uw.g).matches)) && !ww.docum … [truncated]
-     }
- 
-     function tw(ww) {
-       var Pw, Uw;
-       const Fw = ww.documentElement.classList;
-       return ow.m.some((ww => Fw.contains(ww))) || !0 !== (null === (Pw = ww.defaultView) || void 0 === Pw || null === (Uw = Pw.matchMedia) || void 0 === Uw ? void 0 : Uw.call(Pw, uw.c).matches) ? null : Lw(ww, "--touch-hotbar-open-ends-spare") >= 0 ? "ends" : "above"
-     }
- 
- ... (30 more removed lines; see GitHub link above)
+       return rO = OO, cO = OO.exports, hO = DO, ZO = null, sO = null, AO = null, RO = null, cO.glZj(), cO
```

#### 35. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L966-L969` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L399-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L399-L405) · [Before (L966-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L966-L969)

```diff
-       if (ww.classList.contains("TouchInventoryKey") && ww.classList.contains("Hidden")) return null;
-       const Pw = ww.ownerDocument.documentElement.classList,
-         Uw = ww.classList.contains("ShopKey") ? "HudHide-shop" : ww.classList.contains("BagKey") ? "HudHide-bag" : null;
-       return null !== Uw && (Pw.contains(Uw) || Pw.contains("HudHide-inventory")) ? null : Kw(ww)
+       if (void 0 !== cO) return cO;
+       void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
+         module: OO
+       } = OO) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const DO = xO();
+       OO instanceof WebAssembly.Module || (OO = new WebAssembly.Module(OO));
+       return BO(new WebAssembly.Instance(OO, DO), OO)
```

#### 36. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L971-L975` → after: `L407-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L407-L413) · [Before (L971-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L971-L975)

```diff
- 
-     function ew(ww) {
-       const Pw = Kw(ww),
-         Uw = ww.firstElementChild;
-       if (null === Pw) return null;
+     async function FO(OO) {
+       if (void 0 !== cO) return cO;
+       void 0 !== OO && (Object.getPrototypeOf(OO) === Object.prototype ? ({
+         module_or_path: OO
+       } = OO) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const DO = xO();
+       ("string" === typeof OO || "function" === typeof Request && OO instanceof Request || "function" === typeof URL && OO instanceof URL) && (OO = fetch(OO));
```

#### 37. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L977-L1011` → after: `L415-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L415-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L415-L432) · [Before (L977-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L977-L1011)

```diff
-         x: Fw,
-         y: Dw
-       } = (0, uw.b)(Pw), jw = Uw.offsetWidth / 2, pw = Uw.offsetHeight / 2;
-       return {
-         left: Fw - jw,
-         top: Dw - pw,
-         right: Fw + jw,
-         bottom: Dw + pw
-       }
-     }
-     const Qw = `.TouchInventoryKey, .TouchSprintKey, ${jw.e}`;
- 
-     function hw(ww, Pw) {
-       const Uw = Pw.map((Pw => {
-         const Uw = ww.ownerDocument.createElement("div");
-         return Uw.className = `TouchSlotProbe TouchSlot${Pw}`, {
- ... (19 more removed lines; see GitHub link above)
+         instance: MO,
+         module: TO
+       } = await async function(OO, DO) {
+         if ("function" === typeof Response && OO instanceof Response) {
+           if (!OO.ok) throw new Error(`failed to fetch Wasm: ${OO.status} ${OO.statusText} fetching '${OO.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(OO, DO)
+           } catch (MO) {
+             if (! function(OO) {
+                 switch (OO) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1013-L1044` → after: `L434-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L434-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L434-L453) · [Before (L1013-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1013-L1044)

```diff
-         }));
-         if (Fw.every((ww => {
-             let {
-               face: Pw
-             } = ww;
-             return null === Pw
-           }))) return null;
-         const Dw = [...ww.querySelectorAll(":scope > .TouchKeyHit")].filter((ww => ww.classList.contains("BoostKey") || !Pw.some((Pw => ww.classList.contains(`TouchSlot${Pw}`))))).map(ew),
-           jw = [...ww.ownerDocument.querySelectorAll(Qw)].map(tw);
-         return function(ww, Pw) {
-           const Uw = [...Pw],
-             Fw = [],
-             Dw = [];
-           for (const {
-               face: pw,
-               slot: Lw
- ... (16 more removed lines; see GitHub link above)
+           const TO = await OO.arrayBuffer();
+           return await WebAssembly.instantiate(TO, DO)
+         } {
+           const MO = await WebAssembly.instantiate(OO, DO);
+           return MO instanceof WebAssembly.Instance ? {
+             instance: MO,
+             module: OO
+           } : MO
+         }
+       }(await OO, DO);
+       return BO(MO, TO)
+     }
+     var tO = MO(3338),
+       oO = MO(10066);
+     class vO extends Error {
+       stage;
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1048-L1068` → after: `L459-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L459-L465) · [Before (L1048-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1048-L1068)

```diff
-     function Ew(ww, Pw) {
-       const [Uw, uw] = (0, Fw.useState)((() => (0, pw.k)(ww)));
-       return (0, Fw.useLayoutEffect)((() => {
-         var Uw;
-         const Fw = Pw.current;
-         if (!Fw) return;
-         const ow = (0, pw.k)(ww),
-           Kw = () => {
-             const ww = hw(Fw, ow);
-             uw((Pw => {
-               const Uw = null !== ww && void 0 !== ww ? ww : Pw.length === ow.length ? Pw : ow;
-               return Uw.join() === Pw.join() ? Pw : Uw
-             }))
-           };
-         Kw(), window.addEventListener("resize", Kw);
-         const tw = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Kw);
- ... (5 more removed lines; see GitHub link above)
+     function GO() {
+       return VO ? Promise.resolve(VO) : (bO || (bO = async function() {
+         let OO;
+         try {
+           OO = await (0, tO.C)(new MO.U(MO(10073)), (0, oO.d)("bloxd_wasm_shader_pack", "optional"))
+         } catch (DO) {
+           throw new vO((0, tO.I)(DO), DO)
```

#### 40. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1070` → after: `L467-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L467-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L467-L477) · [Before (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1070)

```diff
-       }), [ww, Pw]), Uw.length === (0, pw.k)(ww).length ? Uw : (0, pw.k)(ww)
+         try {
+           await FO({
+             module_or_path: OO
+           })
+         } catch (DO) {
+           throw new vO("instantiate", DO)
+         }
+         return VO = TO, VO
+       }(), bO.then(void 0, (() => {
+         bO = null
+       }))), bO)
```

#### 41. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1072-L1095` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L479) · [Before (L1072-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1072-L1095)

```diff
-   },
-   12354: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       C: () => ew,
-       E: () => Lw,
-       I: () => hw,
-       L: () => uw,
-       b: () => Dw,
-       f: () => pw,
-       i: () => Fw,
-       k: () => Ew,
-       l: () => Qw,
-       n: () => Kw,
-       r: () => jw,
-       u: () => Zw,
-       w: () => tw,
- ... (8 more removed lines; see GitHub link above)
+     var nO = MO(10077);
```

#### 42. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1098-L1101` → after: `L482-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L482-L488) · [Before (L1098-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1098-L1101)

```diff
-       return {
-         x: (ww.left + ww.right) / 2,
-         y: (ww.top + ww.bottom) / 2
-       }
+       let [DO, MO, TO, SO] = OO;
+       const HO = {
+         file: DO,
+         line: MO,
+         message: TO
+       };
+       return SO && (HO.variants = SO.map(nO.k)), HO
```

#### 43. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1105-L1121` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L492) · [Before (L1105-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1105-L1121)

```diff
-       return 0 === ww.length ? null : ww.reduce(((ww, Pw) => ({
-         left: Math.min(ww.left, Pw.left),
-         top: Math.min(ww.top, Pw.top),
-         right: Math.max(ww.right, Pw.right),
-         bottom: Math.max(ww.bottom, Pw.bottom)
-       })))
-     }
- 
-     function jw(ww, Pw) {
-       const Uw = Math.max(0, (Pw - (ww.right - ww.left)) / 2),
-         Fw = Math.max(0, (Pw - (ww.bottom - ww.top)) / 2);
-       return {
-         left: ww.left - Uw,
-         top: ww.top - Fw,
-         right: ww.right + Uw,
-         bottom: ww.bottom + Fw
- ... (1 more removed lines; see GitHub link above)
+       return JSON.parse(OO).map(OD)
```

#### 44. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1125-L1150` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L496) · [Before (L1125-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1125-L1150)

```diff
-       return Pw.x >= ww.left && Pw.x <= ww.right && Pw.y >= ww.top && Pw.y <= ww.bottom
-     }
- 
-     function ow(ww, Pw, Uw) {
-       let Fw = null,
-         uw = 1 / 0;
-       for (const {
-           id: Dw,
-           box: jw
-         }
-         of Pw) {
-         const Pw = (jw.right - jw.left) * (jw.bottom - jw.top);
-         pw(jw, ww) && Pw < uw && (uw = Pw, Fw = Dw)
-       }
-       if (null !== Fw) return Fw;
-       let ow = 1 / 0;
- ... (10 more removed lines; see GitHub link above)
+       if (!Number.isInteger(OO) || OO < 0 || OO > 4294967295) throw new Error(`${DO} ${OO} is not a whole number from 0 to 4294967295`);
```

#### 45. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1154-L1186` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L500-L501) · [Before (L1154-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1154-L1186)

```diff
-     function Lw(ww, Pw, Uw) {
-       return {
-         left: Uw.left,
-         top: Uw.top,
-         right: ww - Uw.right,
-         bottom: Pw - Uw.bottom
-       }
-     }
- 
-     function Kw(ww, Pw, Uw, Fw) {
-       const Dw = (ww, Pw, Uw) => Math.max(Math.min(Pw, 0), Math.min(Math.max(Uw, 0), ww));
-       return {
-         x: Dw(Pw, Fw.left - ww.left, Fw.right - ww.right),
-         y: Dw(Uw, Fw.top - ww.top, Fw.bottom - ww.bottom)
-       }
-     }
- ... (17 more removed lines; see GitHub link above)
+     function TD(OO) {
+       return [OO.named.map((OO => OO.name)), Uint32Array.from(OO.named, (OO => MD(OO.id, "Texture ID")))]
```

#### 46. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1190-L1193` → after: `L508-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L508-L512) · [Before (L1190-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1190-L1193)

```diff
-       const Uw = (ww, Pw, Uw, Fw) => Pw - ww > Fw - Uw ? Uw - ww > Pw - Fw ? Fw - Pw : Uw - ww : ww < Uw ? Uw - ww : Pw > Fw ? Fw - Pw : 0;
-       return {
-         x: Uw(ww.left, ww.right, Pw.left, Pw.right),
-         y: Uw(ww.top, ww.bottom, Pw.top, Pw.bottom)
+       if (ID.has(OO)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return DO()
+       } catch (MO) {
+         throw MO instanceof WebAssembly.RuntimeError && ID.add(OO), MO
```

#### 47. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1365-L1406` → after: `L517-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L517-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L517-L577) · [Before (L1365-L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1365-L1406)

```diff
-       let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const Uw = ww.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!Uw) return ow;
-       const Fw = {},
-         Dw = {};
-       for (const ow of uw) {
-         const ww = Uw.querySelector(`.TouchSlot${ow} > .TouchKey`);
-         if (ww) {
-           var jw, pw;
-           Fw[ow] = ww.cloneNode(!0);
-           const Pw = (null !== (jw = null === (pw = ww.querySelector(".TouchKeyLabel")) || void 0 === pw ? void 0 : pw.textContent) && void 0 !== jw ? jw : "").split(/\s+/).filter((ww => !/[\d\xd7]/.test(ww))).join(" ");
-           Pw && (Dw[ow] = Pw)
-         }
-       }
-       const Lw = Pw => {
-           const Uw = ww.querySelector(`.InGameUi ${Pw}`);
- ... (26 more removed lines; see GitHub link above)
+       let DO = HD.get(OO);
+       if (!DO) {
+         let MO, TO;
+         DO = {
+           UW: (DO, MO) => uD(OO, (() => function(OO, DO, MO) {
+             const TO = OO.UW(DO.map((OO => OO.path)), DO.map((OO => OO.source)), ...TD(MO), MO.aliases.map((OO => OO.name)), MO.aliases.map((OO => OO.texture)), MO.aliases.map((OO => OO.kind)));
+             let SO = !1;
+             try {
+               const OO = TO.validationModuleCodes,
+                 DO = Array.from(TO.validationModuleKeys, ((DO, MO) => ({
+                   key: (0, nO.k)(DO),
+                   code: OO[MO]
+                 }))),
+                 MO = {
+                   errors: DD(TO.Rm),
+                   offInStrict: DD(TO.Wm),
+ ... (45 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1411-L1417` → after: `L587-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L587-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L587-L602) · [Before (L1411-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1411-L1417)

```diff
-     function ew(ww, Pw) {
-       const {
-         faces: Uw
-       } = ww;
-       if (null === Uw) return [];
-       const Fw = new Set(Object.keys(Uw).map((ww => jw[ww])));
-       return pw(Pw).filter((ww => !Fw.has(jw[ww])))
+     function ED() {
+       return zD ??= async function() {
+         if ("undefined" === typeof WebAssembly) return PD("unsupported", "This browser has no WebAssembly"), null;
+         const OO = (0, LD.c)().then((() => !0), (OO => (console.error("Could not load the shader pack textures, so shader packs can't run", OO), !1)));
+         try {
+           await (0, QD.j)();
+           const DO = await async function() {
+             let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GO;
+             return kD(await OO())
+           }();
+           return await OO ? DO : null
+         } catch (DO) {
+           const OO = DO instanceof Error ? DO.message : String(DO);
+           return PD(aD.b[DO instanceof vO ? DO.stage : "instantiate"], OO), null
+         }
+       }(), zD
```

#### 49. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1421` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L606) · [Before (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1421)

```diff
-       ww.replaceChildren(...[...Pw.childNodes].map((ww => ww.cloneNode(!0))))
+       (0, aD.f)(gD, `Shader pack wasm ${OO}, so shader packs can't run: ${DO}`, DO, `shader_pack_${OO}`)
```

#### 50. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1424-L1469` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L609-L610) · [Before (L1424-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1424-L1469)

```diff
-   12362: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => pw,
-       f: () => Kw
-     });
-     var Fw = Uw(12354),
-       Dw = Uw(12345),
-       uw = Uw(4367),
-       jw = Uw(4441);
-     const pw = 2,
-       ow = new Set(["effects"]),
-       Lw = (ww, Pw, Uw) => {
-         const Fw = (0, Dw.t)(Pw).includes(ww) ? ww : (0, Dw.t)(ww).includes(Pw) ? Pw : null;
-         if (null === Fw || "joystick" === Fw || "chat" === Fw) return !1;
-         const pw = Fw === ww ? Pw : ww;
-         if ("menu" === Fw) return (0, jw.B)(pw, Uw.hudElements[pw]);
- ... (30 more removed lines; see GitHub link above)
+   10073: (OO, DO, MO) => {
+     OO.exports = MO.p + "static/media/bloxd_wasm_shader_pack_bg.6888b7a88e8ba1caac60.wasm"
```

#### 51. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1471` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L612) · [Before (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1471)

```diff
-   9719: (ww, Pw, Uw) => {
+   10066: (OO, DO, MO) => {
```

#### 52. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1473-L1474` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L614) · [Before (L1473-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1473-L1474)

```diff
-       d: () => uw,
-       g: () => tw
+       d: () => IO
```

#### 53. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1476-L1485` → after: `L616-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L616-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L616-L631) · [Before (L1476-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1476-L1485)

```diff
-     var Fw = Uw(76);
-     const Dw = "data-tab-swipe-ignore",
-       uw = {
-         [Dw]: ""
-       },
-       jw = 60,
-       pw = 2.5,
-       ow = 700,
-       Lw = 24,
-       Kw = `input, textarea, select, [contenteditable], [${Dw}]`;
+     var TO = MO(3338);
+     const SO = {
+       bloxd_wasm: () => "ac1745b812854f0245e4dcaecd6c4517fd34a0e5cbeae62ae3e5cec2370aef3a",
+       bloxd_wasm_client: () => "b1c62058b6a79b6b6644665e1932d10904aa00b788782516418e1ff72c8403bc",
+       bloxd_wasm_workers: () => "9853c6fa86f7854c166d9d9e5a39c811b2f80ab8466d7158e2fad80ea8bbe1e8",
+       bloxd_wasm_models: () => "0d3fbdd92dc27435d571b4b74c5849530612d424ea837582d540e6c81e273d56",
+       bloxd_wasm_webgpu: () => "67f3d75cfd8aaea5f644c931408cf25c9f5881d164f4b76ffc151d3c0f37b330",
+       bloxd_wasm_webgl: () => "ff98888c91b51657836efeeb58e2e156a8f03b1c854ae285d72b6e318b3f271b",
+       bloxd_wasm_webgl1: () => "fd9a6fc279e51830e6dcfff114425a93a87333cce9e041a85543f48c69f21bea",
+       bloxd_wasm_replay: () => "9b458f53173693283834334c54eec1452c8b1ab08b5037ab7e0bb63432e448dd",
+       bloxd_wasm_recorder: () => "ed4d8434053a4a196614a191a1205d787e6fbd104524fa8ea6471a7ef73a27b8",
+       bloxd_wasm_anim: () => "09f46ac75827827d12893959684881e172a509d0a94435ed90fe37d6b26d4e79",
+       bloxd_wasm_textures: () => "d8e9d184ecdfe946d645e3db58b025e2ec122932639ce3af04d7ffab2d4b6052",
+       bloxd_wasm_shader_pack: () => "ebe393651b15beec8c3cf5761f276cfafe08920002ee98b58dda610998232c77"
+     };
+     var HO = MO(7561);
```

#### 54. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1487-L1527` → after: `L633-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L633-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L633-L641) · [Before (L1487-L1527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1487-L1527)

```diff
-     function tw(ww, Pw, Uw) {
-       const Dw = (0, Fw.useRef)(Uw);
-       Dw.current = Uw, (0, Fw.useEffect)((() => {
-         const Uw = ww.current;
-         if (!Pw || null === Uw) return;
-         let Fw = null;
-         const uw = ww => {
-             Fw = null;
-             const Pw = ww.touches[0];
-             1 !== ww.touches.length || !(ww.target instanceof Element) || Pw.clientX < Lw || Pw.clientX > window.innerWidth - Lw || null !== ww.target.closest(Kw) || (Fw = {
-               x: Pw.clientX,
-               y: Pw.clientY,
-               time: ww.timeStamp,
-               target: ww.target
-             })
-           },
- ... (25 more removed lines; see GitHub link above)
+     function IO(OO, DO) {
+       const MO = Object.prototype.hasOwnProperty.call(SO, OO) ? SO[OO]() : void 0;
+       if (void 0 !== MO) return {
+         sha256: MO,
+         onMismatch: () => {
+           (0, HO.l)(OO, DO)
+         },
+         onReloaded: () => {
+           (0, HO.l)(OO, "reload")
```

#### 55. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1529` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L643-L644) · [Before (L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1529)

```diff
-       }), [ww, Pw])
+       };
+       throw new TO.k(`${OO} has no release digest, so this build refuses it`)
```

#### 56. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1532-L1540` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L647) · [Before (L1532-L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1532-L1540)

```diff
-   12018: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => Dw,
-       e: () => Fw
-     });
-     const Fw = "controllerOpenKeyboard",
-       Dw = "controllerKeyboardVisible"
-   },
-   12147: (ww, Pw, Uw) => {
+   10077: (OO, DO, MO) => {
```

#### 57. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1543` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L650) · [Before (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1543)

```diff
-       h: () => aw,
+       g: () => eO,
```

#### 58. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1545-L1662` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L652) · [Before (L1545-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1545-L1662)

```diff
-       n: () => nw,
-       r: () => Aw,
-       s: () => lw
-     });
-     var Fw = Uw(472),
-       Dw = Uw(76),
-       uw = Uw(1938),
-       jw = Uw(1527),
-       pw = Uw(25),
-       ow = Uw(36),
-       Lw = Uw(12145);
-     const Kw = "quickChatPhrases",
-       tw = "quickChatCustomPhrasesChanged",
-       ew = {
-         "quickChat:gg": "gg",
-         "quickChat:hi": "hi",
- ... (102 more removed lines; see GitHub link above)
+       k: () => UO
```

#### 59. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1664-L1750` → after: `L654-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L654-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L654-L676) · [Before (L1664-L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1664-L1750)

```diff
-     var Fw = Uw(18),
-       Dw = Uw(1784),
-       uw = Uw(127);
-     const jw = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
- ... (71 more removed lines; see GitHub link above)
+     var TO = MO(5660);
+     const SO = 8,
+       HO = 3,
+       IO = 1,
+       uO = 2,
+       kO = 4,
+       aO = 8,
+       QO = 16,
+       LO = 32,
+       gO = 64,
+       zO = 128,
+       EO = 256,
+       PO = 512,
+       xO = 1024,
+       XO = 2048,
+       pO = 16384,
+ ... (7 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1765` → after: `L680-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L680-L683) · [Before (L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1765)

```diff
-     function jw() {
+     function KO(OO) {
+       if (0 === OO) return null;
+       const DO = CO[OO];
+       if (void 0 === DO) throw new Error(`${OO} is not a shader pack hook function id`);
```

#### 61. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1770` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L688-L692) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1770)

```diff
-       ww !== uw && (uw = ww, Fw.l.Kt(Dw, ww))
+       const DO = TO.c.length;
+       return {
+         strict: OO >= DO,
+         program: TO.c[OO % DO]
+       }
```

#### 62. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1773-L1774` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L695-L696) · [Before (L1773-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1773-L1774)

```diff
-     function ow(ww, Pw) {
-       return null !== ww && null !== Pw && ww > Pw
+     function sO(OO) {
+       return Number(OO.strict) * TO.c.length + TO.c.indexOf(OO.program)
```

#### 63. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1776-L1779` → after: `L698-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L698-L700) · [Before (L1776-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1776-L1779)

```diff
-   },
-   12138: (ww, Pw, Uw) => {
-     function Fw(ww, Pw) {
-       return !ww.hidden && (Pw || !ww.isRewardedAd)
+ 
+     function AO(OO) {
+       return "" === OO ? [] : OO.split(" ")
```

#### 64. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1783` → after: `L704-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L704-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L704-L707) · [Before (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1783)

```diff
-       return "object" === typeof ww ? ww.option : ww
+       if (null === OO) return 0;
+       if (OO === TO.k) return EO;
+       if (OO === TO.h) return PO;
+       throw new Error(`"${OO}" is not what bloxdSky calls`)
```

#### 65. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1786-L1791` → after: `L710-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L710-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L710-L725) · [Before (L1786-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1786-L1791)

```diff
-     function uw(ww, Pw) {
-       var Uw;
-       if ("dropdown" === (null === (Uw = ww.userInput) || void 0 === Uw ? void 0 : Uw.type) && "object" === typeof ww.userInput.dropdownOptions[0]) {
-         for (const Uw of ww.userInput.dropdownOptions)
-           if (Dw(Uw) === Pw) return "object" === typeof Uw ? Uw.cost : ww.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", ww, "input:", Pw)
+     function jO(OO) {
+       const DO = {
+         variantFlags: new Uint16Array(SO),
+         hooks: new Uint8Array(SO * HO),
+         moduleCodes: Array(SO).fill(""),
+         reads: Array(2 * SO).fill("")
+       };
+       for (const MO of OO) {
+         const OO = sO(MO.key),
+           TO = (OO, DO) => null === MO.hooks.surface || MO.reads.fragment.includes(OO) ? 0 : DO;
+         DO.variantFlags[OO] = (MO.sceneDepth ? IO : 0) | (MO.movesVertices ? uO : 0) | (MO.sunShadow ? kO : 0) | (MO.airShadow ? aO : 0) | (MO.discards ? QO : 0) | TO("localPosition", LO) | TO("enchantSpeed", gO) | TO("enchantTier", zO) | RO(MO.sky) | (MO.noise ? xO : 0) | (MO.st … [truncated]
+       }
+       if (OO.some((OO => void 0 !== OO.retryModuleCode))) {
+         const MO = Array(SO).fill("");
+         for (const DO of OO) MO[sO(DO.key)] = DO.retryModuleCode ?? "";
+         DO.moduleCodes.push(...MO)
```

#### 66. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1793` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L727) · [Before (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1793)

```diff
-       return ww.cost
+       return DO
```

#### 67. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L1796-L1799` → after: `L730-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L730-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/197.js#L730-L766) · [Before (L1796-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/197.js#L1796-L1799)

```diff
-     function jw(ww, Pw, Uw) {
-       var Fw;
-       const Dw = null !== (Fw = Uw.excludedPlayers) && void 0 !== Fw ? Fw : [Pw];
-       return ww.filter((ww => !Dw.includes(ww)))
+     function eO(OO) {
+       const {
+         hooks: DO,
+         moduleCodes: MO,
+         reads: LO
+       } = OO;
+       return Array.from(OO.variantFlags, ((OO, gO) => {
+         const zO = gO * HO,
+           CO = MO[SO + gO];
+         return {
+           key: UO(gO),
+           hooks: {
+             vertex: KO(DO[zO]),
+             surface: KO(DO[zO + 1]),
+             light: KO(DO[zO + 2])
+           },
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198, 298];
+ export const ids = [198, 288];
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L4-L10) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L4-L8)

```diff
-   41603: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Zw,
-       d: () => Qw,
-       f: () => Ew
+   38625: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       CAPPED_COUNTS_VISIT_CAP: () => HO,
+       reportCappedWasmFailure: () => kO,
+       reportUncappedWasmFailure: () => uO,
+       reportWasmCrash: () => SO,
+       reportWasmFailure: () => IO
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L10-L18` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L12) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L10-L18)

```diff
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(4498),
-       jw = Uw(38034),
-       pw = Uw(41611),
-       ow = Uw(1527),
-       Lw = Uw(38027),
-       Kw = Uw(41606),
-       tw = Uw(1428);
+     var TO = MO(2386);
```

#### 4. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L21-L68` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L15) · [Before (L21-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L21-L68)

```diff
-       let {
-         achievementKey: Pw,
-         unlockedAt: Uw
-       } = ww;
-       const {
-         t: Fw,
-         selectedLanguage: Dw
-       } = (0, ow.F)(), pw = (0, uw.l)(Pw), ew = jw.f.getDefinition(Pw);
-       if (!pw || !ew) return null;
-       const Qw = null === Uw ? ew.title : `${ew.title}\n${Fw("achievements:unlockedOn",{date:(0,Kw.e)(Dw.code,Uw)})}`;
-       return (0, tw.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Qw,
-         children: (0, tw.jsx)(Lw.d, {
-           scope: pw.scope,
-           id: pw.name,
- ... (32 more removed lines; see GitHub link above)
+       (0, TO.reportClientError)("wasm_load", OO.message, OO.code)
```

#### 5. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L71-L79` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L19-L21) · [Before (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L71-L79)

```diff
-     function hw(ww) {
-       let {
-         scope: Pw
-       } = ww;
-       return (0, tw.jsx)(Lw.d, {
-         scope: Pw,
-         id: "",
-         locked: !1,
-         hidden: !0
+     function IO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, TO.MAX_ERRORS_PER_VISIT, {
+         context: SO
```

#### 6. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L83-L84` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L25-L28) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L83-L84)

```diff
-     function Ew(ww) {
-       return jw.f.getKnownKeys(ww)
+     function uO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, 1 / 0, {
+         context: SO
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L87-L127` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L31-L33) · [Before (L87-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L87-L127)

```diff
-     function Zw(ww) {
-       let {
-         showcase: Pw,
-         compact: Uw = !1,
-         showsEmptySlots: Fw = !1,
-         onPick: uw
-       } = ww;
-       const ow = Ew(Pw);
-       return (0, tw.jsx)("div", {
-         className: Dw()("AchievementShowcaseBanner", {
-           Compact: Uw
-         }),
-         children: Array.from({
-           length: Fw ? pw.d : ow.length
-         }, ((ww, Pw) => {
-           const Fw = Pw < ow.length ? ow[Pw] : null,
- ... (25 more removed lines; see GitHub link above)
+     function kO(OO, DO, MO, SO) {
+       (0, TO.reportClientError)(OO, DO, MO, !1, HO, {
+         context: SO
```

#### 8. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L131` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L37) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L131)

```diff
-   55306: (ww, Pw, Uw) => {
+   41152: (OO, DO, MO) => {
```

#### 9. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L133-L134` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L39) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L133-L134)

```diff
-       PlayerProfileAchievements: () => dw,
-       default: () => lw
+       WasmTextureWorker: () => sO
```

#### 10. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L136-L148` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L41-L44) · [Before (L136-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L136-L148)

```diff
-     Uw(55310), Uw(41600);
-     var Fw = Uw(76),
-       Dw = Uw(41190),
-       uw = Uw(1527),
-       jw = Uw(44550),
-       pw = Uw(44561),
-       ow = Uw(44555),
-       Lw = (Uw(55317), Uw(1813)),
-       Kw = Uw(44468),
-       tw = Uw(44475),
-       ew = Uw(1629),
-       Qw = Uw(41613),
-       hw = Uw(1428);
+     var TO = MO(664),
+       SO = MO(6098),
+       HO = MO(41154),
+       IO = MO.n(HO);
```

#### 11. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L150-L165` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L46-L47) · [Before (L150-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L150-L165)

```diff
-     function Ew(ww) {
-       let {
-         player: Pw,
-         own: Uw,
-         openOnKey: Fw
-       } = ww;
-       const Dw = (0, Qw.e)({
-         ...(0, Qw.b)(Pw),
-         achAll: !0
-       });
-       return (0, hw.jsx)(Zw, {
-         name: Pw.name,
-         state: Dw,
-         own: Uw,
-         openOnKey: Fw
-       })
+     function uO() {
+       return IO()('(()=>{var OO={d:(DO,MO)=>{for(var TO in MO)OO.o(MO,TO)&&!OO.o(DO,TO)&&Object.defineProperty(DO,TO,{enumerable:!0,get:MO[TO]})},o:(OO,DO)=>Object.prototype.hasOwnProperty.call(OO,DO),r:OO=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(O … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L168-L194` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L54-L58) · [Before (L168-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L168-L194)

```diff
-     function Zw(ww) {
-       let {
-         name: Pw,
-         state: Uw,
-         own: Fw = null,
-         openOnKey: Dw = null
-       } = ww;
-       const {
-         t: pw
-       } = (0, uw.F)(), Lw = (0, Kw.c)(), Qw = "loaded" === Uw.status ? Uw.response : null, Ew = (0, ow.i)(Qw, Fw), {
-         snapshot: Zw
-       } = Ew, gw = {
-         claims: Ew.claims,
-         saveShowcase: Ew.saveShowcase,
-         rarities: Lw,
-         friends: null
- ... (11 more removed lines; see GitHub link above)
+     function gO() {
+       return LO ??= (async () => (0, aO.d)((() => (0, kO.C)(new URL(new URL(new MO.U(MO(41177)).href, globalThis.location?.href).href), (0, QO.d)("bloxd_wasm_textures", "optional")))))().catch((OO => {
+         throw function(OO, DO) {
+           return new Error(`${OO}: ${DO instanceof Error?`${DO.name}: ${DO.message}`:String(DO)}`, {
+             cause: DO
```

#### 13. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L196-L207` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L60-L61) · [Before (L196-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L196-L207)

```diff
-         }), "loading" === Uw.status && (0, hw.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === Uw.status || Qw && !Zw) && (0, hw.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: pw("achievements:loadFailed")
-         }), Zw && (0, hw.jsx)(tw.e, {
-           snapshot: Zw,
-           context: gw,
-           openOnKey: Dw,
-           tabsInMenuBar: !1
-         })]
-       })
+         }((0, kO.I)(OO), OO)
+       })), LO
```

#### 14. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L209-L214` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L63-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L63-L66) · [Before (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L209-L214)

```diff
-     var gw = Uw(44524),
-       Ww = Uw(41603),
-       nw = Uw(41606),
-       sw = Uw(44565),
-       aw = Uw(41618),
-       Aw = Uw(55322);
+     var zO = MO(3330),
+       EO = (MO(38625), MO(6152), MO(6150));
+     MO(2386), MO(41160), MO(41164);
+     MO(957);
```

#### 15. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L216-L354` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L68-L69) · [Before (L216-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L216-L354)

```diff
-     function lw(ww) {
-       let {
-         player: Pw,
-         isOwnProfile: Uw
-       } = ww;
-       const Fw = (0, Qw.e)((0, Qw.b)(Pw));
-       return (0, hw.jsx)(dw, {
-         state: Fw,
-         isOwnProfile: Uw,
-         onClaim: pw.b,
-         onSeeAll: ww => {
-           ! function(ww, Pw) {
-             let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             Lw.NotificationProvider.showCustomPopup({
-               body: (0, hw.jsx)(Ew, {
-                 player: ww,
- ... (123 more removed lines; see GitHub link above)
+     function PO() {
+       return "undefined" === typeof WebAssembly
```

#### 16. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L356-L365` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L71-L73) · [Before (L356-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L356-L365)

```diff
-   },
-   55322: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => ow
-     });
-     var Fw = Uw(1527),
-       Dw = Uw(1943),
-       uw = Uw(44485),
-       jw = Uw(41606),
-       pw = Uw(1428);
+     var xO = MO(6162),
+       XO = MO(6154),
+       pO = MO(6131);
```

#### 17. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L368-L404` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L76) · [Before (L368-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L368-L404)

```diff
-       let {
-         claim: Pw,
-         onClaim: Uw
-       } = ww;
-       const {
-         t: ow,
-         selectedLanguage: Lw
-       } = (0, Fw.F)(), Kw = Lw.code, tw = (0, uw.i)(Pw.keys.join()), ew = Pw.keys.length, Qw = ew > 0, hw = (0, jw.U)(ow, Kw, Pw.xp);
-       let Ew = null;
-       if (Pw.inGames > 0) {
-         const ww = {
-           count: Pw.inGames.toLocaleString(Kw)
-         };
-         Ew = null === Pw.inGameScope ? ow(Qw ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ww) : ow(Qw ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...ww,
-           game: (0, jw.y)(ow, Pw.inGameScope)
- ... (21 more removed lines; see GitHub link above)
+       return "" === OO ? [] : OO.split("\0")
```

#### 18. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L421` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L80-L81) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L421)

```diff
-       return ww.achRecent.length > 0 || ww.achSets.some((ww => ww.achUnlocked > 0))
+       if ("" !== OO)
+         for (const DO of OO.split("\n")) console.error(DO)
```

#### 19. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L425-L426` → after: `L85-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L85-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L85-L129) · [Before (L425-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L425-L426)

```diff
-       var Uw;
-       return Pw || (null !== (Uw = ww.achXp) && void 0 !== Uw ? Uw : 0) > 0 || jw(ww)
+       return async function(OO, DO) {
+         const MO = Object.keys(OO),
+           TO = [],
+           SO = new Map,
+           HO = new Uint32Array(MO.length);
+         for (const [IO, uO] of MO.entries()) {
+           const {
+             url: DO
+           } = OO[uO];
+           SO.has(DO) || (SO.set(DO, TO.length), TO.push(DO)), HO[IO] = SO.get(DO)
+         }
+         return {
+           sources: await DO(TO),
+           names: MO.join("\0"),
+           sourceOfName: HO
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L430-L445` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L133-L134) · [Before (L430-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L430-L445)

```diff
-       let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Fw.f;
-       const jw = [],
-         pw = [];
-       let ow = 0;
-       for (const Fw of ww) {
-         const ww = Uw.getDefinition(Fw);
-         ww && Uw.givesClaimAt(Fw, Pw) && (Uw.isClaimableIn(Fw, []) ? (jw.push(Fw), ow += (0, Dw.$)(ww)) : pw.push((0, uw.l)(Fw).scope))
-       }
-       if (0 === jw.length && 0 === pw.length) return null;
-       const Lw = new Set(pw);
-       return {
-         keys: jw,
-         xp: ow,
-         inGames: pw.length,
-         inGameScope: 1 === Lw.size ? [...Lw][0] : null
-       }
+       const MO = xO.n.from(OO, DO ? xO.k.Optional : xO.k.Error);
+       return MO.code !== xO.k.Fetch && MO.code !== xO.k.Error && (0, EO.c)(MO.message), MO
```

#### 21. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L449` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L138) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L449)

```diff
-       return ww.achSets.filter((ww => ww.achScope !== Dw.cb && ww.achUnlocked > 0)).sort(((ww, Pw) => Pw.achUnlocked - ww.achUnlocked || Pw.achUnlocked / Pw.achTotal - ww.achUnlocked / ww.achTotal))
+       return OO.message ? new Error(`the texture worker failed: ${OO.message}`) : new xO.n(xO.k.Load, "the texture worker failed to start")
```

#### 22. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L451-L454` → after: `L140-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L140-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L140-L336) · [Before (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L451-L454)

```diff
-     const Kw = 4;
- 
-     function tw(ww) {
-       return ww > Kw + 1 ? Kw : ww
+     class sO {
+       constructor(OO) {
+         this.worker = OO, this.failure = void 0, this.abandonStep = null, OO.addEventListener("error", (OO => {
+           OO.preventDefault(), this.failure ??= UO(OO)
+         }))
+       }
+       static async generateRequired(OO, DO, MO, HO) {
+         let IO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xO.c,
+           kO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const aO = function() {
+           if (PO()) return "this browser has no WebAssembly";
+           const OO = (0, zO.q)();
+           return "compile" === OO || "instantiate" === OO ? `the core wasm didn't load here (${(0,zO.i)()})` : null
+         }();
+         if (null !== aO) throw KO(new xO.n(xO.k.Load, aO), !1);
+         let QO;
+ ... (181 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L457-L458` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L339-L340) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L457-L458)

```diff
-     function ew(ww) {
-       return ww.achRecent.filter((Pw => null === Pw.achKey || !ww.achShowcase.includes(Pw.achKey)))
+     function AO(OO, DO) {
+       return DO > 0 ? `${OO}, its module's memory ${Math.round(DO/2**20)} MiB` : OO
```

#### 24. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L461` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L343) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L461)

```diff
-   38293: (ww, Pw, Uw) => {
+   41160: (OO, DO, MO) => {
```

#### 25. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L463` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L345-L347) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L463)

```diff
-       e: () => gw
+       c: () => TO,
+       d: () => SO,
+       f: () => HO
```

#### 26. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L465-L478` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L349-L350) · [Before (L465-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L465-L478)

```diff
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(76),
-       jw = Uw(97),
-       pw = Uw(38300),
-       ow = Uw(38281),
-       Lw = Uw(9719),
-       Kw = Uw(5241),
-       tw = Uw(5074),
-       ew = Uw(1448),
-       Qw = Uw(38305),
-       hw = Uw(1182),
-       Ew = Uw(5247),
-       Zw = Uw(1428);
+     const TO = 1024,
+       SO = 1024 * TO;
```

#### 27. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L481-L546` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L353) · [Before (L481-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L481-L546)

```diff
-       let {
-         tabs: Pw,
-         value: Uw,
-         onChange: Fw,
-         ariaLabel: gw,
-         reselectable: Ww,
-         rowRef: nw,
-         swipeable: sw = !1,
-         dropdown: aw = !1
-       } = ww;
-       const Aw = (0, uw.useRef)(null),
-         lw = null !== nw && void 0 !== nw ? nw : Aw,
-         {
-           tabs: dw,
-           body: Hw
-         } = (0, uw.useContext)(ow.k);
- ... (50 more removed lines; see GitHub link above)
+       return (OO / SO).toFixed(1)
```

#### 28. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L549` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L356) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L549)

```diff
-   38305: (ww, Pw, Uw) => {
+   41164: (OO, DO, MO) => {
```

#### 29. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L551` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L358-L360) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L551)

```diff
-       d: () => Dw
+       e: () => uO,
+       h: () => HO,
+       l: () => aO
```

#### 30. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L553` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L362-L363) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L553)

```diff
-     var Fw = Uw(76);
+     var TO = MO(6);
+     const SO = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 31. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L556-L563` → after: `L366-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L366-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L366-L370) · [Before (L556-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L556-L563)

```diff
-       let {
-         attached: Pw = !0,
-         onWheel: Uw
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Dw = (0, Fw.useRef)(Uw);
-       Dw.current = Uw, (0, Fw.useEffect)((() => {
-         if (!Pw) return;
-         const Uw = ww.current;
+       if (OO instanceof WebAssembly.RuntimeError) return !0;
+       const DO = OO instanceof Error ? OO.stack : void 0;
+       return "string" === typeof DO && SO.test(DO)
+     }
+     const IO = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
```

#### 32. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L565` → after: `L372-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L372-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L372-L403) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L565)

```diff
-         function Fw(ww) {
+     function uO(OO) {
+       var DO;
+       let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(OO instanceof Error) || !IO.test(OO.message)) return {};
+       if (!("detached" in MO)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, TO.T)(null === (DO = (0, TO.K)(MO, "detached")) || void 0 === DO ? void 0 : DO.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const kO = 500;
+ 
+     function aO(OO) {
+       let DO = "[object Object]";
+       try {
+ ... (16 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L567-L572` → after: `L405-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L405-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L405-L415) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L567-L572)

```diff
-           null === (Pw = Dw.current) || void 0 === Pw || Pw.call(Dw), Math.abs(ww.deltaY) <= Math.abs(ww.deltaX) || Uw.scrollWidth <= Uw.clientWidth || (ww.preventDefault(), Uw.scrollLeft += ww.deltaY)
-         }
-         return Uw.addEventListener("wheel", Fw, {
-           passive: !1
-         }), () => {
-           Uw.removeEventListener("wheel", Fw)
+           try {
+             HO = new SO.Blob([OO])
+           } catch (aO) {
+             (HO = new(SO.BlobBuilder || SO.WebKitBlobBuilder || SO.MozBlobBuilder || SO.MSBlobBuilder)).append(OO), HO = HO.getBlob()
+           }
+           var IO = SO.URL || SO.webkitURL,
+             uO = IO.createObjectURL(HO),
+             kO = new SO[DO](uO, MO);
+           return IO.revokeObjectURL(uO), kO
+         } catch (aO) {
+           return new SO[DO]("data:application/javascript,".concat(encodeURIComponent(OO)), MO)
```

#### 34. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L574` → after: `L417-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L417-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L417-L420) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L574)

```diff
-       }), [ww, Pw])
+       } catch (aO) {
+         if (!TO) throw Error("Inline worker is not supported");
+         return new SO[DO](TO, MO)
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L577` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L423-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L423-L426) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L577)

```diff
-   38281: (ww, Pw, Uw) => {
+   41177: (OO, DO, MO) => {
+     OO.exports = MO.p + "static/media/bloxd_wasm_textures_bg.a38c6234242a0bd94687.wasm"
+   },
+   41168: (OO, DO, MO) => {
```

#### 36. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L579` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L428) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L579)

```diff
-       c: () => jw,
+       d: () => kO,
```

#### 37. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L581-L582` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L430-L431) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L581-L582)

```diff
-       k: () => uw,
-       o: () => ow
+       h: () => QO,
+       j: () => HO
```

#### 38. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L584-L590` → after: `L433-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L433-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L433-L443) · [Before (L584-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L584-L590)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(97);
-     const uw = (0, Fw.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
+     var TO = MO(3353);
+     let SO = null;
+ 
+     function HO() {
+       if (null === SO) {
+         const OO = (0, TO.h)((OO => {
+           OO()
+         }));
+         SO = {
+           core: OO,
+           optional: OO
```

#### 39. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L592-L595` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L445-L446) · [Before (L592-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L592-L595)

```diff
-       }),
-       jw = (0, Fw.createContext)((() => {
-         console.warn("useMenuBarHidden outside EverythingMenu")
-       }));
+       }
+     }
```

#### 40. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L598-L602` → after: `L449-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L449-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L449-L468) · [Before (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L598-L602)

```diff
-       let {
-         children: Pw
-       } = ww;
-       const Uw = (0, Fw.useContext)(uw).page;
-       return null === Uw ? null : (0, Dw.createPortal)(Pw, Uw)
+       return (0, TO.h)((DO => {
+         const MO = () => {
+           DO()
+         };
+         (0, TO.r)(OO, MO, MO)
+       }))
+     }
+ 
+     function uO(OO, DO) {
+       return (0, TO.h)(((MO, SO) => {
+         const HO = () => {
+           let OO;
+           try {
+             OO = DO()
+           } catch (HO) {
+             return void SO(HO)
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L606-L611` → after: `L472-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L472-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L472-L474) · [Before (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L606-L611)

```diff
-       const Pw = (0, Fw.useContext)(jw);
-       (0, Fw.useLayoutEffect)((() => {
-         if (ww) return Pw((ww => ww + 1)), () => {
-           Pw((ww => ww - 1))
-         }
-       }), [ww, Pw])
+       if (null === SO) return OO();
+       const DO = uO(SO.core, OO);
+       return SO.core = IO(DO), DO
```

#### 42. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L622-L627` → after: `L478-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L478-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L478-L499) · [Before (L622-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L622-L627)

```diff
-       let {
-         icon: Pw
-       } = ww;
-       return "string" === typeof Pw ? (0, Dw.jsx)(Fw.b, {
-         name: Pw
-       }) : (0, Dw.jsx)(Pw, {})
+       if (null === SO) return OO();
+       const DO = SO.optional,
+         MO = uO((0, TO.h)((OO => {
+           const MO = () => {
+               OO()
+             },
+             HO = () => {
+               (0, TO.r)((0, TO.h)((OO => {
+                 const DO = () => {
+                   const MO = SO?.core;
+                   if (void 0 === MO) return void OO();
+                   const HO = () => {
+                     SO?.core === MO ? OO() : DO()
+                   };
+                   (0, TO.r)(MO, HO, HO)
+                 };
+ ... (6 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L646-L688` → after: `L502-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L502-L503) · [Before (L646-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L646-L688)

```diff
-     function tw(ww, Pw, Uw) {
-       const Dw = (0, Fw.useRef)(Uw);
-       Dw.current = Uw, (0, Fw.useEffect)((() => {
-         const Uw = ww.current;
-         if (!Pw || null === Uw) return;
-         let Fw = null;
-         const uw = ww => {
-             Fw = null;
-             const Pw = ww.touches[0];
-             1 !== ww.touches.length || !(ww.target instanceof Element) || Pw.clientX < Lw || Pw.clientX > window.innerWidth - Lw || null !== ww.target.closest(Kw) || (Fw = {
-               x: Pw.clientX,
-               y: Pw.clientY,
-               time: ww.timeStamp,
-               target: ww.target
-             })
-           },
- ... (27 more removed lines; see GitHub link above)
+     function QO() {
+       return null !== SO
```

#### 44. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L691` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L506) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L691)

```diff
-   12322: (ww, Pw, Uw) => {
+   10066: (OO, DO, MO) => {
```

#### 45. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L693-L694` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L508) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L693-L694)

```diff
-       d: () => pw,
-       h: () => ow
+       d: () => IO
```

#### 46. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L696-L698` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L510) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L696-L698)

```diff
-     var Fw = Uw(18),
-       Dw = Uw(1784),
-       uw = Uw(127);
+     var TO = MO(3338);
```

#### 47. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L700-L744` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L512-L523) · [Before (L700-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L700-L744)

```diff
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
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
- ... (29 more removed lines; see GitHub link above)
+       bloxd_wasm: () => "ac1745b812854f0245e4dcaecd6c4517fd34a0e5cbeae62ae3e5cec2370aef3a",
+       bloxd_wasm_client: () => "b1c62058b6a79b6b6644665e1932d10904aa00b788782516418e1ff72c8403bc",
+       bloxd_wasm_workers: () => "9853c6fa86f7854c166d9d9e5a39c811b2f80ab8466d7158e2fad80ea8bbe1e8",
+       bloxd_wasm_models: () => "0d3fbdd92dc27435d571b4b74c5849530612d424ea837582d540e6c81e273d56",
+       bloxd_wasm_webgpu: () => "67f3d75cfd8aaea5f644c931408cf25c9f5881d164f4b76ffc151d3c0f37b330",
+       bloxd_wasm_webgl: () => "ff98888c91b51657836efeeb58e2e156a8f03b1c854ae285d72b6e318b3f271b",
+       bloxd_wasm_webgl1: () => "fd9a6fc279e51830e6dcfff114425a93a87333cce9e041a85543f48c69f21bea",
+       bloxd_wasm_replay: () => "9b458f53173693283834334c54eec1452c8b1ab08b5037ab7e0bb63432e448dd",
+       bloxd_wasm_recorder: () => "ed4d8434053a4a196614a191a1205d787e6fbd104524fa8ea6471a7ef73a27b8",
+       bloxd_wasm_anim: () => "09f46ac75827827d12893959684881e172a509d0a94435ed90fe37d6b26d4e79",
+       bloxd_wasm_textures: () => "d8e9d184ecdfe946d645e3db58b025e2ec122932639ce3af04d7ffab2d4b6052",
+       bloxd_wasm_shader_pack: () => "ebe393651b15beec8c3cf5761f276cfafe08920002ee98b58dda610998232c77"
```

#### 48. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L747-L748` → after: `L527-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L527-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L527-L538) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L747-L748)

```diff
-     function pw() {
-       return (0, uw.isMobile)() && "function" === typeof navigator.vibrate
+     function IO(OO, DO) {
+       const MO = Object.prototype.hasOwnProperty.call(SO, OO) ? SO[OO]() : void 0;
+       if (void 0 !== MO) return {
+         sha256: MO,
+         onMismatch: () => {
+           (0, HO.l)(OO, DO)
+         },
+         onReloaded: () => {
+           (0, HO.l)(OO, "reload")
+         }
+       };
+       throw new TO.k(`${OO} has no release digest, so this build refuses it`)
```

#### 49. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L750-L778` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/198.js#L540) · [Before (L750-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/198.js#L750-L778)

```diff
-     const ow = new class {
-       constructor(ww) {
-         this.deps = ww, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
-       }
-       play(ww, Pw) {
-         var Uw;
-         if (!this.deps.enabled()) return;
-         const Fw = jw[ww],
-           Dw = null !== Pw && void 0 !== Pw ? Pw : Fw.pattern;
-         if (null === Dw) return void console.warn("No vibration pattern for", ww);
-         const uw = this.deps.now();
-         uw - this.lastAnyAt < 40 && Fw.priority < this.playingPriority || uw - (null !== (Uw = this.lastAt.get(ww)) && void 0 !== Uw ? Uw : -1 / 0) < Fw.minGapMs || uw < this.playingUntil && Fw.priority < this.playingPriority || (this.lastAt.set(ww, uw), this.lastAnyAt = uw, this … [truncated]
-       }
-     }({
-       vibrate: ww => {
-         navigator.vibrate([...ww])
- ... (13 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/199.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/199.js#L4)

```diff
-   9721: (ww, Pw, Uw) => {
+   43880: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/199.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/199.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => Dw
+       d: () => uO,
+       e: () => kO
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L8-L11` → after: `L9-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L9-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/199.js#L9-L921) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/199.js#L8-L11)

```diff
-     var Fw = Uw(3474);
- 
-     function Dw(ww) {
-       return Fw.f.toBuffer(ww)
+     var TO = MO(41168),
+       SO = MO(43887),
+       HO = MO(5872),
+       IO = MO(3099);
+ 
+     function uO() {
+       (0, IO.k)() && (0, TO.j)()
+     }
+ 
+     function kO() {
+       (0, HO.g)() && (0, SO.j)()
+     }
+   },
+   43900: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => aO,
+ ... (897 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L4-L350) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L4)

```diff
-   9755: (ww, Pw, Uw) => {
+   38634: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       e: () => HO
+     });
+     var TO = MO(901),
+       SO = MO(38638);
+ 
+     function HO() {
+       var OO;
+       return null !== (OO = (0, TO.u)()) && void 0 !== OO ? OO : "unknown"
+     }
+ 
+     function IO(OO, DO, MO, TO, HO) {
+       const IO = null === DO ? "untimed" : `${Math.round(DO)} ms`;
+       return `frames stalled, ${MO}, gpu ${(0,SO.b)(HO)}, blocking ${IO}, drawn ${Math.round(OO)} ms apart, timers ${TO.timers}, timer gap ${Math.round(TO.longestGapMs)} ms`
+ ... (331 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6-L21` → after: `L352-L2798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L352-L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L352-L2798) · [Before (L6-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L6-L21)

```diff
-       BloxdDiscordSDK: () => Zw,
-       DiscordLoginCancelledError: () => Ew,
-       discordPopupTimeoutMs: () => hw
-     });
-     var Fw = Uw(776),
-       Dw = Uw(457),
-       uw = Uw(1462),
-       jw = Uw(1484),
-       pw = Uw.n(jw),
-       ow = Uw(1538),
-       Lw = Uw(36),
-       Kw = Uw(797),
-       tw = Uw(2519),
-       ew = Uw(1813),
-       Qw = Uw(1541);
-     const hw = 6e5;
+       BUILT_IN_ANIMATIONS_SITE: () => MD,
+       CAMERA_DIRECTOR_SITE: () => kD,
+       CORE_ERRORS_SITE: () => FO,
+       EVENT_OVERFLOW_SITE: () => DD,
+       FIRST_VIEW_SITE: () => HD,
+       GraphicsLostError: () => aM,
+       HIDDEN_KILL_RETRY_WORDS: () => HT,
+       JOIN_SITE: () => oO,
+       LEAVE_SITE: () => vO,
+       MAIN_THREAD_SITE: () => ID,
+       MODEL_FEED_SITE: () => VO,
+       MODEL_POOL_SITE: () => bO,
+       NON_FATAL_LOKI_REPORTS_PER_PAGE: () => gD,
+       NON_FATAL_REPORTS_PER_SESSION: () => fD,
+       PIXEL_N_CHANGE_MEASUREMENT: () => vM,
+       PREVIEW_ANIMATIONS_SITE: () => OD,
+ ... (2431 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L23-L24` → after: `L2800-L3198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2800-L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L2800-L3198) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L23-L24)

```diff
-       constructor() {
-         super(...arguments), this.name = uw.discordLoginCancelledErrorName
+       constructor(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         super(`${OO}: the module trapped${MO?" in an earlier call":""}: ${String(DO)}`, {
+           cause: DO
+         }), this.site = OO, this.trap = DO, this.earlier = MO, this.name = "ModuleTrapError", DO instanceof Error && void 0 !== DO.stack && (this.stack = `${this.name}: ${this.message}\n${DO.stack}`)
+       }
+     }
+     const HO = new WeakMap;
+ 
+     function IO(OO) {
+       return HO.has(OO)
+     }
+ 
+     function uO(OO, DO) {
+       HO.has(OO) || HO.set(OO, DO)
+     }
+ ... (383 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L28-L37` → after: `L3209-L3225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3209-L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3209-L3225) · [Before (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L28-L37)

```diff
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const ww = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (Pw => {
-           var Uw;
-           if (Pw.origin !== ww || "oauth_authentication_discord" !== (null === (Uw = Pw.data) || void 0 === Uw ? void 0 : Uw.type)) return;
-           if ("string" !== typeof Pw.data.code || !Pw.data.code) return void this.failPopup(new Ew("Discord authentication was cancelled on Discord"));
-           const Fw = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === Fw || void 0 === Fw || Fw(Pw.data.code)
-         }))
+       constructor(OO) {
+         this.deps = OO, this.pagePack = void 0, this.loaded = null, this.policy = eO, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
+           status: "none"
+         }))).then((async OO => (this.loaded = OO, "active" === OO.status && (this.handOverToPreviews(OO.pack, yO(OO)), this.policy = await this.homePolicy(OO), this.handOver()), OO)))
+       }
+       async join(OO) {
+         this.leave();
+         const DO = this.game,
+           [MO, HO] = await Promise.all([this.pagePack, this.policyOf(OO)]);
+         if (DO !== this.game || "none" === MO.status || jO) return null;
+         const IO = "active" === MO.status ? (0, TO.u)(MO.pack, HO) : (0, SO.o)(MO.variants, HO);
+         if (IO && "active" === MO.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
+         if (IO) {
+           const OO = this.cantRun(MO, HO);
+           if (null !== OO) return OO
+         } else if ("blocked" === MO.status || null === this.packCore()) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L39-L40` → after: `L3227-L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3227-L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3227-L3232) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L39-L40)

```diff
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       async joinWithoutGame() {
+         this.leave();
+         const OO = await this.pagePack;
+         if ("active" !== OO.status || jO) return;
+         const DO = yO(OO);
+         DO !== this.policy && (this.policy = DO, this.handOver())
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L42` → after: `L3234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3234) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L42)

```diff
-       failPopup(ww) {
+       async replay(OO) {
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L44-L62` → after: `L3236-L3241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3236-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3236-L3241) · [Before (L44-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L44-L62)

```diff
-         const Uw = this.popupWindowPromiseReject;
-         null === (Pw = this.popupWindow) || void 0 === Pw || Pw.close(), this.resetPopupState(), null === Uw || void 0 === Uw || Uw(ww)
-       }
-       openDiscordOAuthWindow() {
-         const ww = Qw.b.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${ww}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((ww, Pw) => {
-           ew.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
-             confirmText: "Continue",
-             confirmTooltip: "Open Discord login window",
-             cancelText: "Cancel",
-             cancelTooltip: "Cancel Discord login"
-           }).getResult().then((Uw => {
- ... (3 more removed lines; see GitHub link above)
+         const MO = this.join(OO);
+         this.replayGame = this.game;
+         const TO = await MO;
+         null === TO ? (await (null === (DO = this.deps.looks) || void 0 === DO ? void 0 : DO.ensure(this.joinedGlLook()).catch((OO => {
+           this.deps.warn("the replay's WebGL2 look did not load: terrain waits for it", OO)
+         }))), this.playable()) : this.deps.failInGame(TO, !1)
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L64-L73` → after: `L3243-L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3243-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3243-L3271) · [Before (L64-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L64-L73)

```diff
-       signInWithPopup() {
-         if (null !== this.popupWindowPromise) return this.popupWindowPromise;
-         const ww = new Promise(((ww, Pw) => {
-           this.popupWindowPromiseResolve = ww, this.popupWindowPromiseReject = Pw
-         }));
-         return this.popupWindowPromise = ww, Lw.d.removeItem(this.bloxdDiscordRefreshTokenKey), this.popupWindowTimeout = window.setTimeout((() => {
-           this.failPopup(new Error("Discord authentication timed out"))
-         }), hw), this.openPopup(ww).catch((Pw => {
-           this.popupWindowPromise === ww && this.failPopup(Pw instanceof Error ? Pw : new Error(String(Pw)))
-         })), ww
+       cantRun(OO, DO) {
+         const {
+           noWebGpu: MO
+         } = this.deps, TO = this.packCore();
+         if ("blocked" === OO.status) {
+           return "shaderPack:failedUnchecked" === OO.messageKey && null === TO && MO.noAdapter ? MO.messageKey : OO.messageKey
+         }
+         return this.refused || this.failedPolicies.has(DO) ? AO : null
+       }
+       runsInJoinedGame() {
+         return this.joined && !this.offInThisGame && !jO
+       }
+       joinedGlLook() {
+         return this.runsInJoinedGame() ? "low" : "classic"
+       }
+       reachInJoinedGame() {
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L75-L90` → after: `L3273-L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3273-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3273-L3355) · [Before (L75-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L75-L90)

```diff
-       async openPopup(ww) {
-         let Pw = this.openDiscordOAuthWindow();
-         if (!Pw) {
-           if (await this.showDiscordAuthPrompt(), this.popupWindowPromise !== ww) return;
-           Pw = this.openDiscordOAuthWindow()
-         }
-         if (console.log("Discord OAuth window opened:", Pw), !Pw) throw new Error("Failed to open Discord authentication popup - popup may have been blocked");
-         this.popupWindow = Pw;
-         const Uw = window.setInterval((() => {
-           Pw.closed && this.popupWindowPromise === ww && (window.clearInterval(Uw), this.popupWindowCheckInterval = null, window.setTimeout((() => {
-             this.popupWindowPromise === ww && this.failPopup(new Ew("Discord authentication was cancelled - popup window was closed"))
-           }), 1e3))
-         }), 200);
-         this.popupWindowCheckInterval = Uw
-       }
-       async exchangeAuthorizationCodeForAccessToken(ww, Pw) {
+       playable() {
+         if (this.joined && !this.playing)
+           if (this.playing = !0, this.failedWhileJoining) this.fail(AO);
+           else {
+             null !== this.couldntRun ? this.notify(uO.b, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
+             for (const [OO, DO] of this.fallbackPolicies) DO.has(this.policy) && this.notifyFallback(OO)
+           }
+       }
+       leave() {
+         this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
+       }
+       coreErrors(OO) {
+         for (const {
+             code: DO,
+             detail: MO
+           }
+ ... (67 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L92-L97` → after: `L3357-L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3357-L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3357-L3379) · [Before (L92-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L92-L97)

```diff
-           accessToken: Uw,
-           refreshToken: Fw
-         } = await pw()((async () => await (0, uw.postJsonWithMetricsCookiesAndJsonResponse)(`${ow.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
-           authorizationCode: ww,
-           bloxdClientEnvironment: Qw.b.clientEnvironment,
-           instanceId: null
+           previews: MO
+         } = this.deps;
+         null === MO || null !== this.deps.looks && void 0 === OO.builtIn || pO(MO, {
+           ...OO,
+           policy: DO
+         })
+       }
+       homePolicy(OO) {
+         const DO = this.deps.likelyGame();
+         return null !== OO.harnessPolicy || null === DO ? Promise.resolve(yO(OO)) : this.policyOf(DO)
+       }
+       policyOf(OO) {
+         return this.deps.policyOf(OO).catch((OO => (this.deps.warn("the game's shader pack policy could not load: the policy of a game without one", OO), eO)))
+       }
+     }
+     const YO = "wasmShaderPackNotice";
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L99-L101` → after: `L3381-L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3381-L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3381-L3531) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L99-L101)

```diff
-           retries: 0
-         }, Pw.getMetricsCookies()).catch(tw.g)), {
-           retries: 3
+           noteShaderPackPresetV2Renderer: TO,
+           presetV2RendererOf: SO
+         }] = DO;
+         MO((() => Promise.resolve(null !== OO && "webgpu" === (null === aO || void 0 === aO ? void 0 : aO.backend)))), TO(SO(null !== OO, aO))
+       })).catch((OO => {
+         HO("the shader pack preset test could not load", OO)
+       }));
+       return WO || (WO = !0, IO.k.subscribe(YO, (OO => {
+         let {
+           translationKey: DO,
+           stillCurrent: MO,
+           reasonKey: TO
+         } = OO;
+         MO() && IO.k.kL("chat", (0, uO.l)(DO, TO))
+       }))), new iO({
+         load: async () => (await LO, async function(OO, DO) {
+ ... (135 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L103` → after: `L3533-L3536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3533-L3536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3533-L3536) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L103)

```diff
-         return Lw.d.setItem(this.bloxdDiscordRefreshTokenKey, Fw), Uw
+         if (!MO.ok) throw new uO(OO, MO.status);
+         TO = await MO.blob()
+       } finally {
+         clearTimeout(MO)
```

#### 13. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L105-L107` → after: `L3538-L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3538-L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3538-L3545) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L105-L107)

```diff
-       hasCurrentUser() {
-         const ww = Lw.d.getItem(this.bloxdDiscordRefreshTokenKey);
-         return !(0, Kw.C)(ww)
+       const SO = await createImageBitmap(TO, {
+         premultiplyAlpha: "none",
+         colorSpaceConversion: "none"
+       });
+       try {
+         return gO(SO)
+       } finally {
+         SO.close()
```

#### 14. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L109-L123` → after: `L3547-L3659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3547-L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3547-L3659) · [Before (L109-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L109-L123)

```diff
-       async getCurrentUser(ww) {
-         const Pw = Lw.d.getItem(this.bloxdDiscordRefreshTokenKey);
-         if (!Pw) return null;
-         let Uw;
-         try {
-           const Fw = await pw()((async () => {
-             try {
-               return await (0, uw.postJsonWithMetricsCookiesAndJsonResponse)(`${ow.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: Pw
-               }, {
-                 retries: 0
-               }, ww.getMetricsCookies())
-             } catch (Uw) {
-               if (gw(Uw)) throw new(pw().AbortError)(Uw);
-               (0, tw.g)(Uw)
+     }
+     const LO = 8192;
+ 
+     function gO(OO) {
+       const {
+         width: DO,
+         height: MO
+       } = OO, SO = Math.max(1, Math.min(MO, LO)), HO = (0, TO.c)(DO, SO, {
+         willReadFrequently: !0
+       });
+       if (!HO) throw new Error("no 2D context to read the texture back");
+       HO.globalCompositeOperation = "copy";
+       const IO = new Uint8Array(DO * MO * 4);
+       for (let TO = 0; TO < MO; TO += SO) {
+         const uO = Math.min(SO, MO - TO);
+         HO.drawImage(OO, 0, TO, DO, uO, 0, 0, DO, uO), IO.set(HO.getImageData(0, 0, DO, uO).data, TO * DO * 4)
+ ... (97 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L125-L128` → after: `L3661-L3707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3661-L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3661-L3707) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L125-L128)

```diff
-           }), {
-             retries: 3
-           });
-           Uw = Fw.accessToken, Lw.d.setItem(this.bloxdDiscordRefreshTokenKey, Fw.refreshToken)
+           }
+         })
+       }
+       restore(OO) {
+         var DO;
+         const MO = this.current;
+         if (null === MO) return Promise.resolve(null);
+         if ((null === (DO = this.restoring) || void 0 === DO ? void 0 : DO.mine) === MO.mine) return this.restoring.done;
+         const TO = {
+           mine: MO.mine,
+           done: this.restoreLanded(MO, OO).finally((() => {
+             this.restoring === TO && (this.restoring = null)
+           }))
+         };
+         return this.restoring = TO, TO.done
+       }
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L130-L132` → after: `L3709-L3754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3709-L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L3709-L3754) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L130-L132)

```diff
-           if (gw(Fw)) return Lw.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
-           if ((0, tw.c)(Fw)) throw Fw;
-           return console.error("Failed to refresh Discord access token:", Fw), null
+           return TO() ? null : (MO({
+             name: null,
+             url: null,
+             error: xO
+           }), !1)
+         }
+         if (TO() || this.stopped()) return null;
+         for (const kO of aO.failures) MO(kO);
+         const QO = SO.allOrNothingExcept;
+         if (void 0 !== QO && aO.failures.some((OO => {
+             let {
+               name: DO
+             } = OO;
+             return null === DO || !QO.has(DO)
+           })) || !0 === DO.wholeAtlas && aO.failures.some((OO => {
+             let {
+ ... (30 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L135` → after: `L4025-L4049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4025-L4049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L4025-L4049) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L135)

```diff
-           accessToken: Uw
+           key: UO(gO),
+           hooks: {
+             vertex: KO(DO[zO]),
+             surface: KO(DO[zO + 1]),
+             light: KO(DO[zO + 2])
+           },
+           moduleCode: MO[gO],
+           sceneDepth: 0 !== (OO & IO),
+           sunShadow: 0 !== (OO & kO),
+           airShadow: 0 !== (OO & aO),
+           movesVertices: 0 !== (OO & uO),
+           discards: 0 !== (OO & QO),
+           sky: 0 !== (OO & EO) ? TO.k : 0 !== (OO & PO) ? TO.h : null,
+           noise: 0 !== (OO & xO),
+           stars: 0 !== (OO & XO),
+           texel: 0 !== (OO & pO),
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L138-L139` → after: `L4147-L4205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4147-L4205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L4147-L4205) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L138-L139)

```diff
-       signOut() {
-         this.failPopup(new Ew("Signed out of Discord during login")), Lw.d.removeItem(this.bloxdDiscordRefreshTokenKey)
+       return OO
+     }
+ 
+     function pO(OO, DO) {
+       const MO = new DataView(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, PO),
+         [TO, SO, HO, IO, uO, kO] = EO;
+       MO.setFloat32(TO.offset, DO.seconds, !0), MO.setUint32(SO.offset, DO.lit ? 1 : 0, !0);
+       for (let aO = 0; aO < 3; aO++) MO.setInt32(HO.offset + 4 * aO, DO.renderOffset[aO], !0), MO.setFloat32(IO.offset + 4 * aO, DO.sunDirection[aO], !0), MO.setFloat32(uO.offset + 4 * aO, DO.eyePosition[aO], !0), MO.setFloat32(kO.offset + 4 * aO, DO.shadowDirection[aO], !0)
+     }
+ 
+     function wO(OO) {
+       const DO = new Uint32Array(Math.max(1, OO.length));
+       return OO.forEach(((OO, MO) => {
+         let {
+           id: TO,
+           rotation: SO
+ ... (43 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L144` → after: `L4211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/200.js#L4211) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/200.js#L144)

```diff
-       return ww instanceof Fw.d && 435 === ww.httpCode && !(0, tw.c)(ww)
+       return OO.replace(/\s*\n\s*/g, " / ").slice(0, uO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/201.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/201.js#L4)

```diff
-   9767: (ww, Pw, Uw) => {
+   10077: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L7` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/201.js#L7-L9) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/201.js#L7)

```diff
-       f: () => pw
+       g: () => eO,
+       j: () => sO,
+       k: () => UO
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L9-L11` → after: `L11-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L11-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/201.js#L11-L198) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/201.js#L9-L11)

```diff
-     var Fw = Uw(127);
-     const Dw = "AW-16469618203",
-       uw = !(0, Fw.isMobileApp)();
+     var TO = MO(5660);
+     const SO = 8,
+       HO = 3,
+       IO = 1,
+       uO = 2,
+       kO = 4,
+       aO = 8,
+       QO = 16,
+       LO = 32,
+       gO = 64,
+       zO = 128,
+       EO = 256,
+       PO = 512,
+       xO = 1024,
+       XO = 2048,
+       pO = 16384,
+ ... (172 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L14` → after: `L201-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/201.js#L201-L210) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/201.js#L14)

```diff
-       uw && window.gtag("config", Dw)
+       const OO = EO.map((OO => {
+           let {
+             name: DO,
+             type: MO
+           } = OO;
+           return `    ${DO}: ${MO},\n`
+         })).join(""),
+         DO = `@group(${TO})`,
+         MO = QO;
+       return `struct ${gO} {\n${OO}}\n${DO} @binding(${SO}) var<uniform> ${zO}: ${gO};\n${DO} @binding(${MO.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${DO} @binding(${MO.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L18-L20` → after: `L214-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L214-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/201.js#L214-L242) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/201.js#L18-L20)

```diff
-       uw && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Dw}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+       const OO = new Uint8Array(LO * LO * 4);
+       for (let DO = 0; DO < OO.length; DO++) {
+         let MO = DO ^ DO >>> 16;
+         MO = Math.imul(MO, 2146121005), MO ^= MO >>> 15, MO = Math.imul(MO, 2221713035), OO[DO] = (MO ^ MO >>> 16) >>> 24
+       }
+       return OO
+     }
+ 
+     function pO(OO, DO) {
+       const MO = new DataView(OO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, PO),
+         [TO, SO, HO, IO, uO, kO] = EO;
+       MO.setFloat32(TO.offset, DO.seconds, !0), MO.setUint32(SO.offset, DO.lit ? 1 : 0, !0);
+       for (let aO = 0; aO < 3; aO++) MO.setInt32(HO.offset + 4 * aO, DO.renderOffset[aO], !0), MO.setFloat32(IO.offset + 4 * aO, DO.sunDirection[aO], !0), MO.setFloat32(uO.offset + 4 * aO, DO.eyePosition[aO], !0), MO.setFloat32(kO.offset + 4 * aO, DO.shadowDirection[aO], !0)
+     }
+ 
+     function wO(OO) {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L23` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/201.js#L245) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/201.js#L23)

```diff
-   9759: (ww, Pw, Uw) => {
+   55426: (OO, DO, MO) => {
```

#### 7. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L25` → after: `L247-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L247-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/201.js#L247-L278) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/201.js#L25)

```diff
-       BloxdFirebaseSdk: () => Qw
+       SHADER_PACK_BUILT_IN_PRESETS: () => SO.c,
+       SHADER_PACK_INPUTS_BINDING: () => IO.d,
+       SHADER_PACK_INPUTS_GROUP: () => IO.e,
+       SHADER_PACK_INPUTS_SIZE: () => IO.h,
+       SHADER_PACK_INPUTS_VAR: () => IO.j,
+       SHADER_PACK_MODES: () => IO.m,
+       SHADER_PACK_NOISE_BINDINGS: () => IO.o,
+       SHADER_PACK_NOISE_SIZE: () => IO.r,
+       SHADER_PACK_PROGRAMS: () => TO.c,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => IO.t,
+       SHADER_PACK_SKY_BINDINGS: () => IO.x,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => IO.z,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => IO.D,
+       SHADER_PACK_TEXTURES_BINDING: () => IO.E,
+       SKY_ACCESSOR: () => TO.d,
+       SKY_DEFAULT_ACCESSOR: () => TO.h,
+ ... (16 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L27-L181` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/201.js#L280-L283) · [Before (L27-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/201.js#L27-L181)

```diff
-     var Fw = Uw(1209),
-       Dw = Uw(5843),
-       uw = Uw(9767),
-       jw = Uw(142),
-       pw = Uw(127),
-       ow = Uw(2308),
-       Lw = Uw(2842);
-     const Kw = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
-       storageBucket: "bloxd-ee1aa.appspot.com",
-       messagingSenderId: "758847442742",
-       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
-     };
-     var tw = Uw(2414),
- ... (139 more removed lines; see GitHub link above)
+     var TO = MO(5660),
+       SO = MO(5653),
+       HO = MO(10077),
+       IO = MO(41571)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   9773: (ww, Pw, Uw) => {
+   38601: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/202.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/202.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => lw
+       compilePagePack: () => QO,
+       prefetchCompiler: () => kO,
+       reconcileHint: () => aO
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L8-L55` → after: `L10-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L10-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/202.js#L10-L27) · [Before (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/202.js#L8-L55)

```diff
-     var Fw = Uw(9777),
-       Dw = Uw(457),
-       uw = Uw(797),
-       jw = Uw(2360),
-       pw = Uw(1784),
-       ow = Uw(18),
-       Lw = Uw(1541),
-       Kw = Uw(157),
-       tw = Uw(1527),
-       ew = Uw(1577),
-       Qw = Uw(3111);
-     const hw = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (32 more removed lines; see GitHub link above)
+     var TO = MO(10060),
+       SO = MO(10096),
+       HO = MO(5714),
+       IO = MO(10081),
+       uO = MO(10088);
+ 
+     function kO() {
+       (0, TO.loadPageShaderPackCompiler)()
+     }
+     async function aO() {
+       const OO = await (0, TO.loadPageShaderPackCompiler)();
+       await (OO ? (0, SO.reconcileStoredShaderPackHint)(OO) : (0, SO.forgetShaderPackActiveHint)())
+     }
+     async function QO(OO) {
+       var DO;
+       const MO = await (0, TO.loadPageShaderPackCompiler)();
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L57-L78` → after: `L29-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L29-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/202.js#L29-L58) · [Before (L57-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/202.js#L57-L78)

```diff
-     async function Zw() {
-       const ww = (0, pw.e)(),
-         {
-           verb: Pw,
-           title: Uw
-         } = await async function(ww) {
-           var Pw;
-           const Uw = "Playing";
-           if ((0, uw.C)(ww)) return {
-             verb: Uw,
-             title: "Bloxd"
-           };
-           const Fw = (0, Kw.l)(ww);
-           var Dw;
-           if (null !== Fw) return {
-             verb: null !== (Dw = Ew[ww]) && void 0 !== Dw ? Dw : hw[Fw.type],
- ... (6 more removed lines; see GitHub link above)
+       const kO = await (0, uO.withCurrentPreset)(OO, MO);
+       let aO = null;
+       const QO = () => aO ??= MO.UW((0, SO.storedShaderPackFiles)(kO), (0, HO.shaderPackTextures)()),
+         LO = await (0, IO.g)(kO, MO, QO),
+         gO = (0, SO.storedPackOutcome)(LO, MO);
+       if ("none" === gO.kind || void 0 !== (null === (DO = OO.validation) || void 0 === DO ? void 0 : DO.failedInGame)) return {
+         status: "none"
+       };
+       const zO = QO();
+       if ("blocked" === gO.kind) return {
+         status: "blocked",
+         messageKey: gO.messageKey,
+         variants: 0 === zO.errors.length ? zO.variants : null
+       };
+       if (zO.errors.length > 0) return console.error("Shader pack failed to compile after passing validation", zO.errors), {
+         status: "none"
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L159-L179` → after: `L63-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L63-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/202.js#L63-L89) · [Before (L159-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/202.js#L159-L179)

```diff
-     var aw = function(ww) {
-         return ww.APPLICATION_COMMANDS = "applications.commands", ww.IDENTIFY = "identify", ww.GUILDS = "guilds", ww.READ_DM_CHANNELS = "dm_channels.read", ww.WRITE_ACTIVITIES = "rpc.activities.write", ww
-       }(aw || {}),
-       Aw = function(ww) {
-         return ww[ww.PLAYING = 0] = "PLAYING", ww
-       }(Aw || {});
-     class lw {
-       constructor(ww) {
-         this.discordSdk = ww, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Ww((async () => {
-           const {
-             participants: ww
-           } = await (0, nw.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return ww.length
-         }), (ww => (0, nw.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (Pw => {
-           let {
-             participants: Uw
- ... (5 more removed lines; see GitHub link above)
+   },
+   10081: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => QO,
+       g: () => zO,
+       i: () => LO
+     });
+     var TO = MO(5641),
+       SO = MO(10088),
+       HO = MO(10096),
+       IO = MO(5714),
+       uO = MO(720);
+     const kO = 100,
+       aO = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function QO(OO) {
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L181-L193` → after: `L91-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L91-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/202.js#L91-L141) · [Before (L181-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/202.js#L181-L193)

```diff
-       static async setup() {
-         console.log("Setting up Discord SDK with client id", Lw.b.discordClientID);
-         const ww = new Fw.d(Lw.b.discordClientID, {
-           disableConsoleLogOverride: !0
-         });
-         let Pw = !1;
-         setTimeout((() => {
-           Pw || (console.warn("Discord SDK took too long to initialize"), (0, jw.reloadBloxd)())
-         }), 15e3), await ww.ready(), Pw = !0;
-         const Uw = new lw(ww);
-         return Uw.isMobilePlatform() ? (Uw.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
-           Uw.applyDiscordSafeAreaNotch()
-         }))) : await Uw.encourageHardwareAcceleration(), Uw
+     }
+ 
+     function LO(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
+       return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
+     }
+     async function gO(OO, DO, MO, SO) {
+       if (DO.errors.length > 0) return EO(OO, DO.errors, DO);
+       const HO = await
+       function(OO) {
+         return (0, uO.e)(OO, "validate the shader pack")
+       }(SO);
+       if (!HO) return null;
+       if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
+       const IO = await async function(OO) {
+         try {
+ ... (35 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L195-L243` → after: `L143-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L143-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/202.js#L143-L155) · [Before (L195-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/202.js#L195-L243)

```diff
-       async encourageHardwareAcceleration() {
-         try {
-           const {
-             enabled: ww
-           } = await (0, nw.e)("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
-           ww || console.warn("Hardware acceleration not enabled in the Discord client")
-         } catch (ww) {
-           console.error("Failed to encourage hardware acceleration in the Discord client", ww)
-         }
-       }
-       async updateActivityDescription(ww) {
-         const Pw = ++this.activityUpdateId,
-           {
-             primary: Uw,
-             secondary: Fw
-           } = "homePage" === ww ? {
- ... (33 more removed lines; see GitHub link above)
+     }
+     async function zO(OO, DO) {
+       var MO, TO;
+       let kO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => DO.UW((0, HO.storedShaderPackFiles)(OO), (0, IO.shaderPackTextures)());
+       if (!(0, HO.shaderPackNeedsCheck)(OO, DO) || (0, HO.isOtherApiVersion)(OO) || null !== (MO = OO.validation) && void 0 !== MO && MO.failedInGame) return OO;
+       const aO = await gO(DO, kO(), (0, SO.shippedPresetOf)(OO), (0, uO.z)());
+       if (!aO) return OO;
+       const QO = !1 === (null === (TO = OO.validation) || void 0 === TO ? void 0 : TO.ok) && !OO.validation.fromRecheck,
+         LO = {
+           ...OO,
+           validation: QO ? aO : {
+             ...aO,
+             fromRecheck: !0
```

#### 8. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L245-L388` → after: `L157-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L157-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/202.js#L157-L168) · [Before (L245-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/202.js#L245-L388)

```diff
-         })).catch((Pw => {
-           console.error(`Failed to update Discord activity rich presence with description="${ww}":`, Pw)
-         }))
-       }
-       async invite(ww, Pw) {
-         try {
-           return await (0, nw.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (Fw) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", Fw)
-         }
-         const {
-           success: Uw
-         } = await (0, nw.e)("shareLink", this.discordSdk.commands.shareLink({
-           message: Pw,
-           custom_id: null !== ww && void 0 !== ww ? ww : void 0
-         }));
- ... (128 more removed lines; see GitHub link above)
+         };
+       return await (0, HO.replaceShaderPack)(OO, LO, DO) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), LO
+     }
+ 
+     function EO(OO, DO, MO) {
+       return {
+         headerVersion: (0, HO.pageShaderPackValidationVersion)(OO),
+         ok: 0 === DO.length,
+         errors: DO.slice(0, kO),
+         moreErrors: Math.max(0, DO.length - kO),
+         offInStrict: MO.offInStrict,
+         warnings: MO.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L4)

```diff
-   9777: (ww, Pw, Uw) => {
+   43720: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L6-L349` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L6-L22) · [Before (L6-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L6-L349)

```diff
-       d: () => iu,
-       g: () => bU,
-       j: () => Zj,
-       k: () => IU
-     });
-     var Fw = {};
-     Uw.r(Fw), Uw.d(Fw, {
-       b: () => GF,
-       f: () => yF,
-       e: () => CF,
-       g: () => MF,
-       k: () => qF,
-       m: () => KD,
-       r: () => zF,
-       p: () => YF,
-       v: () => QD,
- ... (328 more removed lines; see GitHub link above)
+       c: () => zO,
+       installListedShaderPack: () => gO
+     });
+     var TO = MO(7822),
+       SO = MO(5677),
+       HO = MO(1501),
+       IO = MO(10060),
+       uO = MO(5672),
+       kO = MO(5667),
+       aO = MO(5711),
+       QO = MO(10096),
+       LO = MO(10081);
+     async function gO(OO) {
+       const DO = await (0, IO.loadPageShaderPackCompiler)();
+       if (null === DO) return {
+         kind: "failed",
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L351-L360` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L24-L27) · [Before (L351-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L351-L360)

```diff
-       let pw = "";
-       const ow = Fw.filter((ww => !!ww)).slice().reverse();
-       for (const Lw of ow) pw = Lw(jw, {
-         data: Pw,
-         defaultError: pw
-       }).message;
-       return {
-         ...Dw,
-         path: uw,
-         message: pw
+       const MO = await zO(OO, DO);
+       return "failed" === MO.kind ? MO : await (0, QO.saveShaderPack)(MO.stored, DO) ? ((0, kO.f)(), (0, aO.noteShaderPackPresetV2Changed)(), MO) : {
+         kind: "failed",
+         reason: "save"
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L374-L420` → after: `L30-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L30-L46) · [Before (L374-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L374-L420)

```diff
-     class aw {
-       constructor() {
-         this.value = "valid"
-       }
-       uG() {
-         "valid" === this.value && (this.value = "uG")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(ww, Pw) {
-         const Uw = [];
-         for (const Fw of Pw) {
-           if ("aborted" === Fw.status) return Aw;
-           "uG" === Fw.status && ww.uG(), Uw.push(Fw.value)
-         }
- ... (31 more removed lines; see GitHub link above)
+     async function zO(OO, DO) {
+       const MO = await async function(OO) {
+         let {
+           packId: DO,
+           sourceHash: MO
+         } = OO;
+         try {
+           const OO = await fetch(`${HO.clientSideServerUrls.s3Url}/${(0,TO.M)(DO,MO)}`, {
+             headers: {
+               Accept: "application/json"
+             }
+           });
+           if (!OO.ok) return console.error(`Failed to download shader pack ${DO} (${OO.status})`), null;
+           const SO = await OO.json();
+           return "object" !== typeof SO || null === SO ? (console.error(`Shader pack ${DO}'s source isn't an object`), null) : SO
+         } catch (SO) {
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L422-L467` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L48-L51) · [Before (L422-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L422-L467)

```diff
-       }
-     }
-     const Aw = Object.freeze({
-         status: "aborted"
-       }),
-       lw = ww => ({
-         status: "uG",
-         value: ww
-       }),
-       dw = ww => ({
-         status: "valid",
-         value: ww
-       }),
-       Hw = ww => "aborted" === ww.status,
-       qw = ww => "uG" === ww.status,
-       Mw = ww => "valid" === ww.status,
- ... (30 more removed lines; see GitHub link above)
+       }(OO);
+       if (null === MO) return {
+         kind: "failed",
+         reason: "download"
```

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L483-L486` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L54-L55) · [Before (L483-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L483-L486)

```diff
-         errorMap: Pw,
-         invalid_type_error: Uw,
-         required_error: Fw,
-         description: Dw
+         apiVersion: IO,
+         keepCircleShadows: kO
```

#### 7. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L488-L491` → after: `L57-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L57-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L57-L76) · [Before (L488-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L488-L491)

```diff
-       if (Pw && (Uw || Fw)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (Pw) return {
-         errorMap: Pw,
-         description: Dw
+       if (!(0, uO.k)(IO)) return {
+         kind: "failed",
+         reason: "apiVersion"
+       };
+       const aO = (0, SO.r)(MO.files);
+       if ("string" === typeof aO) return console.error(`A listed shader pack breaks the pack rules: ${aO}`), {
+         kind: "failed",
+         reason: "invalid"
+       };
+       const gO = await (0, LO.i)(DO, aO);
+       if (!1 === (null === gO || void 0 === gO ? void 0 : gO.ok)) return {
+         kind: "failed",
+         reason: "errors"
+       };
+       const zO = {
+         manifest: (0, TO.p)(OO, {
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L494-L673` → after: `L79-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L79-L82) · [Before (L494-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L494-L673)

```diff
-         errorMap: (Pw, Dw) => {
-           var uw, jw;
-           const {
-             message: pw
-           } = ww;
-           return "invalid_enum_value" === Pw.code ? {
-             message: null !== pw && void 0 !== pw ? pw : Dw.defaultError
-           } : "undefined" === typeof Dw.data ? {
-             message: null !== (uw = null !== pw && void 0 !== pw ? pw : Fw) && void 0 !== uw ? uw : Dw.defaultError
-           } : "invalid_type" !== Pw.code ? {
-             message: Dw.defaultError
-           } : {
-             message: null !== (jw = null !== pw && void 0 !== pw ? pw : Uw) && void 0 !== jw ? jw : Dw.defaultError
-           }
-         },
-         description: Dw
- ... (164 more removed lines; see GitHub link above)
+         kind: "loaded",
+         stored: (0, QO.toStoredShaderPack)(zO, gO, {
+           packId: OO.packId,
+           sourceHash: OO.sourceHash
```

#### 9. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L730-L732` → after: `L102-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L102-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L102-L113) · [Before (L730-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L730-L732)

```diff
-       let Pw = `${Nw}T${wP(ww)}`;
-       const Uw = [];
-       return Uw.push(ww.local ? "Z?" : "Z"), ww.offset && Uw.push("([+-]\\d{2}:?\\d{2})"), Pw = `${Pw}(${Uw.join("|")})`, new RegExp(`^${Pw}$`)
+       var DO;
+       const MO = null !== (DO = OO.warnings) && void 0 !== DO ? DO : [],
+         TO = OO.errors.length > 0 && 0 === OO.moreErrors && OO.errors.every((OO => null !== OO.file && aO.some((DO => OO.message.includes(DO))) && MO.some((DO => DO.file === OO.file && DO.line === OO.line))));
+       return TO ? {
+         forWarnings: TO,
+         errors: MO,
+         warnings: []
+       } : {
+         forWarnings: TO,
+         errors: OO.errors,
+         warnings: MO
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L735-L736` → after: `L116-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L116-L118) · [Before (L735-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L735-L736)

```diff
-     function UP(ww, Pw) {
-       return !("v4" !== Pw && Pw || !rw.test(ww)) || !("v6" !== Pw && Pw || !Iw.test(ww))
+     function LO(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.z)();
+       return gO(OO, OO.UW(DO, (0, IO.shaderPackTextures)()), MO, TO)
```

#### 11. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L738-L822` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L120-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L120-L130) · [Before (L738-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L738-L822)

```diff
-     class FP extends Gw {
-       _parse(ww) {
-         this._def.coerce && (ww.data = String(ww.data));
-         if (this._getType(ww) !== ew.string) {
-           const Pw = this._getOrReturnCtx(ww);
-           return sw(Pw, {
-             code: hw.invalid_type,
-             expected: ew.string,
-             received: Pw.parsedType
-           }), Aw
-         }
-         const Pw = new aw;
-         let Uw;
-         for (const Dw of this._def.checks)
-           if ("min" === Dw.kind) ww.data.length < Dw.value && (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
-             code: hw.too_small,
- ... (69 more removed lines; see GitHub link above)
+     async function gO(OO, DO, MO, SO) {
+       if (DO.errors.length > 0) return EO(OO, DO.errors, DO);
+       const HO = await
+       function(OO) {
+         return (0, uO.e)(OO, "validate the shader pack")
+       }(SO);
+       if (!HO) return null;
+       if (void 0 !== MO && (0, TO.s)(MO)) return EO(OO, [], DO);
+       const IO = await async function(OO) {
+         try {
+           return await OO.requestDevice()
```

#### 12. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L824-L894` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L132) · [Before (L824-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L824-L894)

```diff
-           Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
-             validation: "url",
-             code: hw.invalid_string,
-             message: Dw.message
-           }), Pw.uG()
-         } else if ("regex" === Dw.kind) {
-           Dw.regex.lastIndex = 0;
-           Dw.regex.test(ww.data) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
-             validation: "regex",
-             code: hw.invalid_string,
-             message: Dw.message
-           }), Pw.uG())
-         } else if ("trim" === Dw.kind) ww.data = ww.data.trim();
-         else if ("includes" === Dw.kind) ww.data.includes(Dw.value, Dw.position) || (Uw = this._getOrReturnCtx(ww, Uw), sw(Uw, {
-           code: hw.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", DO), null
```

#### 13. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L896-L1137` → after: `L134-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L134-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L134-L181) · [Before (L896-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L896-L1137)

```diff
-       }
-       _regex(ww, Pw, Uw) {
-         return this.refinement((Pw => ww.test(Pw)), {
-           validation: Pw,
-           code: hw.invalid_string,
-           ...zw.errToObj(Uw)
-         })
-       }
-       _addCheck(ww) {
-         return new FP({
-           ...this._def,
-           checks: [...this._def.checks, ww]
-         })
-       }
-       email(ww) {
-         return this._addCheck({
- ... (226 more removed lines; see GitHub link above)
+       }(HO);
+       if (!IO) return null;
+       let kO = !1;
+       IO.lost.then((() => {
+         kO = !0
+       }));
+       try {
+         const MO = await Promise.all(DO.validationModules.map((DO => async function(OO, DO, MO) {
+           DO.pushErrorScope("validation");
+           const TO = DO.createShaderModule({
+               code: MO.code
+             }),
+             SO = DO.popErrorScope(),
+             {
+               messages: HO
+             } = await TO.getCompilationInfo(),
+ ... (32 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L1140-L1322` → after: `L184-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L184-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/203.js#L184-L191) · [Before (L1140-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/203.js#L1140-L1322)

```diff
-     function DP(ww, Pw) {
-       const Uw = (ww.toString().split(".")[1] || "").length,
-         Fw = (Pw.toString().split(".")[1] || "").length,
-         Dw = Uw > Fw ? Uw : Fw;
-       return parseInt(ww.toFixed(Dw).replace(".", "")) % parseInt(Pw.toFixed(Dw).replace(".", "")) / Math.pow(10, Dw)
-     }
-     FP.create = ww => {
-       var Pw;
-       return new FP({
-         checks: [],
-         typeName: rP.ZodString,
-         coerce: null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.coerce) && void 0 !== Pw && Pw,
-         ...xw(ww)
-       })
-     };
-     class uP extends Gw {
- ... (167 more removed lines; see GitHub link above)
+     function EO(OO, DO, MO) {
+       return {
+         headerVersion: (0, HO.pageShaderPackValidationVersion)(OO),
+         ok: 0 === DO.length,
+         errors: DO.slice(0, kO),
+         moreErrors: Math.max(0, DO.length - kO),
+         offInStrict: MO.offInStrict,
+         warnings: MO.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/204.js#L4)

```diff
-   9783: (ww, Pw, Uw) => {
+   10096: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L6-L7` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/204.js#L6-L22) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/204.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => tw,
-       MsnSdkAdaptor: () => Ew
+       forgetOwnShaderPack: () => ZO,
+       forgetShaderPackActiveHint: () => fO,
+       isOtherApiVersion: () => yO,
+       isShaderPackActive: () => jO,
+       loadOwnShaderPack: () => CO,
+       pageShaderPackValidationVersion: () => iO,
+       reconcileStoredShaderPackHint: () => WO,
+       removeShaderPack: () => AO,
+       removeShaderPackIf: () => RO,
+       replaceShaderPack: () => KO,
+       restoreOwnShaderPack: () => wO,
+       saveShaderPack: () => XO,
+       shaderPackNeedsCheck: () => YO,
+       storedPackOutcome: () => eO,
+       storedShaderPackFiles: () => EO,
+       switchShaderPack: () => pO,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L9-L14` → after: `L24-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L24-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/204.js#L24-L32) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/204.js#L9-L14)

```diff
-     var Fw = Uw(1775),
-       Dw = Uw(1512),
-       uw = Uw(6424),
-       jw = Uw(797),
-       pw = Uw(2341);
-     const ow = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     var TO = MO(5677),
+       SO = MO(5672),
+       HO = MO(27),
+       IO = MO(5641),
+       uO = MO(1039),
+       kO = MO(5691),
+       aO = MO(5689),
+       QO = MO(5714);
+     const LO = "shaderPackOwn";
```

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L17-L32` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/204.js#L35-L41) · [Before (L17-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/204.js#L17-L32)

```diff
-     function Kw() {
-       return Lw ??= async function() {
-         await (0, Dw.b)(ow, {}, !1);
-         for (let ww = 0; ww < 50 && !window.$msstart; ww++) await (0, jw.H)(100)
-       }(), Lw
-     }
-     class tw {
-       constructor() {}
-       static async setup() {
-         if (null !== (0, pw.c)()) return new tw;
-         try {
-           await Promise.race([Kw(), (0, jw.H)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
-         } catch (ww) {
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ww), null
+     function zO(OO, DO, MO) {
+       return {
+         manifest: OO.manifest,
+         files: (0, TO.v)(OO.files),
+         validation: DO,
+         ...MO && {
+           listing: MO
```

#### 5. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L194-L209` → after: `L47-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L47-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/204.js#L47-L146) · [Before (L194-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/204.js#L194-L209)

```diff
-       let Pw, Uw;
-       switch (ww.placement) {
-         case "top":
-           Pw = (window.innerWidth - ww.width) / 2, Uw = ew;
-           break;
-         case "right":
-           Pw = window.innerWidth - ww.width - ew, Uw = window.innerHeight / 2 - ww.height / 2 - 10;
-           break;
-         case "left":
-           Pw = ew, Uw = window.innerHeight / 2 - ww.height / 2 - 10
-       }
-       return {
-         x1: Pw,
-         y1: Uw,
-         x2: Pw + ww.width,
-         y2: Uw + ww.height
+       return Object.keys(OO.files).map((DO => ({
+         path: DO,
+         source: OO.files[DO]
+       })))
+     }
+     let PO = Promise.resolve();
+ 
+     function xO(OO) {
+       const DO = PO.then(OO);
+       return PO = DO.catch((() => {})), DO
+     }
+ 
+     function XO(OO, DO) {
+       return xO((async () => {
+         const MO = await UO(OO, DO);
+         return MO && void 0 === OO.preset && await HO.f.removeItem(LO), MO
+ ... (84 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L214-L216` → after: `L159-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/204.js#L159-L177) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/204.js#L214-L216)

```diff
-       const Uw = Zw(ww),
-         Fw = Zw(Pw);
-       return !(Uw.x2 <= Fw.x1 || Fw.x2 <= Uw.x1 || Uw.y2 <= Fw.y1 || Fw.y2 <= Uw.y1)
+       var MO;
+       return (null === (MO = OO.validation) || void 0 === MO ? void 0 : MO.headerVersion) !== iO(DO)
+     }
+ 
+     function WO(OO) {
+       return xO((async () => {
+         const DO = await (0, aO.f)(!0);
+         (null !== OO || null !== DO && null !== (0, IO.j)(DO)) && NO(DO, OO)
+       }))
+     }
+ 
+     function fO() {
+       return xO((async () => {
+         (0, uO.i)(null)
+       }))
+     }
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4-L6` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/205.js#L4-L19) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/205.js#L4-L6)

```diff
-   9790: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       GameDistributionSdkAdaptor: () => uw
+   12521: (OO, DO, MO) => {
+     function TO(OO) {
+       return !(!OO.lobbyLeaderboardInfo && !OO.lobbyManage)
+     }
+ 
+     function SO(OO, DO) {
+       return "inGame" === OO && TO(DO)
+     }
+     MO.d(DO, {
+       b: () => TO,
+       d: () => SO
+     })
+   },
+   12764: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => uO
```

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L8-L19` → after: `L21-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L21-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/205.js#L21-L1010) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/205.js#L8-L19)

```diff
-     var Fw = Uw(1775),
-       Dw = Uw(1512);
-     class uw extends Fw.d {
-       constructor(ww) {
-         super(), this.setOnEndCb = ww, this.name = "gamedistribution"
-       }
-       static async setup() {
-         let ww;
-         let Pw;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: Uw => {
+     var TO = MO(13),
+       SO = MO(1489),
+       HO = MO(10125),
+       IO = MO(1386);
+ 
+     function uO(OO) {
+       let {
+         note: DO
+       } = OO;
+       const {
+         t: MO
+       } = (0, SO.E)(), {
+         clientEscMenuOptions: uO
+       } = (0, TO.n)(["clientEscMenuOptions"]);
+       return (0, IO.jsx)(HO.b, {
+         label: MO("touchSettings:actionButtons"),
+ ... (974 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L21` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/205.js#L1012) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/205.js#L21)

```diff
-               Pw && (window.adCompleteSoResume(), Pw = !1), ww && (ww(), ww = null)
+               HO.delete(DO), aO()
```

#### 4. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L23-L47` → after: `L1014-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L1014-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/205.js#L1014-L1029) · [Before (L23-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/205.js#L23-L47)

```diff
-             switch (Uw.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), Pw = !1, ww ? (ww(), ww = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), Pw = !0;
-                 break;
-               case "SDK_ERROR":
-                 console.error("Gamedis SDK_ERROR fired"), Fw();
-                 break;
-               case "SDK_GDPR_TRACKING":
-               case "SDK_GDPR_TARGETING":
-               default:
-                 break;
- ... (9 more removed lines; see GitHub link above)
+             DO.addEventListener("load", OO), DO.addEventListener("error", OO), MO && DO.addEventListener("load", MO)
+           }
+           return DO
+         },
+         LO = () => {
+           const TO = function(OO) {
+               const DO = [...OO.body.children].filter((OO => OO.matches(sD)));
+               return [...OO.head.querySelectorAll(sD), ...DO]
+             }(OO).filter(uO),
+             IO = new Set(TO);
+           for (const [OO, DO] of SO) IO.has(OO) || (DO.remove(), SO.delete(OO), HO.delete(DO));
+           let kO = null;
+           for (let OO = TO.length - 1; OO >= 0; OO--) {
+             const HO = TO[OO];
+             let IO = SO.get(HO);
+             IO ? "STYLE" === HO.tagName && IO.textContent !== HO.textContent && (IO.textContent = HO.textContent, null === MO || void 0 === MO || MO()) : (IO = QO(HO), SO.set(HO, IO), DO.head.insertBefore(IO, kO)), kO = IO
```

#### 5. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L49-L52` → after: `L1031-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L1031-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/205.js#L1031-L1088) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/205.js#L49-L52)

```diff
-         }, await (0, Dw.b)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new uw((Pw => {
-           ww = Pw
+           aO()
+         };
+       LO();
+       const gO = new MutationObserver(LO);
+       return gO.observe(OO.head, {
+         childList: !0,
+         subtree: !0,
+         characterData: !0
+       }), gO.observe(OO.body, {
+         childList: !0
+       }), () => {
+         gO.disconnect()
+       }
+     }
+ 
+     function RD(OO, DO, MO) {
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L55-L56` → after: `L1093-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L1093-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/205.js#L1093-L1171) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/205.js#L55-L56)

```diff
-       playVideoAd(ww, Pw) {
-         this.setOnEndCb(ww), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+     }
+ 
+     function fD(OO, DO) {
+       const [MO, TO] = WD(OO, "hotbar", (DO => {
+         const MO = MO => {
+           var TO, SO;
+           return DO(MO), null !== (TO = null === (SO = OO.querySelector(".HotBarGameItemsContainer")) || void 0 === SO ? void 0 : SO.getBoundingClientRect().width) && void 0 !== TO ? TO : 0
+         };
+         return [MO(1), MO(RO.h)]
+       }));
+       return MO <= 0 ? RO.h : Math.min(RO.h, Math.max(1, Math.floor(TO / MO / DO + 1e-6) * DO))
+     }
+     const ND = 3,
+       lD = .5,
+       dD = OO => OO.right - OO.left;
+     const qD = (OO, DO) => Math.abs((0, vO.c)(OO).x - (0, vO.c)(DO).x) + Math.abs((0, vO.c)(OO).y - (0, vO.c)(DO).y) + Math.abs(dD(OO) - dD(DO));
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L58-L59` → after: `L1173-L1402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L1173-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/205.js#L1173-L1402) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/205.js#L58-L59)

```diff
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
+       return LO !== CO && SO(CO), CO
+     }
+ 
+     function rD(OO, DO, MO, TO) {
+       let [SO, HO, IO] = OO;
+       const uO = {};
+       dD(MO) > 0 && Math.abs(dD(DO) - dD(MO)) > lD && (uO.scale = Math.max(RO.j, Math.min(RO.h, IO * dD(DO) / dD(MO))));
+       const kO = (0, vO.c)(DO).x - (0, vO.c)(MO).x,
+         aO = (0, vO.c)(DO).y - (0, vO.c)(MO).y;
+       return (Math.abs(kO) > lD || Math.abs(aO) > lD) && (uO.dx = SO + kO / TO.width, uO.dy = HO + aO / TO.height), void 0 === uO.scale && void 0 === uO.dx ? null : uO
+     }
+     const cD = 40,
+       JD = 5,
+       BD = 6,
+       mD = cD / 2,
+       FD = 8;
+ ... (214 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L61-L64` → after: `L1404-L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L1404-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/205.js#L1404-L2925) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/205.js#L61-L64)

```diff
-       renderBanner(ww) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ww.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ww.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: ww.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((ww => console.info(ww)))) : console.error("window.gdsdk.AdType.Display is undefined")
+     }
+     var nD = MO(10151),
+       OM = MO(12814),
+       DM = MO(12839),
+       MM = MO(12848),
+       TM = MO(12852);
+     const SM = "<!DOCTYPE html><html><head></head><body></body></html>";
+ 
+     function HM(OO) {
+       return OO.map((OO => {
+         let {
+           id: DO,
+           box: MO
+         } = OO;
+         return `${DO}:${MO.left},${MO.top},${MO.right},${MO.bottom}`
+       })).join(";")
+ ... (1506 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [206];
+ export const ids = [206, 302];
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/206.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/206.js#L4)

```diff
-   9792: (ww, Pw, Uw) => {
+   41646: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => xO,
+       g: () => zO,
+       k: () => PO
+     });
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(4406),
+       IO = MO(38497),
+       uO = MO(41661),
+       kO = MO(1489),
+       aO = MO(38485),
+       QO = MO(41655),
+       LO = MO(1386);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L6-L16` → after: `L133-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L133-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/206.js#L133-L234) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/206.js#L6-L16)

```diff
-       CoolMathGamesSdkAdaptor: () => uw
-     });
-     var Fw = Uw(1775),
-       Dw = Uw(1512);
-     class uw extends Fw.d {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       PlayerProfileAchievements: () => RO,
+       default: () => AO
+     });
+     MO(41639);
+     var TO = MO(63),
+       SO = MO(41257),
+       HO = MO(1489),
+       IO = MO(44670),
+       uO = MO(44678),
+       kO = MO(44673),
+       aO = MO(1804),
+       QO = MO(44258),
+       LO = MO(44630),
+       gO = MO(1602),
+       zO = MO(41666),
+       EO = MO(1386);
+ ... (86 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L18-L21` → after: `L236-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L236-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/206.js#L236-L427) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/206.js#L18-L21)

```diff
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const ww = document.getElementsByClassName("ads-popup");
-         for (const Pw of ww) Pw instanceof HTMLElement && (Pw.style.position = "fixed")
+       return (0, EO.jsxs)("div", {
+         className: "PlayerProfileAchievementsClaim",
+         children: [kO > 0 && (0, EO.jsx)(KO.m, {
+           className: "PlayerProfileAchievementsClaimButton",
+           disabled: uO.claiming,
+           onClick: () => {
+             uO.send((() => MO(DO.keys)))
+           },
+           children: [1 === kO ? TO("achievements:profileClaimOne") : TO("achievements:profileClaimMany", {
+             count: kO.toLocaleString(IO)
+           }), ...null === QO ? [] : [QO]].join(" \xb7 ")
+         }), uO.failed && (0, EO.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+           children: TO("achievements:claimFailed")
+         }), null !== LO && (0, EO.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+ ... (176 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L23-L24` → after: `L429-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/206.js#L429-L435) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/206.js#L23-L24)

```diff
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+       if (0 === IO.length && 0 === uO.length) return null;
+       const aO = new Set(uO);
+       return {
+         keys: IO,
+         xp: kO,
+         inGames: uO.length,
+         inGameScope: 1 === aO.size ? [...aO][0] : null
```

#### 6. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L26-L27` → after: `L437-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L437-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/206.js#L437-L737) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/206.js#L26-L27)

```diff
-       static async setup() {
-         return await (0, Dw.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Dw.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new uw
+     }
+ 
+     function aO(OO) {
+       return OO.achSets.filter((OO => OO.achScope !== SO.ab && OO.achUnlocked > 0)).sort(((OO, DO) => DO.achUnlocked - OO.achUnlocked || DO.achUnlocked / DO.achTotal - OO.achUnlocked / OO.achTotal))
+     }
+     const QO = 4;
+ 
+     function LO(OO) {
+       return OO > QO + 1 ? QO : OO
+     }
+ 
+     function gO(OO) {
+       return OO.achRecent.filter((DO => null === DO.achKey || !OO.achShowcase.includes(DO.achKey)))
+     }
+   },
+   38733: (OO, DO, MO) => {
+ ... (285 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L29-L36` → after: `L739-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L739-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/206.js#L739-L746) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/206.js#L29-L36)

```diff
-       playVideoAd(ww, Pw) {
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
-         }, this.adBreakCompleteCallback = () => {
-           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), ww()
-         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+     };
+ 
+     function uO() {
+       return (0, HO.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const kO = new class {
+       constructor(OO) {
+         this.deps = OO, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 8. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L38-L43` → after: `L748-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L748-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/206.js#L748-L755) · [Before (L38-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/206.js#L38-L43)

```diff
-       onGameplayStart() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
+       play(OO, DO) {
+         var MO;
+         if (!this.deps.enabled()) return;
+         const TO = IO[OO],
+           SO = null !== DO && void 0 !== DO ? DO : TO.pattern;
+         if (null === SO) return void console.warn("No vibration pattern for", OO);
+         const HO = this.deps.now();
+         HO - this.lastAnyAt < 40 && TO.priority < this.playingPriority || HO - (null !== (MO = this.lastAt.get(OO)) && void 0 !== MO ? MO : -1 / 0) < TO.minGapMs || HO < this.playingUntil && TO.priority < this.playingPriority || (this.lastAt.set(OO, HO), this.lastAnyAt = HO, this … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L45-L54` → after: `L757-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L757-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/206.js#L757-L769) · [Before (L45-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/206.js#L45-L54)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
-         }
-       }
-       onGameExited() {}
-     }
+     }({
+       vibrate: OO => {
+         navigator.vibrate([...OO])
+       },
+       now: () => performance.now(),
+       enabled: () => uO() && TO.e.get("isTouchScreen") && TO.e.get("clientEscMenuOptions").vibration && !(0, SO.c)()
+     })
+   },
+   39102: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => TO
+     });
+     const TO = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/207.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/207.js#L4-L6)

```diff
-   9795: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       AdMobSdkAdaptor: () => Bw
+   10156: (OO, DO, MO) => {
+     MO.d(DO, {
+       encodeBinaryMessageWithMetricsCookies: () => SO
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L8-L36` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/207.js#L8) · [Before (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/207.js#L8-L36)

```diff
-     var Fw = Uw(1775),
-       Dw = Uw(18),
-       uw = Uw(7200),
-       jw = Uw(2308),
-       pw = Uw(2331),
-       ow = Uw(943),
-       Lw = Uw(9797),
-       Kw = Uw(1980),
-       tw = Uw(1993),
-       ew = Uw(1987);
- 
-     function Qw(ww, Pw, Uw) {
-       try {
-         (0, tw.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: ww,
- ... (13 more removed lines; see GitHub link above)
+     var TO = MO(3411);
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L39-L328` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/207.js#L11) · [Before (L39-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/207.js#L39-L328)

```diff
-       const Pw = Ew.find((Pw => Pw.requestName === ww));
-       void 0 === Pw || Pw.opened || (Pw.opened = !0, Qw("app_ad_opened", performance.now() - Pw.requestedAtMs))
-     }
- 
-     function Ww(ww, Pw, Uw, Fw, Dw) {
-       const uw = performance.now();
-       queueMicrotask((() => {
-         ! function(ww, Pw, Uw, Fw, Dw, uw) {
-           Qw("app_ad_requested", Uw, ww), Zw || (Zw = !0, (0, jw.observeAppRequestProgress)(gw));
-           const ow = {
-             requestName: Pw,
-             requestedAtMs: Uw,
-             opened: !1
-           };
-           Ew.push(ow);
-           let Lw = !1;
- ... (274 more removed lines; see GitHub link above)
+       return TO.h.toBuffer(OO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/208.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/208.js#L4)

```diff
-   9805: (ww, Pw, Uw) => {
+   10183: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/208.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/208.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => uw
+       BloxdDiscordSDK: () => xO,
+       DiscordLoginCancelledError: () => PO,
+       discordPopupTimeoutMs: () => EO
```

#### 3. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L8-L10` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/208.js#L10-L22) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/208.js#L8-L10)

```diff
-     var Fw = Uw(1775),
-       Dw = Uw(1512);
-     class uw extends Fw.d {
+     var TO = MO(662),
+       SO = MO(374),
+       HO = MO(1415),
+       IO = MO(1434),
+       uO = MO.n(IO),
+       kO = MO(1501),
+       aO = MO(27),
+       QO = MO(675),
+       LO = MO(2489),
+       gO = MO(1804),
+       zO = MO(1510);
+     const EO = 6e5;
+     class PO extends Error {
```

#### 4. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L12` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/208.js#L24) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/208.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(...arguments), this.name = HO.discordLoginCancelledErrorName
```

#### 5. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L14-L27` → after: `L26-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L26-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/208.js#L26-L37) · [Before (L14-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/208.js#L14-L27)

```diff
-       static async setup() {
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ww) {
-           window.adsbygoogle.push(ww)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, Dw.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new uw
+     }
+     class xO {
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const OO = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (DO => {
+           var MO;
+           if (DO.origin !== OO || "oauth_authentication_discord" !== (null === (MO = DO.data) || void 0 === MO ? void 0 : MO.type)) return;
+           if ("string" !== typeof DO.data.code || !DO.data.code) return void this.failPopup(new PO("Discord authentication was cancelled on Discord"));
+           const TO = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === TO || void 0 === TO || TO(DO.data.code)
+         }))
```

#### 6. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L29-L49` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/208.js#L39-L40) · [Before (L29-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/208.js#L29-L49)

```diff
-       playVideoAd(ww, Pw) {
-         console.log("playPreroll requested");
-         let Uw = !1;
-         const Fw = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Uw = !0, ww()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === Pw ? "start" : "next",
-           name: Pw,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(Fw), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
- ... (5 more removed lines; see GitHub link above)
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/209.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/209.js#L4)

```diff
-   9811: (ww, Pw, Uw) => {
+   10192: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       h: () => uO
+     });
+     var TO = MO(96);
+     const SO = "AW-16469618203",
+       HO = !(0, TO.isMobileApp)();
+ 
+     function IO() {
+       HO && window.gtag("config", SO)
+     }
+ 
+     function uO() {
+       HO && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${SO}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/209.js#L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/209.js#L6)

```diff
-       AditudeSdkAdaptor: () => jw
+       BloxdFirebaseSdk: () => zO
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L8-L9` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/209.js#L27-L33) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/209.js#L8-L9)

```diff
-     var Fw = Uw(1775),
-       Dw = Uw(1512);
+     var TO = MO(1150),
+       SO = MO(5791),
+       HO = MO(10192),
+       IO = MO(102),
+       uO = MO(96),
+       kO = MO(2256),
+       aO = MO(2802);
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L11-L12` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/209.js#L35-L40) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/209.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
```

#### 5. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L14-L16` → after: `L42-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/209.js#L42-L51) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/209.js#L14-L16)

```diff
-     class jw extends Fw.d {
-       constructor() {
-         super(), this.name = "aditude"
+     var LO = MO(2386),
+       gO = MO(2301);
+     class zO {
+       constructor() {}
+       static async setup() {
+         try {
+           return await zO.setupInternal()
+         } catch (OO) {
+           return console.error("Failed to setup Firebase SDK:", OO), null
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L18-L48` → after: `L53-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/209.js#L53-L65) · [Before (L18-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/209.js#L18-L48)

```diff
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, Dw.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new jw
-       }
-       playVideoAd(ww, Pw) {
-         this.playVideoOrRewarded("video", ww, ww)
-       }
-       playRewarded(ww, Pw) {
-         this.playVideoOrRewarded("rewarded", ww, Pw)
-       }
-       renderBanner(ww) {
-         const Pw = this.getBaseDivId(ww.adId, ww.width, ww.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: ww.divId,
- ... (15 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const OO = await Promise.all([MO.e(346), MO.e(345)]).then((() => MO(43722))),
+           DO = await Promise.all([MO.e(346), MO.e(347)]).then((() => MO(43754))),
+           EO = await Promise.all([MO.e(346), MO.e(348)]).then((() => MO(43759))),
+           PO = OO.initializeApp({
+             ...QO,
+             measurementId: SO.bloxdGa4MeasurementId
+           });
+         (0, SO.setUpGtag)(), window.gtag("config", SO.bloxdGa4MeasurementId), (0, SO.markBloxdGa4Configured)(), (0, HO.d)();
+         const xO = DO.getAnalytics(PO),
+           XO = {
+             portal: IO.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
```

#### 7. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L50-L76` → after: `L67-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L67-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/209.js#L67-L107) · [Before (L50-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/209.js#L50-L76)

```diff
-         if (console.log(`AD: Requesting Aditude ${ww} ad`), void 0 === (null === (Fw = window.tude) || void 0 === Fw ? void 0 : Fw.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ww} ad playing`), void pw("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: uw[ww],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((Uw => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Uw.on("playerClose", ((Uw, Fw) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${ww} ad`), jw(), Pw()
-               })).on("adPrefetchError", ((ww, Pw) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), pw("Prefetch error", Pw)
-               })).on("adError", ((ww, Pw) => {
-                 console.log("AD: Inside Aditude player.on adError"), pw("Generic error", Pw)
-               }));
- ... (11 more removed lines; see GitHub link above)
+         DO.setUserProperties(xO, XO);
+         const pO = EO.initializeAuth(PO, {
+           persistence: [EO.indexedDBLocalPersistence, EO.browserLocalPersistence, EO.browserSessionPersistence],
+           popupRedirectResolver: (0, uO.isMobileApp)() ? void 0 : EO.browserPopupRedirectResolver
+         });
+         EO.useDeviceLanguage(pO);
+         const wO = new EO.GoogleAuthProvider;
+         wO.setCustomParameters({
+           prompt: "select_account"
+         });
+         const CO = new EO.OAuthProvider(TO.j[TO.c.APPLE]),
+           ZO = new EO.OAuthProvider(TO.j[TO.c.MICROSOFT]);
+         ZO.setCustomParameters({
+           prompt: "select_account",
+           tenant: "consumers"
+         });
+ ... (25 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L78` → after: `L109-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L109-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/209.js#L109-L179) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/209.js#L78)

```diff
-         }))
+           onIdTokenChanged(OO) {
+             EO.onIdTokenChanged(pO, OO)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(OO) {
+             var DO;
+             const MO = await EO.signInWithPopup(pO, KO[OO]);
+             return null !== (DO = null === MO || void 0 === MO ? void 0 : MO.user) && void 0 !== DO ? DO : null
+           }
+           async getCurrentUser(OO) {
+             return await UO(OO)
+           }
+           async getCurrentUserEmail(OO) {
+             return await sO(OO)
+ ... (55 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L5-L3005` → after: `L4-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/210.js#L4-L49) · [Before (L5-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/210.js#L5-L3005)

```diff
-   9838: (ww, Pw, Uw) => {
-     var Fw = Uw(9843);
-     Pw.c = {
-       prefix: Fw.prefix,
-       iconName: Fw.iconName,
-       icon: [Fw.width, Fw.height, Fw.aliases, Fw.unicode, Fw.svgPathData]
-     }, Pw.e = Pw.c, Fw.prefix, Fw.iconName, Fw.width, Fw.height, Fw.aliases, Fw.unicode, Fw.svgPathData, Fw.aliases
-   },
-   9851: (ww, Pw) => {
-     var Uw = "alarm-clock",
-       Fw = [9200],
-       Dw = "f34e",
-       uw = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     Pw.c = {
-       prefix: "fas",
-       iconName: Uw,
- ... (2985 more removed lines; see GitHub link above)
+   10194: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       BloxdDiscordActivitySdk: () => UO
+     });
+     var TO = MO(10200),
+       SO = MO(374),
+       HO = MO(675),
+       IO = MO(2341),
+       uO = MO(1779),
+       kO = MO(13),
+       aO = MO(1510),
+       QO = MO(111),
+       LO = MO(1489),
+       gO = MO(1540),
+       zO = MO(3073);
+     const EO = {
+ ... (30 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L3007-L3008` → after: `L51-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L51-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/210.js#L51-L390) · [Before (L3007-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/210.js#L3007-L3008)

```diff
-       Dw = Fw,
-       uw = Fw
+       PO = {
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
+       };
+     async function xO() {
+       const OO = (0, uO.b)(),
+         {
+           verb: DO,
+           title: MO
+         } = await async function(OO) {
+           var DO;
+           const MO = "Playing";
+           if ((0, HO.B)(OO)) return {
+             verb: MO,
+ ... (324 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4-L281` → after: `L4-L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/211.js#L4-L6867) · [Before (L4-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/211.js#L4-L281)

```diff
-   11502: (ww, Pw) => {
-     var Uw = "youtube",
-       Fw = [61802],
-       Dw = "f167",
-       uw = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     Pw.e = {
-       prefix: "fab",
-       iconName: Uw,
-       icon: [576, 512, Fw, Dw, uw]
-     }, Pw.g = Pw.e
-   },
-   41208: (ww, Pw) => {
-     var Uw = "anchor",
-       Fw = [9875],
-       Dw = "f13d",
-       uw = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (262 more removed lines; see GitHub link above)
+   10200: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => fH,
+       e: () => GM,
+       i: () => PI,
+       l: () => vM
+     });
+     var TO = {};
+     MO.r(TO), MO.d(TO, {
+       d: () => dT,
+       i: () => rT,
+       f: () => hT,
+       k: () => RT,
+       o: () => AT,
+       p: () => aS,
+       t: () => iT,
+ ... (6848 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4-L160` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L4-L14) · [Before (L4-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L4-L160)

```diff
-   12156: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => gw,
-       e: () => Ew,
-       f: () => Zw,
-       g: () => hw,
-       i: () => Qw,
-       j: () => ew
-     });
-     Uw(76);
-     var Fw = Uw(1390),
-       Dw = Uw.n(Fw),
-       uw = Uw(824),
-       jw = Uw(3322),
-       pw = Uw(1527),
-       ow = Uw(5028),
- ... (141 more removed lines; see GitHub link above)
+   10204: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       BloxdMsnAccountSdk: () => LO,
+       MsnSdkAdaptor: () => PO
+     });
+     var TO = MO(1774),
+       SO = MO(1476),
+       HO = MO(6457),
+       IO = MO(675),
+       uO = MO(2318);
+     const kO = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L164-L168` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L18-L21) · [Before (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L164-L168)

```diff
-       return null !== Hw
-     }
- 
-     function Mw() {
-       return "pad" === Hw
+       return aO ??= async function() {
+         await (0, SO.c)(kO, {}, !1);
+         for (let OO = 0; OO < 50 && !window.$msstart; OO++) await (0, IO.G)(100)
+       }(), aO
```

#### 3. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L170-L267` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L23-L32) · [Before (L170-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L170-L267)

```diff
- 
-     function mw() {
-       return "inGame" === hw.d.get("gameState") && !(0, Ew.q)()
-     }
-     const fw = (0, Fw.memo)((function() {
-       const {
-         t: ww
-       } = (0, Qw.F)(), {
-         userContext: Pw
-       } = (0, uw.b)(), [Uw, hw] = (0, Fw.useState)(null), [Mw, fw] = (0, Fw.useState)(null), Bw = (0, Fw.useRef)(null), zw = (0, Fw.useCallback)((ww => {
-         Bw.current = ww, fw(ww)
-       }), []), Yw = (0, Fw.useRef)(0), Sw = (0, Fw.useRef)(null), iw = (0, Fw.useRef)({
-         x: 0,
-         y: 0
-       }), kw = (0, Fw.useRef)(null), [xw, Gw] = (0, Fw.useState)(0), vw = (0, Fw.useMemo)((() => {
-         const ww = (0, Aw.q)(Pw);
- ... (82 more removed lines; see GitHub link above)
+     class LO {
+       constructor() {}
+       static async setup() {
+         if (null !== (0, uO.c)()) return new LO;
+         try {
+           await Promise.race([QO(), (0, IO.G)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
+         } catch (OO) {
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", OO), null
```

#### 4. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L269-L292` → after: `L34-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L34-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L34-L44) · [Before (L269-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L269-L292)

```diff
-       }), [Uw]), (0, Fw.useEffect)((() => {
-         if ("hold" !== Uw) return;
-         const ww = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
-           Pw = Ww.t * ww,
-           Fw = Ww.q * ww,
-           Dw = ww => {
-             let Uw = iw.current.x + ww.movementX,
-               Dw = iw.current.y + ww.movementY;
-             const uw = Math.hypot(Uw, Dw);
-             if (uw > Pw) {
-               const ww = Pw / uw;
-               Uw *= ww, Dw *= ww
-             }
-             iw.current = {
-               x: Uw,
-               y: Dw
- ... (8 more removed lines; see GitHub link above)
+         return window.$msstart ? new LO : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+       }
+       async getSignedInUser() {
+         const OO = (0, uO.c)();
+         if (null !== OO) return OO;
+         try {
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, IO.G)(1e4).then((() => {
+             throw new Error("No answer after 10000ms")
+           }))])
+         } catch (DO) {
+           return "USER_NOT_CONSENTED" !== (null === DO || void 0 === DO ? void 0 : DO.code) && console.error("Failed to get the signed-in MSN Play player:", DO), null
```

#### 5. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L395-L418` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L47) · [Before (L395-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L395-L418)

```diff
-     }
- 
-     function Zw(ww) {
-       let Pw = () => {};
-       const Uw = () => {
-         Pw = (0, Lw.d)((Pw => {
-           Pw.timeRemaining() < Qw ? Uw() : ww()
-         }))
-       };
-       return Uw(), () => {
-         Pw()
-       }
-     }
- 
-     function gw(ww, Pw) {
-       let Uw = () => {},
- ... (8 more removed lines; see GitHub link above)
+       async signIn() {
```

#### 6. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L420-L549` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L49) · [Before (L420-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L420-L549)

```diff
-         Uw(), null === (ww = Fw) || void 0 === ww || ww()
-       }
-     }
- 
-     function Ww(ww, Pw) {
-       return gw((Pw => function(ww, Pw) {
-         let Uw, Fw = !1,
-           Dw = () => {};
-         const uw = () => {
-           if (Fw) return;
-           const jw = ww.pollMsUntilIdle();
-           jw > 0 ? Uw = setTimeout(uw, jw) : Dw = (0, Lw.d)((Uw => {
-             Fw || (Uw.timeRemaining() < Qw || ww.pollMsUntilIdle() > 0 ? uw() : Pw())
-           }))
-         };
-         return uw(), () => {
- ... (114 more removed lines; see GitHub link above)
+         return null !== (OO = (0, uO.c)()) && void 0 !== OO ? OO : await window.$msstart.signInAsync()
```

#### 7. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L551-L692` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L51-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L51-L55) · [Before (L551-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L551-L692)

```diff
-   },
-   12186: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       b: () => tw,
-       c: () => Qw,
-       e: () => hw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(18),
-       uw = Uw(12189),
-       jw = Uw(12193),
-       pw = Uw(4986),
-       ow = Uw(12156),
-       Lw = Uw(12195),
-       Kw = Uw(1691);
-     const tw = 150,
- ... (126 more removed lines; see GitHub link above)
+       async iap() {
+         var OO;
+         await QO();
+         const DO = null === (OO = window.$msstart) || void 0 === OO ? void 0 : OO.iap;
+         if (void 0 === DO) throw new Error("MSN Play's SDK has no in-app purchases");
```

#### 8. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L711-L769` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L58-L59) · [Before (L711-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L711-L769)

```diff
-   },
-   12093: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Kw,
-       g: () => Qw,
-       h: () => tw,
-       j: () => hw
-     });
-     var Fw = Uw(76),
-       Dw = Uw(25),
-       uw = Uw(1938),
-       jw = Uw(12097),
-       pw = Uw(12111);
-     let ow = null;
-     const Lw = () => ow,
-       Kw = ww => {
- ... (43 more removed lines; see GitHub link above)
+     }
+     const gO = 20,
```

#### 9. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L771-L782` → after: `L61-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L61-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L61-L96) · [Before (L771-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L771-L782)

```diff
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
-         hasCategories: !1,
-         hasList: !1,
-         openButtonCloses: !1,
-         steppingSlots: !1,
-         quickMoveToHotbar: !1,
-         dropStackHold: null,
-         hotbarPicking: !1
+         top: [{
+           width: 970,
+           height: 250
+         }, {
+           width: 728,
+           height: 90
+         }, {
+           width: 320,
+           height: 50
+         }],
+         right: [{
+           width: 300,
+           height: 600
+         }, {
+           width: 160,
+           height: 600
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L784-L898` → after: `L98-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L98-L107) · [Before (L784-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L784-L898)

```diff
-       pw = () => {
-         var ww, Pw;
-         return (0, Fw.m)(uw, null !== (ww = null === (Pw = (0, Dw.h)()) || void 0 === Pw ? void 0 : Pw.getInventoryCursorState()) && void 0 !== ww ? ww : jw)
-       },
-       ow = () => {
-         var ww, Pw;
-         return null !== (ww = null === (Pw = (0, Dw.h)()) || void 0 === Pw ? void 0 : Pw.isPadSteppingSlots()) && void 0 !== ww && ww
-       }
-   },
-   12026: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => ew,
-       g: () => pw,
-       j: () => ow,
-       m: () => jw,
-       q: () => uw,
- ... (99 more removed lines; see GitHub link above)
+       EO = {
+         leaderboard: {
+           1: ["right", "left"],
+           5: ["top", "left"]
+         },
+         square: {
+           1: []
+         },
+         skyscraper: {
+           2: []
```

#### 11. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L900-L946` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L109-L110) · [Before (L900-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L900-L946)

```diff
-       },
-       jw = ((ww, Pw) => {
-         const Uw = Fw(ww, "index"),
-           uw = Fw(ww, "id"),
-           jw = Fw(ww, "connected"),
-           pw = Fw(ww, "mapping"),
-           ow = Fw(ww, "buttons"),
-           Lw = Fw(ww, "axes"),
-           Kw = Fw(Pw, "pressed"),
-           tw = Fw(Pw, "value");
-         return Uw && uw && jw && pw && ow && Lw && Kw && tw ? ww => {
-           const Pw = ow.call(ww),
-             Fw = Lw.call(ww),
-             ew = {
-               index: Number(Uw.call(ww)),
-               id: String(uw.call(ww)),
- ... (31 more removed lines; see GitHub link above)
+       };
+     class PO extends TO.d {
```

#### 12. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L948` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L112) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L948)

```diff
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 13. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L950-L963` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L114-L115) · [Before (L950-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L950-L963)

```diff
-       observe(ww, Pw) {
-         const Uw = null === this.lastMs ? 0 : Math.min(Math.max(0, Pw - this.lastMs), uw);
-         this.lastMs = Pw;
-         const jw = Math.hypot(ww.x, ww.y);
-         if (jw >= Fw.max) return this.anchor = null, void(this.returning = !0);
-         jw >= Fw.min || (this.returning = !1);
-         const pw = this.anchor;
-         if (!pw || Math.hypot(ww.x - pw.x, ww.y - pw.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
-           x: ww.x,
-           y: ww.y
-         }, this.steadyMs = 0, void(this.anchorLearned = !1);
-         if (this.steadyMs += Uw, this.steadyMs < Dw) return;
-         const ow = Math.max(jw, Math.hypot(pw.x, pw.y));
-         ow < Fw.min ? this.deadzone = 0 : this.returning && (this.deadzone = ow + .05, this.anchorLearned = !0)
+       static async setup() {
+         return await QO(), new PO
```

#### 14. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L965-L966` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L117-L118) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L965-L966)

```diff
-       getDeadzone() {
-         return this.deadzone
+       playVideoAd(OO, DO) {
+         this.playVideoOrRewarded("video", OO, OO)
```

#### 15. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L968-L972` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L120-L121) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L968-L972)

```diff
-       apply(ww) {
-         return Math.hypot(ww.x, ww.y) < this.deadzone ? {
-           x: 0,
-           y: 0
-         } : ww
+       playRewarded(OO, DO) {
+         this.playVideoOrRewarded("rewarded", OO, DO)
```

#### 16. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L974-L1013` → after: `L123-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L123-L126) · [Before (L974-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L974-L1013)

```diff
-     }
-   },
-   11539: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Dw
-     });
-     const Fw = ww => ({
-         pressed: ww,
-         value: ww ? 1 : 0
-       }),
-       Dw = ww => {
-         const Pw = Pw => {
-             var Uw;
-             return null !== (Uw = ww.buttons[Pw]) && void 0 !== Uw ? Uw : Fw(!1)
-           },
-           Uw = Pw => {
- ... (24 more removed lines; see GitHub link above)
+       canShowBloxdAd(OO) {
+         for (const DO in EO)
+           if (OO.adId in EO[DO]) return !1;
+         return !0
```

#### 17. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L1015-L1028` → after: `L128-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L128-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L128-L168) · [Before (L1015-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L1015-L1028)

```diff
-   },
-   12061: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => uw,
-       h: () => Dw
-     });
-     let Fw = null;
-     const Dw = function(ww) {
-         const Pw = {
-           cycle: ww,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return Fw = Pw, () => {
-           Fw === Pw && (Fw = null)
+       async renderBanner(OO) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,HO.c)(OO)}: msn placement is already showing so not requesting`);
+         const DO = EO[OO.adType][OO.adId];
+         if ((0, IO.B)(DO)) return void console.warn(`AD ${(0,HO.c)(OO)}: no msn placement is configured for this bloxd placement so not showing any ad`);
+         const MO = [];
+         for (const TO of DO)
+           for (const OO of zO[TO])
+             if (OO.width <= window.innerWidth - 40 && OO.height <= window.innerHeight - 40) {
+               const DO = {
+                 placement: TO,
+                 width: OO.width,
+                 height: OO.height
+               };
+               if (!MO.some((OO => XO(DO, OO)))) {
+                 MO.push(DO);
+                 break
+ ... (25 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L1056-L1134` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L171-L173) · [Before (L1056-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L1056-L1134)

```diff
-   },
-   12171: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => uw,
-       i: () => Dw
-     });
-     let Fw = 0;
-     const Dw = () => {
-         Fw++
-       },
-       uw = () => Fw
-   },
-   12055: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => ow,
-       d: () => Dw,
- ... (63 more removed lines; see GitHub link above)
+       playVideoOrRewarded(OO, DO, MO) {
+         const TO = DO => {
+           console.error(`AD: Error while playing MSN ${OO} ad: `, DO), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), MO()
```

#### 19. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L1136-L1152` → after: `L175-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L175-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L175-L189) · [Before (L1136-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L1136-L1152)

```diff
-       for (const [Dw, uw] of Object.entries(Uw)) Fw.l.subscribe(Dw, (() => {
-         Pw(`emote wheel asked for (${uw})`)
-       }))
-     }
- 
-     function hw(ww, Pw, Uw) {
-       (0, jw.l)("frame") && (0, jw.i)("frame", `${ww} prewarm ${Pw} after ${Math.round(Uw)} ms, at ${(0,uw.b)(performance.now())} ms`)
-     }
- 
-     function Ew(ww, Pw) {
-       (0, jw.l)("frame") && (0, jw.i)("frame", `chat effect prewarm scope ${ww}, worn in the room: [${Pw.join(", ")}], at ${(0,uw.b)(performance.now())} ms`)
-     }
- 
-     function Zw(ww, Pw, Uw) {
-       if ((0, jw.l)("frame")) {
-         const Fw = "menu" === Uw ? "for the menu's tiles" : "for a player present";
- ... (1 more removed lines; see GitHub link above)
+         if (window.$msstart) {
+           console.log(`AD: Attempting to play MSN ${OO} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
+           const MO = async () => {
+             try {
+               const MO = await window.$msstart.loadAdsAsync("rewarded" === OO),
+                 TO = await window.$msstart.showAdsAsync(MO.instanceId);
+               this.clearAllBannerAds(), await TO.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${OO} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), DO()
+             } catch (MO) {
+               TO(MO)
+             }
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), MO()
+         } else TO(`AD: Can't play MSN ${OO} ad because sdk is not loaded`)
```

#### 20. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L1193-L1200` → after: `L194-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L194-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L194-L203) · [Before (L1193-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L1193-L1200)

```diff
-       return ww.join(",")
-     }
- 
-     function zw(ww, Pw) {
-       qw = {
-         atMs: performance.now(),
-         by: ww,
-         slots: Bw(Pw)
+       let DO, MO;
+       switch (OO.placement) {
+         case "top":
+           DO = (window.innerWidth - OO.width) / 2, MO = gO;
+           break;
+         case "right":
+           DO = window.innerWidth - OO.width - gO, MO = window.innerHeight / 2 - OO.height / 2 - 10;
+           break;
+         case "left":
+           DO = gO, MO = window.innerHeight / 2 - OO.height / 2 - 10
```

#### 21. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L1202-L1324` → after: `L205-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L205-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L205-L209) · [Before (L1202-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L1202-L1324)

```diff
-     }
- 
-     function Yw() {
-       var ww;
-       const Pw = Mw;
-       if (null === Pw) return;
-       Mw = null, null !== Pw.timer && clearTimeout(Pw.timer);
-       const {
-         longestMs: Uw,
-         frames: Fw
-       } = lw;
-       lw.watching = !1;
-       const Dw = performance.now(),
-         ow = null !== (ww = Pw.closedMs) && void 0 !== ww ? ww : Dw,
-         Lw = `to ${Math.round(Dw-ow)} ms after its close ${Math.round(ow-Pw.openedMs)} ms in`,
-         Kw = 0 === Fw ? "no drawn frames counted" : `longest frame ${(0,uw.b)(Uw)} ms of ${Fw}`;
- ... (107 more removed lines; see GitHub link above)
+       return {
+         x1: DO,
+         y1: MO,
+         x2: DO + OO.width,
+         y2: MO + OO.height
```

#### 22. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L1336-L1346` → after: `L213-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L213-L216) · [Before (L1336-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L1336-L1346)

```diff
-     function jw(ww) {
-       var Pw, Uw;
-       if ((0, Dw.C)(ww)) return !0;
-       const jw = null !== (Pw = null === (Uw = uw.siteUsedData[uw.siteUsed]) || void 0 === Uw ? void 0 : Uw.adConfig.showRewardedAds) && void 0 !== Pw && Pw;
-       for (const Dw in ww) {
-         const Pw = ww[Dw];
-         if (null !== Pw && void 0 !== Pw && Pw.items)
-           for (const ww in Pw.items)
-             if ((0, Fw.i)(Pw.items[ww], jw)) return !1
-       }
-       return !0
+     function XO(OO, DO) {
+       const MO = xO(OO),
+         TO = xO(DO);
+       return !(MO.x2 <= TO.x1 || TO.x2 <= MO.x1 || MO.y2 <= TO.y1 || TO.y2 <= MO.y1)
```

#### 23. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L1348-L1349` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/212.js#L218) · [Before (L1348-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/212.js#L1348-L1349)

```diff
-   },
-   12212: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/213.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/213.js#L4)

```diff
-   38246: (ww, Pw, Uw) => {
+   10207: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/213.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/213.js#L6-L7)

```diff
-       EverythingMenu: () => dj,
-       preloadAchievementsBody: () => lj
+       GameDistributionSdkAdaptor: () => HO
```

#### 3. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L9-L415` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/213.js#L8-L12) · [Before (L9-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/213.js#L9-L415)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(97),
-       uw = Uw(1455),
-       jw = Uw(1206),
-       pw = Uw(4325),
-       ow = Uw(127),
-       Lw = Uw(1527),
-       Kw = Uw(2629),
-       tw = Uw(6907),
-       ew = Uw(1879),
-       Qw = Uw(18),
-       hw = Uw(1392),
-       Ew = Uw(1409),
-       Zw = Uw(1938),
-       gw = Uw(459),
-       Ww = Uw(797),
- ... (391 more removed lines; see GitHub link above)
+     var TO = MO(1774),
+       SO = MO(1476);
+     class HO extends TO.d {
+       constructor(OO) {
+         super(), this.setOnEndCb = OO, this.name = "gamedistribution"
```

#### 4. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L417-L1631` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/213.js#L14-L19) · [Before (L417-L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/213.js#L417-L1631)

```diff
-     }
-     Uw(38420);
-     var NP = Uw(5367),
-       bP = Uw(6545),
-       wU = Uw(6542);
- 
-     function PU() {
-       const {
-         t: ww
-       } = (0, Lw.F)(), {
-         data: Pw,
-         failed: Uw
-       } = (0, zP.i)(NP.b, !0), Fw = null === Pw ? null : (0, NP.c)(Pw);
-       return (0, Iw.jsxs)("div", {
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, Iw.jsx)("div", {
- ... (1199 more removed lines; see GitHub link above)
+       static async setup() {
+         let OO;
+         let DO;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: MO => {
```

#### 5. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L1633-L1672` → after: `L21-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L21-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/213.js#L21-L46) · [Before (L1633-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/213.js#L1633-L1672)

```diff
-                 var ww;
-                 null !== Uw && (clearTimeout(Uw), Uw = null), null === (ww = Pw) || void 0 === ww || ww.disconnect(), Pw = null
-               },
-               Dw = () => {
-                 const Pw = Yw(ww);
-                 null !== Pw && (mw = !0, Fw(), (0, qw.reportAnalyticsClick)({
-                   id: "settings.unknown_tab_seen",
-                   value: xw(window.location.hostname, kw(Pw))
-                 }))
-               };
-             return Uw = setTimeout((() => {
-               Uw = null, Dw(), mw || (Pw = new MutationObserver(Dw), Pw.observe(ww, {
-                 childList: !0,
-                 subtree: !0
-               }))
-             }), 2e3), Fw
- ... (24 more removed lines; see GitHub link above)
+               DO && (window.adCompleteSoResume(), DO = !1), OO && (OO(), OO = null)
+             };
+             switch (MO.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), DO = !1, OO ? (OO(), OO = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), DO = !0;
+                 break;
+               case "SDK_ERROR":
+                 console.error("Gamedis SDK_ERROR fired"), TO();
+                 break;
+               case "SDK_GDPR_TRACKING":
+               case "SDK_GDPR_TARGETING":
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2469-L2486` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/213.js#L55-L56) · [Before (L2469-L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/213.js#L2469-L2486)

```diff
-       async function BP(ww) {
-         var Pw, Uw;
-         if (rw.current) return;
-         Bw(null), iw(null);
-         const Fw = "gift" === jP ? {
-           name: (0, mD.h)(Kw.recipient),
-           cosmetics: Kw.recipientCosmetics
-         } : null;
-         if (Fw && !Fw.name) return void bw();
-         const Dw = "superRank" === ww ? (0, eP.q)(Date.now()).id : (0, sD.e)(ww),
-           uw = (0, sP.l)();
-         rw.current = !0;
-         const jw = await (0, qD.f)(Dw, null !== (Pw = null === Fw || void 0 === Fw ? void 0 : Fw.name) && void 0 !== Pw ? Pw : null, FP.e, uw);
-         if (rw.current = !1, !jw) return;
-         mw(ww);
-         const pw = await lD.premiumCurrencyWalletStore.purchase(Dw, null !== (Uw = null === Fw || void 0 === Fw ? void 0 : Fw.name) && void 0 !== Uw ? Uw : null, jw, uw);
- ... (2 more removed lines; see GitHub link above)
+       playVideoAd(OO, DO) {
+         this.setOnEndCb(OO), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 7. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2488-L2536` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/213.js#L58-L59) · [Before (L2488-L2536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/213.js#L2488-L2536)

```diff
-       const zP = qP()("Store", {
-         StoreGift: "gift" === jP,
-         StorePortrait: nP,
-         StoreCompact: aP
-       });
-       let YP = null;
-       if ("pack" === Ew.kind) {
-         const ww = Ew.pack,
-           Pw = pP.packs.find((Pw => Pw.pack === ww)),
-           Uw = "error" === Kw.recipient.status ? Kw.recipient.error : null,
-           Fw = null !== fw && void 0 !== fw ? fw : Uw;
-         YP = (0, Iw.jsx)(Cw.b, {
-           ref: yw,
-           className: "CosmeticShopContainer",
-           children: (0, Iw.jsx)(HD.d, {
-             pack: ww,
- ... (33 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 8. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2538-L3891` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/213.js#L61-L64) · [Before (L2538-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/213.js#L2538-L3891)

```diff
-       var SP;
-       "superRank" === Ew.kind && null !== pP.superRank && (YP = (0, Iw.jsx)(Cw.b, {
-         ref: yw,
-         className: qP()(zP, "StoreDetailView"),
-         children: (0, Iw.jsx)(GD.e, {
-           state: pP.superRank.state,
-           daysLeft: pP.superRankDaysLeft,
-           wearer: HP,
-           mode: jP,
-           giftName: lP,
-           busy: dP,
-           highlight: "superRank" === Sw,
-           purchaseError: fw,
-           onBack: () => {
-             gw(JD)
-           },
- ... (1338 more removed lines; see GitHub link above)
+       renderBanner(OO) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(OO.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, OO.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: OO.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((OO => console.info(OO)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/214.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/214.js#L4-L12)

```diff
-   41992: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Zw,
-       f: () => Ww,
-       g: () => Qw,
-       k: () => sw,
-       m: () => ew,
-       q: () => nw,
-       u: () => gw
+   10215: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       CoolMathGamesSdkAdaptor: () => HO
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L14-L131` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/214.js#L8-L16) · [Before (L14-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/214.js#L14-L131)

```diff
-     var Fw = Uw(38667),
-       Dw = Uw(4349),
-       uw = Uw(4355),
-       jw = Uw(12061),
-       pw = Uw(1938),
-       ow = Uw(6620),
-       Lw = Uw(76),
-       Kw = Uw(97),
-       tw = Uw(1428);
- 
-     function ew() {
-       var ww;
-       return (0, pw.m)(Dw.h, (0, Dw.I)()), (0, tw.jsx)(tw.Fragment, {
-         children: null === (ww = (0, Dw.I)()) || void 0 === ww ? void 0 : ww.content
-       })
-     }
- ... (102 more removed lines; see GitHub link above)
+     var TO = MO(1774),
+       SO = MO(1476);
+     class HO extends TO.d {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L133-L187` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/214.js#L18-L21) · [Before (L133-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/214.js#L133-L187)

```diff
-   },
-   66674: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => jw
-     });
-     var Fw = Uw(66682),
-       Dw = Uw(1428);
-     const uw = 1.5;
- 
-     function jw(ww) {
-       let {
-         zoom: Pw,
-         zoomInLabel: Uw,
-         zoomOutLabel: jw
-       } = ww;
-       return (0, Dw.jsxs)("div", {
- ... (39 more removed lines; see GitHub link above)
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const OO = document.getElementsByClassName("ads-popup");
+         for (const DO of OO) DO instanceof HTMLElement && (DO.style.position = "fixed")
```

#### 4. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L189-L228` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/214.js#L23-L24) · [Before (L189-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/214.js#L189-L228)

```diff
-     }
-     Uw.d(Pw, {
-       b: () => Fw
-     })
-   },
-   66682: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       e: () => Dw,
-       i: () => Fw,
-       l: () => ow,
-       n: () => Kw,
-       o: () => ew,
-       s: () => tw
-     });
-     const Fw = {
-         zoom: 1,
- ... (24 more removed lines; see GitHub link above)
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L230-L244` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/214.js#L26-L27) · [Before (L230-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/214.js#L230-L244)

```diff
-     }
- 
-     function Lw(ww, Pw, Uw, Fw) {
-       const Dw = Pw * (Fw - Uw);
-       if (Dw <= 1) return .5 - Pw * (Uw + Fw) / 2;
-       const uw = jw * Math.min(1, Dw - 1);
-       return pw(ww, 1 - Pw * Fw - uw, uw - Pw * Uw)
-     }
- 
-     function Kw(ww, Pw) {
-       const Uw = pw(ww.zoom, 1, Dw);
-       return {
-         zoom: Uw,
-         x: Lw(ww.x, Uw, Pw.x0, Pw.x1),
-         y: Lw(ww.y, Uw, Pw.y0, Pw.y1)
+       static async setup() {
+         return await (0, SO.c)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, SO.c)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new HO
```

#### 6. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L246-L525` → after: `L29-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L29-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/214.js#L29-L42) · [Before (L246-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/214.js#L246-L525)

```diff
-     }
- 
-     function tw(ww, Pw, Uw, Fw) {
-       let jw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : uw;
-       const ow = pw(ww.zoom * Pw, 1, Dw),
-         Lw = ow / ww.zoom;
-       return Kw({
-         zoom: ow,
-         x: Uw - (Uw - ww.x) * Lw,
-         y: Fw - (Fw - ww.y) * Lw
-       }, jw)
-     }
- 
-     function ew(ww, Pw, Uw) {
-       let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uw;
-       return Kw({
- ... (264 more removed lines; see GitHub link above)
+       playVideoAd(OO, DO) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), OO()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
+       }
+       onGameplayStart() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/215.js#L4-L347) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/215.js#L4)

```diff
-   41992: (ww, Pw, Uw) => {
+   10218: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       AdMobSdkAdaptor: () => fO
+     });
+     var TO = MO(1774),
+       SO = MO(13),
+       HO = MO(7201),
+       IO = MO(2256),
+       uO = MO(2301),
+       kO = MO(854),
+       aO = MO(10226),
+       QO = MO(1966),
+       LO = MO(1981),
+       gO = MO(1972);
+ 
+     function zO(OO, DO, MO) {
+ ... (328 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L6-L269` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/215.js#L349-L350) · [Before (L6-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/215.js#L6-L269)

```diff
-       d: () => Zw,
-       f: () => Ww,
-       g: () => Qw,
-       k: () => sw,
-       m: () => ew,
-       q: () => nw,
-       u: () => gw
-     });
-     var Fw = Uw(38667),
-       Dw = Uw(4349),
-       uw = Uw(4355),
-       jw = Uw(12061),
-       pw = Uw(1938),
-       ow = Uw(6620),
-       Lw = Uw(76),
-       Kw = Uw(97),
- ... (248 more removed lines; see GitHub link above)
+       c: () => HO,
+       e: () => SO
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L415-L430` → after: `L355-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L355-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/215.js#L355-L359) · [Before (L415-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/215.js#L415-L430)

```diff
-       let Pw = Fw.get(ww);
-       return Pw || (Pw = {
-         hidden: ww.hidden,
-         x: NaN,
-         y: NaN
-       }, Fw.set(ww, Pw)), Pw
-     }
- 
-     function uw(ww, Pw) {
-       const Uw = Dw(ww);
-       Uw.hidden !== Pw && (Uw.hidden = Pw, ww.hidden = Pw)
-     }
- 
-     function jw(ww, Pw, Uw) {
-       const Fw = Dw(ww);
-       Fw.x === Pw && Fw.y === Uw || (Fw.x = Pw, Fw.y = Uw, ww.style.translate = `${Pw}vw ${Uw}vh`)
+       TO = OO
+     }
+ 
+     function HO(OO) {
+       return null !== TO && TO(OO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/216.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/216.js#L4-L12)

```diff
-   41992: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Zw,
-       f: () => Ww,
-       g: () => Qw,
-       k: () => sw,
-       m: () => ew,
-       q: () => nw,
-       u: () => gw
+   10241: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       AdsenseForGamesSdkAdaptor: () => HO
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L14-L90` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/216.js#L8-L48) · [Before (L14-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/216.js#L14-L90)

```diff
-     var Fw = Uw(38667),
-       Dw = Uw(4349),
-       uw = Uw(4355),
-       jw = Uw(12061),
-       pw = Uw(1938),
-       ow = Uw(6620),
-       Lw = Uw(76),
-       Kw = Uw(97),
-       tw = Uw(1428);
- 
-     function ew() {
-       var ww;
-       return (0, pw.m)(Dw.h, (0, Dw.I)()), (0, tw.jsx)(tw.Fragment, {
-         children: null === (ww = (0, Dw.I)()) || void 0 === ww ? void 0 : ww.content
-       })
-     }
- ... (61 more removed lines; see GitHub link above)
+     var TO = MO(1774),
+       SO = MO(1476);
+     class HO extends TO.d {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(OO) {
+           window.adsbygoogle.push(OO)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, SO.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/217.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/217.js#L4-L12)

```diff
-   41992: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Zw,
-       f: () => Ww,
-       g: () => Qw,
-       k: () => sw,
-       m: () => ew,
-       q: () => nw,
-       u: () => gw
+   10244: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       AditudeSdkAdaptor: () => IO
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L14-L38` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/217.js#L8-L41) · [Before (L14-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/217.js#L14-L38)

```diff
-     var Fw = Uw(38667),
-       Dw = Uw(4349),
-       uw = Uw(4355),
-       jw = Uw(12061),
-       pw = Uw(1938),
-       ow = Uw(6620),
-       Lw = Uw(76),
-       Kw = Uw(97),
-       tw = Uw(1428);
- 
-     function ew() {
-       var ww;
-       return (0, pw.m)(Dw.h, (0, Dw.I)()), (0, tw.jsx)(tw.Fragment, {
-         children: null === (ww = (0, Dw.I)()) || void 0 === ww ? void 0 : ww.content
-       })
-     }
- ... (9 more removed lines; see GitHub link above)
+     var TO = MO(1774),
+       SO = MO(1476);
+     const HO = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class IO extends TO.d {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, SO.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new IO
+       }
+       playVideoAd(OO, DO) {
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L40-L133` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/217.js#L43-L48) · [Before (L40-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/217.js#L40-L133)

```diff
-         Uw || (null === ow || void 0 === ow || null === (ww = ow.onClose) || void 0 === ww || ww.call(ow), (0, uw.n)())
-       }), [Uw, ow]), (0, Lw.useEffect)((() => Uw ? (0, jw.h)(uw.v, uw.f) : void 0), [Uw]), (0, tw.jsx)(Fw.d, {
-         showing: Uw,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === ow || void 0 === ow ? void 0 : ow.content
-       })
-     }
-     const hw = new Map;
- 
-     function Ew(ww) {
-       let Pw = hw.get(ww);
-       return Pw || (Pw = new ow.c, hw.set(ww, Pw)), Pw
-     }
- 
-     function Zw(ww) {
-       let {
- ... (78 more removed lines; see GitHub link above)
+         let SO = !1;
+         const IO = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", SO = !0
+           },
+           uO = (OO, DO) => {
+             console.error(`AD: Error while playing Aditude video ad: ${OO}:`, DO), IO(), MO()
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L135-L309` → after: `L50-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L50-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/217.js#L50-L78) · [Before (L135-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/217.js#L135-L309)

```diff
-         Fw();
-         const Dw = new ResizeObserver(Fw);
-         return Dw.observe(ww), Pw && Dw.observe(Pw), Uw && Dw.observe(Uw), () => {
-           Dw.disconnect()
-         }
-       }), [ww, Pw]), Uw
-     }
-     const Qw = `.InGameUi .${Lw}`,
-       hw = [Qw, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       Ew = `.InGameUi .${Kw}`,
-       Zw = `${Ew} .${pw.e}`,
-       gw = "cornerPushed",
-       Ww = 1e3;
- 
-     function nw(ww, Pw, Uw) {
-       for (const Fw of Uw) Pw.includes(Fw) || ww.observe(Fw);
- ... (159 more removed lines; see GitHub link above)
+         if (console.log(`AD: Requesting Aditude ${OO} ad`), void 0 === (null === (TO = window.tude) || void 0 === TO ? void 0 : TO.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${OO} ad playing`), void uO("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: HO[OO],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((MO => {
+               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), MO.on("playerClose", ((MO, TO) => {
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${OO} ad`), IO(), DO()
+               })).on("adPrefetchError", ((OO, DO) => {
+                 console.log("AD: Inside Aditude player.on adPrefetchError"), uO("Prefetch error", DO)
+               })).on("adError", ((OO, DO) => {
+                 console.log("AD: Inside Aditude player.on adError"), uO("Generic error", DO)
+               }));
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4-L57` → after: `L5-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/218.js#L5-L2997) · [Before (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/218.js#L4-L57)

```diff
-   12130: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => jw
-     });
-     var Fw = Uw(12138),
-       Dw = Uw(797),
-       uw = Uw(868);
- 
-     function jw(ww) {
-       var Pw, Uw;
-       if ((0, Dw.C)(ww)) return !0;
-       const jw = null !== (Pw = null === (Uw = uw.siteUsedData[uw.siteUsed]) || void 0 === Uw ? void 0 : Uw.adConfig.showRewardedAds) && void 0 !== Pw && Pw;
-       for (const Dw in ww) {
-         const Pw = ww[Dw];
-         if (null !== Pw && void 0 !== Pw && Pw.items)
-           for (const ww in Pw.items)
- ... (38 more removed lines; see GitHub link above)
+   10265: (OO, DO, MO) => {
+     var TO = MO(10270);
+     DO.c = {
+       prefix: TO.prefix,
+       iconName: TO.iconName,
+       icon: [TO.width, TO.height, TO.aliases, TO.unicode, TO.svgPathData]
+     }, DO.e = DO.c, TO.prefix, TO.iconName, TO.width, TO.height, TO.aliases, TO.unicode, TO.svgPathData, TO.aliases
+   },
+   10279: (OO, DO) => {
+     var MO = "alarm-clock",
+       TO = [9200],
+       SO = "f34e",
+       HO = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     DO.b = {
+       prefix: "fas",
+       iconName: MO,
+ ... (2977 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L59-L63` → after: `L2999-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L2999-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/218.js#L2999-L3008) · [Before (L59-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/218.js#L59-L63)

```diff
-       c: () => uw,
-       d: () => Dw,
-       e: () => jw,
-       i: () => Fw
-     })
+       b: () => SO,
+       f: () => HO
+     });
+     var TO = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       SO = TO,
+       HO = TO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4-L33` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L4-L13) · [Before (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L4-L33)

```diff
-   45667: (ww, Pw, Uw) => {
-     function Fw(ww) {
-       return void 0 === ww ? void 0 : [ww[0], ww[1], ww[2]]
-     }
- 
-     function Dw(ww) {
-       const Pw = ww.particles;
-       return {
-         opts: {
-           texture: Pw.texture,
-           capacity: Pw.capacity,
-           minLifeTime: Pw.minLifeTime,
-           maxLifeTime: Pw.maxLifeTime,
-           minSize: Pw.minSize,
-           maxSize: Pw.maxSize,
-           minEmitPower: Pw.minEmitPower,
- ... (14 more removed lines; see GitHub link above)
+   11930: (OO, DO) => {
+     var MO = "youtube",
+       TO = [61802],
+       SO = "f167",
+       HO = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     DO.c = {
+       prefix: "fab",
+       iconName: MO,
+       icon: [576, 512, TO, SO, HO]
+     }, DO.e = DO.c
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L35-L270` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L15-L24) · [Before (L35-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L35-L270)

```diff
-   45664: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => ow,
-       g: () => Kw,
-       k: () => Lw,
-       m: () => ew
-     });
-     var Fw = Uw(166),
-       Dw = Uw(3313),
-       uw = Uw(4918);
-     const jw = {
-         hat: {
-           hat_0_0: 132,
-           hat_0_1: 132,
-           hat_0_2: 132,
-           hat_0_3: 132,
- ... (220 more removed lines; see GitHub link above)
+   41275: (OO, DO) => {
+     var MO = "anchor",
+       TO = [9875],
+       SO = "f13d",
+       HO = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     DO.d = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [576, 512, TO, SO, HO]
+     }, DO.e = DO.d
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L272-L275` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L26-L28) · [Before (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L272-L275)

```diff
-   44076: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       d: () => Dw,
-       g: () => jw
+   10445: (OO, DO) => {
+     Object.defineProperty(DO, "__esModule", {
+       value: !0
```

#### 4. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L277-L283` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L30-L38) · [Before (L277-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L277-L283)

```diff
-     var Fw = Uw(7818);
-     const Dw = "particle-",
-       uw = new Set(Fw.e);
- 
-     function jw(ww) {
-       return uw.has(ww)
-     }
+     var MO = "bolt",
+       TO = [9889, "zap"],
+       SO = "f0e7",
+       HO = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     DO.definition = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [448, 512, TO, SO, HO]
+     }, DO.faBolt = DO.definition, DO.prefix = "fas", DO.iconName = MO, DO.width = 448, DO.height = 512, DO.ligatures = TO, DO.unicode = SO, DO.svgPathData = HO, DO.aliases = TO
```

#### 5. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L285-L301` → after: `L40-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L40-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L40-L126) · [Before (L285-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L285-L301)

```diff
-   12218: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => jw,
-       e: () => ow,
-       f: () => pw
-     });
-     Uw(25);
-     var Fw = Uw(2621),
-       Dw = Uw(1885),
-       uw = Uw(1869);
-     const jw = ww => {
-         var Pw, Uw;
-         return (0, uw.j)() && null !== (Pw = null === (Uw = (0, Dw.h)()) || void 0 === Uw ? void 0 : Uw.getGlyphForNoaAction(ww)) && void 0 !== Pw ? Pw : null
-       },
-       pw = "controllerGlyph:",
-       ow = ww => ww.startsWith(pw);
- ... (1 more removed lines; see GitHub link above)
+   10535: (OO, DO) => {
+     var MO = "circle",
+       TO = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       SO = "f111",
+       HO = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     DO.b = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [512, 512, TO, SO, HO]
+     }, DO.f = DO.b
+   },
+   41281: (OO, DO) => {
+     var MO = "cloud",
+       TO = [9729],
+       SO = "f0c2",
+       HO = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L303-L305` → after: `L128-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L128-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L128-L141) · [Before (L303-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L303-L305)

```diff
-   45661: (ww, Pw, Uw) => {
-     Uw.r(Pw), Uw.d(Pw, {
-       openCharacterPreview: () => fP
+   11342: (OO, DO) => {
+     var MO = "person-military-pointing",
+       TO = [],
+       SO = "e54a",
+       HO = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+     DO.e = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [512, 512, TO, SO, HO]
+     }, DO.g = DO.e
+   },
+   10270: (OO, DO) => {
+     Object.defineProperty(DO, "__esModule", {
+       value: !0
```

#### 7. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L307-L775` → after: `L143-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L143-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L143-L194) · [Before (L307-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L307-L775)

```diff
-     var Fw = Uw(44733),
-       Dw = Uw(3381),
-       uw = Uw(769),
-       jw = Uw(41699),
-       pw = Uw(3322),
-       ow = Uw(41705),
-       Lw = Uw(42901),
-       Kw = Uw(43190),
-       tw = Uw(44686),
-       ew = Uw(43508),
-       Qw = Uw(43383),
-       hw = Uw(43503),
-       Ew = Uw(43395),
-       Zw = Uw(45619),
-       gw = Uw(44698),
-       Ww = Uw(45577),
- ... (453 more removed lines; see GitHub link above)
+     var MO = "plus",
+       TO = [10133, 61543, "add"],
+       SO = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     DO.definition = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [448, 512, TO, "2b", SO]
+     }, DO.faPlus = DO.definition, DO.prefix = "fas", DO.iconName = MO, DO.width = 448, DO.height = 512, DO.ligatures = TO, DO.unicode = "2b", DO.svgPathData = SO, DO.aliases = TO
+   },
+   11524: (OO, DO) => {
+     var MO = "snowflake",
+       TO = [10052, 10054],
+       SO = "f2dc",
+       HO = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     DO.b = {
+       prefix: "fas",
+ ... (36 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L777-L790` → after: `L196-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L196-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L196-L205) · [Before (L777-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L777-L790)

```diff
-   41179: (ww, Pw, Uw) => {
-     function Fw(ww, Pw, Uw) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ww, Pw).getContext("2d", Uw);
-       const Fw = document.createElement("canvas");
-       return Fw.width = ww, Fw.height = Pw, Fw.getContext("2d", Uw)
-     }
- 
-     function Dw(ww, Pw) {
-       return ww.getContext("2d", Pw)
-     }
-     Uw.d(Pw, {
-       b: () => Dw,
-       c: () => Fw
-     })
+   11550: (OO, DO) => {
+     var MO = "star",
+       TO = [11088, 61446],
+       SO = "f005",
+       HO = "M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 1 … [truncated]
+     DO.e = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [576, 512, TO, SO, HO]
+     }, DO.h = DO.e
```

#### 9. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L792-L813` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L207-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L207-L215) · [Before (L792-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L792-L813)

```diff
-   45673: (ww, Pw, Uw) => {
-     function Fw(ww, Pw, Uw) {
-       return new Promise((Fw => {
-         const Dw = setTimeout((() => {
-             uw(), Fw(null)
-           }), Uw),
-           uw = Pw((() => {
-             clearTimeout(Dw);
-             const Pw = ww();
-             Fw(null === Pw ? null : function(ww) {
-               if (0 === ww.width || 0 === ww.height) return null;
-               const Pw = document.createElement("canvas");
-               Pw.width = ww.width, Pw.height = ww.height;
-               const Uw = Pw.getContext("2d");
-               return Uw ? (Uw.drawImage(ww, 0, 0), Pw) : null
-             }(Pw))
- ... (6 more removed lines; see GitHub link above)
+   41309: (OO, DO) => {
+     var MO = [9728],
+       TO = "f185",
+       SO = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     DO.b = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, MO, TO, SO]
+     }, DO.e = DO.b
```

#### 10. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L815-L818` → after: `L217-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L217-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L217-L252) · [Before (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L815-L818)

```diff
-   41146: (ww, Pw, Uw) => {
-     Uw.d(Pw, {
-       c: () => Fw,
-       e: () => uw
+   41311: (OO, DO) => {
+     var MO = "triangle",
+       TO = [9650],
+       SO = "f2ec",
+       HO = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     DO.e = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [512, 512, TO, SO, HO]
+     }, DO.i = DO.e
+   },
+   11640: (OO, DO) => {
+     var MO = "trophy",
+       TO = [127942],
+       SO = "f091",
+       HO = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
+ ... (20 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L820-L827` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L254-L273) · [Before (L820-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L820-L827)

```diff
-     const Fw = 4e5,
-       Dw = 2;
- 
-     function uw(ww, Pw, Uw) {
-       let [uw, jw] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ww, Pw], pw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Fw, ow = Math.min(Number.isFinite(Uw) && Uw > 0 ? Uw : 1, Dw);
-       const Lw = Math.max(0, uw, ww) * Math.max(0, jw, Pw) * ow * ow;
-       return Lw > pw && (ow *= Math.sqrt(pw / Lw)), [Math.max(1, Math.floor(Math.max(0, ww) * ow)), Math.max(1, Math.floor(Math.max(0, Pw) * ow))]
-     }
+     var MO = "wifi",
+       TO = ["wifi-3", "wifi-strong"],
+       SO = "f1eb",
+       HO = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     DO.definition = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [576, 512, TO, SO, HO]
+     }, DO.faWifi = DO.definition, DO.prefix = "fas", DO.iconName = MO, DO.width = 576, DO.height = 512, DO.ligatures = TO, DO.unicode = SO, DO.svgPathData = HO, DO.aliases = TO
+   },
+   11797: (OO, DO) => {
+     var MO = "wrench",
+       TO = [128295],
+       SO = "f0ad",
+       HO = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     DO.c = {
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L829-L859` → after: `L275-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L275-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/219.js#L275-L281) · [Before (L829-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/219.js#L829-L859)

```diff
-   45682: (ww, Pw, Uw) => {
-     var Fw = {
-       "./cape_cow_cream.png": 31353,
-       "./cape_cow_normal.png": 31361,
-       "./cape_creator_level1.png": 31364,
-       "./cape_creator_level2.png": 31368,
-       "./cape_creator_level3.png": 31371,
-       "./cape_gift.png": 31380,
-       "./cape_none.png": 31382,
-       "./cape_pig.png": 31390,
-       "./cape_sheep.png": 31396,
-       "./cape_super.png": 31401,
-       "./cape_super_inverted.png": 31405,
-       "./cape_youtuber.png": 31412
-     };
- 
- ... (15 more removed lines; see GitHub link above)
+   11814: (OO, DO, MO) => {
+     var TO = MO(10445);
+     DO.e = {
+       prefix: TO.prefix,
+       iconName: TO.iconName,
+       icon: [TO.width, TO.height, TO.aliases, TO.unicode, TO.svgPathData]
+     }, DO.g = DO.e, TO.prefix, TO.iconName, TO.width, TO.height, TO.aliases, TO.unicode, TO.svgPathData, TO.aliases
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/220.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/220.js#L4)

```diff
-   44838: (ww, Pw, Uw) => {
+   12639: (OO, DO, MO) => {
```
