# Changed — Bundle Modifications Report (Part 004 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `4 / 83` (**232** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/108.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/108.js` (436 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d)

#### 206. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13074-L13133` → after: `L4441-L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4441-L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4441-L4495) · [Before (L13074-L13133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L13074-L13133)

```diff
-       });
-       (0, pV.useEffect)((() => {
-         const VV = tV.current;
-         return () => {
-           GX.delete(VV), VV.ids.clear()
-         }
-       }), []);
-       const fV = VV => {
-         const XV = tV.current;
-         for (const PV of Array.from(VV.changedTouches)) XV.ids.delete(PV.identifier);
-         0 === XV.ids.size && GX.delete(XV)
-       };
-       return {
-         onTouchStart: VV => {
-           const XV = tV.current;
-           XV.element = VV.currentTarget;
- ... (44 more removed lines; see GitHub link above)
+ 
+         function BR(UU) {
+           var oU, yU;
+           let {
+             events: RU,
+             picks: DU,
+             onPicksChange: VU,
+             keepMissingPick: kU,
+             addLabel: MU,
+             canAdd: ZU = () => !0,
+             JG: nU,
+             addAllLabel: TU,
+             onAddAll: hU,
+             lockedTo: PU = null
+           } = UU;
+           const {
+ ... (39 more added lines; see GitHub link above)
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13135-L13136` → after: `L4497-L4498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4497-L4498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4497-L4498) · [Before (L13135-L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L13135-L13136)

```diff
-             children: [jV, void 0 !== SV && (0, ZV.jsx)("span", {
-               className: "TouchKeyLabel",
+             children: (0, QU.jsx)("div", {
+               className: "StudioEventPickerDropdown",
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13390-L13458` → after: `L4502-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4502-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4502-L4552) · [Before (L13390-L13458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L13390-L13458)

```diff
-           let pV = () => {};
-           if (null === LV.gameBridge.untilState("hotbar")) {
-             const VV = LV.gameBridge.latest("hotbar").selectedSlot;
-             pV = LV.gameBridge.subscribe("hotbar", (XV => {
-               XV.selectedSlot !== VV && jV()
-             }))
-           }
-           const {
-             isTrusted: fV
-           } = XV;
-           SV.current = {
-             pointerId: PV,
-             ring: wX(IV.current),
-             stopWatching: () => {
-               window.removeEventListener("pointerdown", tV, {
-                 capture: !0
- ... (53 more removed lines; see GitHub link above)
+           return (0, QU.jsxs)(io, {
+             children: [NU((0, QU.jsx)(iU.c, {
+               options: sU,
+               value: rU,
+               disabled: null !== PU,
+               onChange: UU => {
+                 VU(kU ? {
+                   gameCategory: UU.value,
+                   eventType: null,
+                   eventValue: null
+                 } : {
+                   ...eU,
+                   gameCategory: UU.value
+                 })
+               }
+             })), xU(OU, eU.eventType, lU) && NU((0, QU.jsx)(iU.c, {
+ ... (35 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13515-L13894` → after: `L4555-L4560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4555-L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4555-L4560) · [Before (L13515-L13894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L13515-L13894)

```diff
-       }
-       releaseMissing(VV) {
-         for (const XV of [...this.followed.keys()])(0, IP.f)(VV, XV) || this.release(XV)
-       }
-       releaseAll() {
-         for (const VV of [...this.followed.keys()]) this.release(VV)
-       }
-       release(VV) {
-         const XV = this.followed.get(VV);
-         if (!XV) return;
-         this.followed.delete(VV);
-         for (const pV of this.followed.values())
-           if (pV.key === XV.key) return;
-         (0, UX.h)(XV.hit, !1);
-         const {
-           key: PV
- ... (364 more removed lines; see GitHub link above)
+ 
+         function jR(UU) {
+           return {
+             game_category_id: UU.gameCategory,
+             event_type: UU.eventType,
+             event_value: UU.eventValue
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13897-L13939` → after: `L4563-L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4563-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4563-L4564) · [Before (L13897-L13939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L13897-L13939)

```diff
-         PV ||= IV.includes("+")
-       }
-       return XV
-     }
- 
-     function Vt(VV) {
-       return "string" === typeof VV ? "" : {
-         ...VV,
-         str: ""
-       }
-     }
- 
-     function Xt(VV, XV) {
-       const PV = mP(VV),
-         tV = mP(XV);
-       if (null === PV || null === tV || VV.length !== XV.length || PV.part !== tV.part || PV.before !== tV.before) return null;
- ... (27 more removed lines; see GitHub link above)
+         const SR = .01,
+           dR = .1;
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L13941-L14021` → after: `L4566-L4570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4566-L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4566-L4570) · [Before (L13941-L14021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L13941-L14021)

```diff
-       function cV(PV, tV, pV, fV, IV) {
-         if (IV && Pt(PV)) {
-           const XV = VV.current.filter((VV => VV.isMessage && Pt(VV.content)));
-           XV.length >= 6 && (clearTimeout(XV[0].removeTimeout), SV(XV[0].id))
-         }
-         const gV = (0, MP.f)(),
-           jV = setTimeout((() => {
-             SV(gV), XV()
-           }), fV);
-         LV.gameBridge.send("recordFlyingMiddleText", {
-           content: PV,
-           NV: tV,
-           angle: pV,
-           RV: fV
-         }), VV.current.push({
-           id: gV,
- ... (65 more removed lines; see GitHub link above)
+         function uR(UU) {
+           return Math.min(1, UU).toLocaleString(void 0, {
+             style: "percent",
+             maximumFractionDigits: 0
+           })
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14023-L14043` → after: `L4572-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4572-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4572-L4585) · [Before (L14023-L14043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L14023-L14043)

```diff
-         for (; fV.current.length > 4;) jV()
-       })), (0, gV.f)("forceFlyingMiddleMessage", (VV => {
-         let {
-           content: XV,
-           NV: PV,
-           angle: tV,
-           RV: pV
-         } = VV;
-         cV(XV, PV, tV, pV, !0)
-       })), (0, pV.useEffect)((() => () => {
-         clearInterval(IV.current), IV.current = null;
-         for (const XV of VV.current) clearTimeout(XV.removeTimeout)
-       }), []), (0, AP.d)(VV.current.some((VV => VV.isMessage))), (0, ZV.jsx)("div", {
-         className: "FlyingMiddleTextWrapper",
-         children: VV.current.map((VV => {
-           const {
- ... (5 more removed lines; see GitHub link above)
+ 
+         function XR(UU) {
+           let {
+             gameName: oU,
+             gameAnalyticsId: yU,
+             enabled: RU,
+             playerTotalsState: DU,
+             includesPlayersFromBeforeTracking: VU,
+             setIncludesPlayersFromBeforeTracking: kU,
+             shape: ZU,
+             setShape: nU,
+             picks: TU,
+             onPicksChange: hU,
+             openedEvent: PU = null
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14045-L14049` → after: `L4587-L4651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4587-L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4587-L4651) · [Before (L14045-L14049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L14045-L14049)

```diff
-           return VV.pos || (VV.pos = function(VV, XV) {
-             const PV = 50 / (VV ** .7 * .35);
-             return {
-               x: PV * Math.sin(XV),
-               y: -PV * Math.cos(XV)
+           const {
+             t: CU
+           } = (0, pU.J)(), {
+             userContext: wU
+           } = (0, mU.c)(), KU = function(UU) {
+             let {
+               gameAnalyticsId: oU,
+               shape: yU,
+               includesPlayersFromBeforeTracking: RU,
+               enabled: DU
+             } = UU;
+             const {
+               userContext: VU
+             } = (0, mU.c)(), kU = (0, qU.useMemo)((() => QR(oU, yU, RU)), [oU, yU, RU]), [MU, ZU] = (0, qU.useState)(new Map), [nU, TU] = (0, qU.useState)(null), hU = (0, qU.useRef)(new Set), [PU, pU] = (0, qU.useState)(0), CU = (0, qU.useRef)(kU), wU = (0, qU.useRef)(null);
+             (0, qU.useEffect)((() => {
+               if (CU.current = kU, ZU((UU => HR(kU, UU))), !DU || nU === kU) return;
+ ... (49 more added lines; see GitHub link above)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14051-L14062` → after: `L4653-L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4653-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4653-L4665) · [Before (L14051-L14062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L14051-L14062)

```diff
-           }(tV, fV)), (0, ZV.jsx)(pt, {
-             className: "FlyingMiddleText",
-             classNames: "FlyingMiddleText",
-             timeout: pV,
-             enterActiveStyle: {
-               transform: `translate(${VV.pos.x}vw, ${VV.pos.y}vh)`,
-               transition: `transform ${pV}ms ease-out`
-             },
-             children: (0, ZV.jsx)("div", {
-               children: (0, ZV.jsx)(jV.b, {
-                 text: PV
-               })
+           }({
+             gameAnalyticsId: yU,
+             shape: ZU,
+             includesPlayersFromBeforeTracking: VU,
+             enabled: RU
+           }), [lU, sU] = (0, qU.useState)({
+             status: "idle"
+           }), rU = (0, qU.useRef)(ZU);
+           rU.current = ZU;
+           const aU = (0, qU.useRef)(yU);
+           aU.current = yU, (0, qU.useEffect)((() => {
+             sU({
+               status: "idle"
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14064-L14203` → after: `L4667-L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4667-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4667-L4693) · [Before (L14064-L14203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L14064-L14203)

```diff
-           }, XV)
-         }))
-       })
-     }));
- 
-     function pt(VV) {
-       let {
-         children: XV,
-         className: PV,
-         classNames: tV,
-         timeout: fV,
-         enterActiveStyle: IV
-       } = VV;
-       const [SV, gV] = (0, pV.useState)(!1), [jV, cV] = (0, pV.useState)(!1), bV = (0, pV.useRef)(null);
-       return (0, pV.useEffect)((() => {
-         gV(!0)
- ... (124 more removed lines; see GitHub link above)
+           }), [yU]);
+           const OU = ZU.nodes[0],
+             JU = void 0 === OU ? null : {
+               gameCategory: OU.game_category_id,
+               eventType: OU.event_type,
+               hoverInfo: CU("studioEventFlow:lockedInfo")
+             },
+             GU = null !== JU && ZU.nodes.some((UU => UU.game_category_id !== JU.gameCategory || UU.event_type !== JU.eventType)),
+             YU = ZU.nodes.some((UU => UU.game_category_id === Dq)),
+             AU = BR({
+               events: (0, qU.useMemo)((() => "loaded" !== DU.status ? null : Object.fromEntries(Object.entries(DU.data).filter((UU => {
+                 let [oU] = UU;
+                 return oU !== Dq && oU !== Xy
+               })))), [DU]),
+               picks: TU,
+               onPicksChange: hU,
+ ... (11 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14205-L14519` → after: `L4695-L4767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4695-L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4695-L4767) · [Before (L14205-L14519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L14205-L14519)

```diff
-             children: [(0, ZV.jsx)(rt.h, {
-               reward: (0, Kt.h)(XV, {
-                 tier: VV,
-                 track: PV
-               }),
-               tileState: pV(VV),
-               track: PV,
-               size: "small",
-               ownedSuperGems: (0, dt.i)(XV, {
-                 tier: VV,
-                 track: PV
-               }, SV)
-             }), (0, ZV.jsx)(Wt.d, {
-               tier: VV,
-               state: VV === cV ? "earning" : VV <= gV ? "reached" : "locked",
-               progress: nV,
- ... (299 more removed lines; see GitHub link above)
+             HU = KR(ZU).length,
+             bU = ZU.nodes.length >= Vq,
+             xU = (0, QU.jsxs)(QU.Fragment, {
+               children: [AU, (0, QU.jsxs)(io, {
+                 children: [bU && (0, QU.jsx)("div", {
+                   className: "SmallTextLight",
+                   children: CU("studioEventFlow:full", {
+                     maxNodes: Vq
+                   })
+                 }), "done" === lU.status && lU.shape === ZU && (0, QU.jsx)("div", {
+                   className: "SmallTextLight",
+                   children: lU.message
+                 }), (0, QU.jsx)(FU.S, {
+                   disabled: ZU.nodes.length < 2 || "connecting" === lU.status,
+                   onClick: () => {
+                     const UU = ZU,
+ ... (57 more added lines; see GitHub link above)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14521-L14621` → after: `L4769-L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4769-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4769-L4875) · [Before (L14521-L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L14521-L14621)

```diff
-                       showing: cX,
-                       horizontalAlign: "start",
-                       extraContrastBackgroundBox: "left",
-                       noFillShowBloxdAdProbability: 0
-                     })
-                   }), (0, ZV.jsx)("div", {
-                     className: "RespawnMainContent",
-                     children: (0, ZV.jsxs)("div", {
-                       className: IV()("RespawnMainContentInner", {
-                         RespawnMainContentInnerPad: jV
-                       }),
-                       children: [uV.current && (null === CV || void 0 === CV ? void 0 : CV({
-                         secondsLeft: aV.current,
-                         totalSeconds: zV.current,
-                         alive: iV.current,
-                         showing: cV,
- ... (85 more removed lines; see GitHub link above)
+                       confirmText: "studioEventFlow:remove",
+                       destructive: !0,
+                       cancelText: "general:cancel"
+                     }).getResult().then((UU => {
+                       !0 === UU && aU.current === yU && nU(FR)
+                     })).catch((UU => {
+                       console.error("Failed to ask before removing the event flow's disconnected events", UU)
+                     }))
+                   },
+                   children: CU("studioEventFlow:removeDisconnected")
+                 }), (0, QU.jsx)(FU.S, {
+                   disabled: 0 === ZU.nodes.length,
+                   onClick: () => {
+                     hq.NotificationProvider.showPromptPopup({
+                       title: "studioEventFlow:clearEventsConfirm",
+                       subtitle: "studioEventFlow:clearEventsConfirmDetail",
+ ... (91 more added lines; see GitHub link above)
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14623-L14627` → after: `L4877-L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4877-L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4877-L4901) · [Before (L14623-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L14623-L14627)

```diff
-                     showing: cX,
-                     verticalAlign: "end",
-                     extraContrastBackgroundBox: "bottom",
-                     noFillShowBloxdAdProbability: 1
-                   })
+                     disabled: !1
+                   }), CU("Include players who joined before playtime tracking")]
+                 }), (0, QU.jsx)(IU.e, {
+                   hoverInfo: CU("studioEventFlow:includesPlayersFromBeforeTrackingInfo"),
+                   placement: "top"
+                 })]
+               }), GU && (0, QU.jsxs)("div", {
+                 className: "SmallTextLight",
+                 children: [(0, QU.jsx)(eU.c, {
+                   name: "triangle-exclamation"
+                 }), " ", CU("studioEventFlow:mixedEvents")]
+               }), YU && (0, QU.jsxs)("div", {
+                 className: "SmallTextLight",
+                 children: [(0, QU.jsx)(eU.c, {
+                   name: "triangle-exclamation"
+                 }), " ", CU("studioEventFlow:allGameCategoriesEvents")]
+ ... (9 more added lines; see GitHub link above)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14630-L14721` → after: `L4904-L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4904-L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4904-L4919) · [Before (L14630-L14721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L14630-L14721)

```diff
-             })
-           })
-         });
-         var nX
-       }));
-     var Rt = PV(4067),
-       Mt = PV(39536),
-       At = PV(39544),
-       yt = PV(3633),
-       xt = PV(39549),
-       Ht = PV(5895);
- 
-     function mt(VV) {
-       let {
-         view: XV
-       } = VV;
- ... (76 more removed lines; see GitHub link above)
+             }),
+             editFilters: xU,
+             emptyMessage: CU("Turn on editing to add events to the flow."),
+             emptyEditingMessage: void 0 === AU && "loaded" === DU.status ? CU("studioEventFlow:noEvents") : CU("Add events to the flow"),
+             onExport: () => {
+               const UU = JSON.stringify(ZU, null, "\t");
+               (0, no.downloadBlob)(new Blob([UU], {
+                 type: "application/json"
+               }), `${oU} event flow.json`)
+             },
+             csvExport: {
+               fileNameParts: [oU, CU("Event Flow")],
+               getTable: () => function(UU, oU) {
+                 const yU = xR(UU);
+                 return [
+                   ["starteventid", "endeventid", "time", "fraction_completed"], ...NR(UU, oU).map((UU => {
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14723-L14773` → after: `L4921-L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4921-L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4921-L4962) · [Before (L14723-L14773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L14723-L14773)

```diff
-                     return (0, ZV.jsx)("td", {
-                       className: IV()({
-                         IsLocal: XV.isLocal
-                       }),
-                       children: (null !== (PV = XV.stats[VV.key]) && void 0 !== PV ? PV : 0).toLocaleString()
-                     }, XV.index)
-                   }))]
-                 }, VV.key)))]
-               }, VV.key)
-             }))
-           })]
-         })
-       })
-     }
-     var Vp = PV(39555),
-       Xp = PV(36620);
- ... (35 more removed lines; see GitHub link above)
+                     let {
+                       edge: qU,
+                       fromCounts: RU,
+                       edgeCounts: DU
+                     } = UU;
+                     const VU = null === DU || null === RU || RU.playerCount <= 0 ? null : Math.min(1, DU.playerCount / RU.playerCount);
+                     return [yU(qU.from), yU(qU.to), null !== (oU = null === DU || void 0 === DU ? void 0 : DU.medianDeltaMs) && void 0 !== oU ? oU : null, VU]
+                   }))
+                 ]
+               }(ZU, KU.shown),
+               disabled: 0 === ZU.edges.length
+             },
+             onImport: UU => {
+               const oU = lR(UU, CU);
+               return null !== oU.shape && nU(oU.shape), oU.error
+             },
+ ... (26 more added lines; see GitHub link above)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L14919-L15024` → after: `L4965-L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4965-L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4965-L4968) · [Before (L14919-L15024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L14919-L15024)

```diff
-         });
-         if (pV.length < 2) return null
-       }
-       return null !== tV && pV.length > 2 && (0, Mt.h)(XV.gc) ? (0, ZV.jsxs)("span", {
-         children: [PV("postMatch:yourPlace", {
-           place: String((0, Mt.k)(tV)),
-           count: String(pV.length)
-         }), !tV.won && void 0 !== fV && ` \xb7 ${PV("postMatch:playerWins",{name:fV.name})}`]
-       }) : void 0 !== fV ? (0, ZV.jsx)("span", {
-         children: PV("postMatch:playerWins", {
-           name: fV.name
-         })
-       }) : null
-     }
- 
-     function jp(VV) {
- ... (90 more removed lines; see GitHub link above)
+         }
+         const ER = 30;
+         const WR = 100,
+           cR = .05;
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15026-L15036` → after: `L4970-L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4970-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4970-L4979) · [Before (L15026-L15036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15026-L15036)

```diff
-         function PV(PV) {
-           var tV;
-           let {
-             HV: pV,
-             screenPos: fV
-           } = PV;
-           const IV = VV.current;
-           null === (tV = XV.current) || void 0 === tV || tV.cancel(), IV.classList.remove("HitmarkerCrit"), fV ? (IV.style.left = `${fV.x}%`, IV.style.top = `${fV.y}%`) : (IV.style.left = "50%", IV.style.top = "50%"), IV.style.rotate = 16 * (Math.random() - .5) + "deg", pV && IV. … [truncated]
-           const SV = IV.animate(pV ? kp : bp, pV ? Tp : Lp);
-           XV.current = SV, SV.onfinish = () => {
-             IV.classList.remove("HitmarkerCrit")
+         function iR(UU, oU) {
+           const yU = UU.percentiles[oU.indexOf(.05)],
+             qU = UU.percentiles[oU.indexOf(.95)],
+             RU = WR * (DU = yU, VU = qU, Math.max(VU - DU, cR * Math.max(Math.abs(DU), Math.abs(VU)), 1));
+           var DU, VU;
+           return {
+             p5: yU,
+             p95: qU,
+             below: yU - RU,
+             above: qU + RU
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15039-L15044` → after: `L4982-L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4982-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4982-L4993) · [Before (L15039-L15044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15039-L15044)

```diff
-         return (0, gV.f)("localGunHitmarker", (VV => {
-           let {
-             HV: XV
-           } = VV;
-           PV({
-             HV: XV
+         const fR = [
+           [1e9, 1e9, "B"],
+           [1e6, 1e6, "M"],
+           [1e4, 1e3, "K"]
+         ];
+ 
+         function UD(UU) {
+           const oU = Number(UU.toPrecision(3));
+           for (const [yU, qU, RU] of fR)
+             if (Math.abs(oU) >= yU) return `${Number((oU/qU).toPrecision(3)).toLocaleString("en-GB")}${RU}`;
+           return oU.toLocaleString("en-GB", {
+             maximumSignificantDigits: 3
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15046` → after: `L4995-L5026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4995-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L4995-L5026) · [Before (L15046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15046)

```diff
-         })), (0, gV.f)("yourAttackHit", (VV => {
+         }
+ 
+         function oD(UU, oU) {
+           return oU >= 60 ? `${UU} min-${oU/60} h` : `${UU}-${oU} min`
+         }
+         const yD = yo.plays;
+ 
+         function qD(UU) {
+           return UU.toLocaleString("en-GB")
+         }
+ 
+         function RD(UU, oU, yU) {
+           return `${UU} / ${""===oU?yU:oU}`
+         }
+         const DD = {
+             line: "StudioEventValuesSwatchLine",
+ ... (16 more added lines; see GitHub link above)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15048-L15049` → after: `L5028-L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5028-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5028-L5030) · [Before (L15048-L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15048-L15049)

```diff
-             HV: XV,
-             screenPos: tV
+             legend: oU,
+             notes: yU = [],
+             reading: qU
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15051-L15053` → after: `L5032-L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5032-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5032-L5051) · [Before (L15051-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15051-L15053)

```diff
-           PV({
-             HV: XV,
-             screenPos: YV.b.get("isTouchScreen") ? tV : void 0
+           return (0, QU.jsxs)("div", {
+             className: "StudioEventValuesFooter",
+             children: [(oU.length > 0 || yU.length > 0) && (0, QU.jsxs)("div", {
+               className: "StudioStatsChartLegend SmallTextLight",
+               children: [oU.map((UU => (0, QU.jsxs)("span", {
+                 className: "StudioStatsChartLegendEntry",
+                 children: [(0, QU.jsx)("span", {
+                   className: VU()("StudioStatsChartLegendSwatch", DD[UU.kind]),
+                   style: {
+                     color: UU.colour
+                   }
+                 }), UU.label]
+               }, UU.label))), yU.map((UU => (0, QU.jsx)("span", {
+                 className: "StudioEventValuesChartNote",
+                 children: UU
+               }, UU)))]
+ ... (4 more added lines; see GitHub link above)
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15055` → after: `L5053-L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5053-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5053-L5055) · [Before (L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15055)

```diff
-         })), (0, gV.f)("sendHitmarker", (VV => {
+         }
+ 
+         function ZD(UU) {
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15057-L15058` → after: `L5057-L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5057-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5057-L5058) · [Before (L15057-L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15057-L15058)

```diff
-             HV: XV,
-             screenPos: tV
+             title: oU,
+             rows: yU
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15060-L15062` → after: `L5060-L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5060-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5060-L5068) · [Before (L15060-L15062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15060-L15062)

```diff
-           PV({
-             HV: XV,
-             screenPos: tV
+           return (0, QU.jsxs)("div", {
+             className: "StudioStatsChartTooltip",
+             children: [(0, QU.jsx)("div", {
+               className: "StudioStatsChartTooltipTitle SmallTextLight",
+               children: oU
+             }), yU.map(((UU, oU) => (0, QU.jsx)("div", {
+               className: 0 === oU ? "StudioStatsChartTooltipValue" : "StudioStatsChartTooltipSub SmallTextLight",
+               children: UU
+             }, oU)))]
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15064-L15135` → after: `L5070-L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5070-L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5070-L5096) · [Before (L15064-L15135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15064-L15135)

```diff
-         })), (0, ZV.jsxs)("div", {
-           ref: VV,
-           className: "Hitmarker",
-           children: [(0, ZV.jsx)("div", {
-             className: "HitmarkerBar"
-           }), (0, ZV.jsx)("div", {
-             className: "HitmarkerBar"
-           }), (0, ZV.jsx)("div", {
-             className: "HitmarkerBar"
-           }), (0, ZV.jsx)("div", {
-             className: "HitmarkerBar"
-           })]
-         })
-       }));
- 
-     function np() {
- ... (56 more removed lines; see GitHub link above)
+         }
+ 
+         function nD(UU) {
+           const {
+             t: oU
+           } = (0, pU.J)();
+           return {
+             short: UU.map((UU => mo(UU, !0))),
+             long: UU.map(((yU, qU) => (oU => oU === UU.length - 1)(qU) ? oU("Today, so far") : mo(yU, !0)))
+           }
+         }
+         var TD = yU(7669);
+ 
+         function hD(UU) {
+           return UU
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15137-L15157` → after: `L5098-L5101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5098-L5101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5098-L5101) · [Before (L15137-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15137-L15157)

```diff
-             deadName: Ct(wV, VV),
-             killerName: Ct(TV, VV),
-             isFriend: {
-               killer: (0, Yp.e)(TV.realName, YV),
-               dead: (0, Yp.e)(wV.realName, YV)
-             },
-             withItem: nV,
-             wasHeadshot: null !== TV.id && null !== wV.id && null !== (pV = null === UV || void 0 === UV || null === (fV = UV.headshot) || void 0 === fV ? void 0 : fV.call(UV, TV.id, wV.id)) && void 0 !== pV && pV,
-             killstreakLabel: eV >= 2 && null !== (IV = null === UV || void 0 === UV || null === (SV = UV.streakLabel) || void 0 === SV ? void 0 : SV.call(UV, eV)) && void 0 !== IV ? IV : null,
-             killstreak: eV,
-             isLocal: TV.local || wV.local,
-             timeout: setTimeout((() => {
-               sV.shift(), PV()
-             }), Op),
-             reactId: `${null!==(gV=TV.id)&&void 0!==gV?gV:TV.shownName}|${null!==(jV=wV.id)&&void 0!==jV?jV:wV.shownName}|${Date.now()}`,
-             kill: tV,
- ... (5 more removed lines; see GitHub link above)
+             top: 8,
+             right: 16,
+             bottom: 0,
+             left: 0
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15159-L15168` → after: `L5103-L5117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5103-L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5103-L5117) · [Before (L15159-L15168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15159-L15168)

```diff
-         sV.push(EV), PV()
-       })), (0, pV.useEffect)((() => {
-         const VV = XV.current;
-         return () => {
-           for (; VV.length > 0;) {
-             const {
-               timeout: XV
-             } = VV.pop();
-             clearTimeout(XV)
-           }
+ 
+         function FD(UU) {
+           const {
+             t: oU
+           } = (0, pU.J)();
+           return yU => UU ? [oU("studioEventValues:tooltipPlayersOnly", {
+             players: qD(yU.playerCount)
+           })] : [oU("studioEventValues:tooltipPlayers", {
+             values: qD(yU.count),
+             players: qD(yU.playerCount)
+           })]
+         }
+ 
+         function eD(UU, oU) {
+           return [oU, UU("Median"), UU("25th percentile"), UU("75th percentile")]
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15170-L15174` → after: `L5119-L5120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5119-L5120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5119-L5120) · [Before (L15170-L15174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15170-L15174)

```diff
-       }), []);
-       const tV = (0, Ep.l)();
-       return (0, ZV.jsx)("div", {
-         className: "Killfeed",
-         children: XV.current.map((VV => {
+ 
+         function lD(UU) {
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15177-L15191` → after: `L5148-L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5148-L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5148-L5150) · [Before (L15177-L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15177-L15191)

```diff
-             kill: fV,
-             arrivedAt: SV,
-             deadName: gV,
-             killerName: jV,
-             withItem: cV,
-             wasHeadshot: bV,
-             killstreak: kV,
-             killstreakLabel: LV,
-             isLocal: TV,
-             killerBackground: wV,
-             deadBackground: nV,
-             killerColour: eV,
-             deadColour: sV,
-             reactId: YV,
-             isFriend: UV
+             points: yU,
+             scale: qU,
+             partialLabel: RU
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15193-L15283` → after: `L5152-L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5152-L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5152-L5175) · [Before (L15193-L15283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15193-L15283)

```diff
-           const CV = null !== (XV = null === tV || void 0 === tV || null === (PV = tV.mark) || void 0 === PV ? void 0 : PV.call(tV, fV, SV)) && void 0 !== XV ? XV : null;
-           return (0, ZV.jsxs)("div", {
-             className: IV()("IndividualKillWrapper SmallTextLight", null === CV || void 0 === CV ? void 0 : CV.className, {
-               Local: TV
-             }),
-             style: {
-               "--killfeedBackground": `linear-gradient(90deg, ${wV} calc(100% - 10rem), ${nV} 100%)`,
-               "--killfeedKillerColour": null !== eV && void 0 !== eV ? eV : void 0,
-               "--killfeedDeadColour": null !== sV && void 0 !== sV ? sV : void 0
-             },
-             children: [kV >= 2 && null === LV && (0, ZV.jsx)("div", {
-               className: "KillfeedKillstreak",
-               children: (0, Ut.U)(kV)
-             }), (0, ZV.jsx)("div", {
-               className: "KillfeedKillerName",
-               children: jV
- ... (75 more removed lines; see GitHub link above)
+           const {
+             t: DU
+           } = (0, pU.J)(), VU = [{
+             label: DU("Median"),
+             kind: "line",
+             colour: yD
+           }, {
+             label: DU("Middle half"),
+             kind: "band",
+             colour: yD
+           }];
+           void 0 !== RU && null !== (null === (oU = yU[yU.length - 1]) || void 0 === oU ? void 0 : oU.point) && VU.push({
+             label: RU,
+             kind: "dashed",
+             colour: yD
+           });
+ ... (8 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15285` → after: `L5177-L5180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5177-L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5177-L5180) · [Before (L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15285)

```diff
-             id: tV
+             points: yU,
+             scale: qU,
+             isLastPartial: RU = !1,
+             labelEvery: DU
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15287-L15341` → after: `L5182-L5216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5182-L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5182-L5216) · [Before (L15287-L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15287-L15341)

```diff
-           const pV = VV.current;
-           if (null === tV)
-             for (const VV in pV) delete pV[VV];
-           else delete pV[tV];
-           XV()
-         })), (0, pV.useEffect)((() => {
-           const XV = VV.current,
-             PV = (0, Qp.H)((() => {
-               ! function(VV) {
-                 const XV = LV.gameBridge.lookup("localPos", null),
-                   PV = Dp.e - qp,
-                   tV = (0, Dp.l)() - qp;
-                 for (const pV in VV) {
-                   const fV = VV[pV];
-                   if (!fV.IH) continue;
-                   const IV = LV.gameBridge.lookup("screenPos", fV.position),
- ... (39 more removed lines; see GitHub link above)
+           const {
+             t: VU
+           } = (0, pU.J)(), kU = yU.length - 1, MU = yU.map(((UU, oU) => {
+             const {
+               point: yU
+             } = UU, DU = null === yU ? null : qU.toPlot(yU.median), VU = null === yU ? null : [qU.toPlot(yU.p25), qU.toPlot(yU.p75)], MU = null === DU || null === VU ? null : [DU - VU[0], VU[1] - DU], ZU = RU && oU === kU;
+             return {
+               index: oU,
+               label: UU.label,
+               tooltipTitle: UU.tooltipTitle,
+               tooltipNotes: UU.tooltipNotes,
+               point: yU,
+               median: DU,
+               band: VU,
+               whisker: ZU ? null : MU,
+               partialWhisker: ZU ? MU : null,
+ ... (19 more added lines; see GitHub link above)
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15343-L15368` → after: `L5218-L5249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5218-L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5218-L5249) · [Before (L15343-L15368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15343-L15368)

```diff
-                 children: [(0, ZV.jsxs)("div", {
-                   className: "DirectionArrowShadowLayer",
-                   children: [(0, ZV.jsx)("div", {
-                     className: "DirectionArrowBar"
-                   }), (0, ZV.jsx)("div", {
-                     className: "DirectionArrowBar"
-                   })]
-                 }), (0, ZV.jsxs)("div", {
-                   className: "DirectionArrowBarLayer",
-                   children: [(0, ZV.jsx)("div", {
-                     className: "DirectionArrowBar",
-                     style: {
-                       background: fV
-                     }
-                   }), (0, ZV.jsx)("div", {
-                     className: "DirectionArrowBar",
- ... (10 more removed lines; see GitHub link above)
+                 interval: void 0 === DU ? "preserveStartEnd" : DU - 1,
+                 minTickGap: 6
+               }), (0, QU.jsx)(uU.e, {
+                 stroke: yo.axis,
+                 NT: {
+                   fontSize: 11
+                 },
+                 ticks: null === (oU = qU.tickValues) || void 0 === oU ? void 0 : oU.map(qU.toPlot),
+                 domain: qU.domain,
+                 tickFormatter: UU => UD(qU.fromPlot(UU)),
+                 width: kD(MU.flatMap((UU => null === UU.point ? [] : [UU.point.p25, UU.point.p75])), qU.tickValues)
+               }), (0, QU.jsx)(XU.e, {
+                 cursor: {
+                   stroke: yo.axis,
+                   strokeDasharray: "3 3"
+                 },
+ ... (16 more added lines; see GitHub link above)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15370-L15375` → after: `L5251-L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5251-L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5251-L5289) · [Before (L15370-L15375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15370-L15375)

```diff
-               }), pV.text && (0, ZV.jsx)("div", {
-                 className: "DirectionArrowLabel SmallTextLight",
-                 style: {
-                   color: fV,
-                   fontWeight: pV.style.fontWeight,
-                   fontStyle: pV.style.fontStyle
+               }), (0, QU.jsx)(EU.e, {
+                 dataKey: UU => nU(UU) ? UU.band : null,
+                 stroke: "none",
+                 fill: yD,
+                 fillOpacity: mD,
+                 activeDot: !1,
+                 connectNulls: !0,
+                 isAnimationActive: !1
+               }), (0, QU.jsx)(EU.e, {
+                 dataKey: UU => TU(UU) ? UU.band : null,
+                 stroke: "none",
+                 fill: yD,
+                 fillOpacity: mD * CD,
+                 activeDot: !1,
+                 connectNulls: !0,
+                 isAnimationActive: !1
+ ... (23 more added lines; see GitHub link above)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15377-L15378` → after: `L5291-L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5291-L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5291-L5298) · [Before (L15377-L15378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15377-L15378)

```diff
-                 children: (0, ZV.jsx)(jV.b, {
-                   text: pV.text
+                 isAnimationActive: !1,
+                 children: (0, QU.jsx)(TD.d, {
+                   dataKey: "partialWhisker",
+                   direction: "y",
+                   width: wD,
+                   stroke: yD,
+                   strokeOpacity: CD,
+                   strokeWidth: 1.5
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15380-L15383` → after: `L5300-L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5300-L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5300-L5307) · [Before (L15380-L15383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15380-L15383)

```diff
-               }), pV.shouldShowDistance && (0, ZV.jsx)("div", {
-                 className: "DirectionArrowDistance SmallTextLight",
-                 ref: VV => {
-                   PV[tV] && (PV[tV].distanceElement = VV)
+               }), (0, QU.jsx)(WU.e, {
+                 dataKey: UU => nU(UU) ? UU.median : null,
+                 stroke: yD,
+                 strokeWidth: 2,
+                 dot: {
+                   r: 3,
+                   fill: yD,
+                   strokeWidth: 0
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15385-L15389` → after: `L5309-L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5309-L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5309-L5321) · [Before (L15385-L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15385-L15389)

```diff
-                 style: {
-                   color: fV,
-                   fontWeight: pV.style.fontWeight,
-                   fontStyle: pV.style.fontStyle
-                 }
+                 activeDot: {
+                   r: 4,
+                   strokeWidth: 0
+                 },
+                 connectNulls: !0,
+                 isAnimationActive: !1,
+                 children: (0, QU.jsx)(TD.d, {
+                   dataKey: "whisker",
+                   direction: "y",
+                   width: wD,
+                   stroke: yD,
+                   strokeWidth: 1.5
+                 })
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15391-L15443` → after: `L5323-L5331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5323-L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5323-L5331) · [Before (L15391-L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15391-L15443)

```diff
-             }, tV)
-           }))
-         })
-       })),
-       qp = .5;
-     const Gp = (0, pV.memo)((function(VV) {
-         let {
-           isTouchScreen: XV
-         } = VV;
-         return (0, ZV.jsxs)("div", {
-           className: "BottomRightElements",
-           "data-camera-keeper-host": "",
-           children: [(0, ZV.jsx)(Mp, {}), XV && (0, ZV.jsx)(dP, {})]
-         })
-       })),
-       Jp = {
- ... (37 more removed lines; see GitHub link above)
+             })
+           })
+         }
+         const OD = {
+           minute: 5,
+           fiveMinutes: 3
+         };
+ 
+         function JD(UU) {
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15445-L15446` → after: `L5333-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5333-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5333-L5337) · [Before (L15445-L15446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15445-L15446)

```diff
-             toFraction: tV,
-             toDuration: pV
+             stats: oU,
+             eventLabel: yU,
+             isPerPlayer: RU,
+             includesPlayersFromBeforeTracking: DU,
+             setIncludesPlayersFromBeforeTracking: VU
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15448-L15596` → after: `L5339-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5339-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5339-L5358) · [Before (L15448-L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15448-L15596)

```diff
-           VV.current.push({
-             toFraction: tV,
-             toDuration: pV
-           }), XV.current === Jp.readyForNext && Rp(fV.current)
-         })), !IV) return null;
-       return (0, ZV.jsx)("div", {
-         className: "ProgressBarBackground",
-         children: (0, ZV.jsx)("div", {
-           className: "ProgressBarForeground",
-           ref: tV,
-           style: {
-             width: "15vw",
-             transformOrigin: "left center",
-             transform: "scaleX(0)"
-           }
-         })
- ... (133 more removed lines; see GitHub link above)
+           const {
+             t: kU
+           } = (0, pU.J)(), [MU, ZU] = (0, qU.useState)("minute"), nU = FD(RU), {
+             stepMinutes: TU
+           } = vU[MU], hU = (DU ? oU.byPlaytimeIncludingPlayersFromBeforeTracking : oU.byPlaytime)[MU], PU = hU.map(((UU, oU) => oD(oU * TU, (oU + 1) * TU))), mU = hU.map(((UU, oU) => ({
+             label: oU * TU + " min",
+             tooltipTitle: PU[oU],
+             point: UU,
+             tooltipNotes: null === UU ? [] : nU(UU)
+           }))), CU = sD(mU), {
+             legend: wU,
+             notes: KU
+           } = rD({
+             points: mU,
+             scale: CU
+           }), eU = function(UU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15598-L15614` → after: `L5360-L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5360-L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5360-L5368) · [Before (L15598-L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15598-L15614)

```diff
-             if (!PV || (0, jf.v)(PV.name, Date.now())) return;
-             const tV = PV;
-             ! function(VV, XV) {
-               const PV = Date.now() + kf;
-               let tV = Date.now(),
-                 pV = 0;
-               const fV = () => {
-                 const IV = Date.now(),
-                   SV = LV.gameBridge.latest("connectedGame");
-                 SV.lobbyName !== VV || IV > PV || (null === SV.websocketUrl ? tV = 1 / 0 : tV === 1 / 0 && !YV.b.get("loadingOverlayVisible") && LV.gameBridge.latest("localPlayerAlive") && (tV = IV + bf), pV = IV < tV || !LV.gameBridge.latest("localPlayerAlive") || YV.b.get("isUi … [truncated]
-               };
-               fV()
-             }(VV, (() => {
-               (0, jf.i)(If.e.getSocialState().friends, tV.name) || ((0, jf.r)(tV.name, Date.now()), Sf.i.showWorldOwnerOffer(tV), (0, eP.reportAnalyticsClick)({
-                 id: "social.world_owner_offer",
-                 value: "shown"
- ... (1 more removed lines; see GitHub link above)
+           }(hU);
+           let lU = kU("Too few players in each band of playtime to compare them yet.");
+           if (null !== eU) {
+             const [UU, oU] = [hU[eU.first], hU[eU.last]];
+             null !== UU && null !== oU && (lU = kU("studioEventValues:playtime", {
+               from: UD(UU.median),
+               fromBand: PU[eU.first],
+               to: UD(oU.median),
+               toBand: PU[eU.last]
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15750-L15788` → after: `L5371-L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5371-L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5371-L5394) · [Before (L15750-L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15750-L15788)

```diff
-         })), (0, ZV.jsx)("div", {
-           className: "EffectInfoDuration SmallTextLight",
-           children: (0, Ut.nb)(fV)
-         })
-       })),
-       df = (0, pV.memo)((function() {
-         const VV = (0, hV.h)("localEffects");
-         return (0, ZV.jsxs)("div", {
-           className: "EffectInfosWrapper",
-           children: [Object.entries(VV).map((VV => {
-             let [XV, {
-               icon: PV,
-               displayName: tV,
-               durationMs: pV,
-               endsAtMs: fV,
-               level: SV
- ... (23 more removed lines; see GitHub link above)
+           const sU = {
+             fileNameParts: [kU("As players play on"), yU, kU(RU ? "Per player" : "Overall"), kU("minute" === MU ? "20 min" : "1 hour")],
+             getTable: () => [eD(kU, kU("Playtime (min)")), ...hU.map(((UU, oU) => [oU * TU, ...lD(UU)]))]
+           };
+           return (0, QU.jsx)(Ao, {
+             title: kU("As players play on"),
+             hoverInfo: kU(RU ? "The median of players' latest values by how long they had played your game in all when they got it, with the middle half shaded. Only players who stay reach the later bands, so those come from fewer, keener players." : "The median for players by ho … [truncated]
+             status: "ready",
+             hasData: hU.some((UU => null !== UU)),
+             csvExport: sU,
+             className: "StudioEventValuesChart",
+             headerActions: (0, QU.jsxs)(QU.Fragment, {
+               children: [(0, QU.jsx)(FU.S, {
+                 active: "minute" === MU,
+                 onClick: () => {
+                   ZU("minute")
+ ... (8 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15790-L15885` → after: `L5396-L5423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5396-L5423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5396-L5423) · [Before (L15790-L15885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15790-L15885)

```diff
-             }, XV)
-           })), (0, ZV.jsx)(ft.d, {
-             placement: "bottomLeft"
-           })]
-         })
-       }));
-     var af = PV(39612),
-       zf = PV(39801),
-       uf = PV(219),
-       vf = PV(4370);
-     var Df = PV(4573);
- 
-     function Bf(VV, XV) {
-       (0, pV.useLayoutEffect)((() => {
-         let XV, PV;
-         const tV = requestAnimationFrame((() => {
- ... (80 more removed lines; see GitHub link above)
+             }),
+             filters: (0, QU.jsxs)("div", {
+               className: "StudioEventValuesCheckbox",
+               children: [(0, QU.jsxs)("label", {
+                 children: [(0, QU.jsx)(Pq.c, {
+                   checked: DU,
+                   onChange: UU => {
+                     VU(UU.target.checked)
+                   },
+                   disabled: !1
+                 }), kU("Include players from before tracking")]
+               }), (0, QU.jsx)(IU.e, {
+                 hoverInfo: kU("studioEventValues:includesPlayersFromBeforeTrackingInfo"),
+                 placement: "top"
+               })]
+             }),
+ ... (12 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15887-L15890` → after: `L5425-L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5425-L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5425-L5426) · [Before (L15887-L15890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15887-L15890)

```diff
-         function cV() {
-           const VV = performance.now() - fV,
-             PV = 1e3 * XV / VV;
-           jV && !ZV && (null === gV && (gV = PV), vf.b.setFps(PV, gV)), XV = 0, fV = performance.now()
+         function GD(UU) {
+           return Number(UU.toPrecision(12))
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15894-L15895` → after: `L5429-L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5429-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5429-L5433) · [Before (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15894-L15895)

```diff
-         function TV() {
-           XV = 0, fV = performance.now(), clearInterval(bV), bV = setInterval(cV, Df.e)
+         function YD(UU, oU) {
+           const yU = [];
+           for (let qU = Math.floor(Math.log10(UU)); qU <= Math.ceil(Math.log10(oU)); qU++)
+             for (const UU of [1, 2, 5]) yU.push(GD(UU * 10 ** qU));
+           return yU
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L15898-L15923` → after: `L5436-L5438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5436-L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5436-L5438) · [Before (L15898-L15923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L15898-L15923)

```diff
-         function wV() {
-           const VV = jV;
-           jV = !document.hidden, !VV && jV && TV()
-         }
-         document.addEventListener("visibilitychange", wV);
-         const nV = (0, kV.n)(Tt.q, (VV => {
-           const XV = ZV;
-           ZV = (0, Tt.r)(VV), XV && !ZV && TV()
-         }));
-         return () => {
-           pV(), document.removeEventListener("visibilitychange", wV), nV(), clearInterval(bV)
-         }
-       }))), [gV]), Bf((() => {
-         var VV;
-         if (PV) {
-           const VV = document.createTextNode("");
- ... (10 more removed lines; see GitHub link above)
+         function QD(UU) {
+           let oU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           return YD(UU, 10 * UU).find((yU => oU ? yU >= UU : yU > UU))
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16099-L16118` → after: `L5441-L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5441-L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5441-L5447) · [Before (L16099-L16118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16099-L16118)

```diff
-       function nV() {
-         if (null !== TV.current) return;
-         if (0 === bV.current.length) return;
-         const {
-           width: VV,
-           level: XV
-         } = bV.current.shift();
-         let PV;
-         if (XV !== kV.current.level && XV > kV.current.level !== VV > kV.current.width) {
-           const tV = XV > kV.current.level;
-           PV = tV ? VV : 100 - VV, cV.current.style.transition = "none", cV.current.style.width = tV ? "0%" : "100%", cV.current.offsetWidth
-         } else PV = Math.abs(VV - kV.current.width);
-         const tV = 100 * PV / 20;
-         cV.current.style.transition = `width ${tV}ms linear`, SV(VV), kV.current = {
-           width: VV,
-           level: XV
- ... (4 more removed lines; see GitHub link above)
+         function AD(UU, oU) {
+           const yU = UU.findIndex((UU => UU.isTop));
+           if (-1 !== yU && oU > UU[yU].from) return yU;
+           const qU = -1 === yU ? UU.length : yU,
+             RU = UU.slice(0, qU).findIndex((UU => oU < UU.to));
+           return -1 === RU ? qU - 1 : RU
+         }
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16120-L16169` → after: `L5449-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5449-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5449-L5475) · [Before (L16120-L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16120-L16169)

```diff
-       function eV(VV) {
-         return Math.floor(VV / PV) === XV ? 100 : VV % PV / PV * 100
-       }
-       return (0, pV.useEffect)((() => () => {
-         clearTimeout(TV.current), clearTimeout(wV.current), TV.current = null, wV.current = null
-       }), []), (0, hV.c)("aura", (VV => {
-         if (wV.current && clearTimeout(wV.current), null === VV) return clearTimeout(TV.current), wV.current = null, TV.current = null, bV.current = [], kV.current = {
-           width: 0,
-           level: 0
-         }, fV(void 0), void SV(0);
-         wV.current = setTimeout((() => {
-           const XV = Math.floor(tV / PV),
-             pV = Math.floor(VV / PV),
-             IV = eV(VV);
-           VV > tV && mf.c.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), pV > XV ? (pV % 5 === 0 && mf.c.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), jV(), bV.current.push({
-             width: 100,
- ... (34 more removed lines; see GitHub link above)
+         function HD(UU) {
+           var oU;
+           let {
+             gameAnalyticsId: yU,
+             selection: qU,
+             eventLabel: RU,
+             isPerPlayer: DU
+           } = UU;
+           const {
+             t: VU
+           } = (0, pU.J)(), {
+             userContext: kU,
+             isUserContextUpdating: MU
+           } = (0, mU.c)(), ZU = DU ? "latest" : "total", nU = fy((() => LU.d.getGameEventValueSpread(kU, {
+             gameAnalyticsId: yU,
+             gameCategoryId: qU.gameCategory,
+ ... (11 more added lines; see GitHub link above)
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16171-L16347` → after: `L5477-L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5477-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5477-L5594) · [Before (L16171-L16347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16171-L16347)

```diff
-           })
-         })]
-       })
-     }
-     var pI = PV(4031);
- 
-     function fI(VV) {
-       VV.timed && (VV.endedAnimation = VV.timed.animation, VV.timed = null)
-     }
-     const II = (0, pV.memo)((function() {
-       const VV = (0, pV.useRef)(null),
-         XV = (0, pV.useRef)(null),
-         PV = (0, pV.useRef)({
-           timed: null,
-           endedAnimation: null
-         });
- ... (161 more removed lines; see GitHub link above)
+           })), PU = hU.find((UU => UU.isTop)), CU = function(UU) {
+             const oU = UU <= 4 ? 1 : QD(UU / 4);
+             return Array.from({
+               length: Math.ceil(UU / oU) + 1
+             }, ((UU, yU) => yU * oU))
+           }(Math.max(0, ...hU.map((UU => UU.players))));
+           let wU = "";
+           null !== TU && 1 === TU.playerCount ? wU = VU(DU ? "studioEventValues:spreadOnePlayerLatest" : "studioEventValues:spreadOnePlayerTotal", {
+             event: RU,
+             value: UD(TU.median)
+           }) : null !== TU && (wU = VU(DU ? "studioEventValues:spreadLatest" : "studioEventValues:spreadTotal", {
+             players: qD(TU.playerCount),
+             event: RU,
+             median: UD(TU.median),
+             p90: UD(TU.p90)
+           })), void 0 !== PU && (wU += ` ${VU("studioEventValues:spreadTop",{from:UD(PU.from),to:UD(PU.to)})}`);
+ ... (102 more added lines; see GitHub link above)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16432-L16496` → after: `L5597-L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5597-L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5597-L5691) · [Before (L16432-L16496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16432-L16496)

```diff
-         }), (0, ZV.jsx)("button", {
-           type: "button",
-           className: "ScreenshotModeButton ScreenshotModeShutter",
-           "aria-label": VV("screenshotMode:takePhoto"),
-           "aria-busy": XV,
-           onClick: () => {
-             (async () => {
-               if (!XV) {
-                 PV(!0), bV(null);
-                 try {
-                   const VV = await (0, sI.i)();
-                   fV((VV => VV + 1)), kV(await (0, UI.f)(VV), VV)
-                 } catch (VV) {
-                   LV(VV)
-                 } finally {
-                   PV(!1)
- ... (49 more removed lines; see GitHub link above)
+         }
+         const bD = 1.5;
+ 
+         function xD(UU, oU) {
+           const yU = tU(UU.summary, oU),
+             qU = iR(UU.summary, oU),
+             RU = [];
+           yU.playerCount < ER && RU.push({
+             kind: "fewPlayers",
+             players: yU.playerCount
+           }), yU.max > qU.above && RU.push({
+             kind: "biggest",
+             biggest: yU.max,
+             p95: qU.p95
+           }), yU.min < qU.below && RU.push({
+             kind: "smallest",
+ ... (79 more added lines; see GitHub link above)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16498-L16511` → after: `L5693-L5734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5693-L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5693-L5734) · [Before (L16498-L16511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16498-L16511)

```diff
-         }) : null
-       })),
-       aI = (0, pV.memo)((function() {
-         const VV = (0, UV.n)("middleTextTop"),
-           [XV, PV] = (0, pV.useState)(null),
-           tV = (0, Ap.k)(XV);
-         return VV.hasText ? (0, ZV.jsx)("div", {
-           className: IV()("MiddleTextTopContainer", {
-             MiddleTextTopBelow: tV
-           }),
-           children: (0, ZV.jsx)(dI, {
-             ref: PV,
-             className: "MiddleTextTop",
-             text: VV
+         }
+ 
+         function zD(UU, oU) {
+           switch (UU.kind) {
+             case "fewPlayers":
+               return 1 === UU.players ? oU("studioEventValues:fewPlayersOne") : oU("studioEventValues:fewPlayers", {
+                 players: qD(UU.players)
+               });
+             case "biggest":
+               return oU("studioEventValues:biggestFarOut", {
+                 biggest: UD(UU.biggest),
+                 p95: UD(UU.p95)
+               });
+             case "smallest":
+               return oU("studioEventValues:smallestFarOut", {
+                 smallest: UD(UU.smallest),
+ ... (26 more added lines; see GitHub link above)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16513-L16555` → after: `L5736-L5828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5736-L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5736-L5828) · [Before (L16513-L16555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16513-L16555)

```diff
-         }) : null
-       })),
-       iI = (0, pV.memo)((function() {
-         const VV = (0, UV.d)();
-         return (0, ZV.jsx)(ZV.Fragment, {
-           children: VV.map(((VV, XV) => (0, ZV.jsx)(dI, {
-             className: "HeaderChip",
-             text: VV
-           }, XV)))
-         })
-       }));
-     var zI = PV(5919);
-     const uI = (0, pV.memo)((function() {
-       const {
-         t: VV
-       } = (0, lV.F)(), [XV, PV] = (0, pV.useState)(!1), tV = (0, pV.useRef)(!1), fV = function(VV) {
- ... (27 more removed lines; see GitHub link above)
+         }
+ 
+         function tD(UU) {
+           const {
+             cx: oU,
+             cy: yU,
+             index: qU,
+             payload: RU
+           } = UU;
+           return void 0 !== oU && null !== oU && void 0 !== yU && null !== yU && void 0 !== RU && RU.isToday ? (0, QU.jsx)("circle", {
+             cx: oU,
+             cy: yU,
+             r: 3,
+             fill: yD,
+             fillOpacity: CD
+           }, qU) : (0, QU.jsx)("g", {}, qU)
+ ... (77 more added lines; see GitHub link above)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16557-L16579` → after: `L5830-L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5830-L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5830-L5840) · [Before (L16557-L16579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16557-L16579)

```diff
-         })
-       })
-     }));
-     var vI = PV(10536),
-       DI = PV(36592),
-       BI = PV(39838),
-       QI = PV(36414),
-       oI = PV(39844),
-       hI = PV(10712);
-     let qI = !1;
-     async function GI(VV, XV) {
-       var PV, tV;
-       const {
-         files: pV
-       } = XV, fV = pV.replayKey();
-       if (null === fV) return "none";
- ... (7 more removed lines; see GitHub link above)
+         }
+ 
+         function LD(UU) {
+           var oU;
+           let {
+             stats: yU,
+             dayMs: RU,
+             percentiles: DU,
+             eventLabel: VU,
+             isPerPlayer: kU
+           } = UU;
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16581-L16583` → after: `L5842-L5897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR5842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L5842-L5897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L5842-L5897) · [Before (L16581-L16583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16581-L16583)

```diff
-             files: tV
-           } = XV, pV = () => tV.replayKey() === PV, fV = (VV, XV) => {
-             pV() && tV.markSaved(VV, XV)
+             t: MU
+           } = (0, pU.J)(), [ZU, nU] = (0, qU.useState)(!1), TU = nD(RU), hU = FD(kU), PU = yU.byDay.length - 1, mU = yU.byDay.map(((UU, oU) => ({
+             label: TU.short[oU],
+             tooltipTitle: TU.long[oU],
+             point: UU,
+             tooltipNotes: null === UU ? [] : hU(UU)
+           }))), CU = sD(mU), wU = rD({
+             points: mU,
+             scale: CU,
+             partialLabel: MU("Today so far")
+           }), KU = yU.byDay.findIndex((UU => null !== UU)), eU = yU.byDay.map(((UU, oU) => null !== UU ? UU.sum : -1 !== KU && oU > KU && oU < PU ? 0 : null)), lU = null !== eU[PU], sU = eU.slice(0, PU).findLastIndex((UU => null !== UU)), rU = mU.map(((UU, oU) => {
+             const yU = oU === PU;
+             return {
+               label: UU.label,
+               tooltipTitle: UU.tooltipTitle,
+               tooltipNotes: UU.tooltipNotes,
+ ... (40 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16586-L16592` → after: `L6005-L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6005-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6005-L6009) · [Before (L16586-L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16586-L16592)

```diff
-           if (XV.pickerSupported()) {
-             try {
-               if (IV = await XV.chooseFile(VV ? null : tV.fileHandle()), null === IV) return "iV"
-             } catch (gV) {
-               XV.onFallback(gV)
-             }
-             if (!pV()) throw new Error(hI.e.saveClosed.text)
+           return () => {
+             const yU = oU ??= UU();
+             return yU.catch((() => {
+               oU === yU && (oU = null)
+             })), yU
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16594-L16597` → after: `L6011-L6053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6011-L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6011-L6053) · [Before (L16594-L16597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16594-L16597)

```diff
-           const SV = await tV.encode();
-           if (null === SV) {
-             if (null !== IV) throw new Error(hI.e.saveClosed.text);
-             return "none"
+         }
+ 
+         function kV(UU, oU) {
+           for (const qU of Object.values(null !== oU && void 0 !== oU ? oU : {}))
+             for (const [oU, RU] of Object.entries(qU)) {
+               var yU;
+               const qU = null !== (yU = UU.get(oU)) && void 0 !== yU ? yU : new Set;
+               for (const UU of Object.keys(RU)) "" !== UU && qU.add(UU);
+               UU.set(oU, qU)
+             }
+         }
+ 
+         function MV(UU) {
+           var oU, yU, qU;
+           const RU = new Map;
+           kV(RU, null === (oU = UU.playerTotals) || void 0 === oU ? void 0 : oU.playerTotals), kV(RU, null === (yU = UU.customEvents) || void 0 === yU ? void 0 : yU.byEvent), kV(RU, null === (qU = UU.eventValues) || void 0 === qU ? void 0 : qU.eventValues);
+ ... (27 more added lines; see GitHub link above)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16599-L16602` → after: `L6055-L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6055-L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6055-L6101) · [Before (L16599-L16602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16599-L16602)

```diff
-           if (null !== IV) try {
-             return await XV.write(IV, SV), fV(IV), "written"
-           } catch (gV) {
-             XV.onFallback(gV)
+         }
+         const ZV = "(?![\\w-]|[.,]\\d)",
+           nV = "[`'\"\u201c\u201d\u2018\u2019]?",
+           TV = new RegExp(`^${nV}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${nV}\\d|(?:and|or|,)\\s*${nV}\\d+${nV}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
+           hV = /\d\s*(?:->|\u2192|\u2013|-)\s*[`'"\u201c\u2018]?$/;
+         const PV = /(?:^| )(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part|phase|lap|day|night|area|section|tier)s?(?: |$)/;
+ 
+         function pV(UU, oU, yU) {
+           var qU;
+           const RU = SD(yU),
+             DU = oU.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(),
+             VU = /^\d+$/.test(yU) && !PV.test(DU) ? "\\s*:\\s*" : "(?:\\s*:\\s*|\\s+)",
+             kU = /^[A-Za-z]{1,2}$/.test(yU) ? "g" : "gi",
+             MU = new RegExp(`${SD(oU)}${nV}${VU}${nV}${RU}${ZV}`, kU),
+             ZU = (0, ID.j)("\\w-"),
+             nU = (0, ID.g)(UU, MU, ZU),
+ ... (31 more added lines; see GitHub link above)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16604-L16708` → after: `L6103-L6104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6103-L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6103-L6104) · [Before (L16604-L16708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16604-L16708)

```diff
-           return fV(null, XV.download(SV)), "downloaded"
-         }(VV, XV, fV)
-       } finally {
-         qI = !1
-       }
-     }
-     var JI = PV(39865),
-       NI = PV(10705),
-       RI = PV(5858);
-     const MI = [1, 2, 4, 8, 16, 32, 64];
- 
-     function AI(VV, XV) {
-       return Math.max(0, Math.min(VV, XV))
-     }
- 
-     function yI(VV, XV, PV) {
- ... (89 more removed lines; see GitHub link above)
+         }
+         const wV = new Set(["playersPerEvent", "eventsPerGame", "eventValues", "heatmap", "eventFlow"]);
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16710-L16739` → after: `L6106-L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6106-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6106-L6158) · [Before (L16710-L16739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16710-L16739)

```diff
-     function cS(VV, XV, PV, tV, pV) {
-       return {
-         x: (0, pS.r)(VV, PV, pV),
-         y: (0, pS.r)(XV, tV, pV)
-       }
-     }
-     const bS = (0, pV.memo)((function(VV) {
-       let {
-         value: XV,
-         onChange: PV
-       } = VV;
-       const tV = (0, pV.useRef)(null),
-         fV = (0, pV.useRef)(null),
-         [IV, SV] = (0, pV.useState)(null),
-         gV = (0, pV.useCallback)((() => {
-           const VV = tV.current;
- ... (14 more removed lines; see GitHub link above)
+         function KV(UU, oU) {
+           var yU;
+           const qU = yU => Object.hasOwn(oU, yU) && (null === UU.eventType || Object.hasOwn(oU[yU], UU.eventType));
+           return null !== UU.gameCategory ? qU(UU.gameCategory) ? UU.gameCategory : null : null === UU.eventType ? null : qU(Dq) ? Dq : null !== (yU = Object.keys(oU).sort().find(qU)) && void 0 !== yU ? yU : null
+         }
+ 
+         function FV(UU, oU) {
+           if (null !== UU.gameCategory) return UU;
+           const yU = UU.eventType,
+             qU = (null !== oU && void 0 !== oU ? oU : []).filter((UU => null !== yU && UU.eventTypes.includes(yU)));
+           return 1 === qU.length ? {
+             ...UU,
+             gameCategory: qU[0].gameCategory
+           } : null
+         }
+         const eV = /[.!?](?=\s)|\n/g;
+ ... (37 more added lines; see GitHub link above)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16741-L16807` → after: `L6160-L6166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6160-L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6160-L6166) · [Before (L16741-L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16741-L16807)

```diff
-           PV.stroke();
-           const LV = (VV, XV, tV) => {
-             PV.beginPath(), PV.arc(VV, XV, tV ? 6 : 5, 0, 2 * Math.PI), PV.fillStyle = tV ? "#ffb914" : "#fcd373", PV.fill(), PV.strokeStyle = "#1a1f2e", PV.lineWidth = 1.5, PV.stroke()
-           };
-           LV(bV.cx, bV.cy, "p1" === IV), LV(kV.cx, kV.cy, "p2" === IV)
-         }), [IV, XV]);
-       (0, pV.useEffect)((() => {
-         gV()
-       }), [gV]);
-       const jV = (0, pV.useCallback)(((VV, pV) => {
-           const IV = tV.current,
-             SV = fV.current;
-           if (!IV || !SV) return;
-           const gV = IV.getBoundingClientRect(),
-             {
-               x: jV,
- ... (51 more removed lines; see GitHub link above)
+         }
+         var OV = yU(4935);
+         const JV = 1500,
+           GV = 1e4,
+           YV = 3e3,
+           QV = "StudioOpenedStat",
+           AV = ["wheel", "touchstart", "keydown", "pointerdown"];
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16809-L16828` → after: `L6168-L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6168-L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6168-L6195) · [Before (L16809-L16828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16809-L16828)

```diff
-     function nS(VV, XV) {
-       const [PV, tV] = (0, pV.useState)(null);
-       return (0, pV.useLayoutEffect)((() => {
-         const PV = VV.current;
-         if (!PV) return;
-         const {
-           width: pV,
-           height: fV
-         } = PV.getBoundingClientRect();
-         tV(function(VV, XV, PV) {
-           const tV = window.innerWidth,
-             pV = window.innerHeight,
-             fV = XV / 2;
-           let IV = VV.left + VV.width / 2;
-           IV = Math.max(TS + fV, Math.min(IV, tV - TS - fV));
-           const SV = VV.top - 8 - TS,
- ... (4 more removed lines; see GitHub link above)
+         function HV(UU) {
+           let oU = UU.getBoundingClientRect().top;
+           for (let yU = UU.parentElement; null !== yU; yU = yU.parentElement) oU += yU.scrollTop;
+           return oU
+         }
+         const bV = {
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
+         };
+ 
+         function xV() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           const [oU, yU] = (0, qU.useState)(null), [RU, DU] = (0, qU.useState)(0), VU = (0, qU.useRef)(0), kU = (0, qU.useCallback)((UU => {
+             yU((oU => (null === oU || void 0 === oU ? void 0 : oU.id) === UU ? null : oU))
+           }), []), MU = (0, qU.useCallback)((UU => {
+ ... (12 more added lines; see GitHub link above)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16830-L16832` → after: `L6197-L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6197-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6197-L6201) · [Before (L16830-L16832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16830-L16832)

```diff
-             left: IV,
-             top: ZV,
-             placeBelow: jV
+             request: oU,
+             onRequest: MU,
+             onApplied: kU,
+             answerId: RU,
+             onAnswerShown: ZU
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L16834-L17049` → after: `L6203-L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6203-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6203-L6233) · [Before (L16834-L17049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L16834-L17049)

```diff
-         }(XV, pV, fV))
-       }), [XV, VV]), PV
-     }
- 
-     function eS(VV, XV, PV) {
-       (0, pV.useEffect)((() => (0, LS.d)("pointerdown", (tV => {
-         var pV, fV;
-         const IV = tV.target;
-         IV instanceof Node && (null !== (pV = VV.current) && void 0 !== pV && pV.contains(IV) || null !== PV && void 0 !== PV && null !== (fV = PV.current) && void 0 !== fV && fV.contains(IV) || (0, kS.l)(IV) || XV())
-       }))), [PV, XV, VV])
-     }
- 
-     function sS(VV) {
-       let {
-         label: XV,
-         value: PV,
- ... (200 more removed lines; see GitHub link above)
+         }
+ 
+         function NV(UU, oU, yU) {
+           (0, qU.useEffect)((() => {
+             null !== UU && yU(UU) && oU(UU.id)
+           }))
+         }
+ 
+         function zV(UU, oU) {
+           const yU = (0, qU.useRef)(null),
+             RU = (0, qU.useRef)(0);
+           return (0, qU.useEffect)((() => () => {
+             var UU;
+             null === (UU = yU.current) || void 0 === UU || UU.call(yU)
+           }), []), (0, qU.useCallback)((function(qU) {
+             var DU;
+ ... (15 more added lines; see GitHub link above)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17051-L17057` → after: `L6235-L6243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6235-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6235-L6243) · [Before (L17051-L17057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L17051-L17057)

```diff
-               children: (0, ZV.jsx)("span", {
-                 children: " Delete all keyframes "
-               })
-             }), SV && (0, ZV.jsx)(bt.N, {
-               className: "ReplayViewerActionButton Quiet",
-               onClick: () => {
-                 LV()
+               PU = (UU, oU, yU, qU) => {
+                 if (performance.now() - yU > YV || !UU.isConnected) return void hU();
+                 const RU = HV(UU);
+                 Math.abs(RU - qU) > 1 && UU.scrollIntoView({
+                   behavior: oU,
+                   block: "start"
+                 }), ZU = requestAnimationFrame((() => {
+                   PU(UU, oU, yU, RU)
+                 }))
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17059-L17238` → after: `L6245-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6245-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6245-L6269) · [Before (L17059-L17238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L17059-L17238)

```diff
-               children: (0, ZV.jsx)("span", {
-                 children: " Clear range "
-               })
-             })]
-           })
-         })
-       }));
-     var CS = PV(4786);
- 
-     function lS(VV) {
-       VV.stopPropagation()
-     }
- 
-     function ES(VV) {
-       let {
-         cluster: XV,
- ... (164 more removed lines; see GitHub link above)
+               pU = () => {
+                 const UU = document.getElementById(kU.anchorId);
+                 if (null === UU) return void(performance.now() - MU < GV && (ZU = requestAnimationFrame(pU)));
+                 const oU = (0, OV.d)();
+                 UU.classList.remove(QV), UU.offsetWidth, UU.classList.add(QV);
+                 const yU = oU ? "auto" : "smooth";
+                 UU.scrollIntoView({
+                   behavior: yU,
+                   block: "start"
+                 }), TU = UU, nU = window.setTimeout((() => {
+                   UU.classList.remove(QV)
+                 }), JV);
+                 for (const DU of AV) window.addEventListener(DU, hU, {
+                   capture: !0,
+                   passive: !0
+                 });
+ ... (9 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17240-L17260` → after: `L6271-L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6271-L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6271-L6301) · [Before (L17240-L17260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L17240-L17260)

```diff
-           }({
-             maxTick: tV,
-             zoomLevel: lV,
-             centerTick: DV
-           })), [tV, lV, DV]);
-         (0, pV.useEffect)((() => {
-           if (null !== uV || null !== aV.current || null !== iV.current || null !== zV.current) return;
-           if (KV.current) return void(KV.current = !1);
-           if (rV.current) return void(rV.current = !1);
-           const VV = WV.current !== lV;
-           WV.current = lV, VV && BV(fV)
-         }), [lV, fV, uV]);
-         const HV = (0, pV.useCallback)((VV => {
-             let XV = AI(VV, tV);
-             return jV && (XV = Math.max(jV.inTick, Math.min(XV, jV.outTick))), XV
-           }), [tV, jV]),
- ... (5 more removed lines; see GitHub link above)
+           }), [UU, oU])
+         }
+ 
+         function vV(UU) {
+           var oU, yU, RU, DU;
+           let {
+             gameAnalyticsId: VU,
+             picks: kU,
+             onPicksChange: MU,
+             includesPlayersFromBeforeTracking: ZU,
+             setIncludesPlayersFromBeforeTracking: nU,
+             statRequest: TU,
+             onStatRequestApplied: hU
+           } = UU;
+           const {
+             t: PU
+ ... (15 more added lines; see GitHub link above)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17262-L17264` → after: `L6303-L6305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6303-L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6303-L6305) · [Before (L17262-L17264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L17262-L17264)

```diff
-                 rc: Math.max(0, VV - 3 * XV),
-                 clearMark: pV && fV,
-                 pastMark: pV && !fV
+                 gameCategory: yU,
+                 eventType: UU.eventType,
+                 eventValue: qU
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17266-L17386` → after: `L6307-L6345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6307-L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6307-L6345) · [Before (L17266-L17386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L17266-L17386)

```diff
-             }(VV, SV, jV, null !== (XV = null === cV || void 0 === cV ? void 0 : cV.gameMark) && void 0 !== XV ? XV : null);
-             PV.clearMark && CV(), PV.pastMark ? (kV(), bV(PV.rc, {
-               ignorePlaybackMark: !0
-             })) : bV(PV.rc)
-           }), [null === cV || void 0 === cV ? void 0 : cV.gameMark, CV, kV, bV, jV, SV]),
-           VX = (0, pV.useCallback)(((VV, XV) => {
-             const PV = HV(VV);
-             bV(PV), XV && BV(PV)
-           }), [HV, bV]),
-           XX = (0, pV.useCallback)(((VV, XV) => {
-             const PV = HV(VV);
-             vV(PV), LV(PV), VX(PV, XV)
-           }), [HV, VX, LV]),
-           PX = (0, pV.useCallback)((() => {
-             vV((VV => (null !== VV && BV(VV), null))), LV(null)
-           }), [LV]),
- ... (105 more removed lines; see GitHub link above)
+             }(UU.selection, aU.eventValues);
+             return null !== oU && MU(oU), !0
+           }));
+           const AU = (0, QU.jsxs)("div", {
+               className: "StudioEventValuesMeasure",
+               children: [(0, QU.jsx)(FU.S, {
+                 active: KU,
+                 onClick: () => {
+                   eU(!0)
+                 },
+                 children: PU("Per player")
+               }), (0, QU.jsx)(FU.S, {
+                 active: !KU,
+                 onClick: () => {
+                   eU(!1)
+                 },
+ ... (23 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17388-L17410` → after: `L6347-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6347-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6347-L6354) · [Before (L17388-L17410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L17388-L17410)

```diff
-           }), [pX]),
-           TX = (0, pV.useCallback)((VV => {
-             const XV = aV.current;
-             if (!XV || XV.pointerId !== VV.pointerId) return;
-             if (aV.current = null, VV.currentTarget.releasePointerCapture(VV.pointerId), !XV.didSelect) return tX(), void VX(XV.startTick, !0);
-             const PV = pX(VV.clientX),
-               tV = Math.min(XV.startTick, PV),
-               pV = Math.max(XV.startTick, PV),
-               fV = {
-                 startTick: tV,
-                 endTick: pV
-               };
-             JV(fV);
-             const IV = OV.current;
-             if (!IV) return;
-             const SV = IV.getBoundingClientRect(),
- ... (7 more removed lines; see GitHub link above)
+           }
+           const NU = null !== (RU = null === JU || void 0 === JU ? void 0 : JU.eventValues[YU.gameCategory]) && void 0 !== RU ? RU : null,
+             zU = null === NU || void 0 === NU || null === (DU = NU[YU.eventType]) || void 0 === DU ? void 0 : DU[YU.eventValue];
+           if (null === JU || null === NU || void 0 === zU) {
+             let UU = bU(PU("No player has a latest value for this event yet."));
+             return "loading" === OU.status ? UU = xU : "error" === OU.status && (UU = bU(PU("studio:statsUnavailable"))), (0, QU.jsxs)("div", {
+               className: "StudioEventValues",
+               children: [HU, UU]
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17481-L17638` → after: `L6357-L6379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6357-L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6357-L6379) · [Before (L17481-L17638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L17481-L17638)

```diff
-         }), [tV, EV, xV, yV, lV]);
-         const KX = yI(AV, yV, xV),
-           rX = PS(AV, tV),
-           WX = PS(yV, tV),
-           dX = tV > 0 ? PS(xV, tV) : 100,
-           aX = null !== jV,
-           iX = null !== (XV = null === jV || void 0 === jV ? void 0 : jV.inTick) && void 0 !== XV ? XV : 0,
-           zX = null !== (PV = null === jV || void 0 === jV ? void 0 : jV.outTick) && void 0 !== PV ? PV : tV,
-           uX = PS(iX, tV),
-           vX = Math.max(PS(zX, tV) - uX, 0),
-           DX = yI(Math.max(iX, yV), yV, xV),
-           BX = yI(Math.min(zX, xV), yV, xV),
-           QX = Math.max(BX - DX, 0),
-           oX = aX && zX >= yV && iX <= xV,
-           hX = yI(iX, yV, xV),
-           qX = yI(zX, yV, xV),
- ... (142 more removed lines; see GitHub link above)
+           let vU = PU(1 === zU.summary.playerCount ? "studioEventValues:basisOnePlayer" : "studioEventValues:basis", {
+             values: qD(zU.summary.count),
+             events: qD(zU.eventCount),
+             players: qD(zU.summary.playerCount)
+           });
+           KU && (vU = PU(1 === zU.summary.playerCount ? "studioEventValues:basisPerPlayerOne" : "studioEventValues:basisPerPlayer", {
+             players: qD(zU.summary.playerCount),
+             events: qD(zU.eventCount)
+           }));
+           const tU = RD(YU.eventType, YU.eventValue, PU("general:default"));
+           return (0, QU.jsxs)("div", {
+             className: "StudioEventValues",
+             children: [HU, (0, QU.jsx)(ND, {
+               byEventType: NU,
+               percentiles: JU.percentiles,
+               selection: YU,
+ ... (7 more added lines; see GitHub link above)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17640-L17702` → after: `L6381-L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6381-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6381-L6398) · [Before (L17640-L17702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L17640-L17702)

```diff
-               ref: OV,
-               className: "ReplayTimelineDetailTrack",
-               onPointerDown: kX,
-               onPointerMove: LX,
-               onPointerUp: TX,
-               onPointerCancel: TX,
-               role: "slider",
-               "aria-label": "Recording timeline",
-               "aria-valuemin": yV,
-               "aria-valuemax": xV,
-               "aria-valuenow": AV,
-               tabIndex: 0,
-               children: [VP.map((VV => {
-                 const XV = yI(VV, yV, xV);
-                 return (0, ZV.jsx)("div", {
-                   className: "ReplayTimelineSecondMarker Detail",
- ... (47 more removed lines; see GitHub link above)
+               className: "StudioEventValuesCharts",
+               children: [(0, QU.jsx)(HD, {
+                 gameAnalyticsId: VU,
+                 selection: YU,
+                 eventLabel: tU,
+                 isPerPlayer: KU
+               }), (0, QU.jsx)(LD, {
+                 stats: zU,
+                 dayMs: JU.dayMs,
+                 percentiles: JU.percentiles,
+                 eventLabel: tU,
+                 isPerPlayer: KU
+               }), (0, QU.jsx)(JD, {
+                 stats: zU,
+                 eventLabel: tU,
+                 isPerPlayer: KU,
+ ... (2 more added lines; see GitHub link above)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17739-L17944` → after: `L6402-L6433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6402-L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6402-L6433) · [Before (L17739-L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L17739-L17944)

```diff
-         }), [XV]),
-         cV = (0, pV.useCallback)((VV => {
-           PV.current && (PV.current = !1, SV(!1), tV.current = null, VV.currentTarget.releasePointerCapture(VV.pointerId))
-         }), []);
-       return XV ? (0, ZV.jsx)("div", {
-         className: IV()("ReplayViewerCameraDragSurface", {
-           Dragging: fV
-         }),
-         onPointerDown: gV,
-         onPointerMove: jV,
-         onPointerUp: cV,
-         onPointerCancel: cV,
-         "aria-hidden": !0
-       }) : null
-     }));
-     var dS = PV(39877),
- ... (190 more removed lines; see GitHub link above)
+         }
+         const tV = [yo.ccu, yo.plays, yo.sessionsPerPlayer, yo.avgSession, yo.dropoff];
+ 
+         function gV(UU, oU) {
+           const yU = [oU, ...tV.filter((UU => UU !== oU))],
+             qU = yU[UU % yU.length],
+             RU = Math.floor(UU / yU.length);
+           if (0 === RU) return qU;
+           return function(UU, oU, yU) {
+             return `#${[1,3,5].map((qU=>{const RU=parseInt(UU.slice(qU,qU+2),16),DU=parseInt(oU.slice(qU,qU+2),16);return Math.round(RU+(DU-RU)*yU).toString(16).padStart(2,"0")})).join("")}`
+           }(qU, RU % 2 === 1 ? "#ffffff" : "#000000", Math.min(.2 * Math.ceil(RU / 2), .8))
+         }
+ 
+         function LV(UU, oU) {
+           const yU = oU("general:default");
+           return [vR(UU.gameCategory, oU), ...[UU.eventType, UU.eventValue].map((UU => "" === UU ? yU : UU))].join(" / ")
+ ... (16 more added lines; see GitHub link above)
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L17946-L18097` → after: `L6435-L6476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6435-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6435-L6476) · [Before (L17946-L18097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L17946-L18097)

```diff
-         }), [PV]), VV ? (0, ZV.jsx)(NS, {}) : null
-       })),
-       NS = (0, pV.memo)((function() {
-         var VV, XV, PV, tV, fV, SV, gV, jV, cV, bV, kV, TV, wV;
-         const nV = pV.useRef(null),
-           [eV, sV] = (0, pV.useState)(1),
-           [UV, CV] = (0, pV.useState)(null),
-           [lV, EV] = (0, pV.useState)(!1),
-           {
-             isTouchScreen: OV
-           } = (0, YV.k)(["isTouchScreen"]),
-           FV = (0, hV.h)("replay"),
-           KV = (0, hV.h)("replayEdits"),
-           rV = null !== FV,
-           WV = null !== (VV = null === FV || void 0 === FV ? void 0 : FV.rc) && void 0 !== VV ? VV : 0,
-           dV = null !== (XV = null === FV || void 0 === FV ? void 0 : FV.totalTicks) && void 0 !== XV ? XV : 0,
- ... (136 more removed lines; see GitHub link above)
+         }
+ 
+         function jV(UU, oU) {
+           const yU = new Set(UU.map((UU => UU.colourIndex)));
+           let qU = 0;
+           for (; yU.has(qU);) qU++;
+           return [...UU, {
+             ...oU,
+             colourIndex: qU
+           }]
+         }
+ 
+         function SV(UU, oU) {
+           return UU.filter((UU => UU !== oU))
+         }
+         var dV = yU(7914);
+ ... (26 more added lines; see GitHub link above)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L18099-L18130` → after: `L6478-L6516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6478-L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6478-L6516) · [Before (L18099-L18130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L18099-L18130)

```diff
-             "written" !== XV && "downloaded" !== XV || (() => {
-               const VV = YP.NotificationProvider.showAlertPopup({
-                 title: "Recording saved",
-                 disableBackground: !0
-               });
-               setTimeout((() => {
-                 VV.tearDownNotification()
-               }), 1e3)
-             })()
-           }), []),
-           TX = (0, pV.useCallback)((VV => {
-             LV.gameBridge.send("replayAction", VV)
-           }), []),
-           wX = (0, pV.useCallback)((VV => {
-             sV((XV => VS(XV, VV)))
-           }), []),
- ... (16 more removed lines; see GitHub link above)
+             for (let UU = 0; UU < 3; UU++) qU[UU] = Math.min(qU[UU], MU.min[UU]), RU[UU] = Math.max(RU[UU], MU.max[UU]);
+             DU += MU.totalCount
+           }
+           return {
+             min: qU,
+             max: RU,
+             frequencies: yU,
+             totalCount: DU,
+             maxCount: VU
+           }
+         }
+ 
+         function cV(UU) {
+           return {
+             minX: UU.min[0],
+             maxX: UU.max[0],
+ ... (23 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L18132-L18517` → after: `L6518-L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6518-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6518-L6539) · [Before (L18132-L18517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L18132-L18517)

```diff
-           }), [kX, LX, wX]);
-         (0, hV.c)("replayUiActionRequested", nX);
-         const eX = (0, pV.useCallback)((VV => {
-             LV.gameBridge.send("setReplayCameraMode", VV)
-           }), []),
-           sX = rV ? bt.d : bt.k,
-           YX = RV && !MV ? bt.k : bt.d,
-           UX = RV && MV ? bt.k : bt.d;
-         return (0, ZV.jsxs)("div", {
-           className: "ReplayViewerOverlay",
-           children: [(0, ZV.jsx)(WS, {
-             enabled: yV
-           }), xV && (0, ZV.jsx)(DS, {}), (0, ZV.jsx)("input", {
-             ref: nV,
-             type: "file",
-             accept: QI.d,
- ... (370 more removed lines; see GitHub link above)
+             yU[UU] = DU
+           }
+           return {
+             ...oU,
+             values: yU
+           }
+         }
+ 
+         function Uk(UU, oU) {
+           const yU = {};
+           let qU = 0,
+             RU = 0;
+           const DU = (UU, yU) => UU >= oU.min[yU] && UU <= oU.max[yU];
+           for (const [VU, kU] of Object.entries(UU.frequencies)) {
+             const UU = Number(VU);
+             if (!DU(UU, 0)) continue;
+ ... (6 more added lines; see GitHub link above)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L18519-L18610` → after: `L6541-L6563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6541-L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6541-L6563) · [Before (L18519-L18610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L18519-L18610)

```diff
-             of dS.g) tV && !XV[PV] && (VV[tV] = "true");
-           return VV
-         }()
-     }
-     var AS = PV(36410),
-       yS = PV(2494),
-       xS = PV(10477);
-     const HS = new Set(Object.values(vp.o));
-     var mS = PV(10466),
-       Vg = PV(2502);
-     const Xg = (0, pV.memo)((function() {
-       var VV, XV, PV;
-       const tV = (0, UV.k)("customButtons");
-       (0, pV.useEffect)((() => tV ? (LV.gameBridge.send("bindCustomButtonKeys", tV.filter(xS.f).map((VV => {
-         let {
-           id: XV,
- ... (76 more removed lines; see GitHub link above)
+           }
+           return {
+             ...UU,
+             frequencies: yU,
+             totalCount: qU,
+             maxCount: RU
+           }
+         }
+ 
+         function yk(UU, oU) {
+           return oU > 0 ? Math.min(1, UU / oU) : 1
+         }
+ 
+         function qk(UU, oU, yU) {
+           const qU = {};
+           for (const [VU, kU] of Object.entries(UU.values)) {
+ ... (7 more added lines; see GitHub link above)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L18612-L18748` → after: `L6565-L6569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6565-L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6565-L6569) · [Before (L18612-L18748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L18612-L18748)

```diff
-             null === tV.current && LV.gameBridge.send("pressCustomButton", {
-               id: XV.id,
-               down: !0
-             }), tV.current = VV.pointerId
-           },
-           onPointerUp: SV,
-           onPointerCancel: SV,
-           showTouchTutorialPubSubId: !1,
-           showRedDotPubSubId: !1
-         }), XV.description && (0, ZV.jsx)("div", {
-           className: "CustomIconDescription SmallTextBold",
-           children: XV.description
-         })]
-       })
-     }
-     const tg = {
- ... (121 more removed lines; see GitHub link above)
+             qU[UU] = MU
+           }
+           return {
+             ...UU,
+             values: qU
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L18822-L18826` → after: `L6572-L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6572-L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6572-L6590) · [Before (L18822-L18826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L18822-L18826)

```diff
-       },
-       afterFrame: VV => {
-         const XV = setTimeout(VV, 0);
-         return () => {
-           clearTimeout(XV)
+ 
+         function Rk(UU) {
+           let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "positions";
+           if (UU.max <= 0) return [];
+           if ("positions" !== oU) return [{
+             count: 0,
+             position: 0
+           }, {
+             count: (yU = UU.max / 4, yU >= 10 ? Math.round(yU) : Number(yU.toPrecision(2))),
+             position: .5
+           }, {
+             count: "perPosition" === oU ? Number(UU.max.toPrecision(2)) : UU.max,
+             position: 1
+           }];
+           var yU;
+           return [...new Set([1, Math.max(1, Math.round(UU.max / 4)), UU.max])].map((oU => ({
+ ... (3 more added lines; see GitHub link above)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L18828-L18865` → after: `L6592-L6615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6592-L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6592-L6615) · [Before (L18828-L18865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L18828-L18865)

```diff
-       }
-     };
-     class ng {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tg.c,
-           XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wg,
-           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-         this.idle = VV, this.frames = XV, this.onHiddenMount = PV, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.shown = !1
-       }
-       request(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.shown ? (VV(), () => {}) : (XV ? this.waiting.unshift(VV) : this.waiting.push(VV), this.schedule(), () => {
-           const XV = this.waiting.indexOf(VV);
-           XV >= 0 && (this.waiting.splice(XV, 1), this.settle())
-         })
-       }
- ... (22 more removed lines; see GitHub link above)
+ 
+         function Dk(UU) {
+           let {
+             chip: oU,
+             onPick: yU,
+             buttonRef: qU
+           } = UU;
+           return (0, QU.jsxs)(FU.S, {
+             ref: qU,
+             className: "StudioHeatmapChip",
+             active: oU.isPicked,
+             pressed: oU.isPicked,
+             onClick: () => {
+               yU(oU.selection)
+             },
+             children: [(0, QU.jsx)("span", {
+ ... (8 more added lines; see GitHub link above)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L18867-L18904` → after: `L6617-L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6617-L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6617-L6707) · [Before (L18867-L18904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L18867-L18904)

```diff
-       }
-       settle() {
-         0 === this.waiting.length && this.stop()
-       }
-       stop() {
-         var VV, XV, PV;
-         null === (VV = this.cancelIdle) || void 0 === VV || VV.call(this), this.cancelIdle = null, null === (XV = this.cancelFrame) || void 0 === XV || XV.call(this), this.cancelFrame = null, null === (PV = this.cancelAfterFrame) || void 0 === PV || PV.call(this), this.cancelAfte … [truncated]
-       }
-     }
-     const eg = (0, pV.createContext)(null);
- 
-     function sg(VV) {
-       let {
-         children: XV,
-         first: PV = !1
-       } = VV;
- ... (22 more removed lines; see GitHub link above)
+ 
+         function Vk(UU) {
+           let {
+             eventTypes: oU,
+             selection: yU,
+             onPick: RU
+           } = UU;
+           const {
+             t: DU
+           } = (0, pU.J)(), VU = (0, qU.useRef)(null), {
+             chips: kU,
+             moreTypes: ZU
+           } = function(UU, oU) {
+             let yU = UU,
+               qU = [];
+             if (UU.length > uV) {
+ ... (75 more added lines; see GitHub link above)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L18906-L18938` → after: `L6709-L6765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6709-L6765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6709-L6765) · [Before (L18906-L18938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L18906-L18938)

```diff
-         })
-       })),
-       Ug = (0, pV.memo)((function() {
-         const {
-           isUiHidden: VV,
-           isUiHiddenByCamera: XV,
-           isUiHiddenByPostMatch: PV,
-           isChatFoldedByPostMatch: tV,
-           worldPanelHud: fV,
-           isTouchScreen: SV
-         } = (0, YV.k)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), gV = (0, zf.e)(), jV = MS(), cV = (0, wV.l)(), bV = (0, pV.useRef)(null), kV = (0, UV.k)("showKillfeed");
-         return function() {
-             const VV = (0, wV.l)();
-             (0, pV.useEffect)((() => VV.whenShown(nV)), [VV])
-           }(),
-           function() {
- ... (17 more removed lines; see GitHub link above)
+         }
+ 
+         function kk(UU) {
+           let {
+             eventType: oU,
+             selection: yU,
+             onPick: qU
+           } = UU;
+           const {
+             t: RU
+           } = (0, pU.J)(), DU = function(UU, oU, yU) {
+             return 0 === UU.values.length ? [] : [{
+               selection: {
+                 eventType: UU.eventType,
+                 eventValue: null
+               },
+ ... (41 more added lines; see GitHub link above)
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L18940-L19052` → after: `L6767-L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6767-L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6767-L6776) · [Before (L18940-L19052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L18940-L19052)

```diff
-               ref: bV,
-               className: IV()("InGameUi", {
-                 PreMounted: !cV.shown,
-                 Hidden: VV,
-                 HiddenByCamera: XV,
-                 HiddenByPostMatch: PV,
-                 ChatFoldedByPostMatch: tV,
-                 HiddenByWorldPanel: null !== fV,
-                 WorldPanelTouchControl: "touchControls" === fV
-               }),
-               ...jV,
-               children: [(0, ZV.jsxs)(sg, {
-                 children: [(0, ZV.jsx)(gg, {}), (0, ZV.jsx)(cp.c, {}), (0, ZV.jsx)(wp, {})]
-               }), (0, ZV.jsx)(wV.k, {
-                 children: (0, ZV.jsx)(np, {})
-               }), (0, ZV.jsxs)(sg, {
- ... (97 more removed lines; see GitHub link above)
+               className: "StudioHeatmapLayerTitle",
+               children: [(0, QU.jsx)("span", {
+                 className: "SmallTextLight",
+                 children: DU("Events")
+               }), null !== qU && (0, QU.jsx)(FU.S, {
+                 className: "StudioHeatmapClear",
+                 onClick: () => {
+                   RU(null)
+                 },
+                 children: DU("Clear")
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19059-L19062` → after: `L6779-L6788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6779-L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6779-L6788) · [Before (L19059-L19062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19059-L19062)

```diff
-               first: !0,
-               children: (0, ZV.jsx)(af.c, {})
-             }), (0, ZV.jsx)(wV.k, {
-               children: (0, ZV.jsx)(Cg, {})
+               eventTypes: yU,
+               selection: qU,
+               onPick: RU
+             }), (0, QU.jsx)("div", {
+               className: "StudioHeatmapLayerLine",
+               children: null !== qU && null !== VU && (0, QU.jsx)(kk, {
+                 eventType: VU,
+                 selection: qU,
+                 onPick: RU
+               })
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19065-L19131` → after: `L6791-L6862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6791-L6862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6791-L6862) · [Before (L19065-L19131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19065-L19131)

```diff
-       }));
- 
-     function Cg() {
-       return (0, pV.useEffect)((() => {
-         const VV = setTimeout((() => {
-           (0, kV.i)()
-         }), 0);
-         return () => {
-           clearTimeout(VV), kV.j.kY(!1)
-         }
-       }), []), null
-     }
-     const lg = (0, pV.memo)((function() {
-         const VV = (0, gV.j)("aimingOverlay", "none");
-         (0, KV.b)();
-         const XV = (0, UV.n)("middleTextUpper"),
- ... (51 more removed lines; see GitHub link above)
+         }
+         yU(7922);
+         var Zk = yU(4404);
+         const nk = .002;
+         const Tk = 48,
+           hk = 4096,
+           Pk = 16e6,
+           pk = .25,
+           mk = 8,
+           Ck = [.5, .25, .125, 0],
+           wk = 1.5,
+           Kk = 70,
+           Fk = 14,
+           ek = 18,
+           lk = 44;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19133` → after: `L6864-L6876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6864-L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6864-L6876) · [Before (L19133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19133)

```diff
-               IV = SV(XV), fV = tV.getBoundingClientRect().width
+             }
+           }(DU, kU)), [DU, kU]), vU = (0, qU.useMemo)((() => {
+             if (null === TU) return null;
+             return {
+               grid: qk(TU, RU, (UU => (0, dV.u)(UU, ZU, nU) > 0)),
+               scale: (0, dV.y)((0, dV.g)(TU))
+             }
+           }), [TU, RU, ZU, nU]), tU = Jk(DU, kU, rU, HU), gU = null !== aU && void 0 !== aU ? aU : tU, LU = 0 === rU.width || 0 === rU.height ? null : function(UU, oU) {
+             const yU = {
+               minX: Math.max(UU.minX, oU.minX),
+               maxX: Math.min(UU.maxX, oU.maxX),
+               minZ: Math.max(UU.minZ, oU.minZ),
+               maxZ: Math.min(UU.maxZ, oU.maxZ)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19135-L19214` → after: `L6878-L6902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6878-L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6878-L6902) · [Before (L19135-L19214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19135-L19214)

```diff
-           gV();
-           let jV = 0;
-           const ZV = () => {
-               cancelAnimationFrame(jV), jV = requestAnimationFrame(gV)
-             },
-             cV = new ResizeObserver((() => {
-               const {
-                 width: VV,
-                 height: XV
-               } = tV.getBoundingClientRect();
-               VV === fV && XV === IV || ZV()
-             }));
-           return cV.observe(tV), window.addEventListener("resize", ZV), () => {
-             cV.disconnect(), window.removeEventListener("resize", ZV), cancelAnimationFrame(jV), pV.style.removeProperty("zoom")
-           }
-         }), [VV, XV, PV, tV])
- ... (64 more removed lines; see GitHub link above)
+             return yU.minX > yU.maxX || yU.minZ > yU.maxZ ? null : yU
+           }(function(UU, oU, yU) {
+             return {
+               minX: UU.maxX - Math.ceil((yU.width - oU.x) / oU.scale) + 1,
+               maxX: UU.maxX - Math.floor(-oU.x / oU.scale),
+               minZ: UU.minZ + Math.floor(-oU.y / oU.scale),
+               maxZ: UU.minZ + Math.ceil((yU.height - oU.y) / oU.scale) - 1
+             }
+           }(DU, gU, rU), DU);
+           let IU = null;
+           if (null !== LU) {
+             const UU = Math.max((BU = gU.scale * (window.devicePixelRatio || 1), Math.max(1, Math.floor(1 / BU))), Ak(LU));
+             IU = function(UU, oU, yU) {
+               let qU = null;
+               for (const RU of UU) null === RU || RU.blocksPerPixel > yU || !Yk(RU.region, oU) || (null === qU || sk(RU.region) * rk(RU.region) < sk(qU.region) * rk(qU.region)) && (qU = RU);
+               return qU
+ ... (9 more added lines; see GitHub link above)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19216-L19231` → after: `L6904-L6953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6904-L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6904-L6953) · [Before (L19216-L19231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19216-L19231)

```diff
-         }), []), Xf(rV), (0, ZV.jsxs)(ZV.Fragment, {
-           children: [(0, ZV.jsxs)("div", {
-             className: IV()(Ap.f, {
-               Touchscreen: SV
-             }),
-             ref: rV,
-             children: [(0, ZV.jsxs)("div", {
-               className: "InGameHeader",
-               children: [(0, ZV.jsxs)("div", {
-                 className: "InGameHeaderLogo",
-                 onMouseDown: VV => {
-                   VV.stopPropagation(), VV.preventDefault()
-                 },
-                 onClick: () => {
-                   YV.b.set({
-                     openEverythingMenuName: vp.m.SETTINGS
+           var BU;
+           const jU = (0, qU.useMemo)((() => {
+               if (null === IU) return null;
+               let UU = NU.current;
+               null !== UU && UU.grid === RU && UU.backdrop === TU && UU.scale === ZU && UU.fullyOpaqueFrom === nU || (UU = {
+                 grid: RU,
+                 backdrop: TU,
+                 scale: ZU,
+                 fullyOpaqueFrom: nU,
+                 images: new Map
+               }, NU.current = UU);
+               const oU = Hk(IU),
+                 yU = UU.images.get(oU);
+               if (void 0 !== yU) return yU;
+               const qU = new Set([bU, zU.fitted, zU.whole, IU].flatMap((UU => null === UU ? [] : [Hk(UU)])));
+               for (const RU of UU.images.keys()) qU.has(RU) || UU.images.delete(RU);
+ ... (34 more added lines; see GitHub link above)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19234-L19266` → after: `L6969-L6993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6969-L6993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6969-L6993) · [Before (L19234-L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19234-L19266)

```diff
-                 children: [(0, ZV.jsx)(yf.d, {
-                   showFace: !0,
-                   loading: !1
-                 }), "bloxd.io"]
-               }), (0, ZV.jsx)("div", {
-                 className: "InGameHeaderSpacer"
-               }), (0, ZV.jsxs)("div", {
-                 className: "InGameHeaderGameName",
-                 children: [null === sV && (0, ZV.jsx)(yf.d, {}), null !== sV && (0, ZV.jsxs)(ZV.Fragment, {
-                   children: [sV, FV && ` ${FV}`]
-                 })]
-               }), (0, ZV.jsx)("div", {
-                 className: "InGameHeaderSpacer"
-               }), (0, ZV.jsx)("div", {
-                 className: "InGameHeaderLobbyName",
-                 children: nV
- ... (17 more removed lines; see GitHub link above)
+                 ZU = UU => {
+                   RU.current.delete(UU.pointerId), VU(RU.current.size > 0)
+                 };
+               return {
+                 isDragging: DU,
+                 pointerHandlers: {
+                   onPointerDown: UU => {
+                     kU && (UU.currentTarget.setPointerCapture(UU.pointerId), RU.current.set(UU.pointerId, MU(UU)), VU(!0), oU.onHover(null))
+                   },
+                   onPointerMove: UU => {
+                     const yU = MU(UU),
+                       qU = RU.current,
+                       DU = qU.get(UU.pointerId);
+                     if (void 0 !== DU) {
+                       var VU;
+                       if (1 === qU.size) null === (VU = oU.onDrag) || void 0 === VU || VU.call(oU, yU.x - DU.x, yU.y - DU.y);
+ ... (9 more added lines; see GitHub link above)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19268-L19296` → after: `L6995-L7081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR6995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L6995-L7081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L6995-L7081) · [Before (L19268-L19296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19268-L19296)

```diff
-                     },
-                     isLoading: null === CV
-                   })
-                 })
-               }), (0, ZV.jsx)(uI, {})]
-             }), (0, ZV.jsx)(Gf, {
-               show: tV.showFPS,
-               asText: fV
-             }), !cV && tV.showCoordinates && (0, ZV.jsx)(Rf, {}), !cV && tV.showChunkCoordinates && (0, ZV.jsx)(Mf, {}), (0, ZV.jsx)(iI, {})]
-           }), (0, ZV.jsx)("div", {
-             className: "TopLeftElements",
-             "data-holds-camera-keeper": "",
-             children: (0, ZV.jsx)("div", {
-               className: "InGameHeaderAndChat",
-               "data-holds-camera-keeper": "",
-               children: XV && (0, ZV.jsx)(HV.c, {})
- ... (13 more removed lines; see GitHub link above)
+                       qU.set(UU.pointerId, yU)
+                     } else oU.onHover(yU)
+                   },
+                   onPointerUp: ZU,
+                   onPointerCancel: ZU,
+                   onPointerLeave: () => {
+                     oU.onHover(null)
+                   }
+                 }
+               }
+             }(sU, {
+               onDrag: CU ? (UU, oU) => {
+                 OU((yU => {
+                   const qU = null !== yU && void 0 !== yU ? yU : tU;
+                   return {
+                     ...qU,
+ ... (71 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19298-L19307` → after: `L7083-L7124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7083-L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7083-L7124) · [Before (L19298-L19307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19298-L19307)

```diff
-             className: "RightInfoStack",
-             children: [tV && (0, ZV.jsx)(uV, {
-               goals: tV
-             }), (0, ZV.jsx)(dI, {
-               text: PV,
-               className: "RightInfoDiv",
-               children: (0, ZV.jsx)("div", {
-                 className: "RightInfoDivInner",
-                 children: (0, ZV.jsx)(jV.b, {
-                   text: PV.content
+             children: [(0, QU.jsx)("canvas", {
+               className: VU()("StudioHeatmapMapCanvas", {
+                 StudioHeatmapMapCanvasPannable: CU,
+                 StudioHeatmapMapCanvasDragging: uU
+               }),
+               ref: sU,
+               ...XU
+             }), null !== YU && (0, QU.jsx)("div", {
+               className: "StudioHeatmapMapReadout SmallTextLight",
+               style: HU ? {
+                 left: `calc(${lk}px + 0.5rem)`
+               } : void 0,
+               children: null === mU ? KU("studio:heatmapColumnReadout", {
+                 x: YU.x,
+                 z: YU.z,
+                 count: (0, MU.J)(EU)
+ ... (26 more added lines; see GitHub link above)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19309` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7126) · [Before (L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19309)

```diff
-               })
+               })]
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19312-L19506` → after: `L7129-L7200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7129-L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7129-L7200) · [Before (L19312-L19506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19312-L19506)

```diff
-         }) : null
-       }))
-   },
-   6285: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => SV
-     });
-     var tV = PV(70),
-       pV = PV(396),
-       fV = PV(2288),
-       IV = PV(1452);
- 
-     function SV(VV) {
-       let {
-         text: XV
-       } = VV;
- ... (179 more removed lines; see GitHub link above)
+         }
+ 
+         function Jk(UU, oU, yU, qU) {
+           const RU = qU ? lk : 0,
+             DU = qU ? ek : 0,
+             VU = Math.max(1, yU.width - RU - (qU ? ek : 0)),
+             kU = Math.max(1, yU.height - 2 * DU),
+             MU = Math.min(VU / sk(oU), kU / rk(oU));
+           return {
+             x: RU + (VU - sk(oU) * MU) / 2 - (UU.maxX - oU.maxX) * MU,
+             y: DU + (kU - rk(oU) * MU) / 2 - (oU.minZ - UU.minZ) * MU,
+             scale: MU
+           }
+         }
+ 
+         function Gk(UU, oU, yU, qU, RU) {
+ ... (56 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19589-L19608` → after: `L7203-L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7203-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7203-L7229) · [Before (L19589-L19608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19589-L19608)

```diff
-         }), [VV, XV, PV])
-       }(gV, wV, PV);
-       const [eV, YV] = (0, fV.d)("changedHotbarUsingNumkeys", !0), UV = (0, sV.d)("hotbar", (VV => VV.selectedSlot)), rV = null !== UV && void 0 !== UV ? UV : VV, vV = (0, pV.c)(), DV = (0, tV.useRef)(null), BV = (0, bV.j)("pointerLockUpdate", Boolean(document.pointerLockElement) … [truncated]
-       (0, bV.f)("inventoryDraggedItemUpdated", (VV => {
-         DV.current = VV, vV()
-       })), (0, sV.c)("hotbarScrolled", (VV => {
-         null === UV && oV(VV)
-       })), (0, sV.c)("hotbarSlotRequested", (VV => {
-         QV(VV), YV(!1)
-       })), (0, sV.c)("numberKeyPressed", (() => {
-         YV(!1)
-       })), (0, sV.c)("hotbarDropRequested", (VV => {
-         const XV = FV.gameBridge.latest("hotbar").items[rV];
-         if (XV) {
-           var PV;
-           const tV = VV && null !== (PV = XV.amount) && void 0 !== PV ? PV : 1;
- ... (4 more removed lines; see GitHub link above)
+           const nU = MU.createImageData(DU, VU);
+           return ZU.forEach(((UU, oU) => {
+             const qU = UU > 0 ? yU(UU) : null;
+             if (null === qU) return;
+             const [RU, DU, VU, kU] = qU;
+             nU.data[4 * oU] = RU, nU.data[4 * oU + 1] = DU, nU.data[4 * oU + 2] = VU, nU.data[4 * oU + 3] = Math.round(255 * kU)
+           })), MU.putImageData(nU, 0, 0), {
+             ...oU,
+             canvas: kU
+           }
+         }
+ 
+         function xk(UU) {
+           let {
+             categories: oU,
+             getCategoryLabel: yU,
+ ... (11 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19611-L19635` → after: `L7232-L7260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7232-L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7232-L7260) · [Before (L19611-L19635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19611-L19635)

```diff
-       }));
-       const QV = VV => {
-           FV.gameBridge.send("selectHotbarSlot", VV), XV(VV)
-         },
-         oV = VV => {
-           QV((rV + VV + KV.p) % KV.p)
-         };
-       let JV, NV = null,
-         MV = null,
-         AV = VV => VV => {},
-         yV = VV => XV => {
-           QV(VV)
-         },
-         xV = VV => VV => {},
-         HV = [];
-       if (kV) {
- ... (9 more removed lines; see GitHub link above)
+ 
+         function Nk(UU) {
+           let {
+             category: oU,
+             label: yU,
+             onPick: RU
+           } = UU;
+           const DU = (0, qU.useMemo)((() => (0, dV.T)(oU.heatmap)), [oU.heatmap]),
+             VU = (0, qU.useMemo)((() => cV(oU.heatmap)), [oU]),
+             kU = (0, qU.useMemo)((() => (0, dV.e)(DU)), [DU]),
+             MU = (0, qU.useMemo)((() => (0, dV.y)((0, dV.g)(DU))), [DU]);
+           return (0, QU.jsxs)("button", {
+             className: "StudioHeatmapTile",
+             onClick: RU,
+             children: [(0, QU.jsx)("span", {
+               className: "StudioHeatmapTileName SmallTextLight",
+ ... (13 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19637-L19657` → after: `L7262-L7287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7262-L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7262-L7287) · [Before (L19637-L19657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19637-L19657)

```diff
-         });
-         NV = VV.draggedInfo, MV = VV.specialItemInfo, AV = VV.setHovered, yV = VV.pointerDown, xV = VV.pointerUp, JV = VV.variation, HV = null !== (mV = VV.craftFlyAnims) && void 0 !== mV ? mV : []
-       }
-       return (0, CV.jsxs)("div", {
-         className: TV()("HotBarContainer", {
-           Touch: gV,
-           PopupOpen: gV && ZV,
-           KeysAbove: wV
-         }),
-         children: [(0, CV.jsxs)("div", {
-           className: TV()("HotBar", {
-             HoverDisabled: BV
-           }),
-           children: [gV && (0, CV.jsxs)(CV.Fragment, {
-             children: [(0, CV.jsx)(qV, {
-               useFullInventory: PV,
- ... (5 more removed lines; see GitHub link above)
+         }
+ 
+         function zk(UU) {
+           let {
+             hasSchematic: oU,
+             status: yU,
+             onUpload: RU,
+             pB: DU
+           } = UU;
+           const {
+             t: VU
+           } = (0, pU.J)(), kU = (0, qU.useRef)(null);
+           return (0, QU.jsxs)(QU.Fragment, {
+             children: [null !== yU && (0, QU.jsx)("span", {
+               className: "StudioHeatmapSchematicStatus SmallTextLight",
+               children: yU
+ ... (10 more added lines; see GitHub link above)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19659-L19693` → after: `L7289-L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7289-L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7289-L7296) · [Before (L19659-L19693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19659-L19693)

```diff
-             })]
-           }), !gV && (0, CV.jsxs)(CV.Fragment, {
-             children: [(0, CV.jsx)(GV, {}), (0, CV.jsx)("div", {
-               className: "HotBarFiller"
-             })]
-           }), (0, CV.jsx)("div", {
-             className: "HotBarGameItemsContainer",
-             children: new Array(10).fill(0).map(((VV, XV) => (0, CV.jsx)(nV.c, {
-               idx: XV,
-               draggedInfo: NV,
-               specialItemInfo: MV,
-               craftFlyHoldbackInfo: (0, EV.g)(HV, XV),
-               setHovered: AV(XV),
-               pointerDown: yV(XV),
-               pointerUp: xV(XV),
-               variation: JV,
- ... (19 more removed lines; see GitHub link above)
+             }), oU && (0, QU.jsxs)(FU.S, {
+               onClick: DU,
+               children: [(0, QU.jsx)(eU.c, {
+                 name: "xmark"
+               }), VU("Remove schematic")]
+             }), (0, QU.jsxs)(FU.S, {
+               onClick: () => {
+                 (0, mq.f)(kU.current)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19695` → after: `L7298-L7300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7298-L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7298-L7300) · [Before (L19695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19695)

```diff
-               children: (0, CV.jsx)(RV, {})
+               children: [(0, QU.jsx)(eU.c, {
+                 name: "upload"
+               }), VU("Upload schematic")]
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L19787-L20024` → after: `L7303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7303) · [Before (L19787-L20024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L19787-L20024)

```diff
-         })
-       }));
- 
-     function JV(VV) {
-       let {
-         player: XV
-       } = VV;
-       return XV.some((VV => null !== VV && ZV.gd.includes(VV.name)))
-     }
- 
-     function NV(VV) {
-       VV.creative || kV.l.getItem("LogInInventoryRedDotTutorialComplete") || (JV(VV) ? (cV.j.mZ("RedDotOpenInventoryIcon", !0), cV.j.mZ("TouchTutorialOpenInventoryIcon", !0)) : (cV.j.mZ("RedDotOpenInventoryIcon", !1), cV.j.mZ("TouchTutorialOpenInventoryIcon", !1)))
-     }
-     const RV = (0, tV.memo)((function(VV) {
-       let {
-         touchKey: XV = !1
- ... (222 more removed lines; see GitHub link above)
+         }
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20026-L20080` → after: `L7305-L7315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7305-L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7305-L7315) · [Before (L20026-L20080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20026-L20080)

```diff
-             function nV(VV, PV) {
-               if (jV[VV] && void 0 !== jV[VV][PV]) {
-                 if ("name" === PV) {
-                   const {
-                     name: tV,
-                     cosmetics: pV
-                   } = XV.byId[VV];
-                   return (0, EV.jsxs)("div", {
-                     className: "PlayerPfpAndName",
-                     children: [pV && (0, EV.jsx)(sV.b, {
-                       cosmetics: pV
-                     }), " ", (0, EV.jsx)(fV.b, {
-                       text: jV[VV][PV],
-                       friendBadgeFor: (0, eV.e)(tV, SV) ? tV : void 0
-                     })]
-                   })
- ... (39 more removed lines; see GitHub link above)
+         function vk(UU) {
+           const oU = Math.floor(UU / 3600),
+             yU = Math.floor(UU % 3600 / 60),
+             qU = String(UU % 60).padStart(2, "0");
+           return oU > 0 ? `${oU}:${String(yU).padStart(2,"0")}:${qU}` : `${yU}:${qU}`
+         }
+ 
+         function tk(UU, oU, yU) {
+           return null === yU ? function(UU, oU) {
+             return 1 === oU ? UU("studio:heatmapPositionCountOne") : UU("studio:heatmapPositionCount", {
+               count: (0, MU.J)(oU)
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20082-L20109` → after: `L7317-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7317-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7317-L7319) · [Before (L20082-L20109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20082-L20109)

```diff
-           }()
-         })
-       })
-     }));
- 
-     function FV(VV) {
-       let {
-         playerId: XV,
-         playerName: PV,
-         isOtherPlayer: pV,
-         opensProfileCard: fV,
-         lobbyLeaderboardInfo: IV,
-         getPlayerValue: gV,
-         playerColors: eV
-       } = VV;
-       const sV = (0, tV.useRef)(null);
- ... (12 more removed lines; see GitHub link above)
+           }(UU, oU) : function(UU, oU) {
+             return 1 === oU ? UU("studio:heatmapEventCountOne") : UU("studio:heatmapEventCount", {
+               count: (0, MU.J)(oU)
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20111-L20230` → after: `L7321-L7322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7321-L7322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7321-L7322) · [Before (L20111-L20230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20111-L20230)

```diff
-           }
-         },
-         UV = () => ({
-           ...(0, bV.g)(XV, PV),
-           showLocation: !1,
-           status: null,
-           extraActions: [YV],
-           moderationActions: null === PV ? [] : (0, wV.c)(PV),
-           friendRequestSource: "leaderboard"
-         });
-       return (0, EV.jsxs)("tr", {
-         ref: sV,
-         "data-pad-focusable": fV || void 0,
-         [cV.i]: fV || void 0,
-         onClick: fV ? () => {
-           var VV;
- ... (104 more removed lines; see GitHub link above)
+           }(UU, oU)
+         }
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20232-L20267` → after: `L7324-L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7324-L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7324-L7325) · [Before (L20232-L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20232-L20267)

```diff
-     function ZV(VV, XV) {
-       if (null === VV) return [];
-       const PV = [],
-         tV = function(VV, XV) {
-           var PV, tV;
-           return null !== (PV = null !== (tV = VV.here.find((VV => VV.name === XV))) && void 0 !== tV ? tV : VV.away.find((VV => VV.name === XV))) && void 0 !== PV ? PV : null
-         }(VV, XV);
-       var fV, SV;
-       null !== tV && void 0 !== tV && tV.can.kick && PV.push((fV = XV, SV = tV.can.ban, {
-         kind: "act",
-         icon: "person-falling-burst",
-         text: "lobbyManageEntry:kick",
-         destructive: !1,
-         confirm: null,
-         analyticsClick: {
-           id: "lobby_manage.kick",
- ... (20 more removed lines; see GitHub link above)
+         function gk(UU) {
+           return String(Number(UU.toPrecision(2)))
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20269-L20353` → after: `L7327-L7343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7327-L7343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7327-L7343) · [Before (L20269-L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20269-L20353)

```diff
-       }), PV
-     }
- 
-     function cV(VV) {
-       var XV;
-       return ZV(null !== (XV = tV.c.get("lobbyManage")) && void 0 !== XV ? XV : null, VV)
-     }
-   },
-   39471: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => ZV,
-       f: () => gV
-     });
-     var tV = PV(1763),
-       pV = PV(2323),
-       fV = PV(2298);
- ... (69 more removed lines; see GitHub link above)
+ 
+         function Lk(UU, oU) {
+           return (yU, qU, RU) => {
+             var DU, VU;
+             if (null === oU) return UU("studio:heatmapEventColumnReadout", {
+               x: yU,
+               z: qU,
+               count: (0, MU.J)(RU)
+             });
+             const kU = null !== (DU = null === (VU = oU.values[yU]) || void 0 === VU ? void 0 : VU[qU]) && void 0 !== DU ? DU : 0;
+             return UU("studio:heatmapEventColumnReadoutWithPlayers", {
+               x: yU,
+               z: qU,
+               count: (0, MU.J)(RU),
+               players: (0, MU.J)(kU)
+             })
+ ... (1 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20355-L20361` → after: `L7345-L7363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7345-L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7345-L7363) · [Before (L20355-L20361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20355-L20361)

```diff
-         return VV
-       }
-       statusOf(VV, XV) {
-         const PV = this.statuses.get(VV);
-         return !PV || PV.until <= XV ? null : {
-           ok: PV.ok,
-           text: PV.text
+ 
+         function Ik(UU, oU) {
+           return (yU, qU, RU, DU) => {
+             var VU, kU, ZU;
+             if (null === oU) return UU("studio:heatmapEventBlockReadout", {
+               x: yU,
+               y: qU,
+               z: RU,
+               count: (0, MU.J)(DU)
+             });
+             const nU = null !== (VU = null === (kU = oU.frequencies[yU]) || void 0 === kU || null === (ZU = kU[qU]) || void 0 === ZU ? void 0 : ZU[RU]) && void 0 !== VU ? VU : 0;
+             return UU("studio:heatmapEventBlockReadoutWithPlayers", {
+               x: yU,
+               y: qU,
+               z: RU,
+               count: (0, MU.J)(DU),
+ ... (3 more added lines; see GitHub link above)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20413-L20532` → after: `L7366-L7375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7366-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7366-L7375) · [Before (L20413-L20532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20413-L20532)

```diff
-     function SV(VV, XV) {
-       const PV = VV.here.find((VV => VV.name === XV));
-       if (PV) return {
-         section: "here",
-         player: PV
-       };
-       const tV = VV.banned.find((VV => VV.name === XV));
-       if (tV) return {
-         section: "banned",
-         bannedAt: tV.at
-       };
-       const pV = VV.away.find((VV => VV.name === XV));
-       return pV ? {
-         section: "away",
-         player: pV
-       } : {
- ... (104 more removed lines; see GitHub link above)
+         function Bk(UU, oU, yU) {
+           return (qU, RU, DU) => {
+             var VU, kU, ZU, nU;
+             return UU("studio:heatmapPerPositionColumnReadout", {
+               x: qU,
+               z: RU,
+               share: gk(DU),
+               count: (0, MU.J)(null !== (VU = null === (kU = oU.values[qU]) || void 0 === kU ? void 0 : kU[RU]) && void 0 !== VU ? VU : 0),
+               players: (0, MU.J)(null !== (ZU = null === (nU = yU.values[qU]) || void 0 === nU ? void 0 : nU[RU]) && void 0 !== ZU ? ZU : 0)
+             })
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20534-L20538` → after: `L7377-L7389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7377-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7377-L7389) · [Before (L20534-L20538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20534-L20538)

```diff
-         }, {
-           key: `${VV.team}-2`,
-           group: {
-             ...VV,
-             rows: VV.rows.slice(PV)
+         }
+ 
+         function jk(UU, oU, yU) {
+           return (qU, RU, DU, VU) => {
+             var kU, ZU, nU, TU, hU, PU;
+             return UU("studio:heatmapPerPositionBlockReadout", {
+               x: qU,
+               y: RU,
+               z: DU,
+               share: gk(VU),
+               count: (0, MU.J)(null !== (kU = null === (ZU = oU.frequencies[qU]) || void 0 === ZU || null === (nU = ZU[RU]) || void 0 === nU ? void 0 : nU[DU]) && void 0 !== kU ? kU : 0),
+               players: (0, MU.J)(null !== (TU = null === (hU = yU.frequencies[qU]) || void 0 === hU || null === (PU = hU[RU]) || void 0 === PU ? void 0 : PU[DU]) && void 0 !== TU ? TU : 0)
+             })
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20540-L20666` → after: `L7391-L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7391-L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7391-L7400) · [Before (L20540-L20666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20540-L20666)

```diff
-         }]
-       }));
-       return (0, bV.jsx)("div", {
-         className: pV()("PostMatchScoreboard", {
-           SingleTable: 1 === PV.length
-         }),
-         children: PV.map((VV => (0, bV.jsx)(nV, {
-           view: XV,
-           group: VV.group
-         }, VV.key)))
-       })
-     }
- 
-     function nV(VV) {
-       var XV;
-       let {
- ... (111 more removed lines; see GitHub link above)
+         }
+ 
+         function Sk(UU, oU) {
+           return null !== oU && void 0 !== oU ? oU : UU("Positions per Block")
+         }
+ 
+         function dk(UU, oU, yU, qU, RU) {
+           return UU("studio:heatmapTimeSliderText", {
+             time: vk(oU * yU),
+             count: tk(UU, qU, RU)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20668-L20944` → after: `L7402-L7406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7402-L7406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7402-L7406) · [Before (L20668-L20944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20668-L20944)

```diff
-         })]
-       })
-     }
-   },
-   39519: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => lV,
-       c: () => nV,
-       d: () => UV
-     });
-     const tV = !0;
-     var pV = PV(306),
-       fV = PV(1574),
-       IV = (PV(2323), PV(2298), PV(1516)),
-       SV = PV(1728),
-       gV = PV(3354),
- ... (261 more removed lines; see GitHub link above)
+         }
+ 
+         function uk(UU) {
+           let {
+             title: oU,
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20946-L20997` → after: `L7408-L7414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7408-L7414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7408-L7414) · [Before (L20946-L20997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20946-L20997)

```diff
-             rotation: TV,
-             Et: wV
-           } = null !== XV && void 0 !== XV ? XV : {},
-           nV = (0, IV.d)();
-         return (0, tV.useEffect)((() => {
-           const VV = nV.onFrame((() => {
-             var VV, XV;
-             const tV = nV.getState();
-             if (!tV.isActive || !pV.current) return;
-             const fV = tV.state,
-               IV = null !== (VV = fV.timeRemaining) && void 0 !== VV ? VV : 0,
-               SV = null !== (XV = fV.Ct) && void 0 !== XV ? XV : 1,
-               jV = cV * (1 - IV / SV);
-             pV.current.style.strokeDashoffset = `${jV}`, PV.current && (PV.current.style.opacity = IV > 0 ? "1" : "0"), gV.current && kV && (gV.current.textContent = `${(IV/1e3).toFixed(1)}s`)
-           }));
-           return () => {
- ... (36 more removed lines; see GitHub link above)
+             kind: qU = "positions"
+           } = UU;
+           return (0, QU.jsxs)("div", {
+             className: "StudioHeatmapLegendKey",
+             children: [(0, QU.jsx)("span", {
+               className: "StudioHeatmapLegendTitle",
+               children: oU
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L20999-L21016` → after: `L7416-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7416-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7416-L7431) · [Before (L20999-L21016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L20999-L21016)

```diff
-               className: "QTETimedClickCenterContent",
-               children: (0, SV.jsx)(fV.b, {
-                 text: [{
-                   icon: bV
-                 }],
-                 className: ZV()("QTETimedClickInnerText", {
-                   QTETimedClickBreathe: wV
-                 })
-               })
-             })]
-           }), (0, SV.jsxs)("div", {
-             className: "QTETimedClickRightTextContainer",
-             children: [(0, SV.jsx)(fV.b, {
-               text: jV,
-               className: "QTETimedClickLabelText"
-             }), kV && (0, SV.jsx)("span", {
- ... (2 more removed lines; see GitHub link above)
+               className: "StudioHeatmapLegendGradient",
+               style: {
+                 background: (0, dV.r)()
+               }
+             }), null !== yU && yU.max > 0 && (0, QU.jsx)("div", {
+               className: "StudioHeatmapLegendTicks",
+               children: Rk(yU, qU).map((UU => {
+                 const oU = 100 * UU.position + "%";
+                 return (0, QU.jsx)("span", {
+                   style: {
+                     left: oU,
+                     transform: `translateX(-${oU})`
+                   },
+                   children: "perPosition" === qU ? gk(UU.count) : (0, MU.J)(UU.count)
+                 }, UU.count)
+               }))
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L21018-L21061` → after: `L7433-L7444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7433-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7433-L7444) · [Before (L21018-L21061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L21018-L21061)

```diff
-           })]
-         })
-       })),
-       kV = (0, tV.memo)((function(VV) {
-         let {
-           initialParameters: XV
-         } = VV;
-         const PV = (0, tV.useRef)(null),
-           pV = (0, tV.useRef)(null),
-           gV = (0, tV.useRef)(null),
-           jV = (0, tV.useRef)(!1),
-           ZV = XV.description,
-           cV = null === XV || void 0 === XV ? void 0 : XV.icon,
-           bV = (0, IV.d)();
-         return (0, tV.useEffect)((() => {
-           const VV = bV.onFrame((() => {
- ... (28 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function Xk() {
+           const {
+             t: UU
+           } = (0, pU.J)();
+           return (0, QU.jsxs)("div", {
+             className: "StudioHeatmapLegendKey StudioHeatmapPlayersKey",
+             children: [(0, QU.jsx)("span", {
+               className: "StudioHeatmapLegendTitle",
+               children: UU("Where players were")
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L21063-L21123` → after: `L7446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7446) · [Before (L21063-L21123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L21063-L21123)

```diff
-               className: "QTEGravityBarMover",
-               ref: pV,
-               children: (0, SV.jsx)("span", {
-                 children: cV && (0, SV.jsx)(fV.b, {
-                   text: [{
-                     icon: cV,
-                     style: {
-                       fontSize: "4rem"
-                     }
-                   }]
-                 })
-               })
-             })]
-           })]
-         })
-       }));
- ... (45 more removed lines; see GitHub link above)
+               className: "StudioHeatmapLegendGradient",
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L21125-L21126` → after: `L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7448) · [Before (L21125-L21126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L21125-L21126)

```diff
-                 left: `${bV}%`,
-                 width: `${kV}%`
+                 background: (0, dV.i)()
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L21228-L21449` → after: `L7451-L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7451-L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7451-L7452) · [Before (L21228-L21449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L21228-L21449)

```diff
-           }), jV.length > 0 && (0, SV.jsx)("div", {
-             className: "QTERhythmClickProgress",
-             children: jV.map(((VV, XV) => (0, SV.jsx)("div", {
-               className: "QTERhythmClickDot" + ("miss" === VV ? " QTERhythmClickDot--miss" : " QTERhythmClickDot--pendingMiss")
-             }, XV)))
-           }), (0, SV.jsx)("div", {
-             className: "QTERhythmClickLabel",
-             children: (0, SV.jsx)(fV.b, {
-               text: cV
-             })
-           })]
-         })
-       }));
- 
-     function nV(VV) {
-       let {
- ... (206 more removed lines; see GitHub link above)
+           })
+         }
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L21451-L21548` → after: `L7454-L7466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7454-L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7454-L7466) · [Before (L21451-L21548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L21451-L21548)

```diff
-       function vV() {
-         return !OV && (uV(), !0)
-       }
-       return (0, pV.f)("PlayerPhysicsTypeUpdate", (VV => {
-         VV !== zV.current && (zV.current = VV, VV === IV.o.SLEEPING ? (aV.current || (WV.current = jV.gameBridge.lookup("cameraZoom", null), aV.current = !0), dV.current = !0, jV.gameBridge.send("setCameraZoom", 3), PV(!0), EV(function() {
-           for (const VV of jV.gameBridge.lookup("blocksStandingOn", null)) {
-             if (kV.e.leafBeds.includes(VV)) return console.log(`Found leaf bed: ${VV}`), 1;
-             if (kV.e.woolBeds.includes(VV)) return console.log(`Found woold bed: ${VV}`), 2;
-             if (kV.e.strongBeds.includes(VV)) return console.log(`Found strong bed ${VV}`), 3
-           }
-           return 1
-         }())) : (aV.current = !1, PV(!1), UV(null), EV(1)))
-       })), (0, fV.useEffect)((() => () => {
-         (0, gV.p)(YV)
-       }), []), (0, fV.useEffect)((() => {
-         XV ? (0, gV.t)(YV) : ((0, gV.p)(YV), dV.current && (jV.gameBridge.send("setCameraZoom", WV.current), dV.current = !1))
- ... (82 more removed lines; see GitHub link above)
+         function Ek() {
+           const {
+             t: UU
+           } = (0, pU.J)();
+           return (0, QU.jsxs)("div", {
+             className: "StudioHeatmapLegend SmallTextLight",
+             children: [(0, QU.jsx)(uk, {
+               title: Sk(UU, null),
+               scale: null
+             }), (0, QU.jsx)(IU.e, {
+               className: "StudioHeatmapLegendInfo",
+               hoverInfo: UU("Each map is coloured against its own busiest block. Click a map to see it larger."),
+               placement: "top"
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L21551-L21702` → after: `L7469-L7509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7469-L7509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7469-L7509) · [Before (L21551-L21702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L21551-L21702)

```diff
-         })
-       })
-     }
-     const CV = (0, fV.memo)((function(VV) {
-       let {
-         children: XV,
-         restedEffect: PV,
-         aZ: tV,
-         setChosenRestedEffect: pV
-       } = VV;
-       return PV === tV ? (0, sV.jsx)(cV.k, {
-         onClick: VV => {
-           VV.stopPropagation()
-         },
-         children: XV
-       }) : (0, sV.jsx)(cV.e, {
- ... (136 more removed lines; see GitHub link above)
+         }
+         const Wk = 48,
+           ck = [10, 20, 30, 60, 120, 300, 600, 900, 1800, 3600];
+ 
+         function ik(UU, oU, yU) {
+           const qU = null !== UU && void 0 !== UU ? UU : oU > 0 ? -1 : yU + 1;
+           return Math.min(yU, Math.max(0, qU + oU))
+         }
+ 
+         function fk(UU) {
+           var oU, yU;
+           let {
+             timeline: RU,
+             eventName: DU,
+             pickedInterval: kU,
+             onPick: MU
+ ... (25 more added lines; see GitHub link above)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L21704-L21841` → after: `L7511-L7515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7511-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7511-L7515) · [Before (L21704-L21841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L21704-L21841)

```diff
-             className: "SoundCue SoundCueIdle"
-           }, XV)))
-         })
-       })),
-       KV = (0, tV.memo)((function() {
-         const {
-           clientEscMenuOptions: VV
-         } = (0, pV.k)(["clientEscMenuOptions"]);
-         return VV.showSoundDirections ? (0, cV.jsxs)(cV.Fragment, {
-           children: [(0, cV.jsx)(FV, {}), (0, cV.jsx)(rV, {})]
-         }) : null
-       })),
-       rV = (0, tV.memo)((function() {
-         const [VV, XV] = (0, tV.useState)((() => {
-           var VV;
-           return null === (VV = jV.gameBridge.latest("localPlayerAlive")) || void 0 === VV || VV
- ... (122 more removed lines; see GitHub link above)
+             onPointerMove: UU => {
+               if (hU.current) {
+                 const oU = eU(UU.clientX);
+                 oU !== kU && MU(oU)
+               }
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L21843-L21847` → after: `L7517-L7518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7517-L7518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7517-L7518) · [Before (L21843-L21847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L21843-L21847)

```diff
-             children: IV("tutorial:back")
-           }), !pV && (0, kV.jsx)(gV.d, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               (0, bV.f)(PV)
+             onPointerUp: () => {
+               hU.current = !1
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L21849-L21854` → after: `L7520-L7521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7520-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7520-L7521) · [Before (L21849-L21854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L21849-L21854)

```diff
-             padDefaultFocus: !0,
-             children: IV(SV ? "tutorial:done" : "tutorial:next")
-           }), !SV && (0, kV.jsx)(gV.e, {
-             className: "TutorialStepButton",
-             onClick: () => {
-               (0, bV.m)(XV)
+             onPointerCancel: () => {
+               hU.current = !1
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L21856-L22326` → after: `L7523-L7535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7523-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7523-L7535) · [Before (L21856-L22326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L21856-L22326)

```diff
-             children: IV("tutorial:skip")
-           })]
-         })]
-       })
-     }
-     const YV = 6;
- 
-     function UV(VV) {
-       let {
-         rect: XV,
-         margin: PV
-       } = VV;
-       const tV = Math.max(0, XV.top - PV),
-         pV = XV.bottom + PV,
-         fV = Math.max(0, XV.left - PV),
-         IV = XV.right + PV;
- ... (455 more removed lines; see GitHub link above)
+             children: (0, QU.jsxs)("div", {
+               className: "StudioHeatmapTimeAxisTrack",
+               ref: nU,
+               children: [(0, QU.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLine"
+               }), (0, QU.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisPicked",
+                 style: null === kU ? {
+                   left: "0%",
+                   right: "0%"
+                 } : {
+                   left: kU / CU * 100 + "%",
+                   right: 100 * (1 - (kU + 1) / CU) + "%"
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L22328-L22400` → after: `L7537-L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7537-L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7537-L7566) · [Before (L22328-L22400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L22328-L22400)

```diff
-               })
-             })]
-           })
-         })
-       })
-     }
-   },
-   39640: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => LV
-     });
-     var tV = PV(70),
-       pV = PV(1338),
-       fV = PV(2219),
-       IV = PV(112),
-       SV = PV(24),
- ... (57 more removed lines; see GitHub link above)
+               }), rU.map((UU => (0, QU.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLabel SmallTextLight",
+                 style: {
+                   left: UU / wU * 100 + "%"
+                 },
+                 children: vk(UU)
+               }, UU))), (0, QU.jsx)("div", {
+                 className: VU()("StudioHeatmapTimeAxisPoint", {
+                   StudioHeatmapTimeAxisPointIdle: null === kU
+                 }),
+                 style: {
+                   left: 100 * aU + "%"
+                 },
+                 role: "slider",
+                 tabIndex: 0,
+                 "aria-label": ZU("Time into the game"),
+ ... (14 more added lines; see GitHub link above)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L22402` → after: `L7568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7568) · [Before (L22402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L22402)

```diff
-               }
+               })]
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L22404-L22436` → after: `L7570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7570) · [Before (L22404-L22436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L22404-L22436)

```diff
-           },
-           children: [(0, kV.jsx)(bV.e, {
-             name: eV ? "check" : CV ? "up-from-bracket" : "copy"
-           }), " ", LV(eV ? "general:copied" : CV ? "worldSocial:share" : "general:copy")]
-         })]
-       })
-     }
-   },
-   39654: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => kV,
-       g: () => bV,
-       i: () => cV
-     });
-     var tV = PV(663),
-       pV = PV(1338),
- ... (17 more removed lines; see GitHub link above)
+           })
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L22438-L22576` → after: `L7572-L7577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7572-L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7572-L7577) · [Before (L22438-L22576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L22438-L22576)

```diff
-       }
-     }
- 
-     function bV(VV) {
-       let {
-         player: XV,
-         isFriend: PV = !1,
-         status: tV,
-         showLocation: gV = void 0 === tV,
-         rc: cV,
-         onSendFriendRequest: bV,
-         actions: kV,
-         zIndex: LV
-       } = VV;
-       const {
-         t: TV
- ... (123 more removed lines; see GitHub link above)
+         var UM = yU(7928);
+         const oM = 500;
+         const yM = (0, qU.lazy)((() => Promise.all([yU.e(290), yU.e(289), yU.e(315), yU.e(316), yU.e(313), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(325), yU.e(319), yU.e(287), yU.e(311)]).then((() => yU(43212)))));
+ 
+         function qM(UU) {
+           var oU, yU;
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L22578-L22596` → after: `L7579-L7626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7579-L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7579-L7626) · [Before (L22578-L22596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L22578-L22596)

```diff
-             quiet: tV = !1,
-             onAnswer: IV
-           } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-           const SV = bV.current;
-           if (null === SV) return !1;
-           YV(PV(SV)), LV.current > 0 && (TV.current = !0), LV.current++;
-           const gV = await pV.d.setSocialSettings(VV, XV);
-           LV.current--;
-           const jV = !("error" in gV);
-           if (!wV.current) return jV;
-           if (null === IV || void 0 === IV || IV(gV), tV);
-           else if ("error" in gV) fV.i.showMessage({
-             translationKey: gV.error
-           });
-           else
-             for (const VV of gV.notFound) fV.i.showMessage({
- ... (3 more removed lines; see GitHub link above)
+             category: RU,
+             eventName: DU,
+             timelineState: kU,
+             timelineProgress: MU,
+             playersTimeline: ZU,
+             pickedInterval: nU,
+             onPickInterval: TU,
+             is3D: hU,
+             onChangeIs3D: PU,
+             isPerPosition: mU,
+             onChangeIsPerPosition: CU,
+             fullyOpaqueFrom: wU,
+             onChangeFullyOpaqueFrom: KU,
+             schematic: lU,
+             schematicStatus: sU,
+             onUploadSchematic: rU,
+ ... (32 more added lines; see GitHub link above)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L22598-L22971` → after: `L7628-L7719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7628-L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7628-L7719) · [Before (L22598-L22971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L22598-L22971)

```diff
-             });
-           if (LV.current > 0) return jV;
-           const ZV = TV.current;
-           return TV.current = !1, !ZV && "settings" in gV ? YV(gV.settings) : (ZV || YV(SV), nV()), jV
-         }
-       }
-     }
-   },
-   39666: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => IV,
-       e: () => fV
-     });
-     var tV = PV(185);
-     const pV = new Map;
- 
- ... (358 more removed lines; see GitHub link above)
+             }), [VU, oU, nU, TU, hU, DU]);
+             const PU = (0, qU.useRef)(ZU);
+             return PU.current = ZU, (0, qU.useEffect)((() => {
+               const UU = UU => {
+                 UU.defaultPrevented || UU.repeat || UU.ctrlKey || UU.metaKey || UU.altKey || "Tab" !== UU.code && (0, UM.e)("replayPlayPause", UU.code) && !(0, no.isTextEntry)(UU.target) && (UU.preventDefault(), PU.current())
+               };
+               return document.addEventListener("keydown", UU), () => {
+                 document.removeEventListener("keydown", UU)
+               }
+             }), []), {
+               isPlaying: VU,
+               togglePlaying: ZU
+             }
+           }({
+             pickedInterval: nU,
+             lastInterval: null !== (oU = null === bU || void 0 === bU ? void 0 : bU.lastInterval) && void 0 !== oU ? oU : null,
+ ... (76 more added lines; see GitHub link above)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L22973-L23487` → after: `L7721-L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7721-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7721-L7879) · [Before (L22973-L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L22973-L23487)

```diff
-               } else XV.push({
-                 kind: "icon",
-                 text: tV.icon,
-                 delayMs: 0
-               });
-           return XV
-         }(VV),
-         CV = [];
-       let KV = [];
-       for (const tV of sV) "space" !== tV.kind && (KV.push(tV), TV.test(tV.text) && (CV.push(KV), KV = []));
-       CV.push(KV);
-       const rV = [];
-       let WV = 0;
-       for (const tV of CV) {
-         var dV, aV;
-         const VV = null !== (dV = null === (aV = tV.at(-1)) || void 0 === aV ? void 0 : aV.text) && void 0 !== dV ? dV : "",
- ... (499 more removed lines; see GitHub link above)
+               }
+             }
+             return {
+               ...UU,
+               frequencies: yU,
+               maxCount: qU
+             }
+           }(SU, XU) : SU), [dU, SU, XU]), cU = (0, qU.useMemo)((() => (0, dV.y)(hU ? (0, dV.A)(WU) : (0, dV.g)(EU))), [hU, WU, EU]), iU = (0, pq.A)(), fU = (0, qU.useMemo)((() => (0, dV.e)(gU)), [gU]), Uo = (0, qU.useMemo)((() => (0, dV.q)(vU)), [vU]), oo = hU ? SU.totalCount : ( … [truncated]
+             hasSchematic: null !== lU,
+             status: sU,
+             onUpload: rU,
+             pB: aU
+           }), qo = YU("Drag to move, Ctrl + scroll to zoom. Drag along the bottom to pick a time into the game."), Ro = hU ? YU("Click the view to look around with the mouse and fly with your game movement keys, as in first person. Esc or G lets go of the mouse, F4 shows or hides … [truncated]
+           return (0, QU.jsxs)("div", {
+             ref: iU.ref,
+             className: VU()("StudioHeatmapExpanded", {
+ ... (143 more added lines; see GitHub link above)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L23595-L23726` → after: `L7882-L7910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7882-L7910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7882-L7910) · [Before (L23595-L23726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L23595-L23726)

```diff
-     function kV(VV) {
-       return cV = VV, tV.j.mZ(ZV), () => {
-         cV === VV && (cV = null, tV.j.mZ(ZV))
-       }
-     }
-   },
-   39846: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => IP,
-       f: () => fP
-     });
-     var tV = PV(3333),
-       pV = PV(674),
-       fV = PV(2778),
-       IV = PV(2830),
-       SV = PV.n(IV);
- ... (116 more removed lines; see GitHub link above)
+         function RM(UU, oU, yU) {
+           var qU, RU, DU, VU;
+           const kU = {
+               ...null === UU || void 0 === UU ? void 0 : UU.heatmapsByInterval
+             },
+             MU = {
+               ...null === UU || void 0 === UU ? void 0 : UU.allHeightsGrids
+             };
+           let ZU = null !== (qU = null === UU || void 0 === UU ? void 0 : UU.lastInterval) && void 0 !== qU ? qU : -1,
+             nU = null !== (RU = null === UU || void 0 === UU ? void 0 : UU.area) && void 0 !== RU ? RU : null,
+             TU = null !== (DU = null === UU || void 0 === UU ? void 0 : UU.Oo) && void 0 !== DU ? DU : 1 / 0,
+             hU = null !== (VU = null === UU || void 0 === UU ? void 0 : UU.Jo) && void 0 !== VU ? VU : -1 / 0;
+           for (const [PU, pU] of Object.entries(oU)) {
+             if (pU.totalCount <= 0) continue;
+             const UU = Number(PU),
+               oU = (0, dV.T)(pU);
+ ... (13 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L23734-L23846` → after: `L7913-L7930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7913-L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7913-L7930) · [Before (L23734-L23846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L23734-L23846)

```diff
-     function hV(VV, XV) {
-       return {
-         type: "record",
-         name: VV,
-         fields: [{
-           name: "x",
-           type: XV
-         }]
-       }
-     }
-     const qV = {
-         type: "array",
-         items: {
-           type: "record",
-           name: "OtherEntityDeltaEntry",
-           fields: [{
- ... (97 more removed lines; see GitHub link above)
+         function DM(UU, oU, yU, qU) {
+           const RU = function(UU, oU) {
+             return RM(null, UU, oU)
+           }(UU, oU);
+           if (null === yU) return RU;
+           if (null === RU) return {
+             ...yU,
+             heatmapsByInterval: {},
+             allHeightsGrids: {}
+           };
+           const DU = Math.max(RU.lastInterval, yU.lastInterval);
+           return {
+             ...RU,
+             lastInterval: null === qU ? DU : Math.min(DU, qU - 1),
+             area: iV(RU.area, yU.area),
+             Oo: Math.min(RU.Oo, yU.Oo),
+ ... (2 more added lines; see GitHub link above)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L23848-L23860` → after: `L7932-L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7932-L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7932-L7937) · [Before (L23848-L23860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L23848-L23860)

```diff
-       },
-       yV = {
-         type: "array",
-         items: {
-           type: "record",
-           name: "EnvironmentDeltaEntry",
-           fields: [{
-             name: "i",
-             type: "int"
-           }, {
-             name: "v",
-             type: ["null", hV(rV, "string"), hV(WV, "double"), hV(dV, DV), hV(aV, "boolean")]
-           }]
+         const VM = 2e4;
+ 
+         function kM(UU) {
+           return (0, QU.jsx)(MM, {
+             ...UU
+           }, UU.game.gameAnalyticsId)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L23862-L24139` → after: `L7939-L8106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR7939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L7939-L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L7939-L8106) · [Before (L23862-L24139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L23862-L24139)

```diff
-       },
-       xV = [{
-         name: "Rw",
-         type: "record",
-         fields: [{
-           name: "pos",
-           type: BV
-         }, {
-           name: "fromBlockId",
-           type: "int"
-         }, {
-           name: "toBlockId",
-           type: "int"
-         }, {
-           name: "fromBlockData",
-           type: ["null", "string"],
- ... (262 more removed lines; see GitHub link above)
+ 
+         function MM(UU) {
+           var oU;
+           let {
+             game: RU,
+             statRequest: DU,
+             onStatRequestApplied: kU
+           } = UU;
+           const {
+             t: MU
+           } = (0, pU.J)(), {
+             userContext: ZU,
+             isUserContextUpdating: nU
+           } = (0, mU.c)(), [TU, hU] = (0, qU.useState)(null), [PU, CU] = (0, qU.useState)(null), wU = fy((() => LU.d.getGamePlayerHeatmap(ZU, RU.gameAnalyticsId).then((UU => UU.heatmapsByCategory))), [ZU, RU.gameAnalyticsId], !nU, "Failed to load player heatmaps"), KU = fy((() => … [truncated]
+             gameCategoryId: TU,
+             response: UU
+ ... (152 more added lines; see GitHub link above)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24141-L24227` → after: `L8108-L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8108-L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8108-L8120) · [Before (L24141-L24227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24141-L24227)

```diff
-           }]
-         }],
-         default: null
-       }, {
-         name: "playerHud",
-         type: ["null", MV],
-         default: null
-       }];
-       return VV.push({
-         name: "effects",
-         type: ["null", {
-           type: "array",
-           items: {
-             type: "record",
-             name: "ReplayActiveEffect",
-             fields: [{
- ... (71 more removed lines; see GitHub link above)
+           }(FU.events, PU)), [FU, PU]), GU = null === PU || null === JU ? null : function(UU, oU) {
+             const yU = UU.find((UU => UU.eventType === oU.eventType));
+             var qU;
+             if (void 0 === yU || null === oU.eventValue) return null !== (qU = null === yU || void 0 === yU ? void 0 : yU.name) && void 0 !== qU ? qU : null;
+             const RU = yU.values.find((UU => UU.eventValue === oU.eventValue));
+             return void 0 === RU ? null : `${yU.eventType}: ${RU.label}`
+           }(OU, PU), YU = (0, qU.useMemo)((() => {
+             if (null === GU || null === JU || null === FU) return eU;
+             if ("loading" === eU.status) return eU;
+             const UU = "loaded" === eU.status ? eU.data : null;
+             return {
+               status: "loaded",
+               data: DM(JU.heatmapsByInterval, FU.intervalSeconds, UU, sU)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24229-L24279` → after: `L8122-L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8122-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8122-L8571) · [Before (L24229-L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24229-L24279)

```diff
-           }
-         }, {
-           name: "playbackMark",
-           type: ["null", {
-             type: "record",
-             name: "ReplayPlaybackMark",
-             fields: [{
-               name: "inTick",
-               type: "int"
-             }, {
-               name: "outTick",
-               type: "int"
-             }]
-           }],
-           default: null
-         }]
- ... (35 more removed lines; see GitHub link above)
+           }), [GU, JU, FU, eU, sU]), AU = YU !== eU && "error" === eU.status, [HU, bU] = (0, qU.useState)(null), [xU, NU] = (0, qU.useState)(!1), [zU, vU] = (0, qU.useState)(!1), [tU, gU] = (0, qU.useState)(dV.d), [IU, BU] = (0, qU.useState)({
+             status: "none"
+           }), jU = (0, qU.useRef)(0), SU = () => {
+             jU.current++, BU({
+               status: "none"
+             })
+           }, dU = "loaded" === IU.status ? IU.schematic : null, uU = "loading" === IU.status ? MU("Reading the schematic...") : "error" === IU.status ? IU.message : null;
+           (0, qU.useEffect)((() => {
+             const UU = jU;
+             return () => {
+               UU.current++
+             }
+           }), []);
+           const XU = UU => {
+               hU(UU), CU(null), bU(null), SU()
+             },
+ ... (434 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24281-L24282` → after: `L8573-L8577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8573-L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8573-L8577) · [Before (L24281-L24282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24281-L24282)

```diff
-             name: "lobbyType",
-             type: "int"
+             key: "fixFirst",
+             heading: "Fix first",
+             gentleHeading: "Make it even better",
+             icon: "wrench",
+             matches: /\bfix|problem|issue|blocker|needs? work|uh.?oh|improve first|even better/
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24284-L24285` → after: `L8579-L8583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8579-L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8579-L8583) · [Before (L24284-L24285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24284-L24285)

```diff
-             name: "localPlayerEntityId",
-             type: "string"
+             key: "tryNext",
+             heading: "Try next",
+             gentleHeading: "Try next",
+             icon: "lightbulb",
+             matches: /^try(ing)?\b|\bnext steps?\b|\bideas?\b|\bto try\b|\bwhat to build\b|\bexperiments?\b/
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24287-L24289` → after: `L8585-L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8585-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8585-L8595) · [Before (L24287-L24289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24287-L24289)

```diff
-             name: "serverPlayerEntityId",
-             type: "string"
-           }]
+             key: "trackNext",
+             heading: "Track next",
+             gentleHeading: "See more next time",
+             icon: "eye",
+             matches: /^track(ing)?\b|\bsee more\b|\bwhat to (log|track|measure)\b|^(logs?|logging|measure)\b/,
+             isOptional: !0
+           }],
+           KM = "Next change";
+ 
+         function FM(UU) {
+           return /^((your|the|one|my) )?next change\b/.test(GM(UU))
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24291-L24308` → after: `L8597-L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8597-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8597-L8600) · [Before (L24291-L24308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24291-L24308)

```diff
-       }, {
-         name: "initialChunks",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             name: "InitialChunk",
-             fields: [{
-               name: "chunkPos",
-               type: BV
-             }, {
-               name: "rle",
-               type: "bytes"
-             }, {
-               name: "sharedBlockData",
-               type: "string"
- ... (2 more removed lines; see GitHub link above)
+ 
+         function eM(UU, oU) {
+           const yU = wM.find((oU => oU.key === UU));
+           return oU ? yU.gentleHeading : yU.heading
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24310-L24317` → after: `L8602-L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8602-L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8602-L8619) · [Before (L24310-L24317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24310-L24317)

```diff
-       }, {
-         name: "ticks",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             name: "RecordingTick",
-             fields: VX()
+ 
+         function lM(UU, oU) {
+           const yU = UU.sections.filter((UU => "trackNext" !== UU.key)),
+             {
+               texts: qU,
+               isChanged: RU
+             } = oU([UU.summary, ...yU.map((UU => UU.markdown))]);
+           if (!RU) return UU;
+           const [DU, ...VU] = qU;
+           return {
+             summary: DU,
+             sections: UU.sections.map((UU => {
+               const oU = yU.indexOf(UU);
+               return -1 === oU ? UU : {
+                 ...UU,
+                 markdown: VU[oU]
+ ... (2 more added lines; see GitHub link above)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24320-L24348` → after: `L8622-L8638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8622-L8638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8622-L8638) · [Before (L24320-L24348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24320-L24348)

```diff
-       }, XX], SV().Type.forSchema({
-         type: "record",
-         name: "RecordingState",
-         fields: XV
-       }, {
-         Zc: Object.create(null)
-       })), PX;
-       var XV
-     }
-     var pX = PV(4467);
-     let fX, IX, SX, gX;
-     const jX = 12;
-     var ZX, cX;
-     const bX = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 1023, 65536, 10, 55296, 56320, 128, 31, 15, 18, 192, 224, 240, !1, void 0, !0, 16, 3, 124, 4, 125, 126, 127, null, 2, 5, 11, 9, 512, 139, 56319, 57343, 65535, 32, 24, … [truncated]
- 
-     function kX(VV) {
- ... (13 more removed lines; see GitHub link above)
+         const sM = 3;
+ 
+         function rM(UU) {
+           const oU = UU.trimEnd(),
+             yU = /^ {0,3}(#{1,6})(?:\s+(.*))?$/.exec(oU);
+           var qU;
+           if (null !== yU) return {
+             text: aM(null !== (qU = yU[2]) && void 0 !== qU ? qU : ""),
+             isBold: !1,
+             style: yU[1]
+           };
+           const RU = /^\s*(\*\*|__)(.+?)\1(?:\s*:)?$/.exec(oU);
+           return null !== RU && (RU[2].trim().split(/\s+/).length <= sM || YM.has(GM(RU[2]))) ? {
+             text: RU[2],
+             isBold: !0,
+             style: "bold"
+ ... (1 more added lines; see GitHub link above)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24350-L24391` → after: `L8640-L8644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8640-L8644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8640-L8644) · [Before (L24350-L24391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24350-L24391)

```diff
-         return IV > -bX[1] && tV.push((pV | IV << fV) & bX[3]), LX(tV)
-       }(cX[VV]) : ZX[VV]
-     }
- 
-     function LX(VV) {
-       return typeof ZP !== bX[5] && ZP ? (new ZP).decode(new cP(VV)) : typeof bP !== bX[5] && bP ? bP.from(VV).toString("utf-8") : TP(VV)
-     }
- 
-     function TX() {}
- 
-     function wX() {
-       wX = function() {}
-     }
-     var nX, eX;
-     wX(ZX = {}, cX = ["<i{SmmP2y(,C4TKv}pgdHXHtX$DwFc~BjyLn}0te<|sW#~u=/f1f)NF", "x=KZ#v$kflJZQo[qa(Dr|rn?I$MC0oA<R_ofwAynih|+lQ56sBz.~m]]$h0", "OTRn9+!5", ";a;Zyr>Y2cb<Yv6ly6)XnPPM#x/hurq9Jy.P4", "bR9K]WGMV+l6G6!?NX`f}h:lH|j7{2XlbRnB)r`t6lY]ZW#VrfTfsvQw7|:h5", '5UjR*!Rq.lmU"oq9# … [truncated]
-       var VV, XV, PV, tV = [function() {
- ... (26 more removed lines; see GitHub link above)
+ 
+         function aM(UU) {
+           let oU = UU.length;
+           for (; oU > 0 && "#" === UU[oU - 1];) oU--;
+           return oU === UU.length || oU > 0 && !/\s/.test(UU[oU - 1]) ? UU : UU.slice(0, oU).trimEnd()
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24393-L24405` → after: `L8646-L8702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8646-L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8646-L8702) · [Before (L24393-L24405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24393-L24405)

```diff
-     }()), kX(94) in TX && function() {
-       function VV(VV) {
-         var XV, PV, tV, pV, fV, IV, SV, gV = 'Nry0a{lJc2XzxW#+|DA"dp&]78~Shb!YoVG[nI.L}_`)OH=vP6ku/g1?RTitQfws%*;>,$Fq3^ZK4<@BCEM5mU(j:9e';
-         for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-           var jV = gV.indexOf(XV[SV]);
-           if (jV !== -bX[1])
-             if (IV < bX[0]) IV = jV;
-             else {
-               wX(IV += jV * bX[12], pV |= IV << fV, fV += (IV & bX[13]) > bX[14] ? bX[15] : bX[16]);
-               do {
-                 wX(tV.push(pV & bX[3]), pV >>= bX[2], fV -= bX[2])
-               } while (fV > bX[9]);
-               IV = -bX[1]
+         const OM = /^(\s*)```/;
+ 
+         function JM(UU, oU, yU) {
+           for (let qU = oU + 1; qU < yU; qU++)
+             if (OM.test(UU[qU])) return /^\s*```\s*$/.test(UU[qU]);
+           return !1
+         }
+ 
+         function GM(UU) {
+           return UU.toLowerCase().replace(/[*_`:]/g, "").replace(/[^\p{L}\p{N}' ]+/gu, " ").replace(/\s+/g, " ").trim()
+         }
+         const YM = new Set(wM.flatMap((UU => [UU.heading.toLowerCase(), UU.gentleHeading.toLowerCase()])));
+ 
+         function QM(UU) {
+           var oU, yU;
+           const qU = GM(UU);
+ ... (41 more added lines; see GitHub link above)
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24408-L24409` → after: `L8708-L29254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR8708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L8708-L29254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L8708-L29254) · [Before (L24408-L24409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24408-L24409)

```diff
-         return IV > -bX[1] && tV.push((pV | IV << fV) & bX[3]), LX(tV)
-       }
+         const jM = {
+             bigger: "bigger = lasts longer",
+             smaller: "smaller = ends sooner"
+           },
+           SM = {
+             bigger: "bigger = waits longer",
+             smaller: "smaller = waits less"
+           },
+           dM = {
+             bigger: "bigger = happens more often",
+             smaller: "smaller = happens less often"
+           },
+           uM = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+         function XM(UU) {
+           return UU.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+ ... (20531 more added lines; see GitHub link above)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24411-L24414` → after: `L29256-L29300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29256-L29300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29256-L29300) · [Before (L24411-L24414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24411-L24414)

```diff
-       function XV(XV) {
-         return typeof ZX[XV] === bX[5] ? ZX[XV] = VV(cX[XV]) : ZX[XV]
-       }! function(VV) {
-         var XV, PV, tV, pV;
+                             function pd(UU) {
+                               const {
+                                 [Xy]: oU, ...yU
+                               } = UU;
+                               return yU
+                             }
+                             async function md(UU, oU, yU, qU) {
+                               const [RU, DU, VU, kU, MU] = await Promise.all([Td(UU, "custom events", (async () => {
+                                 const UU = await oU.getGameCustomEvents(yU);
+                                 return {
+                                   byEvent: pd(UU.byEvent),
+                                   byGameCategory: UU.byGameCategory.filter((UU => UU.gameCategoryId !== Xy))
+                                 }
+                               })), Td(UU, "how many players sent each custom event", (async () => ({
+                                 playerTotals: pd((await oU.getGameCustomEventsPlayerTotals(yU)).playerTotals)
+                               }))), Td(UU, "the numbers custom events carry", (() => oU.getGameEventValues(yU))), Td(UU, "each player's latest number in custom events", (() => oU.getGamePlayerEventValues(yU))), Pd(UU, oU, yU)]);
+ ... (29 more added lines; see GitHub link above)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24416-L24431` → after: `L29302-L29329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29302-L29329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29302-L29329) · [Before (L24416-L24431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24416-L24431)

```diff
-         function fV(VV) {
-           var XV, PV, tV, pV, fV, IV, SV, gV = '=1<[#35F|gQEP~M4ewU9Z`qS)pLxXt>r0]I*2Db(?&f$Ccnd^BAmvNyGa:@,k7.V!u8WJK%lT_H}"Oz6Rohs{+/Yj;i';
-           for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-             var jV = gV.indexOf(XV[SV]);
-             if (jV !== -bX[1])
-               if (IV < bX[0]) IV = jV;
-               else {
-                 wX(IV += jV * bX[12], pV |= IV << fV, fV += (IV & bX[13]) > bX[14] ? bX[15] : bX[16]);
-                 do {
-                   wX(tV.push(pV & bX[3]), pV >>= bX[2], fV -= bX[2])
-                 } while (fV > bX[9]);
-                 IV = -bX[1]
-               }
-           }
-           return IV > -bX[1] && tV.push((pV | IV << fV) & bX[3]), LX(tV)
-         }
+                             function Fd(UU) {
+                               let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+                               const yU = new TextEncoder,
+                                 qU = {
+                                   time: (RU = oU).getHours() << 11 | RU.getMinutes() << 5 | Math.floor(RU.getSeconds() / 2),
+                                   date: Math.max(1980, RU.getFullYear()) - 1980 << 9 | RU.getMonth() + 1 << 5 | RU.getDate()
+                                 };
+                               var RU;
+                               const DU = [],
+                                 VU = [];
+                               let kU = 0;
+                               for (const hU of UU) {
+                                 const UU = yU.encode(hU.name),
+                                   oU = yU.encode(hU.text),
+                                   RU = Kd(oU),
+                                   MU = new DataView(new ArrayBuffer(30));
+ ... (12 more added lines; see GitHub link above)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24433-L24435` → after: `L29331-L29423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29331-L29423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29331-L29423) · [Before (L24433-L24435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24433-L24435)

```diff
-         function IV(VV) {
-           return typeof ZX[VV] === bX[5] ? ZX[VV] = fV(cX[VV]) : ZX[VV]
-         }
+                             function ed(UU) {
+                               let {
+                                 title: oU,
+                                 text: yU,
+                                 renderText: RU,
+                                 loadingText: DU,
+                                 isLoadingStopped: kU = !1,
+                                 loadingAction: MU,
+                                 note: ZU,
+                                 actions: nU,
+                                 notice: TU,
+                                 isExpanded: hU,
+                                 onExpandedChange: PU
+                               } = UU;
+                               const {
+                                 t: mU
+ ... (77 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24437-L24441` → after: `L29425-L29430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29425-L29430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29425-L29430) · [Before (L24437-L24441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24437-L24441)

```diff
-         function SV(VV) {
-           var XV, PV, tV, pV, fV = [];
-           for (wX(XV = bX[0], PV = VV.length, tV = void 0, pV = void 0); XV < PV;) wX(tV = VV.charCodeAt(XV++), tV >= bX[20] && tV <= bX[46] && XV < PV ? (64512 & (pV = VV.charCodeAt(XV++))) == bX[21] ? fV.push(((tV & bX[17]) << bX[19]) + (pV & bX[17]) + bX[18]) : (fV.push(tV), X … [truncated]
-           return fV
-         }
+                             function Gd(UU) {
+                               return {
+                                 checkedNumbers: kK(UU),
+                                 numberFacts: bN(UU)
+                               }
+                             }
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24443-L24447` → after: `L29432-L29434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29432-L29434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29432-L29434) · [Before (L24443-L24447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24443-L24447)

```diff
-         function gV(VV) {
-           var PV, tV, pV, fV = VV.length;
-           for (wX(PV = -bX[1], tV = void 0, pV = ""); ++PV < fV;)(tV = VV[PV]) > bX[48] && wX(tV -= bX[18], pV += XV(tV >>> bX[19] & bX[17] | bX[20]), tV = bX[21] | tV & bX[17]), pV += XV(tV);
-           return pV
-         }
+                             function Yd(UU) {
+                               return `${UU.ageBand}|${UU.gameTier}`
+                             }
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24449-L24466` → after: `L29436-L29442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29436-L29442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29436-L29442) · [Before (L24449-L24466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24449-L24466)

```diff
-         function jV(VV) {
-           if (VV >= bX[20] && VV <= bX[47]) {
-             function XV(VV) {
-               var XV, PV, tV, pV, fV, IV, SV, gV = 'G0/!+_w>][~8|&(2zP5^Kv#m{s%@Q<1l.en3Axy:6*"X}uB9MEW$bOY?j,4U=p)dtL`7;TqagkiDCcSZfHIJoRFhNVr';
-               for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-                 var jV = gV.indexOf(XV[SV]);
-                 if (jV !== -bX[1])
-                   if (IV < bX[0]) IV = jV;
-                   else {
-                     wX(IV += jV * bX[12], pV |= IV << fV, fV += (IV & bX[13]) > bX[14] ? bX[15] : bX[16]);
-                     do {
-                       wX(tV.push(pV & bX[3]), pV >>= bX[2], fV -= bX[2])
-                     } while (fV > bX[9]);
-                     IV = -bX[1]
-                   }
-               }
- ... (2 more removed lines; see GitHub link above)
+                             function Qd(UU) {
+                               const [oU, yU] = UU.split("|");
+                               return {
+                                 ageBand: oU,
+                                 gameTier: yU
+                               }
+                             }
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24468-L24473` → after: `L29444-L29761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29444-L29761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29444-L29761) · [Before (L24468-L24473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24468-L24473)

```diff
-             function PV(VV) {
-               return typeof ZX[VV] === bX[5] ? ZX[VV] = XV(cX[VV]) : ZX[VV]
-             }
-             throw Error(PV(95) + PV(96) + PV(97) + VV.toString(bX[32]).toUpperCase() + (PV(98) + PV(99) + PV(100) + PV(101)))
-           }
-         }
+                             function Ad(UU) {
+                               var oU, yU;
+                               let {
+                                 game: RU,
+                                 canOverride: DU,
+                                 onOpenStat: VU,
+                                 onAnswerShown: kU
+                               } = UU;
+                               const {
+                                 t: MU
+                               } = (0, pU.J)(), {
+                                 userContext: ZU,
+                                 isUserContextUpdating: nU
+                               } = (0, mU.c)(), [TU, hU] = (0, qU.useState)(null), [PU, CU] = (0, qU.useState)(null), [wU, KU] = (0, qU.useState)(null), [lU, sU] = (0, qU.useState)(null), [rU, aU] = (0, qU.useState)("asking"), [OU, JU] = (0, qU.useState)(0), GU = (0, qU.useRef)(nu … [truncated]
+                               (0, qU.useEffect)((() => {
+                                 if (nU) return;
+ ... (302 more added lines; see GitHub link above)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24475-L24477` → after: `L29763-L29905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29763-L29905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29763-L29905) · [Before (L24475-L24477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24475-L24477)

```diff
-         function ZV(VV, PV) {
-           return XV(VV >> PV & bX[6] | bX[22])
-         }
+                             function td(UU) {
+                               let {
+                                 selection: oU,
+                                 onSelect: yU,
+                                 excludeSchematicId: RU
+                               } = UU;
+                               const {
+                                 t: DU
+                               } = (0, pU.J)(), {
+                                 userContext: VU,
+                                 isUserContextUpdating: MU
+                               } = (0, mU.c)(), [ZU, nU] = (0, qU.useState)(!1), [TU, hU] = (0, qU.useState)(""), [wU, KU] = (0, qU.useState)(""), [rU, aU] = (0, qU.useState)(null), [OU, JU] = (0, qU.useState)(!1), YU = (0, qU.useRef)(null), AU = (0, qU.useRef)(null), HU = (0, qU. … [truncated]
+                               (0, Hd.c)(YU, (() => {
+                                 nU(!1)
+                               }), AU), (0, qU.useEffect)((() => {
+                                 const UU = setTimeout((() => {
+ ... (127 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24479-L24482` → after: `L29907-L29944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29907-L29944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29907-L29944) · [Before (L24479-L24482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24479-L24482)

```diff
-         function cV(VV) {
-           var PV;
-           return (4294967168 & VV) == bX[0] ? XV(VV) : (PV = "", (4294965248 & VV) == bX[0] ? PV = XV(VV >> bX[7] & bX[23] | bX[26]) : (4294901760 & VV) == bX[0] ? wX(jV(VV), PV = XV(VV >> bX[10] & bX[24] | bX[27]), PV += ZV(VV, bX[7])) : (4292870144 & VV) == bX[0] && wX(PV = XV( … [truncated]
-         }
+                             function gd(UU) {
+                               let {
+                                 selection: oU,
+                                 onSelect: yU,
+                                 excludeSchematicId: qU,
+                                 isUnavailable: RU
+                               } = UU;
+                               const {
+                                 t: DU
+                               } = (0, pU.J)();
+                               return (0, QU.jsxs)("div", {
+                                 className: "StudioComparisonBar",
+                                 children: [(0, QU.jsx)("span", {
+                                   className: "StudioComparisonBarLabel SmallTextLight",
+                                   children: DU("studio:compareAgainst")
+                                 }), (0, QU.jsx)(td, {
+ ... (22 more added lines; see GitHub link above)
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24484-L24488` → after: `L29946-L29950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29946-L29950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29946-L29950) · [Before (L24484-L24488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24484-L24488)

```diff
-         function bV(VV) {
-           var XV, PV, tV, pV, fV = SV(VV);
-           for (wX(XV = fV.length, PV = -bX[1], tV = void 0, pV = ""); ++PV < XV;) wX(tV = fV[PV], pV += cV(tV));
-           return pV
-         }
+                             function jd(UU) {
+                               const oU = Math.ceil(Math.max(0, UU) / 36e5),
+                                 yU = Math.floor(oU / 24);
+                               return yU >= 1 ? `${yU} day${1===yU?"":"s"}` : oU >= 1 ? `${oU} hour${1===oU?"":"s"}` : "less than an hour"
+                             }
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24490-L24491` → after: `L29952-L30288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR29952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L29952-L30288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L29952-L30288) · [Before (L24490-L24491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24490-L24491)

```diff
-         function kV() {
-           var VV;
+                             function Sd(UU) {
+                               var oU, yU, RU;
+                               let {
+                                 schematicId: DU,
+                                 published: kU,
+                                 approvalInfo: MU,
+                                 userContext: ZU
+                               } = UU;
+                               const {
+                                 t: nU
+                               } = (0, pU.J)(), {
+                                 statusText: TU,
+                                 rowText: hU
+                               } = (0, Ld.e)(), [PU, mU] = (0, qU.useState)(null), [wU, KU] = (0, qU.useState)(!1), [lU, sU] = (0, qU.useState)(Date.now());
+                               (0, qU.useEffect)((() => {
+                                 let UU = !1;
+ ... (321 more added lines; see GitHub link above)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24493-L24508` → after: `L30290-L30305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30290-L30305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30290-L30305) · [Before (L24493-L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24493-L24508)

```diff
-           function XV(VV) {
-             var XV, PV, tV, pV, fV, IV, SV, gV = '1KCUcagoniPJSYF%)HE(M]36wxQ.@Z[zWI#:"bDN>0vk?7t~hO2{dlL/RB_$u=^;srq<5T4f!9`X+mAy,}GjV&e8*|p';
-             for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-               var jV = gV.indexOf(XV[SV]);
-               if (jV !== -bX[1])
-                 if (IV < bX[0]) IV = jV;
-                 else {
-                   wX(IV += jV * bX[12], pV |= IV << fV, fV += (IV & bX[13]) > bX[14] ? bX[15] : bX[16]);
-                   do {
-                     wX(tV.push(pV & bX[3]), pV >>= bX[2], fV -= bX[2])
-                   } while (fV > bX[9]);
-                   IV = -bX[1]
-                 }
-             }
-             return IV > -bX[1] && tV.push((pV | IV << fV) & bX[3]), LX(tV)
-           }
+                             function Du(UU, oU) {
+                               const yU = new Map(oU.map((UU => {
+                                 let {
+                                   rankCategory: oU,
+                                   rank: yU
+                                 } = UU;
+                                 return [oU, yU]
+                               })));
+                               return UU.map((UU => {
+                                 var oU;
+                                 return {
+                                   rankCategory: UU,
+                                   rank: null !== (oU = yU.get(UU)) && void 0 !== oU ? oU : null
+                                 }
+                               }))
+                             }
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24510-L24529` → after: `L30307-L30310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30307-L30310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30307-L30310) · [Before (L24510-L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24510-L24529)

```diff
-           function fV(VV) {
-             return typeof ZX[VV] === bX[5] ? ZX[VV] = XV(cX[VV]) : ZX[VV]
-           }
-           if (pV >= tV) {
-             function IV(VV) {
-               var XV, PV, tV, pV, fV, IV, SV, gV = 'urmknfABhQdgblNoCpOSjJIYRZaDEPXVtFiLMWesUHc)Kzx!5/{(3*^<v=@w92~.4;?1"8+:]}0$>_,[7yq#|&T%`G6';
-               for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-                 var jV = gV.indexOf(XV[SV]);
-                 if (jV !== -bX[1])
-                   if (IV < bX[0]) IV = jV;
-                   else {
-                     wX(IV += jV * bX[12], pV |= IV << fV, fV += (IV & bX[13]) > bX[14] ? bX[15] : bX[16]);
-                     do {
-                       wX(tV.push(pV & bX[3]), pV >>= bX[2], fV -= bX[2])
-                     } while (fV > bX[9]);
-                     IV = -bX[1]
- ... (4 more removed lines; see GitHub link above)
+                             function Vu(UU, oU) {
+                               var yU;
+                               return Du(oU.playerHasRank("developer") ? ["bloxd", "playerSchematic", UU.gameCategory] : ["playerSchematic", UU.gameCategory], null !== (yU = UU.rankCategories) && void 0 !== yU ? yU : [])
+                             }
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24531-L24538` → after: `L30312-L30314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30312-L30314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30312-L30314) · [Before (L24531-L24538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24531-L24538)

```diff
-             function SV(VV) {
-               return typeof ZX[VV] === bX[5] ? ZX[VV] = IV(cX[VV]) : ZX[VV]
-             }
-             throw Error(SV(102))
-           }
-           if (wX(VV = PV[pV] & bX[3], pV++), (VV & bX[26]) == bX[22]) return VV & bX[6];
-           throw Error(fV(103))
-         }
+                             function ku(UU, oU) {
+                               return null === oU ? null : Du(["bloxd", (0, xd.h)(UU)], oU)
+                             }
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24540-L24558` → after: `L30316-L30325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30316-L30325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30316-L30325) · [Before (L24540-L24558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24540-L24558)

```diff
-         function LV() {
-           var VV, XV, fV, IV, SV;
-           if (wX(XV = void 0, fV = void 0, IV = void 0, SV = void 0), pV > tV) {
-             function gV(VV) {
-               var XV, PV, tV, pV, fV, IV, SV, gV = '`hZqPGQY@W0,t_N$(]o%&:pj/7u1<HTInFxV;fDAO3^=a~[mb>.2SckRgw)"*LyB4{9sUJ+}zi5r?8#!|Kd6XeCEMlv';
-               for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-                 var jV = gV.indexOf(XV[SV]);
-                 if (jV !== -bX[1])
-                   if (IV < bX[0]) IV = jV;
-                   else {
-                     wX(IV += jV * bX[12], pV |= IV << fV, fV += (IV & bX[13]) > bX[14] ? bX[15] : bX[16]);
-                     do {
-                       wX(tV.push(pV & bX[3]), pV >>= bX[2], fV -= bX[2])
-                     } while (fV > bX[9]);
-                     IV = -bX[1]
-                   }
- ... (3 more removed lines; see GitHub link above)
+                             function Mu(UU, oU, yU) {
+                               return {
+                                 gameAnalyticsId: (0, kU.f)(UU, !0),
+                                 name: (0, xd.s)(UU, yU),
+                                 ranks: ku(UU, oU),
+                                 gameUpdatedAt: null,
+                                 gameBoostHistory: [],
+                                 schematicId: null
+                               }
+                             }
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24560-L24585` → after: `L30327-L30344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30327-L30344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30327-L30344) · [Before (L24560-L24585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24560-L24585)

```diff
-             function ZV(VV) {
-               return typeof ZX[VV] === bX[5] ? ZX[VV] = gV(cX[VV]) : ZX[VV]
-             }
-             throw Error(ZV(104))
-           }
-           if (pV == tV) return bX[29];
-           if (wX(VV = PV[pV] & bX[3], pV++), (VV & bX[22]) == bX[0]) return VV;
-           if ((VV & bX[27]) == bX[26]) {
-             if (wX(XV = kV(), SV = (VV & bX[23]) << bX[7] | XV), SV >= bX[22]) return SV;
-             {
-               function cV(VV) {
-                 var XV, PV, tV, pV, fV, IV, SV, gV = '[.!0oi(bu9AJdR]yxTGHa5ND{L+Pm^:jKI~)4`qe,@*M3?VpXQ>}kU_"%6v2|wlFOzB/Zt#n<&$Yrc1Cgf=h7SsW8;E';
-                 for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-                   var jV = gV.indexOf(XV[SV]);
-                   if (jV !== -bX[1])
-                     if (IV < bX[0]) IV = jV;
- ... (10 more removed lines; see GitHub link above)
+                             function Zu(UU) {
+                               let {
+                                 playUrl: oU
+                               } = UU;
+                               const {
+                                 t: yU
+                               } = (0, pU.J)(), qU = (0, HU.useNavigatePreserveSearch)();
+                               return (0, QU.jsxs)(FU.e, {
+                                 onClick: () => {
+                                   KU.gameBridge.send("leaveGame", {
+                                     reloadPath: "/"
+                                   }), (0, wU.m)("studioLeaderboard"), qU(oU)
+                                 },
+                                 children: [(0, QU.jsx)(eU.c, {
+                                   name: "joystick"
+                                 }), " ", yU("general:playGame")]
+ ... (2 more added lines; see GitHub link above)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24587-L24611` → after: `L30346-L30363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30346-L30363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30346-L30363) · [Before (L24587-L24611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24587-L24611)

```diff
-               function bV(VV) {
-                 return typeof ZX[VV] === bX[5] ? ZX[VV] = cV(cX[VV]) : ZX[VV]
-               }
-               throw Error(bV(105))
-             }
-           }
-           if ((VV & bX[28]) == bX[27]) {
-             if (wX(XV = kV(), fV = kV(), SV = (VV & bX[24]) << bX[10] | XV << bX[7] | fV), SV >= 2048) return jV(SV), SV;
-             {
-               function LV(VV) {
-                 var XV, PV, tV, pV, fV, IV, SV, gV = 'kxiTRIhLcaBbv&8V0{zP]u~nf$>,Q);!J(^Wo=+9}A"wr6[4Hmq<2UySGjY@sF3?`1t_D:.5KC/gOZ7eMX%pE|*dNl#';
-                 for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-                   var jV = gV.indexOf(XV[SV]);
-                   if (jV !== -bX[1])
-                     if (IV < bX[0]) IV = jV;
-                     else {
- ... (9 more removed lines; see GitHub link above)
+                             function nu(UU) {
+                               let {
+                                 ccu: oU
+                               } = UU;
+                               const {
+                                 t: yU
+                               } = (0, pU.J)();
+                               return (0, QU.jsxs)("div", {
+                                 className: VU()("StudioGamePageLiveCcu", {
+                                   StudioGamePageLiveCcuUnknown: null === oU
+                                 }),
+                                 children: [(0, QU.jsx)("span", {
+                                   className: "StudioGamePageLiveCcuDot"
+                                 }), yU("studio:liveCcu", {
+                                   players: null === oU ? "-" : (0, MU.J)(oU)
+                                 })]
+ ... (2 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24613-L24621` → after: `L30365-L30442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30365-L30442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30365-L30442) · [Before (L24613-L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24613-L24621)

```diff
-               function TV(VV) {
-                 return typeof ZX[VV] === bX[5] ? ZX[VV] = LV(cX[VV]) : ZX[VV]
-               }
-               throw Error(TV(106))
-             }
-           }
-           if ((248 & VV) == bX[28] && (wX(XV = kV(), fV = kV(), IV = kV(), SV = (VV & bX[9]) << bX[25] | XV << bX[10] | fV << bX[7] | IV), SV >= bX[18] && SV <= 1114111)) return SV;
-           throw Error(kX(107))
-         }
+                             function Tu(UU) {
+                               let {
+                                 title: oU,
+                                 thumbnail: yU,
+                                 playUrl: qU,
+                                 category: RU,
+                                 ccu: DU,
+                                 favourites: kU,
+                                 publishedAt: nU,
+                                 gameUpdatedAt: TU,
+                                 status: hU,
+                                 approvalChip: PU,
+                                 actions: mU
+                               } = UU;
+                               const {
+                                 t: CU
+ ... (62 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24623-L24686` → after: `L30444-L30470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30444-L30470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30444-L30470) · [Before (L24623-L24686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24623-L24686)

```diff
-         function TV(VV) {
-           var XV, fV;
-           for (wX(PV = SV(VV), tV = PV.length, pV = bX[0], XV = [], fV = void 0);
-             (fV = LV()) !== bX[29];) XV.push(fV);
-           return gV(XV)
-         }
-         XV = String.fromCharCode, wX(PV = void 0, tV = void 0, pV = void 0), wX(VV.version = IV(108), VV.encode = bV, VV.decode = TV)
-       }(typeof exports === XV(109) + XV(110) ? this.utf8 = {} : exports)
-     }(), (() => {
-       function VV(VV) {
-         return typeof ZX[VV] === bX[5] ? ZX[VV] = function(VV) {
-           var XV, PV, tV, pV, fV, IV, SV;
-           for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-             var gV = 'MOnFTpRxwh[A{I#/S=X`"UvY|4*B)Jea?W;Qo_sdL!fmDG%z(q5@~rlHjkbgPVc,Z>8+C.209}Ny:K1&iE]7<6^$3tu'.indexOf(XV[SV]);
-             if (gV !== -bX[1])
-               if (IV < bX[0]) IV = gV;
- ... (48 more removed lines; see GitHub link above)
+                             function hu(UU) {
+                               let {
+                                 schematicId: oU,
+                                 approvalInfo: yU,
+                                 canOverride: qU,
+                                 onApprovalChanged: RU
+                               } = UU;
+                               const {
+                                 t: DU
+                               } = (0, pU.J)(), kU = yU.overallPassed, MU = (0, Ld.d)(yU);
+                               return (0, QU.jsxs)("button", {
+                                 type: "button",
+                                 className: VU()("StudioGamePageApprovalChip", {
+                                   StudioGamePageApprovalChipPassed: kU
+                                 }),
+                                 onClick: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24688-L24731` → after: `L30472-L30492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30472-L30492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30472-L30492) · [Before (L24688-L24731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24688-L24731)

```diff
-             function fV(VV) {
-               return typeof ZX[VV] === bX[5] ? ZX[VV] = pV(cX[VV]) : ZX[VV]
-             }
-             XV = XV << bX[2] | PV[fV(115) + fV(116)](VV * bX[35] + tV)
-           }
-           return XV >>> bX[0]
-         })),
-         pV = (VV, XV) => VV << XV | VV >>> bX[49] - XV,
-         fV = (VV, XV, PV, tV, fV) => {
-           function IV(VV) {
-             return typeof ZX[VV] === bX[5] ? ZX[VV] = function(VV) {
-               var XV, PV, tV, pV, fV, IV, SV;
-               for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-                 var gV = 'A*lq$&M%XUadv5+2^zx3uPjQY@;|07cs1WwLBCiHr{goJDT}NteKmV"IRhSf=yn)8>EFp]G/Ob!4k?,.(`#~[<_:96Z'.indexOf(XV[SV]);
-                 if (gV !== -bX[1])
-                   if (IV < bX[0]) IV = gV;
- ... (28 more removed lines; see GitHub link above)
+                             function Pu(UU) {
+                               let {
+                                 selectedTab: oU,
+                                 setSelectedTab: yU,
+                                 statRequests: RU,
+                                 gameAnalyticsId: DU,
+                                 aiGame: VU,
+                                 isDeveloper: kU
+                               } = UU;
+                               const MU = zV(yU, RU.onRequest),
+                                 ZU = JSON.stringify([VU.name, VU.genre, VU.description]),
+                                 [nU, TU] = (0, qU.useState)(ZU);
+                               return (0, qU.useEffect)((() => {
+                                 "manage" !== oU && TU(ZU)
+                               }), [oU, ZU]), (0, QU.jsx)(Ad, {
+                                 game: VU,
+ ... (5 more added lines; see GitHub link above)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24733-L24735` → after: `L30494-L30642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30494-L30642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30494-L30642) · [Before (L24733-L24735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24733-L24735)

```diff
-             function XV(XV) {
-               return typeof ZX[XV] === bX[5] ? ZX[XV] = VV(cX[XV]) : ZX[XV]
-             }
+                             function pu(UU) {
+                               let {
+                                 game: oU,
+                                 canManage: yU,
+                                 isOwner: RU,
+                                 userContext: DU
+                               } = UU;
+                               const {
+                                 t: VU
+                               } = (0, pU.J)(), MU = (0, OU.b)(oU, {
+                                 canManage: yU
+                               }), TU = DU.playerHasRank("developer"), PU = xV(oU.schematicId), mU = function(UU, oU) {
+                                 const [yU, RU] = (0, qU.useState)({
+                                   ccu: UU.ccu,
+                                   favourites: UU.favourites,
+                                   publishedAt: UU.publishedAt,
+ ... (133 more added lines; see GitHub link above)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24737-L24741` → after: `L30644-L30830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30644-L30830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30644-L30830) · [Before (L24737-L24741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24737-L24741)

```diff
-             function PV(VV) {
-               const XV = {};
-               for (let PV of VV.replace(/[^w]/g, "").toLowerCase()) XV[PV] = XV[PV] + bX[1] || bX[1];
-               return XV
-             }
+                             function mu() {
+                               const {
+                                 t: UU
+                               } = (0, pU.J)(), {
+                                 gameAnalyticsId: oU
+                               } = (0, RU.x)(), yU = (0, HU.useNavigatePreserveSearch)(), {
+                                 userContext: DU,
+                                 isUserContextUpdating: VU
+                               } = (0, mU.c)();
+                               (0, xU.k)();
+                               const MU = (0, xU.q)(),
+                                 [ZU, nU] = (0, qU.useState)({
+                                   status: "loading"
+                                 }),
+                                 [hU, wU] = function() {
+                                   const [UU, oU] = (0, bU.g)();
+ ... (171 more added lines; see GitHub link above)
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24743-L24749` → after: `L30832-L30869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30832-L30869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30832-L30869) · [Before (L24743-L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24743-L24749)

```diff
-             function tV(VV, XV) {
-               const PV = buildCharMap(VV),
-                 tV = buildCharMap(XV);
-               for (let pV in PV)
-                 if (PV[pV] !== tV[pV]) return bX[29];
-               return Object.keys(PV).length !== Object.keys(tV).length ? bX[29] : bX[31]
-             }
+                             function VU(UU) {
+                               let {
+                                 game: oU
+                               } = UU;
+                               return (0, RU.jsx)("img", {
+                                 className: "StudioTableThumbnailImage",
+                                 src: (0, qU.o)(oU),
+                                 alt: ""
+                               })
+                             }
+                           }, 7991: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               B: () => bU,
+                               F: () => PU,
+                               G: () => lU,
+                               J: () => pU,
+ ... (22 more added lines; see GitHub link above)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24751-L24753` → after: `L30871-L30901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30871-L30901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30871-L30901) · [Before (L24751-L24753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24751-L24753)

```diff
-             function pV(VV) {
-               return fV(VV) !== 1 / 0
-             }
+                             function MU(UU) {
+                               switch (kU(UU)) {
+                                 case "mobile":
+                                 case "tablet":
+                                   return "coarse";
+                                 case "desktop":
+                                   return "fine";
+                                 default:
+                                   return null
+                               }
+                             }
+                             const ZU = (0, qU.u)("game_playable"),
+                               nU = (0, qU.u)("first_move"),
+                               TU = {
+                                 newPlayers: UU => !0 === UU.tags.new_player,
+                                 quickQuits: UU => UU.inGameDurationMs < RU.o,
+ ... (15 more added lines; see GitHub link above)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24755-L24811` → after: `L30903-L30905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30903-L30905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30903-L30905) · [Before (L24755-L24811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24755-L24811)

```diff
-             function fV(VV) {
-               if (!VV) return -bX[1];
-               const XV = fV(VV.left),
-                 PV = fV(VV.right),
-                 tV = Math.abs(XV - PV);
-               if (XV === 1 / 0 || PV === 1 / 0 || tV > bX[1]) return 1 / 0;
-               return Math.max(XV, PV) + bX[1]
-             }
-             window[IV(118) + XV(119) + XV(120) + "_"] = {
-               buildCharacterMap: PV,
-               isAnagrams: tV,
-               isBalanced: pV,
-               getHeightBalanced: fV
-             }
-           }(), wX(VV[XV] += VV[PV], VV[fV] = pV(VV[fV] ^ VV[XV], bX[32]), VV[tV] += VV[fV], VV[PV] = pV(VV[PV] ^ VV[tV], bX[10]), VV[XV] += VV[PV], VV[fV] = pV(VV[fV] ^ VV[XV], bX[2]), VV[tV] += VV[fV], VV[PV] = pV(VV[PV] ^ VV[tV], bX[9]))
-         };
- ... (41 more removed lines; see GitHub link above)
+                             function PU(UU, oU) {
+                               return TU[oU](UU)
+                             }
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24813-L24833` → after: `L30907-L30911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30907-L30911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30907-L30911) · [Before (L24813-L24833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24813-L24833)

```diff
-           function wV(VV) {
-             return typeof ZX[VV] === bX[5] ? ZX[VV] = TV(cX[VV]) : ZX[VV]
-           }
-           wX(ZV[bX[10]] = LV, cV[wV(129)](ZV));
-           for (let eV = bX[0]; eV < bX[19]; eV++) {
-             function sV(VV) {
-               var XV, PV, tV, pV, fV, IV, SV;
-               for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-                 var gV = '|,}7x&~`%(9*MwAa#<bVhep[r4fNcIiOHq"lByYs]68jZLS_:K2v^Tn+{)/XJC;@d1kQ!UDRo>$EFmtW=G5g.Pu03?z'.indexOf(XV[SV]);
-                 if (gV !== -bX[1])
-                   if (IV < bX[0]) IV = gV;
-                   else {
-                     wX(IV += gV * bX[12], pV |= IV << fV, fV += (IV & bX[13]) > bX[14] ? bX[15] : bX[16]);
-                     do {
-                       wX(tV.push(pV & bX[3]), pV >>= bX[2], fV -= bX[2])
-                     } while (fV > bX[9]);
- ... (5 more removed lines; see GitHub link above)
+                             function pU(UU) {
+                               var oU;
+                               const yU = new Set(null !== (oU = null === UU || void 0 === UU ? void 0 : UU.split(",")) && void 0 !== oU ? oU : []);
+                               return hU.filter((UU => yU.has(UU)))
+                             }
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24835-L24837` → after: `L30913-L30915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30913-L30915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30913-L30915) · [Before (L24835-L24837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24835-L24837)

```diff
-             function YV(VV) {
-               return typeof ZX[VV] === bX[5] ? ZX[VV] = sV(cX[VV]) : ZX[VV]
-             }
+                             function mU(UU) {
+                               return 0 === UU.length ? null : UU.join(",")
+                             }
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24839-L24840` → after: `L30917-L30925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30917-L30925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30917-L30925) · [Before (L24839-L24840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24839-L24840)

```diff
-             function UV() {
-               var VV;
+                             function CU(UU, oU) {
+                               let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+                               return UU.filter((UU => (null === yU || function(UU, oU) {
+                                 const yU = Math.floor(UU.inGameDurationMs / 6e4);
+                                 if (oU.orLonger) return yU >= oU.minute;
+                                 const qU = oU.minute < FU ? oU.minute : Math.max(oU.minute - eU, FU);
+                                 return yU <= oU.minute && yU >= qU
+                               }(UU, yU)) && oU.every((oU => TU[oU](UU)))))
+                             }
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24842-L24867` → after: `L30927-L30944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30927-L30944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30927-L30944) · [Before (L24842-L24867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24842-L24867)

```diff
-               function XV() {}
-               wX(VV = function(VV, PV) {
-                 var tV, pV, fV, IV, SV, gV = bX[0];
-                 for (wX(tV = bX[0], pV = new XV(bX[0]), fV = pV, IV = VV, SV = PV); IV !== bX[39] || SV !== bX[39];) wX(tV = (IV ? IV.val : bX[0]) + (SV ? SV.val : bX[0]) + gV, gV = Math.floor(tV / bX[19]), fV.next = new XV(tV % bX[19]), fV = fV.next, IV = IV ? IV.next : bX[39],  … [truncated]
-                 return gV && (fV.next = new XV(gV)), pV.next
-               }, console.log(VV))
-             }
-             YV(130) + "h" in TX && UV(), wX(fV(cV, bX[0], bX[35], bX[2], bX[10]), fV(cV, bX[1], bX[41], bX[43], bX[15]), fV(cV, bX[40], bX[7], bX[19], bX[16]), fV(cV, bX[33], bX[9], bX[42], bX[24]), fV(cV, bX[0], bX[41], bX[19], bX[24]), fV(cV, bX[1], bX[7], bX[42], bX[10]), fV(c … [truncated]
-           }
-           for (let CV = bX[0]; CV < XV; CV++) {
-             function lV(VV) {
-               var XV, PV, tV, pV, fV, IV, SV;
-               for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-                 var gV = 'dpD0B:VFJ!YskE*#cR=t2%<KnhQ]{m3lxw,LAg_bX$/TH"^8i;v+?9`>Z6(&~zeIW@Ua15r7M|SjoqOuG)4yPCf.N}['.indexOf(XV[SV]);
-                 if (gV !== -bX[1])
-                   if (IV < bX[0]) IV = gV;
- ... (10 more removed lines; see GitHub link above)
+                             function wU(UU, oU, yU) {
+                               return null === yU || oU.some((UU => UU.recordingId === yU)) ? oU : UU.filter((UU => UU.recordingId === yU || oU.includes(UU)))
+                             }
+                             const KU = {
+                                 replay: "replay",
+                                 filters: "filters",
+                                 endedAt: "endedAt"
+                               },
+                               FU = 10,
+                               eU = 4;
+ 
+                             function lU(UU) {
+                               const oU = null === UU ? null : /^(\d{1,4})(\+?)$/.exec(UU);
+                               return null === oU ? null : {
+                                 minute: Number(oU[1]),
+                                 orLonger: "+" === oU[2]
+ ... (2 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24869-L24871` → after: `L30946-L30961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30946-L30961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30946-L30961) · [Before (L24869-L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24869-L24871)

```diff
-             function EV(VV) {
-               return typeof ZX[VV] === bX[5] ? ZX[VV] = lV(cX[VV]) : ZX[VV]
-             }
+                             function sU(UU) {
+                               return null === UU ? null : `${UU.minute}${UU.orLonger?"+":""}`
+                             }
+                             const rU = {
+                                 mobile: UU => "mobile" === kU(UU),
+                                 tablet: UU => "tablet" === kU(UU),
+                                 chromebook: TU.chromebooks,
+                                 newPlayer: TU.newPlayers,
+                                 quickQuit: TU.quickQuits,
+                                 neverMoved: TU.neverMoved,
+                                 leftAfterDying: TU.leftAfterDying,
+                                 unboundKeys: TU.unboundKeys,
+                                 lowFps: TU.lowFps,
+                                 error: TU.errors
+                               },
+                               aU = Object.keys(rU);
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24873-L24875` → after: `L30963-L30965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30963-L30965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30963-L30965) · [Before (L24873-L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24873-L24875)

```diff
-             function OV() {
-               var VV = function() {
-                 var VV, XV, PV = bX[0];
+                             function OU(UU) {
+                               return aU.filter((oU => rU[oU](UU)))
+                             }
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24877-L24879` → after: `L30967-L30975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30967-L30975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30967-L30975) · [Before (L24877-L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24877-L24879)

```diff
-                 function tV(VV, XV) {
-                   return SV(fV(gV(VV), gV(XV)))
-                 }
+                             function JU(UU) {
+                               return new Date(UU).toLocaleString(void 0, {
+                                 month: "short",
+                                 day: "numeric",
+                                 hour: "2-digit",
+                                 minute: "2-digit",
+                                 hourCycle: "h23"
+                               })
+                             }
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24881-L24893` → after: `L30977-L31025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR30977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L30977-L31025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L30977-L31025) · [Before (L24881-L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24881-L24893)

```diff
-                 function pV(VV, XV, PV) {
-                   return function(VV, XV) {
-                     var PV, tV, pV, fV, IV, SV, gV, jV, ZV = XV.length;
-                     for (PV = Array(), tV = Array(Math.ceil(VV.length / bX[40])), IV = bX[0]; IV < tV.length; IV++) tV[IV] = VV.charCodeAt(IV * bX[40]) << bX[2] | VV.charCodeAt(IV * bX[40] + bX[1]);
-                     for (; tV.length > bX[0];) {
-                       for (wX(jV = Array(), gV = bX[0]), IV = bX[0]; IV < tV.length; IV++) wX(gV = (gV << bX[32]) + tV[IV], SV = Math.floor(gV / ZV), gV -= SV * ZV), (jV.length > bX[0] || SV > bX[0]) && (jV[jV.length] = SV);
-                       wX(PV[PV.length] = gV, tV = jV)
-                     }
-                     for (pV = "", IV = PV.length - bX[1]; IV >= bX[0]; IV--) pV += XV.charAt(PV[IV]);
-                     for (fV = Math.ceil(VV.length * bX[2] / (Math.log(XV.length) / Math.log(bX[40]))), IV = pV.length; IV < fV; IV++) pV = XV[bX[0]] + pV;
-                     return pV
-                   }(fV(gV(VV), gV(XV)), PV)
-                 }
+                             function GU(UU, oU) {
+                               return UU instanceof DU.b && null !== UU.errorMessageForUser ? UU.errorMessageForUser : oU
+                             }
+                             async function YU(UU) {
+                               const oU = await fetch(UU);
+                               if (!oU.ok) throw new Error(`HTTP ${oU.status}`);
+                               return (0, VU.h)(await oU.arrayBuffer())
+                             }
+                             async function QU(UU) {
+                               const oU = await fetch(UU);
+                               if (!oU.ok) throw new Error(`HTTP ${oU.status}`);
+                               let yU = new Uint8Array(await oU.arrayBuffer());
+                               if (31 === yU[0] && 139 === yU[1]) {
+                                 const UU = new Blob([yU]).stream().pipeThrough(new DecompressionStream("gzip"));
+                                 yU = new Uint8Array(await new Response(UU).arrayBuffer())
+                               }
+ ... (33 more added lines; see GitHub link above)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24895-L24902` → after: `L31027-L31054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31027-L31054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31027-L31054) · [Before (L24895-L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24895-L24902)

```diff
-                 function fV(VV, XV) {
-                   var PV, tV, pV = jV(VV);
-                   pV.length > bX[32] && (pV = sV(pV, VV.length * bX[2]));
-                   var fV = Array(bX[32]),
-                     IV = Array(bX[32]);
-                   for (PV = bX[0]; PV < bX[32]; PV++) wX(fV[PV] = 909522486 ^ pV[PV], IV[PV] = 1549556828 ^ pV[PV]);
-                   return tV = sV(fV.concat(jV(XV)), bX[44] + XV.length * bX[2]), ZV(sV(IV.concat(tV), bX[44] + 256))
-                 }
+                             function xU(UU) {
+                               return {
+                                 videoSegments: UU.videoSegments.map((UU => {
+                                   const {
+                                     sequence: oU,
+                                     startMs: yU,
+                                     endMs: qU,
+                                     width: RU,
+                                     height: DU
+                                   } = UU;
+                                   return {
+                                     ..."url" in UU ? {
+                                       url: UU.url
+                                     } : {
+                                       parts: UU.parts,
+                                       partUrls: UU.partUrls
+ ... (12 more added lines; see GitHub link above)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24904-L24905` → after: `L31056-L31097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31056-L31097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31056-L31097) · [Before (L24904-L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24904-L24905)

```diff
-                 function IV(VV) {
-                   var XV, tV, pV, fV;
+                             function NU(UU, oU, yU) {
+                               return {
+                                 ...xU(UU),
+                                 windows: UU.windows,
+                                 domEvents: oU,
+                                 recordedPointer: MU(UU),
+                                 chapters: UU.windows.map(((UU, oU) => ({
+                                   label: yU(oU + 1),
+                                   startMs: UU.startMs,
+                                   endMs: UU.endMs
+                                 }))),
+                                 markers: []
+                               }
+                             }
+                           }, 7884: (UU, oU, yU) => {
+                             yU.d(oU, {
+ ... (26 more added lines; see GitHub link above)
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24907-L24927` → after: `L31099-L31102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31099-L31102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31099-L31102) · [Before (L24907-L24927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24907-L24927)

```diff
-                   function IV(VV) {
-                     return typeof ZX[VV] === bX[5] ? ZX[VV] = function(VV) {
-                       var XV, PV, tV, pV, fV, IV, SV;
-                       for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-                         var gV = 'REr/#tfc+2"niUdWx59DZHjY(&,q{aA[4G>3?)%=7h_.1!C^I`TPvk~X:NmBO}Q]<yV8Ls|u@l$z*0;pwJMo6eKSbgF'.indexOf(XV[SV]);
-                         if (gV !== -bX[1])
-                           if (IV < bX[0]) IV = gV;
-                           else {
-                             wX(IV += gV * bX[12], pV |= IV << fV, fV += (IV & bX[13]) > bX[14] ? bX[15] : bX[16]);
-                             do {
-                               wX(tV.push(pV & bX[3]), pV >>= bX[2], fV -= bX[2])
-                             } while (fV > bX[9]);
-                             IV = -bX[1]
-                           }
-                       }
-                       return IV > -bX[1] && tV.push((pV | IV << fV) & bX[3]), LX(tV)
- ... (5 more removed lines; see GitHub link above)
+                             function PU(UU, oU) {
+                               var yU;
+                               return ZU.has(UU) || oU.has(UU) ? null : null !== (yU = MU.find((oU => hU(oU, UU)))) && void 0 !== yU ? yU : null
+                             }
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24929-L24930` → after: `L31104-L31688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31104-L31688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31104-L31688) · [Before (L24929-L24930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24929-L24930)

```diff
-                 function SV(XV) {
-                   var PV, tV, pV, fV;
+                             function pU(UU) {
+                               let {
+                                 isEnabled: oU,
+                                 claimedKeyCodes: yU,
+                                 Xh: kU,
+                                 onZoomChange: MU
+                               } = UU;
+                               const ZU = (0, qU.useRef)(kU);
+                               ZU.current = kU;
+                               const pU = (0, qU.useRef)({
+                                 AZ: new Set,
+                                 isRunning: !1,
+                                 flyAccel: new RU.d,
+                                 verticalDirection: 0,
+                                 frame: null,
+                                 lastTimeMs: 0
+ ... (569 more added lines; see GitHub link above)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24932-L24955` → after: `L31690-L31693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31690-L31693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31690-L31693) · [Before (L24932-L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24932-L24955)

```diff
-                   function IV(VV) {
-                     return typeof ZX[VV] === bX[5] ? ZX[VV] = function(VV) {
-                       var XV, PV, tV, pV, fV, IV, SV;
-                       for (wX(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = bX[0], fV = bX[0], IV = -bX[1]), SV = bX[0]; SV < PV; SV++) {
-                         var gV = 'wtfZPjDQT4"Y,I+:1S!Rk]vBo~mi2c8M|x`._{Kz&F;d6hEHLJ?X7^O$ey)ugpAn3s(9b/0>#N5aUC%W*[VGl@r}=q<'.indexOf(XV[SV]);
-                         if (gV !== -bX[1])
-                           if (IV < bX[0]) IV = gV;
-                           else {
-                             wX(IV += gV * bX[12], pV |= IV << fV, fV += (IV & bX[13]) > bX[14] ? bX[15] : bX[16]);
-                             do {
-                               wX(tV.push(pV & bX[3]), pV >>= bX[2], fV -= bX[2])
-                             } while (fV > bX[9]);
-                             IV = -bX[1]
-                           }
-                       }
-                       return IV > -bX[1] && tV.push((pV | IV << fV) & bX[3]), LX(tV)
- ... (8 more removed lines; see GitHub link above)
+                             function DU(UU) {
+                               return UU.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+                             }
+                             const VU = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${qU.source}`, "g");
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24957-L24961` → after: `L31695-L31697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31695-L31697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31695-L31697) · [Before (L24957-L24961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24957-L24961)

```diff
-                 function gV(VV) {
-                   var XV, PV, tV, pV = "";
-                   for (XV = -bX[1]; ++XV < VV.length;) wX(PV = VV.charCodeAt(XV), tV = XV + bX[1] < VV.length ? VV.charCodeAt(XV + bX[1]) : bX[0]), bX[20] <= PV && PV <= bX[46] && bX[21] <= tV && tV <= bX[47] && wX(PV = bX[18] + ((PV & bX[17]) << bX[19]) + (tV & bX[17]), XV++), P … [truncated]
-                   return pV
-                 }
+                             function kU(UU, oU) {
+                               return 2 === UU.length ? oU.replace(/^ (.*) $/, "$1") : oU
+                             }
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24963-L24968` → after: `L31699-L31701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31699-L31701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31699-L31701) · [Before (L24963-L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24963-L24968)

```diff
-                 function jV(VV) {
-                   var XV, PV = Array(VV.length >> bX[40]);
-                   for (XV = bX[0]; XV < PV.length; XV++) PV[XV] = bX[0];
-                   for (XV = bX[0]; XV < VV.length * bX[2]; XV += bX[2]) PV[XV >> bX[41]] |= (VV.charCodeAt(XV / bX[2]) & bX[3]) << bX[50] - XV % bX[49];
-                   return PV
-                 }
+                             function MU(UU) {
+                               return "" === UU.trim()
+                             }
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24970-L24974` → after: `L31703-L31734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31703-L31734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31703-L31734) · [Before (L24970-L24974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24970-L24974)

```diff
-                 function ZV(VV) {
-                   var XV, PV = "";
-                   for (XV = bX[0]; XV < VV.length * bX[49]; XV += bX[2]) PV += String.fromCharCode(VV[XV >> bX[41]] >>> bX[50] - XV % bX[49] & bX[3]);
-                   return PV
-                 }
+                             function ZU(UU) {
+                               const oU = [];
+                               for (const yU of UU.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) oU.length > 0 && oU[oU.length - 1].endsWith("\\") ? oU[oU.length - 1] += `|${yU}` : oU.push(yU);
+                               return oU.map((UU => UU.trim().replaceAll("\\|", "|")))
+                             }
+                             const nU = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;
+ 
+                             function TU(UU) {
+                               const oU = [],
+                                 yU = [{
+                                   indent: -1,
+                                   items: oU
+                                 }];
+                               let qU = null;
+                               for (const RU of UU) {
+                                 const UU = RU.match(nU);
+ ... (16 more added lines; see GitHub link above)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24976-L24978` → after: `L31736-L31813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31736-L31813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31736-L31813) · [Before (L24976-L24978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24976-L24978)

```diff
-                 function cV(VV, XV) {
-                   return VV >>> XV | VV << bX[49] - XV
-                 }
+                             function hU(UU) {
+                               const oU = UU.replace(/\r\n/g, "\n").split("\n"),
+                                 yU = [];
+                               let qU = 0;
+                               for (; qU < oU.length;) {
+                                 const UU = oU[qU];
+                                 if (MU(UU)) {
+                                   qU++;
+                                   continue
+                                 }
+                                 const RU = UU.match(/^\s*```\s*(\w*)\s*$/);
+                                 if (RU) {
+                                   const UU = [];
+                                   for (qU++; qU < oU.length && !/^\s*```\s*$/.test(oU[qU]);) UU.push(oU[qU]), qU++;
+                                   qU++, yU.push({
+                                     kind: "code",
+ ... (62 more added lines; see GitHub link above)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24980-L24982` → after: `L31815-L31856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31815-L31856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31815-L31856) · [Before (L24980-L24982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24980-L24982)

```diff
-                 function bV(VV, XV) {
-                   return VV >>> XV
-                 }
+                             function PU(UU) {
+                               let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+                               const yU = hU(UU);
+                               let qU = "";
+                               const RU = [],
+                                 DU = [],
+                                 VU = new Map;
+                               for (const ZU of yU) {
+                                 if ("heading" === ZU.kind) {
+                                   var kU;
+                                   const UU = (null !== (kU = VU.get(ZU.anchor)) && void 0 !== kU ? kU : 0) + 1;
+                                   VU.set(ZU.anchor, UU), UU > 1 && (ZU.anchor = `${ZU.anchor}-${UU}`)
+                                 }
+                                 if ("heading" === ZU.kind && 1 === ZU.level && !qU) {
+                                   qU = ZU.text;
+                                   continue
+ ... (26 more added lines; see GitHub link above)
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24984-L24986` → after: `L31858-L31866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31858-L31866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31858-L31866) · [Before (L24984-L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24984-L24986)

```diff
-                 function kV(VV, XV, PV) {
-                   return VV & XV ^ ~VV & PV
-                 }
+                             function pU(UU) {
+                               return [{
+                                 heading: null,
+                                 blocks: UU.intro
+                               }, ...UU.sections.map((UU => ({
+                                 heading: UU.heading,
+                                 blocks: UU.blocks
+                               })))]
+                             }
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24988-L24990` → after: `L31868-L31870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31868-L31870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31868-L31870) · [Before (L24988-L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24988-L24990)

```diff
-                 function LV(VV, XV, PV) {
-                   return VV & XV ^ VV & PV ^ XV & PV
-                 }
+                             function mU(UU) {
+                               return UU.flatMap((UU => "code" === UU.kind ? [UU] : "quote" === UU.kind ? mU(UU.blocks) : []))
+                             }
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24992-L24994` → after: `L31872-L31903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31872-L31903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31872-L31903) · [Before (L24992-L24994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24992-L24994)

```diff
-                 function TV(VV) {
-                   return cV(VV, bX[40]) ^ cV(VV, bX[15]) ^ cV(VV, 22)
-                 }
+                             function CU(UU) {
+                               switch (UU.kind) {
+                                 case "heading":
+                                 case "paragraph":
+                                   return UU.text;
+                                 case "code":
+                                   return UU.code;
+                                 case "table":
+                                   return [UU.header, ...UU.rows].map((UU => UU.join(" "))).join(" ");
+                                 case "list": {
+                                   const oU = UU => UU.map((UU => `${UU.text} ${oU(UU.children)}`)).join(" ");
+                                   return oU(UU.items)
+                                 }
+                                 case "quote":
+                                   return UU.blocks.map(CU).join(" ");
+                                 case "rule":
+ ... (16 more added lines; see GitHub link above)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L24996-L24998` → after: `L31905-L31907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31905-L31907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31905-L31907) · [Before (L24996-L24998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L24996-L24998)

```diff
-                 function wV(VV) {
-                   return cV(VV, bX[7]) ^ cV(VV, bX[42]) ^ cV(VV, 25)
-                 }
+                             function DU(UU) {
+                               return UU.slice(qU.length)
+                             }
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25000-L25002` → after: `L31909-L31911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31909-L31911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31909-L31911) · [Before (L25000-L25002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25000-L25002)

```diff
-                 function nV(VV) {
-                   return cV(VV, bX[9]) ^ cV(VV, bX[25]) ^ bV(VV, bX[33])
-                 }
+                             function VU(UU) {
+                               return UU.startsWith(RU("game-server-"))
+                             }
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25004-L25006` → after: `L31913-L31941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31913-L31941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31913-L31941) · [Before (L25004-L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25004-L25006)

```diff
-                 function eV(VV) {
-                   return cV(VV, 17) ^ cV(VV, bX[51]) ^ bV(VV, bX[19])
-                 }
+                             function kU(UU) {
+                               return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
+                             }
+                             const MU = "ipv6_unsupported"
+                           }, 7931: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               d: () => TU,
+                               g: () => RU,
+                               j: () => hU
+                             });
+                             var qU = yU(7938);
+ 
+                             function RU(UU, oU) {
+                               return UU && oU === qU.n.DEFAULT
+                             }
+                             const DU = 150,
+ ... (13 more added lines; see GitHub link above)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25008-L25015` → after: `L31943-L31972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31943-L31972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31943-L31972) · [Before (L25008-L25015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25008-L25015)

```diff
-                 function sV(VV, PV) {
-                   var tV, pV, fV, IV, SV, gV, jV, ZV, cV, bV, sV, UV, CV, lV = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
-                   for (tV = new Array(bX[52]), wX(VV[PV >> bX[41]] |= bX[22] << bX[50] - PV % bX[49], VV[(PV + bX[52] >> bX[43] << bX[35]) + bX[24]] = PV), bV = bX[0]; bV < VV.length; bV += bX[32]) {
-                     for (wX(pV = lV[bX[0]], fV = lV[bX[1]], IV = lV[bX[40]], SV = lV[bX[33]], gV = lV[bX[35]], jV = lV[bX[41]], ZV = lV[bX[7]], cV = lV[bX[9]]), sV = bX[0]; sV < bX[52]; sV++) wX(sV < bX[32] ? tV[sV] = VV[sV + bV] : tV[sV] = YV(YV(YV(eV(tV[sV - bX[40]]), tV[sV - b … [truncated]
-                     wX(lV[bX[0]] = YV(pV, lV[bX[0]]), lV[bX[1]] = YV(fV, lV[bX[1]]), lV[bX[40]] = YV(IV, lV[bX[40]]), lV[bX[33]] = YV(SV, lV[bX[33]]), lV[bX[35]] = YV(gV, lV[bX[35]]), lV[bX[41]] = YV(jV, lV[bX[41]]), lV[bX[7]] = YV(ZV, lV[bX[7]]), lV[bX[9]] = YV(cV, lV[bX[9]]))
-                   }
-                   return lV
-                 }
+                             function hU(UU, oU, yU, qU) {
+                               let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+                               UU.tU = oU ? Math.min(UU.tU + VU / DU * RU, VU) : 0, 0 === yU ? UU.gU = 0 : qU ? UU.gU = RU : UU.gU += RU;
+                               const TU = Math.min(UU.gU, DU) / DU,
+                                 hU = (kU + TU * MU) * yU;
+                               return UU.yVelocity *= Math.pow(ZU, RU), Math.abs(UU.yVelocity) < nU && (UU.yVelocity = 0), hU
+                             }
+                           }, 6361: (UU, oU, yU) => {
+                             function qU(UU) {
+                               return {
+                                 notAfter: UU
+                               }
+                             }
+                             yU.d(oU, {
+                               d: () => MU,
+                               g: () => ZU,
+ ... (14 more added lines; see GitHub link above)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25017-L25154` → after: `L31974-L31976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31974-L31976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31974-L31976) · [Before (L25017-L25154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25017-L25154)

```diff
-                 function YV(VV, XV) {
-                   var PV = (VV & bX[48]) + (XV & bX[48]);
-                   return (VV >> bX[32]) + (XV >> bX[32]) + (PV >> bX[32]) << bX[32] | PV & bX[48]
-                 }
-                 return VV = "", XV = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604 … [truncated]
-                   hex: function(VV) {
-                     return IV(function(VV) {
-                       return ZV(sV(jV(VV), VV.length * bX[2]))
-                     }(gV(VV)))
-                   },
-                   b64: tV,
-                   any: pV,
-                   hex_hmac: function(VV, XV) {
-                     return IV(fV(gV(VV), gV(XV)))
-                   },
-                   b64_hmac: tV,
- ... (122 more removed lines; see GitHub link above)
+                             function kU(UU) {
+                               return oU => !UU.test(oU.input.slice(0, oU.index))
+                             }
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25156-L25398` → after: `L31978-L31980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31978-L31980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31978-L31980) · [Before (L25156-L25398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25156-L25398)

```diff
-             function pV(...VV) {
-               return VV[sX[4]] = sX[1], typeof nX[VV[sX[0]]] === sX[10] ? nX[VV[sX[0]]] = PV(eX[VV[sX[0]]]) : nX[VV[sX[0]]]
-             }
-             throw new Error(pV(106) + pV(107) + pV(108) + pV(sX[104]) + " v" + VV[sX[0]])
-           }
-           return [sX[0], sX[1], sX[51], sX[13], sX[9], sX[28], sX[16], sX[18]].map(((...VV) => {
-             function PV(VV) {
-               return typeof nX[VV] === sX[10] ? nX[VV] = function(...VV) {
-                 for (CX(VV[sX[4]] = sX[1], VV[sX[8]] = '*NSEcICtDbs`um8_#x[:|1qWB~^]rFno<@Y7UPlz0X.yh2A,=LZ>df&{j$T!3K/g+aOvR"M96GJp4%?Hw;)V5(ikQe}', VV[sX[87]] = "" + (VV[sX[0]] || ""), VV[sX[88]] = VV[sX[87]].length, VV[sX[7]] = [], VV[sX[50]] = sX[0], VV[sX[45]] = sX[0], VV[sX … [truncated]
-                   if (VV[sX[73]] = VV[sX[8]].indexOf(VV[sX[87]][VV[sX[79]]]), VV[sX[73]] !== -sX[1])
-                     if (VV[sX[18]] < sX[0]) VV[sX[18]] = VV[sX[73]];
-                     else {
-                       CX(VV[sX[18]] += VV[sX[73]] * sX[27], VV[sX[50]] |= VV[sX[18]] << VV[sX[45]], VV[sX[45]] += (VV[sX[18]] & sX[29]) > sX[30] ? sX[31] : sX[32]);
-                       do {
-                         CX(VV[sX[7]].push(VV[sX[50]] & sX[3]), VV[sX[50]] >>= sX[2], VV[sX[45]] -= sX[2])
-                       } while (VV[sX[45]] > sX[18]);
- ... (227 more removed lines; see GitHub link above)
+                             function MU(UU, oU) {
+                               return UU.index > 0 && new RegExp(`[${oU}]`).test(UU.input[UU.index - 1])
+                             }
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25400-L25420` → after: `L31982-L32014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR31982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L31982-L32014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L31982-L32014) · [Before (L25400-L25420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25400-L25420)

```diff
-           function pV(...VV) {
-             return VV[KX[12]] = KX[2], typeof OX[VV[KX[1]]] === KX[15] ? OX[VV[KX[1]]] = tV(FX[VV[KX[1]]]) : OX[VV[KX[1]]]
-           }
-           return PV === await VV() ? pV(120) + "l)" : ""
-         })(), KX[59]
-       });
-       const PV = fV[KX[46]][XV(KX[56])](VV[KX[1]][XV(KX[57])], VV[KX[1]][XV(KX[53]) + XV(KX[58])], VV[KX[1]][XV(KX[47]) + XV(KX[48])]),
-         tV = PV[XV(KX[47]) + XV(KX[48])] >= KX[14] ? PV[XV(KX[49]) + XV(KX[50])](KX[1]) : KX[51];
-       if (tV === KX[51] || !(0, lX[KX[44]])(tV)) {
-         function gV(...VV) {
-           for (dX(VV[KX[12]] = KX[2], VV[KX[2]] = '5%>V("ZPfu8,J7H.g!BdX|`4D9U<m2AN$S_*{T?zaj0k=v@b^[)~ncY}lKwoh#W3+MtFI/6]pqGO:C1xs&rE;LiyeRQ', VV[KX[52]] = "" + (VV[KX[1]] || ""), VV[KX[18]] = VV[KX[52]].length, VV[KX[53]] = [], VV[KX[55]] = KX[1], VV[KX[20]] = KX[1], VV[-KX[54 … [truncated]
-             if (VV[KX[40]] = VV[KX[2]].indexOf(VV[KX[52]][VV[KX[3]]]), VV[KX[40]] !== -KX[2])
-               if (VV[-KX[54]] < KX[1]) VV[-KX[54]] = VV[KX[40]];
-               else {
-                 dX(VV[-KX[54]] += VV[KX[40]] * KX[29], VV[KX[55]] |= VV[-KX[54]] << VV[KX[20]], VV[KX[20]] += (VV[-KX[54]] & KX[31]) > KX[32] ? KX[33] : KX[34]);
-                 do {
- ... (5 more removed lines; see GitHub link above)
+                             function ZU(UU, oU, yU) {
+                               return function(UU) {
+                                 return void 0 !== UU && "function" !== typeof UU
+                               }(yU) ? function(UU, oU, yU) {
+                                 const qU = oU.flags.replace(/[gy]/g, ""),
+                                   RU = new RegExp(`[^${yU}](?:${oU.source})`, `${qU}g`),
+                                   DU = [],
+                                   VU = yU => {
+                                     const qU = yU.index + yU[0].length;
+                                     return ("" === yU[0] ? hU(UU, oU, qU) : qU) - 1
+                                   },
+                                   kU = new RegExp(`(?:${oU.source})`, `${qU}y`).exec(UU);
+                                 if (kU) {
+                                   if (DU.push(kU), !oU.global) return DU;
+                                   RU.lastIndex = VU(kU)
+                                 }
+ ... (17 more added lines; see GitHub link above)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25422-L25440` → after: `L32016-L32021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32016-L32021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32016-L32021) · [Before (L25422-L25440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25422-L25440)

```diff
-         function jV(VV) {
-           return typeof OX[VV] === KX[15] ? OX[VV] = gV(FX[VV]) : OX[VV]
-         }
-         return {
-           [jV(129) + jV(130)]: KX[43],
-           [KX[60]]: tV
-         }
-       }
-       const pV = PV[XV(131)](KX[14]),
-         IV = fX(tV) ? SX(tV, pV) : pV,
-         SV = fV[KX[46]][XV(KX[56])](IV[XV(KX[57])], IV[XV(KX[53]) + XV(KX[58])], IV[XV(KX[47]) + XV(KX[48])]);
-       return {
-         [XV(132) + XV(133)]: KX[59],
-         [KX[60]]: tV,
-         [XV(134) + XV(135)]: SV
-       }
- ... (3 more removed lines; see GitHub link above)
+                             function nU(UU, oU, yU, qU) {
+                               let RU = "",
+                                 DU = 0;
+                               for (const VU of ZU(UU, oU, yU)) RU += UU.slice(DU, VU.index) + qU(VU), DU = VU.index + VU[0].length;
+                               return RU + UU.slice(DU)
+                             }
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25442-L25444` → after: `L32023-L32028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32023-L32028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32023-L32028) · [Before (L25442-L25444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25442-L25444)

```diff
-     function zX(VV) {
-       return fV.Vc.from(Uint8Array.from(VV))
-     }
+                             function TU(UU, oU, yU) {
+                               const qU = [];
+                               let RU = 0;
+                               for (const DU of ZU(UU, oU, yU)) qU.push(UU.slice(RU, DU.index)), RU = DU.index + DU[0].length;
+                               return [...qU, UU.slice(RU)]
+                             }
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25446-L25448` → after: `L32030-L32050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32030-L32050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32030-L32050) · [Before (L25446-L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25446-L25448)

```diff
-     function uX(VV) {
-       return Array.from(VV)
-     }
+                             function hU(UU, oU, yU) {
+                               var qU;
+                               return yU + (oU.unicode && (null !== (qU = UU.codePointAt(yU)) && void 0 !== qU ? qU : 0) > 65535 ? 2 : 1)
+                             }
+                           }, 7996: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               e: () => qU,
+                               i: () => DU,
+                               m: () => RU,
+                               o: () => VU,
+                               r: () => MU,
+                               u: () => kU
+                             });
+                             const qU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+                               RU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+                               DU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+ ... (5 more added lines; see GitHub link above)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25450-L25680` → after: `L32052-L32075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32052-L32075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32052-L32075) · [Before (L25450-L25680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25450-L25680)

```diff
-     function vX(VV, XV) {
-       return {
-         [VV]: {
-           x: XV
-         }
-       }
-     }
- 
-     function DX(VV) {
-       if (null === VV || "object" !== typeof VV || Array.isArray(VV)) return VV;
-       const XV = Object.keys(VV);
-       if (1 !== XV.length) return VV;
-       const PV = VV[XV[0]];
-       return null !== PV && "object" === typeof PV && !Array.isArray(PV) && "x" in PV ? PV.x : VV
-     }
- 
- ... (215 more removed lines; see GitHub link above)
+                             function MU(UU, oU) {
+                               return kU(oU) > kU(UU) ? oU : UU
+                             }
+                           }, 8011: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               d: () => qU,
+                               f: () => DU,
+                               g: () => kU,
+                               j: () => ZU
+                             });
+                             const qU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
+                                 length: 10
+                               }, ((UU, oU) => `Digit${oU}`)), ...Array.from({
+                                 length: 12
+                               }, ((UU, oU) => `F${oU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown … [truncated]
+                                 length: 10
+ ... (8 more added lines; see GitHub link above)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25682-L25844` → after: `L32077-L32080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32077-L32080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32077-L32080) · [Before (L25682-L25844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25682-L25844)

```diff
-     function pP(VV) {
-       var XV;
-       const PV = {
-           entities: NX(VV.entities, (VV => {
-             const XV = MX(VV, iX.j, yX),
-               PV = XV.type ? (0, tV.p)(XV.type) : null;
-             return PV && (XV.type = "Mesh", XV.meshKind = PV.meshKind, XV.meshOpts = PV.meshOpts), XV
-           })),
-           items: NX(VV.items, (VV => MX(VV, iX.n, hX))),
-           camera: {
-             ...VV.camera,
-             charging: null !== (XV = VV.camera.charging) && void 0 !== XV && XV
-           },
-           uiElements: MX(VV.uiElements, iX.y, ((VV, XV) => "string" === typeof XV ? JSON.parse(XV) : XV)),
-           environment: MX(VV.environment, iX.u, hX),
-           structuralEvents: VV.structuralEvents.map((VV => {
- ... (147 more removed lines; see GitHub link above)
+                             function kU(UU) {
+                               return /^Key[A-Z]$/.test(UU) ? "letter" : /^(Digit|Numpad)\d$/.test(UU) ? "digit" : VU.has(UU) ? "symbol" : null
+                             }
+                             const MU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25846-L25848` → after: `L32082-L32177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32082-L32177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32082-L32177) · [Before (L25846-L25848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25846-L25848)

```diff
-             function jV(...VV) {
-               return VV[wP[12]] = wP[0], typeof SP[VV[wP[2]]] === wP[15] ? SP[VV[wP[2]]] = gV(gP[VV[wP[2]]]) : SP[VV[wP[2]]]
-             }
+                             function ZU(UU) {
+                               return 1 << MU.indexOf(UU)
+                             }
+                           }, 6555: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               d: () => RU,
+                               e: () => qU,
+                               g: () => DU
+                             });
+                             const qU = "/index/studio/replay-segment-urls",
+                               RU = 20,
+                               DU = 50
+                           }, 8005: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               e: () => JU,
+                               h: () => GU
+ ... (80 more added lines; see GitHub link above)
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25850-L25870` → after: `L32179-L32348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32179-L32348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32179-L32348) · [Before (L25850-L25870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25850-L25870)

```diff
-             function ZV(...VV) {
-               sP(VV[wP[12]] = wP[2], VV[-wP[54]] = function(XV, PV, tV) {
-                 return tV.length !== XV.length + PV.length ? wP[38] : VV[wP[52]](XV, PV, tV, wP[2], wP[2], wP[2], {})
-               }, VV[wP[52]] = function(...XV) {
-                 return sP(XV[wP[12]] = wP[24], XV[wP[20]] = wP[38]), XV[wP[32]] >= XV[wP[28]].length ? wP[53] : XV[wP[22]]["" + XV[wP[18]] + XV[wP[37]] + XV[wP[32]]] !== wP[16] ? XV[wP[22]]["" + XV[wP[18]] + XV[wP[37]] + XV[wP[32]]] : (XV[wP[28]][XV[wP[32]]] === XV[wP[2]][XV[wP[1 … [truncated]
-               }, console.log(VV[-wP[54]]))
-             }
-             jV(98) + "t" in eP && ZV(), VV[wP[55]] = tV[jV(99)](PV)
-           } catch (SV) {
-             function cV(...VV) {
-               for (sP(VV[wP[12]] = wP[0], VV[wP[0]] = 'sIKUTe(jckCiPwM|O?/xV*HZf)3hbW`~Q8,J"0LuoamY.t@6$%S7<l25nABpd!R]+=}D[_G1N{r9qF#yXE:zg>&4v;^', VV[wP[27]] = "" + (VV[wP[2]] || ""), VV[wP[56]] = VV[wP[27]].length, VV[-wP[58]] = [], VV[wP[32]] = wP[2], VV[-wP[49]] = wP[2], VV[ … [truncated]
-                 if (VV[wP[57]] = VV[wP[0]].indexOf(VV[wP[27]][VV[wP[3]]]), VV[wP[57]] !== -wP[0])
-                   if (VV[wP[6]] < wP[2]) VV[wP[6]] = VV[wP[57]];
-                   else {
-                     sP(VV[wP[6]] += VV[wP[57]] * wP[31], VV[wP[32]] |= VV[wP[6]] << VV[-wP[49]], VV[-wP[49]] += (VV[wP[6]] & wP[33]) > wP[34] ? wP[35] : wP[36]);
-                     do {
- ... (5 more removed lines; see GitHub link above)
+                             function GU(UU) {
+                               const oU = new DataView(UU),
+                                 yU = UU.byteLength < kU ? 0 : oU.getUint8(4);
+                               if (yU < VU || yU > DU || oU.getUint32(0, !0) !== RU) throw new Error(`Not a version ${VU}-${DU} replay telemetry chunk`);
+                               const OU = oU.getFloat64(5, !0),
+                                 JU = {
+                                   baseEpochMs: OU,
+                                   inputRecorded: yU >= 2,
+                                   frames: [],
+                                   states: [],
+                                   events: [],
+                                   actions: [],
+                                   keys: []
+                                 },
+                                 GU = UU => OU + oU.getUint32(UU, !0) / sU;
+                               let YU = kU;
+ ... (154 more added lines; see GitHub link above)
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25872-L25874` → after: `L32350-L32367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32350-L32367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32350-L32367) · [Before (L25872-L25874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25872-L25874)

```diff
-             function bV(...VV) {
-               return VV[wP[12]] = wP[0], typeof SP[VV[wP[2]]] === wP[15] ? SP[VV[wP[2]]] = cV(gP[VV[wP[2]]]) : SP[VV[wP[2]]]
-             }
+                             function VU(UU) {
+                               const oU = [],
+                                 yU = [];
+                               for (const [RU, DU] of Object.entries(UU.values))
+                                 for (const [UU, qU] of Object.entries(DU)) qU > 0 && (oU.push(Number(RU), Number(UU)), yU.push(qU));
+                               const qU = DU(oU, yU, 2);
+                               return null === qU ? {
+                                 minX: UU.minX,
+                                 maxX: UU.maxX,
+                                 minZ: UU.minZ,
+                                 maxZ: UU.maxZ
+                               } : {
+                                 minX: qU.min[0],
+                                 maxX: qU.max[0],
+                                 minZ: qU.min[1],
+                                 maxZ: qU.max[1]
+ ... (2 more added lines; see GitHub link above)
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25876-L25942` → after: `L32369-L32383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32369-L32383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32369-L32383) · [Before (L25876-L25942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25876-L25942)

```diff
-             function kV(...VV) {
-               var XV;
-               sP(VV[wP[12]] = wP[2], XV = function(VV) {
-                 sP(this.yc = VV, this.length = wP[2], this.map = {}, this.head = wP[59], this.tail = wP[59])
-               }, XV.prototype.get = function(...VV) {
-                 var XV;
-                 return sP(VV[wP[12]] = wP[0], XV = this.map[VV[wP[2]]]), XV ? (this.remove(XV), this.insert(XV.key, XV.val), XV.val) : -wP[0]
-               }, XV.prototype.put = function(...VV) {
-                 sP(VV[wP[12]] = wP[28], this.map[VV[wP[2]]] ? (this.remove(this.map[VV[wP[2]]]), this.insert(VV[wP[2]], VV[wP[0]])) : this.length === this.yc ? (this.remove(this.head), this.insert(VV[wP[2]], VV[wP[0]])) : (this.insert(VV[wP[2]], VV[wP[0]]), this.length++))
-               }, XV.prototype.remove = function(VV) {
-                 var XV, PV = VV.prev;
-                 (XV = VV.next) && (XV.prev = PV), PV && (PV.next = XV), this.head === VV && (this.head = XV), this.tail === VV && (this.tail = PV), delete this.map[VV.key]
-               }, XV.prototype.insert = function(...VV) {
-                 sP(VV[wP[12]] = wP[28], VV[wP[28]] = new List(VV[wP[2]], VV[wP[0]]), this.tail ? (this.tail.next = VV[wP[28]], VV[wP[28]].prev = this.tail, this.tail = VV[wP[28]]) : (this.tail = VV[wP[28]], this.head = VV[wP[28]]), this.map[VV[wP[2]]] = VV[wP[28]])
-               }, console.log(XV))
-             }
- ... (51 more removed lines; see GitHub link above)
+                             function kU(UU) {
+                               const oU = [],
+                                 yU = [];
+                               for (const [RU, DU] of Object.entries(UU.frequencies))
+                                 for (const [UU, qU] of Object.entries(DU))
+                                   for (const [DU, VU] of Object.entries(qU)) VU > 0 && (oU.push(Number(RU), Number(UU), Number(DU)), yU.push(VU));
+                               const qU = DU(oU, yU, 3);
+                               return null === qU ? {
+                                 min: UU.min,
+                                 max: UU.max
+                               } : {
+                                 min: qU.min,
+                                 max: qU.max
+                               }
+                             }
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25944-L25946` → after: `L32385-L32390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32385-L32390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32385-L32390) · [Before (L25944-L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25944-L25946)

```diff
-               function tV(...VV) {
-                 return VV[wP[12]] = wP[0], typeof SP[VV[wP[2]]] === wP[15] ? SP[VV[wP[2]]] = PV(gP[VV[wP[2]]]) : SP[VV[wP[2]]]
-               }
+                             function MU(UU) {
+                               const oU = Math.pow(10, Math.floor(Math.log10(Math.max(1, UU)))),
+                                 yU = [1, 2, 5, 10].find((yU => yU * oU >= UU));
+                               return Math.max(1, yU * oU)
+                             }
+                             const ZU = .05;
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25948-L25951` → after: `L32392-L32396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32392-L32396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32392-L32396) · [Before (L25948-L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25948-L25951)

```diff
-               function pV(...VV) {
-                 for (sP(VV[wP[12]] = wP[0], VV[wP[0]] = [], VV[wP[28]] = wP[2], VV[wP[13]] = VV[wP[2]].length, VV[wP[9]] = wP[16], VV[wP[7]] = wP[16]); VV[wP[28]] < VV[wP[13]];) sP(VV[wP[9]] = VV[wP[2]].charCodeAt(VV[wP[28]]++), VV[wP[9]] >= wP[72] && VV[wP[9]] <= 56319 && VV[wP[ … [truncated]
-                 return VV[wP[0]]
-               }
+                             function nU(UU, oU) {
+                               const yU = UU.length - oU,
+                                 qU = oU + Math.floor(yU / 2);
+                               return yU % 2 === 1 ? UU[qU] : (UU[qU - 1] + UU[qU]) / 2
+                             }
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25953-L25956` → after: `L32398-L32406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32398-L32406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32398-L32406) · [Before (L25953-L25956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25953-L25956)

```diff
-               function fV(...VV) {
-                 for (sP(VV[wP[12]] = wP[0], VV[wP[20]] = VV[wP[2]].length, VV[wP[28]] = -wP[0], VV[-wP[42]] = wP[16], VV[wP[9]] = ""); ++VV[wP[28]] < VV[wP[20]];) VV[-wP[42]] = VV[wP[2]][VV[wP[28]]], VV[-wP[42]] > 65535 && sP(VV[-wP[42]] -= wP[71], VV[wP[9]] += XV[-wP[64]](VV[-wP … [truncated]
-                 return VV[wP[9]]
-               }
+                             function TU(UU, oU) {
+                               let yU = 0,
+                                 qU = UU.length;
+                               for (; yU < qU;) {
+                                 const RU = yU + qU >> 1;
+                                 UU[RU] < oU ? yU = RU + 1 : qU = RU
+                               }
+                               return yU
+                             }
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25958-L25975` → after: `L32408-L32428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32408-L32428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32408-L32428) · [Before (L25958-L25975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25958-L25975)

```diff
-               function IV(...VV) {
-                 if (VV[wP[12]] = wP[0], VV[wP[2]] >= wP[72] && VV[wP[2]] <= 57343) {
-                   function XV(VV) {
-                     var XV, PV, tV, pV, fV, IV, SV, gV = '&dSN/.xCAFw["<0oY!fU93^vGaX(_,#WR)bik2TM{p%JV6Ksz8~`E}15Dl:4O=]|HQn7rZ+qtIu$>@cg;Py?mLhBej*';
-                     for (sP(XV = "" + (VV || ""), PV = XV.length, tV = [], pV = wP[2], fV = wP[2], IV = -wP[0]), SV = wP[2]; SV < PV; SV++) {
-                       var jV = gV.indexOf(XV[SV]);
-                       if (jV !== -wP[0])
-                         if (IV < wP[2]) IV = jV;
-                         else {
-                           sP(IV += jV * wP[31], pV |= IV << fV, fV += (IV & wP[33]) > wP[34] ? wP[35] : wP[36]);
-                           do {
-                             sP(tV.push(pV & wP[11]), pV >>= wP[10], fV -= wP[10])
-                           } while (fV > wP[24]);
-                           IV = -wP[0]
-                         }
-                     }
- ... (2 more removed lines; see GitHub link above)
+                             function hU(UU) {
+                               const oU = Float64Array.from(UU).filter((UU => UU > 0));
+                               if (0 === oU.length) return {
+                                 max: 0,
+                                 median: 0,
+                                 hiddenBelow: 0
+                               };
+                               oU.sort();
+                               let yU = 0,
+                                 qU = nU(oU, yU);
+                               for (;;) {
+                                 const UU = TU(oU, qU * ZU);
+                                 if (UU === yU) break;
+                                 yU = UU, qU = nU(oU, yU)
+                               }
+                               return {
+ ... (5 more added lines; see GitHub link above)
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25977-L25982` → after: `L32430-L32453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32430-L32453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32430-L32453) · [Before (L25977-L25982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25977-L25982)

```diff
-                   function PV(...VV) {
-                     return VV[wP[12]] = wP[0], typeof SP[VV[wP[2]]] === wP[15] ? SP[VV[wP[2]]] = XV(gP[VV[wP[2]]]) : SP[VV[wP[2]]]
-                   }
-                   throw Error(PV(109) + PV(wP[88]) + PV(111) + VV[wP[2]].toString(16).toUpperCase() + (PV(112) + PV(113) + PV(wP[67]) + PV(115)))
-                 }
-               }
+                             function PU(UU, oU) {
+                               return oU.max <= 0 || UU <= 0 ? 0 : Math.sqrt(Math.min(1, UU / oU.max))
+                             }
+                             const pU = [
+                                 [60, 15, 100],
+                                 [130, 30, 160],
+                                 [215, 45, 100],
+                                 [250, 130, 25],
+                                 [255, 215, 0]
+                               ],
+                               mU = [200, 228, 248],
+                               CU = `rgb(${mU.join(", ")})`;
+ 
+                             function wU(UU) {
+                               const oU = Math.max(0, Math.min(1, UU)) * (pU.length - 1),
+                                 yU = Math.min(pU.length - 2, Math.floor(oU)),
+ ... (8 more added lines; see GitHub link above)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25984-L25986` → after: `L32455-L32457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32455-L32457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32455-L32457) · [Before (L25984-L25986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25984-L25986)

```diff
-               function SV(VV, PV) {
-                 return XV[-wP[64]](VV >> PV & wP[21] | wP[43])
-               }
+                             function lU(UU) {
+                               return Object.values(UU.values).flatMap((UU => Object.values(UU)))
+                             }
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25988-L25990` → after: `L32459-L32461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32459-L32461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32459-L32461) · [Before (L25988-L25990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25988-L25990)

```diff
-               function gV(...VV) {
-                 return VV[wP[12]] = wP[0], (4294967168 & VV[wP[2]]) == wP[2] ? XV[-wP[64]](VV[wP[2]]) : (VV[wP[20]] = "", (4294965248 & VV[wP[2]]) == wP[2] ? VV[wP[20]] = XV[-wP[64]](VV[wP[2]] >> wP[22] & wP[74] | wP[81]) : (4294901760 & VV[wP[2]]) == wP[2] ? sP(IV(VV[wP[2]]), VV … [truncated]
-               }
+                             function sU(UU) {
+                               return Object.values(UU.frequencies).flatMap((UU => Object.values(UU).flatMap((UU => Object.values(UU)))))
+                             }
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25992-L25995` → after: `L32463-L32471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32463-L32471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32463-L32471) · [Before (L25992-L25995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25992-L25995)

```diff
-               function jV(...VV) {
-                 for (sP(VV[wP[12]] = wP[0], VV[wP[20]] = pV(VV[wP[2]]), VV[wP[28]] = VV[wP[20]].length, VV[wP[18]] = -wP[0], VV[wP[77]] = wP[16], VV[wP[78]] = ""); ++VV[wP[18]] < VV[wP[28]];) sP(VV[wP[77]] = VV[wP[20]][VV[wP[18]]], VV[wP[78]] += gV(VV[wP[77]]));
-                 return VV[wP[78]]
-               }
+                             function rU(UU, oU, yU) {
+                               if (UU <= 0 || UU < oU.hiddenBelow) return 0;
+                               if (yU <= 0) return 1;
+                               const qU = Math.min(1, PU(UU, oU) / yU),
+                                 RU = qU * qU;
+                               return RU < eU ? 0 : RU
+                             }
+                             const aU = [62, 82, 106],
+                               OU = [.16, .55];
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L25997-L25998` → after: `L32473-L32490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32473-L32490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32473-L32490) · [Before (L25997-L25998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L25997-L25998)

```diff
-               function ZV() {
-                 var VV;
+                             function JU(UU, oU) {
+                               if (UU <= 0 || UU < oU.hiddenBelow) return 0;
+                               const [yU, qU] = OU;
+                               return yU + (qU - yU) * PU(UU, oU)
+                             }
+                             const GU = 5;
+ 
+                             function YU() {
+                               const [UU, oU] = OU;
+                               return `linear-gradient(to right, ${Array.from({length:GU},((yU,qU)=>{var RU;return`
+                               rgb($ {
+                                 (RU = UU + (oU - UU) * qU / (GU - 1), [0, 1, 2].map((UU => Math.round(mU[UU] + (aU[UU] - mU[UU]) * RU)))).join(", ")
+                               }) $ {
+                                 qU / GU * 100
+                               } % $ {
+                                 (qU + 1) / GU * 100
+ ... (2 more added lines; see GitHub link above)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L26000-L26032` → after: `L32492-L32522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32492-L32522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32492-L32522) · [Before (L26000-L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L26000-L26032)

```diff
-                 function PV(...VV) {
-                   for (sP(VV[wP[12]] = wP[0], VV[wP[0]] = '`sHmu)6VA3S]Dz@qr1{J|hoj(UGdkE_Z=xfFnByR%&l[e:^7aT8P0$g45*vKM~Ni!9Yb#;,c2tQI}C>w+LO/."W?<Xp', VV[wP[28]] = "" + (VV[wP[2]] || ""), VV[wP[18]] = VV[wP[28]].length, VV[wP[9]] = [], VV[wP[7]] = wP[2], VV[wP[22]] = wP[2], VV[ … [truncated]
-                     if (VV[wP[5]] = VV[wP[0]].indexOf(VV[wP[28]][VV[wP[3]]]), VV[wP[5]] !== -wP[0])
-                       if (VV[-wP[79]] < wP[2]) VV[-wP[79]] = VV[wP[5]];
-                       else {
-                         sP(VV[-wP[79]] += VV[wP[5]] * wP[31], VV[wP[7]] |= VV[-wP[79]] << VV[wP[22]], VV[wP[22]] += (VV[-wP[79]] & wP[33]) > wP[34] ? wP[35] : wP[36]);
-                         do {
-                           sP(VV[wP[9]].push(VV[wP[7]] & wP[11]), VV[wP[7]] >>= wP[10], VV[wP[22]] -= wP[10])
-                         } while (VV[wP[22]] > wP[24]);
-                         VV[-wP[79]] = -wP[0]
-                       } return VV[-wP[79]] > -wP[0] && VV[wP[9]].push((VV[wP[7]] | VV[-wP[79]] << VV[wP[22]]) & wP[11]), nP(VV[wP[9]])
-                 }
- 
-                 function tV(...VV) {
-                   return VV[wP[12]] = wP[0], typeof SP[VV[wP[2]]] === wP[15] ? SP[VV[wP[2]]] = PV(gP[VV[wP[2]]]) : SP[VV[wP[2]]]
-                 }
- ... (17 more removed lines; see GitHub link above)
+                             function QU() {
+                               return `linear-gradient(to right, ${pU.map(((UU,oU)=>`rgb(${UU[0]}, ${UU[1]}, ${UU[2]}) ${oU/(pU.length-1)*100}%`)).join(", ")})`
+                             }
+                           }, 6559: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               B: () => CU,
+                               D: () => mU,
+                               F: () => kU,
+                               J: () => AU,
+                               M: () => nU,
+                               O: () => MU,
+                               S: () => lU,
+                               T: () => VU,
+                               c: () => ZU,
+                               g: () => rU,
+                               j: () => OU,
+ ... (15 more added lines; see GitHub link above)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L26034-L26041` → after: `L32524-L32540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32524-L32540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32524-L32540) · [Before (L26034-L26041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L26034-L26041)

```diff
-                   function fV(VV) {
-                     return typeof SP[VV] === wP[15] ? SP[VV] = pV(gP[VV]) : SP[VV]
-                   }
-                   throw Error(fV(116))
-                 }
-                 if (sP(VV = XV[wP[9]][XV[wP[80]]] & wP[11], XV[wP[80]]++), (VV & wP[81]) == wP[43]) return VV & wP[21];
-                 throw Error(tV(117))
-               }
+                             function VU(UU) {
+                               const oU = UU.plays.data.length,
+                                 yU = Date.parse(`${UU.endDay}T00:00:00Z`);
+                               return UU.plays.data.map(((qU, VU) => {
+                                 const kU = UU.totalDurationMs.data[VU],
+                                   MU = UU.playtimeSamples.data[VU];
+                                 return {
+                                   dateMs: yU - (oU - 1 - VU) * RU,
+                                   plays: qU,
+                                   uniquePlayers: UU.uniquePlayers.data[VU],
+                                   avgSessionMs: DU(kU, MU),
+                                   totalDurationMs: kU,
+                                   playtimeSamples: MU,
+                                   sessionsPerPlayer: UU.sessionsPerPlayer.data[VU]
+                                 }
+                               }))
+ ... (1 more added lines; see GitHub link above)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L26043-L26055` → after: `L32542-L32544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32542-L32544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32542-L32544) · [Before (L26043-L26055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L26043-L26055)

```diff
-               function cV(...PV) {
-                 function tV(...VV) {
-                   for (sP(VV[wP[12]] = wP[0], VV[-wP[83]] = 'AXbe}6Bpy*s%Li$WYx:Cr4]c`z59&Q!J{,H.SUolkIGDgM+#1"n>3?(=7|R/@FKdvE<OutaN)hf~V2m_Tj;Pq[08w^Z', VV[wP[28]] = "" + (VV[wP[2]] || ""), VV[wP[82]] = VV[wP[28]].length, VV[wP[9]] = [], VV[wP[7]] = wP[2], VV[wP[48]] = wP[2], V … [truncated]
-                     if (VV[wP[84]] = VV[-wP[83]].indexOf(VV[wP[28]][VV[wP[10]]]), VV[wP[84]] !== -wP[0])
-                       if (VV[wP[6]] < wP[2]) VV[wP[6]] = VV[wP[84]];
-                       else {
-                         sP(VV[wP[6]] += VV[wP[84]] * wP[31], VV[wP[7]] |= VV[wP[6]] << VV[wP[48]], VV[wP[48]] += (VV[wP[6]] & wP[33]) > wP[34] ? wP[35] : wP[36]);
-                         do {
-                           sP(VV[wP[9]].push(VV[wP[7]] & wP[11]), VV[wP[7]] >>= wP[10], VV[wP[48]] -= wP[10])
-                         } while (VV[wP[48]] > wP[24]);
-                         VV[wP[6]] = -wP[0]
-                       } return VV[wP[6]] > -wP[0] && VV[wP[9]].push((VV[wP[7]] | VV[wP[6]] << VV[wP[48]]) & wP[11]), nP(VV[wP[9]])
-                 }
+                             function kU(UU, oU) {
+                               return UU.slice(Math.max(0, UU.length - oU))
+                             }
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L26057-L26077` → after: `L32546-L32551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32546-L32551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32546-L32551) · [Before (L26057-L26077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L26057-L26077)

```diff
-                 function pV(VV) {
-                   return typeof SP[VV] === wP[15] ? SP[VV] = tV(gP[VV]) : SP[VV]
-                 }
-                 if (PV[wP[12]] = wP[2], sP(PV[wP[27]] = wP[16], PV[wP[13]] = wP[16], PV[wP[9]] = wP[16], PV[wP[18]] = wP[16], PV[wP[37]] = wP[16]), XV[wP[80]] > XV[wP[13]]) throw Error(VV(wP[54]));
-                 if (XV[wP[80]] == XV[wP[13]]) return wP[38];
-                 if (sP(PV[wP[27]] = XV[wP[9]][XV[wP[80]]] & wP[11], XV[wP[80]]++), (PV[wP[27]] & wP[43]) == wP[2]) return PV[wP[27]];
-                 if ((PV[wP[27]] & wP[85]) == wP[81]) {
-                   if (sP(PV[wP[13]] = ZV(), PV[wP[37]] = (PV[wP[27]] & wP[74]) << wP[22] | PV[wP[13]]), PV[wP[37]] >= wP[43]) return PV[wP[37]];
-                   {
-                     function fV(...VV) {
-                       for (sP(VV[wP[12]] = wP[0], VV[-wP[19]] = '8_!:*+{</$uzABqLS?[,@)"NgyR=sfht}v9GlC#b1.ODrP&27Y(^0ETFWU%iIaQc~|jn5xJw4oX3K>HVZedkp6`mM;]', VV[wP[28]] = "" + (VV[wP[2]] || ""), VV[wP[18]] = VV[wP[28]].length, VV[-wP[39]] = [], VV[wP[32]] = wP[2], VV[wP[48]] = w … [truncated]
-                         if (VV[wP[5]] = VV[-wP[19]].indexOf(VV[wP[28]][VV[wP[3]]]), VV[wP[5]] !== -wP[0])
-                           if (VV[wP[24]] < wP[2]) VV[wP[24]] = VV[wP[5]];
-                           else {
-                             sP(VV[wP[24]] += VV[wP[5]] * wP[31], VV[wP[32]] |= VV[wP[24]] << VV[wP[48]], VV[wP[48]] += (VV[wP[24]] & wP[33]) > wP[34] ? wP[35] : wP[36]);
-                             do {
- ... (5 more removed lines; see GitHub link above)
+                             function MU(UU, oU) {
+                               return UU.map((UU => ({
+                                 dateMs: UU.dateMs,
+                                 value: UU[oU]
+                               })))
+                             }
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L26079-L26099` → after: `L32553-L32559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32553-L32559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32553-L32559) · [Before (L26079-L26099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L26079-L26099)

```diff
-                     function SV(...VV) {
-                       return VV[wP[12]] = wP[0], typeof SP[VV[wP[2]]] === wP[15] ? SP[VV[wP[2]]] = fV(gP[VV[wP[2]]]) : SP[VV[wP[2]]]
-                     }
-                     throw Error(SV(wP[69]))
-                   }
-                 }
-                 if ((PV[wP[27]] & wP[86]) == wP[85]) {
-                   if (sP(PV[wP[13]] = ZV(), PV[wP[9]] = ZV(), PV[wP[37]] = (PV[wP[27]] & wP[75]) << wP[25] | PV[wP[13]] << wP[22] | PV[wP[9]]), PV[wP[37]] >= 2048) return IV(PV[wP[37]]), PV[wP[37]];
-                   {
-                     function gV(...VV) {
-                       for (sP(VV[wP[12]] = wP[0], VV[wP[0]] = '}6#)tA:B^~JsQ!Cxc"KbL|wO{z_v,UHkumY>/%yq*jDZn+7E08[WF24(d;@19=h3VpTPXNIl.SR?rg]G`ei&fo5aM$<', VV[-wP[87]] = "" + (VV[wP[2]] || ""), VV[wP[18]] = VV[-wP[87]].length, VV[wP[88]] = [], VV[wP[7]] = wP[2], VV[-wP[91]] = wP … [truncated]
-                         if (VV[-wP[90]] = VV[wP[0]].indexOf(VV[-wP[87]][VV[-wP[89]]]), VV[-wP[90]] !== -wP[0])
-                           if (VV[wP[6]] < wP[2]) VV[wP[6]] = VV[-wP[90]];
-                           else {
-                             sP(VV[wP[6]] += VV[-wP[90]] * wP[31], VV[wP[7]] |= VV[wP[6]] << VV[-wP[91]], VV[-wP[91]] += (VV[wP[6]] & wP[33]) > wP[34] ? wP[35] : wP[36]);
-                             do {
- ... (5 more removed lines; see GitHub link above)
+                             function ZU(UU, oU) {
+                               const yU = oU.bucketMinutes * qU,
+                                 RU = oU.ccuEndBucketMs - (UU - 1) * yU;
+                               return Array.from({
+                                 length: UU
+                               }, ((UU, oU) => RU + oU * yU))
+                             }
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L26101-L26109` → after: `L32561-L32587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32561-L32587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32561-L32587) · [Before (L26101-L26109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L26101-L26109)

```diff
-                     function jV(...VV) {
-                       return VV[wP[12]] = wP[0], typeof SP[VV[wP[2]]] === wP[15] ? SP[VV[wP[2]]] = gV(gP[VV[wP[2]]]) : SP[VV[wP[2]]]
-                     }
-                     throw Error(jV(120))
-                   }
-                 }
-                 if ((248 & PV[wP[27]]) == wP[86] && (sP(PV[wP[13]] = ZV(), PV[wP[9]] = ZV(), PV[wP[18]] = ZV(), PV[wP[37]] = (PV[wP[27]] & wP[24]) << wP[76] | PV[wP[13]] << wP[25] | PV[wP[9]] << wP[22] | PV[wP[18]]), PV[wP[37]] >= wP[71] && PV[wP[37]] <= 1114111)) return PV[wP[37 … [truncated]
-                 throw Error(pV(121))
-               }
+                             function nU(UU, oU) {
+                               const yU = ZU(UU.data.length, oU);
+                               return UU.data.map(((UU, oU) => ({
+                                 dateMs: yU[oU],
+                                 value: UU
+                               })))
+                             }
+                             const TU = 7,
+                               hU = 12,
+                               PU = 48,
+                               pU = 8;
+ 
+                             function mU(UU, oU) {
+                               let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+                               const qU = UU.reduce(((UU, oU) => {
+                                 var yU, qU, RU, DU;
+ ... (11 more added lines; see GitHub link above)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L26111-L26132` → after: `L32589-L32591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32589-L32591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32589-L32591) · [Before (L26111-L26132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L26111-L26132)

```diff
-               function bV(...VV) {
-                 for (sP(VV[wP[12]] = wP[0], XV[wP[9]] = pV(VV[wP[2]]), XV[wP[13]] = XV[wP[9]].length, XV[wP[80]] = wP[2], VV[wP[0]] = [], VV[wP[28]] = wP[16]);
-                   (VV[wP[28]] = cV()) !== wP[38];) VV[wP[0]].push(VV[wP[28]]);
-                 return fV(VV[wP[0]])
-               }
-               XV[wP[12]] = wP[0], XV[-wP[64]] = String.fromCharCode, sP(XV[wP[9]] = wP[16], XV[wP[13]] = wP[16], XV[wP[80]] = wP[16]), sP(XV[wP[2]].version = tV(wP[50]), XV[wP[2]].encode = jV, XV[wP[2]].decode = bV)
-             }(typeof exports === VV(123) + VV(124) ? this.utf8 = {} : exports)
-           }();
-           const tV = EX(XV[wP[2]]);
-           if (tV[PV(125) + PV(wP[79])]) {
-             function fV(...VV) {
-               for (sP(VV[wP[12]] = wP[0], VV[wP[0]] = 'at;pqABFGWimdXElQ^c/rxeI"Ru=8NUns1~}L6>{kHP7#o)<hS3$&,5|yw!`Dv:TVKbg_C9?]ZO2Y+%0J[Mfj4z@(*.', VV[wP[27]] = "" + (VV[wP[2]] || ""), VV[wP[13]] = VV[wP[27]].length, VV[wP[37]] = [], VV[wP[7]] = wP[2], VV[-wP[21]] = wP[2], VV[-w … [truncated]
-                 if (VV[wP[57]] = VV[wP[0]].indexOf(VV[wP[27]][VV[-wP[63]]]), VV[wP[57]] !== -wP[0])
-                   if (VV[-wP[92]] < wP[2]) VV[-wP[92]] = VV[wP[57]];
-                   else {
-                     sP(VV[-wP[92]] += VV[wP[57]] * wP[31], VV[wP[7]] |= VV[-wP[92]] << VV[-wP[21]], VV[-wP[21]] += (VV[-wP[92]] & wP[33]) > wP[34] ? wP[35] : wP[36]);
- ... (6 more removed lines; see GitHub link above)
+                             function CU(UU, oU) {
+                               return wU(Math.max(0, ...UU.map((UU => oU(UU).length))))
+                             }
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L26134-L26136` → after: `L32593-L32622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32593-L32622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32593-L32622) · [Before (L26134-L26136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L26134-L26136)

```diff
-             function IV(...VV) {
-               return VV[wP[12]] = wP[0], typeof SP[VV[wP[2]]] === wP[15] ? SP[VV[wP[2]]] = fV(gP[VV[wP[2]]]) : SP[VV[wP[2]]]
-             }
+                             function wU(UU) {
+                               return Math.max(PU, Math.ceil(UU * TU) + hU)
+                             }
+                             const KU = [1, 2, 5],
+                               FU = 6;
+ 
+                             function eU(UU, oU) {
+                               if (!(UU > 0)) return;
+                               const yU = 10 ** Math.floor(Math.log10(UU / FU)),
+                                 qU = oU ? yU : Math.max(1, yU);
+                               let RU;
+                               for (const kU of [qU, 10 * qU])
+                                 for (const yU of KU) {
+                                   const qU = yU * kU;
+                                   if (!oU && !Number.isInteger(qU)) continue;
+                                   const DU = Math.ceil(UU / qU - 1e-9);
+ ... (14 more added lines; see GitHub link above)
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L26138-L27371` → after: `L32624-L32643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32624-L32643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32624-L32643) · [Before (L26138-L27371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L26138-L27371)

```diff
-             function SV(...VV) {
-               VV[wP[12]] = wP[2]
-             }
-             return IV(wP[93]) in eP && SV(),
-               function(VV) {
-                 var XV, PV, tV, fV, IV;
-                 const SV = null === (XV = VV.meta) || void 0 === XV ? void 0 : XV.formatVersion;
-                 if (!(0, lX.h)(SV)) throw new Error(`Unsupported recording format version: ${SV}`);
-                 if (!Array.isArray(VV.initialChunks) || !Array.isArray(VV.ticks)) throw new Error("Recording is missing initialChunks or ticks");
-                 for (const pV of VV.ticks)
-                   if (!Array.isArray(pV.structuralEvents) || !Array.isArray(pV.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
-                 const gV = {
-                   ...VV.meta
-                 };
-                 return gV.formatVersion = iX.e, (0, pV.K)(gV.variation) && delete gV.variation, {
-                   meta: gV,
- ... (1218 more removed lines; see GitHub link above)
+                             function lU(UU, oU) {
+                               const yU = UU.reduce(((UU, oU) => UU + oU), 0);
+                               if (0 === yU) return null;
+                               let qU = yU;
+                               const RU = UU.map(((UU, oU) => {
+                                 const RU = {
+                                   minute: oU,
+                                   percent: qU / yU * 100,
+                                   sessions: qU
+                                 };
+                                 return qU -= UU, RU
+                               }));
+                               return {
+                                 totalSessions: yU,
+                                 maxBucketMinute: oU,
+                                 points: RU
+ ... (4 more added lines; see GitHub link above)
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L27373-L27376` → after: `L32645-L32648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32645-L32648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32645-L32648) · [Before (L27373-L27376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L27373-L27376)

```diff
-     function rV(VV) {
-       var XV;
-       return "string" === typeof VV && OV && null !== (XV = EV.get(VV.toLowerCase())) && void 0 !== XV ? XV : null
-     }
+                             function aU(UU, oU) {
+                               var yU, qU;
+                               return null !== (yU = null === (qU = UU[oU]) || void 0 === qU ? void 0 : qU.percent) && void 0 !== yU ? yU : null
+                             }
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L27378-L27601` → after: `L32650-L32657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32650-L32657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32650-L32657) · [Before (L27378-L27601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L27378-L27601)

```diff
-     function WV(VV) {
-       return FV.add(VV), () => {
-         FV.delete(VV)
-       }
-     }
-   },
-   39498: (VV, XV, PV) => {
-     function tV(VV, XV) {
-       for (let PV = 0; PV < VV.length; PV++)
-         if (VV[PV].identifier === XV) return VV[PV];
-       return null
-     }
- 
-     function pV(VV, XV) {
-       return null !== tV(VV, XV)
-     }
- ... (208 more removed lines; see GitHub link above)
+                             function OU(UU) {
+                               const oU = UU.points.findIndex((UU => UU.percent <= 50));
+                               return {
+                                 percentStayedSessions: aU(UU.points, sU),
+                                 percentLongSessions: aU(UU.points, rU),
+                                 medianMinute: -1 === oU ? UU.maxBucketMinute : oU
+                               }
+                             }
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L27603-L27605` → after: `L32659-L32661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32659-L32661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32659-L32661) · [Before (L27603-L27605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L27603-L27605)

```diff
-     function kV() {
-       return document.documentElement.classList.contains(SV.m)
-     }
+                             function JU(UU) {
+                               return `${Math.round(UU)}%`
+                             }
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L27607-L27734` → after: `L32663-L32665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32663-L32665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32663-L32665) · [Before (L27607-L27734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L27607-L27734)

```diff
-     function LV(VV) {
-       return !(VV instanceof HTMLElement) || VV.offsetWidth <= 0 || VV.offsetHeight <= 0 ? null : {
-         width: VV.offsetWidth,
-         height: VV.offsetHeight
-       }
-     }
- 
-     function TV(VV, XV) {
-       const PV = VV => Math.min(65535, Math.round(4 * VV));
-       return (PV(VV) | PV(XV) << 16) >>> 0
-     }
- 
-     function wV(VV) {
-       return {
-         x: VV.left + VV.width / 2,
-         y: VV.top + VV.height / 2,
- ... (112 more removed lines; see GitHub link above)
+                             function GU(UU) {
+                               return `${UU.toFixed(1)}%`
+                             }
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L27736-L27933` → after: `L32667-L32669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32667-L32669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32667-L32669) · [Before (L27736-L27933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L27736-L27933)

```diff
-     function IV(VV, XV) {
-       return {
-         ...fV(VV, XV),
-         help: XV ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${VV}StillHelp`
-       }
-     }
- 
-     function SV(VV) {
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${VV}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (182 more removed lines; see GitHub link above)
+                             function YU(UU, oU) {
+                               return UU >= oU ? `${UU}m+` : `${UU}m`
+                             }
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L27935-L28180` → after: `L32671-L32673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32671-L32673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32671-L32673) · [Before (L27935-L28180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L27935-L28180)

```diff
-     function gV(VV) {
-       const XV = [],
-         PV = new Set,
-         tV = VV => {
-           if (PV.has(VV)) return;
-           const pV = SV[VV];
-           if (pV) {
-             PV.add(VV);
-             for (const VV of pV.dependencies) tV(VV);
-             XV.push(VV)
-           }
-         };
-       for (const pV of VV) tV(pV);
-       return XV
-     }
-   },
- ... (230 more removed lines; see GitHub link above)
+                             function QU(UU) {
+                               return Math.round(UU).toLocaleString("en-US")
+                             }
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L28182-L28184` → after: `L32675-L32681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32675-L32681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32675-L32681) · [Before (L28182-L28184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L28182-L28184)

```diff
-     function IV(VV) {
-       return "string" !== typeof VV ? VV : Object.hasOwn(fV, VV) ? fV[VV] : null
-     }
+                             function AU(UU) {
+                               return {
+                                 avgDailyPlays: 0 === UU.activeDays ? null : UU.plays / UU.activeDays,
+                                 avgSessionMs: DU(UU.totalDurationMs, UU.playtimeSamples),
+                                 sessionsPerPlayer: 0 === UU.uniquePlayers ? null : UU.plays / UU.uniquePlayers
+                               }
+                             }
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L28186-L28188` → after: `L32683-L32693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32683-L32693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32683-L32693) · [Before (L28186-L28188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L28186-L28188)

```diff
-     function SV(VV, XV, PV) {
-       return Math.min(PV, Math.max(XV, VV))
-     }
+                             function HU(UU, oU) {
+                               if (null === UU || null === oU || 0 === oU) return null;
+                               const yU = Math.round((UU - oU) / oU * 100);
+                               return 0 === yU ? {
+                                 direction: "unchanged",
+                                 percent: 0
+                               } : {
+                                 direction: yU > 0 ? "up" : "down",
+                                 percent: Math.abs(yU)
+                               }
+                             }
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L28190-L28239` → after: `L32695-L32742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR32695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L32695-L32742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/108.js#L32695-L32742) · [Before (L28190-L28239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/108.js#L28190-L28239)

```diff
-     function gV(VV) {
-       const XV = SV(VV.durationMs, 10, 500),
-         PV = SV(VV.attackMs, 0, XV),
-         {
-           intonation: pV
-         } = VV;
-       return {
-         waveform: tV.includes(VV.waveform) ? VV.waveform : "sine",
-         pitchHz: SV(VV.pitchHz, 20, 4e3),
-         glideSemitones: SV(VV.glideSemitones, -24, 24),
-         durationMs: XV,
-         attackMs: PV,
-         releaseMs: SV(VV.releaseMs, 0, XV - PV),
-         lowpassHz: null === VV.lowpassHz ? null : SV(VV.lowpassHz, 20, 2e4),
-         volume: SV(VV.volume, 0, 2),
-         intonation: {
- ... (34 more removed lines; see GitHub link above)
+                             function bU(UU) {
+                               const oU = Math.round(UU / 1e3);
+                               if (oU < 60) return `${oU}s`;
+                               const yU = Math.floor(oU / 60);
+                               if (yU < 60) return `${yU}m ${oU%60}s`;
+                               return `${Math.floor(yU/60)}h ${yU%60}m`
+                             }
+                           }, 7938: (UU, oU, yU) => {
+                             yU.d(oU, {
+                               e: () => VU,
+                               h: () => RU,
+                               i: () => MU,
+                               l: () => DU,
+                               m: () => ZU,
+                               n: () => qU,
+                               o: () => kU
+ ... (32 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/109.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/109.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L7)

```diff
-   6210: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => YV,
-       g: () => nV
+   6261: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       default: () => qU
```
